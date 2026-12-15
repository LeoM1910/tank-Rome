/* __TANK_FORT_AI_STRATEGY_LAYER__ */
/*
 * Tank Fort · 战术 AI 扩展层
 *
 * 这是追加到 ai-CTuJcFfW.js 末尾的源码，运行在 AI 模块的同一个词法作用域内。
 * 它不替换旧 AI 的寻路、闪避和弹道搜索，只在其输入结果上做一层“战术决策”：
 *   - 爆破 / 电弧：优先升级己方炮台，否则寻找真正有价值的墙段；
 *   - 修筑：只在能挡住敌车、敌弹或保护己方炮台时释放；
 *   - 傀儡：优先贴近炮台升级，否则作为推进单位召唤；
 *   - 炮台：旋转车体寻找墙角、掩体和交火覆盖更好的落点；
 *   - 火池：穿过墙体瞄准预判位置，优先覆盖敌方密集方向；
 *   - 真伤弹：优先拆炮台、打带盾目标，并安全地升级己方炮台。
 *
 * 只对顶配、觉悟和 αTank 生效；原始版与精良版保持原行为，便于对比与回归。
 */

const __tfaiTick = 1 / 60;
const __tfaiTurn = 3.8;
const __tfaiMarked = new WeakSet();
const __tfaiPlans = new WeakMap();
const __tfaiVeteran = new Set(["strengthened", "awakened", "alpha"]);
const __tfaiUtilitySet = new Set([
  "demolition",
  "fortify",
  "electricArc",
  "puppet",
]);
const __tfaiSupportUpgradeSet = new Set([
  "invisibility",
  "frost",
  "freeze",
  "sprint",
  "blink",
  "smoke",
]);
const __tfaiAttackSet = new Set(["turret", "firePool", "trueDamage"]);
const __tfaiProfiles = Object.freeze({
  strengthened: {
    name: "strengthened",
    method: "rules",
    interval: 1.2,
    emergencyGap: 0.45,
    wallReach: 105,
    upgradeReach: 72,
    leadTargets: false,
    turretReposition: false,
    switchMargin: 0,
    horizon: 0,
  },
  awakened: {
    name: "awakened",
    method: "utility",
    interval: 0.6,
    emergencyGap: 0.22,
    wallReach: 255,
    upgradeReach: 165,
    leadTargets: true,
    turretReposition: true,
    switchMargin: 6,
    horizon: 0.9,
  },
  alpha: {
    name: "alpha",
    method: "lookahead",
    interval: 0.3,
    emergencyGap: 0.1,
    wallReach: 360,
    upgradeReach: 180,
    leadTargets: true,
    turretReposition: true,
    switchMargin: 8,
    horizon: 2.4,
  },
});

function __tfaiClamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function __tfaiAngleDelta(a, b) {
  let delta = a - b;
  while (delta > Math.PI) delta -= Math.PI * 2;
  while (delta < -Math.PI) delta += Math.PI * 2;
  return delta;
}

function __tfaiDebugEnabled() {
  return (
    typeof globalThis !== "undefined" &&
    typeof globalThis.location !== "undefined" &&
    String(globalThis.location.search).includes("aiDebug=1")
  );
}

function __tfaiRecord(e, t, kind, action, reason, result, base) {
  if (!__tfaiDebugEnabled() || bo.has(e)) return;
  const root = globalThis;
  const debug =
    root.__TANK_FORT_AI_DEBUG__ ??
    (root.__TANK_FORT_AI_DEBUG__ = {
      layer: "tactical-v2",
      states: {},
      actions: {},
      reasons: {},
      shots: {},
      last: null,
    });
  const stateKey = `${t.aiKind}:${kind}`;
  const actionKey = `${t.aiKind}:${kind}:${action}:${reason}`;
  debug.states[stateKey] = (debug.states[stateKey] ?? 0) + 1;
  debug.actions[actionKey] = (debug.actions[actionKey] ?? 0) + 1;
  debug.reasons[reason] = (debug.reasons[reason] ?? 0) + 1;
  if (result.fire && !(base && base.fire)) {
    debug.shots[kind] = (debug.shots[kind] ?? 0) + 1;
  }
  debug.last = {
    tick: e.tick,
    bot: t.slot,
    kind,
    action,
    reason,
    fire: !!result.fire,
  };
}

function __tfaiDone(e, t, kind, action, reason, base, patch) {
  const result = { ...base, ...patch };
  __tfaiMarked.add(result);
  __tfaiRecord(e, t, kind, action, reason, result, base);
  return result;
}

function __tfaiReady(t) {
  return (
    t.frozen <= 0 &&
    (t.cool ?? 0) <= __tfaiTick &&
    (t.overheat ?? 0) <= __tfaiTick &&
    (t.utilityCooldown ?? 0) <= __tfaiTick
  );
}

function __tfaiSteer(t, targetAngle) {
  const delta = __tfaiAngleDelta(targetAngle, t.angle);
  return __tfaiClamp(delta / (__tfaiTurn * __tfaiTick), -1, 1);
}

function __tfaiAfterSteer(t, steer, targetAngle) {
  return Math.abs(
    __tfaiAngleDelta(
      targetAngle,
      t.angle + steer * __tfaiTurn * __tfaiTick,
    ),
  );
}

function __tfaiHostiles(e, t) {
  return e.tanks.filter(
    (other) => other.alive && other.slot !== t.slot && be(e, t, other),
  );
}

function __tfaiVisibleHostiles(e, t) {
  return e.tanks.filter(
    (other) => other.alive && other.slot !== t.slot && et(e, t, other),
  );
}

function __tfaiOwnTurrets(e, t) {
  return e.turrets.filter((turret) => !turret.dead && Qt(e, t.slot, turret));
}

function __tfaiHostileTurrets(e, t) {
  return e.turrets.filter((turret) => !turret.dead && !Qt(e, t.slot, turret));
}

function __tfaiSameWall(a, b) {
  return (
    !!a &&
    !!b &&
    a.orientation === b.orientation &&
    a.x === b.x &&
    a.y === b.y
  );
}

function __tfaiWallGeometry(e, wall) {
  return ge(e.maze, wall);
}

function __tfaiPointWallDistance(x, y, geom) {
  const dx = Math.max(geom.bx - x, 0, x - (geom.bx + geom.bw));
  const dy = Math.max(geom.by - y, 0, y - (geom.by + geom.bh));
  return Math.hypot(dx, dy);
}

function __tfaiSegmentHitsWall(x1, y1, x2, y2, geom, pad = 3) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const distance = Math.hypot(dx, dy);
  const steps = Math.max(2, Math.ceil(distance / 6));
  const minX = geom.bx - pad;
  const maxX = geom.bx + geom.bw + pad;
  const minY = geom.by - pad;
  const maxY = geom.by + geom.bh + pad;
  for (let step = 1; step < steps; step += 1) {
    const ratio = step / steps;
    const x = x1 + dx * ratio;
    const y = y1 + dy * ratio;
    if (x >= minX && x <= maxX && y >= minY && y <= maxY) return true;
  }
  return false;
}

function __tfaiApproachPoint(e, t, geom) {
  const distance = U + It / 2 + 8;
  const points =
    geom.x1 === geom.x2
      ? [
          { x: geom.cx - distance, y: geom.cy },
          { x: geom.cx + distance, y: geom.cy },
        ]
      : [
          { x: geom.cx, y: geom.cy - distance },
          { x: geom.cx, y: geom.cy + distance },
        ];
  const valid = points.filter(
    (point) =>
      point.x >= U &&
      point.y >= U &&
      point.x <= e.maze.width - U &&
      point.y <= e.maze.height - U &&
      !B(e.maze, point.x, point.y, U + 1) &&
      pt(e.maze, t.x, t.y, point.x, point.y),
  );
  valid.sort(
    (a, b) => Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
  );
  return valid[0] ?? null;
}

function __tfaiDriveToWall(e, t, base, wall, action, reason) {
  const geom = __tfaiWallGeometry(e, wall);
  const desired = Math.atan2(geom.cy - t.y, geom.cx - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);
  const steer = __tfaiSteer(t, desired);
  const distance = Math.hypot(geom.cx - t.x, geom.cy - t.y);
  const throttle =
    Math.abs(delta) < 0.9 ? (distance > U + It / 2 + 12 ? 0.9 : 0.25) : 0.22;
  return __tfaiDone(e, t, action, action, reason, base, {
    throttle,
    steer,
    fire: false,
  });
}

/* ── 墙段评估：爆破 ───────────────────────────────────────────────── */

function __tfaiDemolitionValue(e, t, wall) {
  if (!Pe(e.maze, wall) || !Qn(e.maze, wall)) return -Infinity;
  const geom = __tfaiWallGeometry(e, wall);
  let value = 0;
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    const radius = tt(enemy);
    const near = __tfaiPointWallDistance(enemy.x, enemy.y, geom);
    const crossing = __tfaiSegmentHitsWall(
      t.x,
      t.y,
      enemy.x,
      enemy.y,
      geom,
      3,
    );
    if (crossing) {
      value += 92;
      const facing = Math.abs(
        __tfaiAngleDelta(enemy.angle, Math.atan2(t.y - enemy.y, t.x - enemy.x)),
      );
      if (t.shield <= 0 && facing < 0.65 && Math.hypot(enemy.x - t.x, enemy.y - t.y) < 240) {
        value -= 30;
      }
    }
    if (near <= radius + 22) value += 66;
    else if (near < 100) value += (100 - near) * 0.28;
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (__tfaiSegmentHitsWall(t.x, t.y, turret.x, turret.y, geom, 3)) {
      value += turret.weapon === "shell" ? 62 : 88;
    }
    if (__tfaiPointWallDistance(turret.x, turret.y, geom) < lt + 24) value += 45;
  }
  for (const friendly of __tfaiOwnTurrets(e, t)) {
    if (
      enemies.some((enemy) =>
        __tfaiSegmentHitsWall(friendly.x, friendly.y, enemy.x, enemy.y, geom, 3),
      )
    ) {
      value -= 52;
    }
  }
  return value;
}

/* ── 墙段评估：电弧 ───────────────────────────────────────────────── */

function __tfaiArcValue(e, t, wall) {
  if (Rl(e, t.slot, wall)) return -Infinity;
  const component = Wn(e.maze, [wall]);
  if (!component.length) return -Infinity;
  const geometries = component.map((part) => __tfaiWallGeometry(e, part));
  let value = Math.min(18, component.length * 0.7);
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    const radius = tt(enemy);
    const predicted = {
      x: enemy.x + Math.cos(enemy.angle) * enemy.speed * 0.55,
      y: enemy.y + Math.sin(enemy.angle) * enemy.speed * 0.55,
    };
    let nearest = Infinity;
    let predictedNearest = Infinity;
    for (const geom of geometries) {
      nearest = Math.min(
        nearest,
        __tfaiPointWallDistance(enemy.x, enemy.y, geom),
      );
      predictedNearest = Math.min(
        predictedNearest,
        __tfaiPointWallDistance(predicted.x, predicted.y, geom),
      );
    }
    if (nearest <= radius + 5) value += 145;
    else if (nearest < 98) value += (98 - nearest) * 1.05;
    if (predictedNearest <= radius + 8) value += 82;
    else if (predictedNearest < 86) value += (86 - predictedNearest) * 0.5;
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    let nearest = Infinity;
    for (const geom of geometries) {
      nearest = Math.min(
        nearest,
        __tfaiPointWallDistance(turret.x, turret.y, geom),
      );
    }
    if (nearest < lt + 24) value += turret.weapon === "shell" ? 38 : 58;
  }
  return value;
}

function __tfaiWallValue(e, t, wall, action) {
  return action === "electricArc"
    ? __tfaiArcValue(e, t, wall)
    : __tfaiDemolitionValue(e, t, wall);
}

function __tfaiBestWallMove(e, t, action, maxDistance) {
  const threshold = action === "electricArc" ? 58 : 62;
  let best = null;
  let bestScore = -Infinity;
  for (const wall of Xr(e.maze)) {
    const value = __tfaiWallValue(e, t, wall, action);
    if (!Number.isFinite(value) || value < threshold) continue;
    const geom = __tfaiWallGeometry(e, wall);
    const point = __tfaiApproachPoint(e, t, geom);
    if (!point) continue;
    const distance = Math.hypot(point.x - t.x, point.y - t.y);
    if (distance > maxDistance) continue;
    const facing = Math.abs(
      __tfaiAngleDelta(
        Math.atan2(geom.cy - t.y, geom.cx - t.x),
        t.angle,
      ),
    );
    const score = value - distance * 0.2 - facing * 4;
    if (score > bestScore) {
      bestScore = score;
      best = wall;
    }
  }
  return best;
}

/* ── 升级己方炮台 ─────────────────────────────────────────────────── */

function __tfaiUpgradeCandidate(e, t, action) {
  let best = null;
  let bestDistance = Infinity;
  const overlap = tt(t) + lt + 0.75;
  for (const turret of __tfaiOwnTurrets(e, t)) {
    if (turret.weapon === action) continue;
    const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const reach =
      action === "puppet"
        ? overlap + 50
        : action === "trueDamage"
          ? Math.max(Rr, 320)
          : Rr;
    if (distance > reach) continue;
    if (!pt(e.maze, t.x, t.y, turret.x, turret.y)) continue;
    if (distance < bestDistance) {
      best = turret;
      bestDistance = distance;
    }
  }
  return best ? { turret: best, distance: bestDistance, overlap } : null;
}

function __tfaiAimUpgrade(e, t, base, action, candidate) {
  if (!candidate) return null;
  const target = candidate.turret;
  const desired = Math.atan2(target.y - t.y, target.x - t.x);
  const diff = Math.abs(__tfaiAngleDelta(desired, t.angle));
  const ready = __tfaiReady(t);
  if (ready && diff <= 0.2) {
    return __tfaiDone(e, t, action, "upgrade", "aligned-turret", base, {
      fire: true,
    });
  }
  if (He(e, t)) {
    return __tfaiDone(e, t, action, "dodge", "incoming-fire", base, {
      fire: false,
    });
  }
  return __tfaiDone(e, t, action, "upgrade", "aim-turret", base, {
    throttle: 0,
    steer: __tfaiSteer(t, desired),
    fire: false,
  });
}

/* ── 爆破 / 电弧 ───────────────────────────────────────────────────── */

function __tfaiSiegeUtility(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (!plan || (plan.mode !== action && plan.mode !== "upgradeTurret")) {
    return __tfaiDone(e, t, action, "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  if (plan.mode === "upgradeTurret") {
    const upgrade = __tfaiUpgradeCandidate(e, t, action);
    const profile = __tfaiProfile(t);
    if (upgrade && upgrade.distance <= profile.upgradeReach + 1) {
      const aimedUpgrade = __tfaiAimUpgrade(e, t, base, action, upgrade);
      if (aimedUpgrade) return aimedUpgrade;
    }
  }

  const actual = Sa(e, t, action);
  if (actual.valid && actual.wall) {
    const value = __tfaiWallValue(e, t, actual.wall, action);
    const threshold = action === "electricArc" ? 58 : 62;
    if (plan.mode === action && __tfaiReady(t) && value >= threshold) {
      return __tfaiDone(e, t, action, "cast", "valuable-wall", base, {
        fire: true,
      });
    }
  }

  if (He(e, t)) {
    return __tfaiDone(e, t, action, "dodge", "incoming-fire", base, {
      fire: false,
    });
  }

  const wall = plan.mode === action
    ? plan.wall ?? __tfaiBestWallMove(e, t, action, __tfaiProfile(t).wallReach)
    : null;
  if (wall) return __tfaiDriveToWall(e, t, base, wall, action, "approach-wall");

  return __tfaiDone(e, t, action, "hold", "no-valuable-wall", base, {
    fire: false,
  });
}

/* ── 修筑 ─────────────────────────────────────────────────────────── */

function __tfaiFortifyValue(e, t, geom) {
  let value = 0;
  const enemies = __tfaiVisibleHostiles(e, t);
  for (const enemy of enemies) {
    if (__tfaiSegmentHitsWall(t.x, t.y, enemy.x, enemy.y, geom, 3)) {
      value += 82;
    }
    if (__tfaiPointWallDistance(enemy.x, enemy.y, geom) < tt(enemy) + 26) {
      value += 28;
    }
  }
  for (const turret of __tfaiOwnTurrets(e, t)) {
    if (
      enemies.some(
        (enemy) =>
          pt(e.maze, enemy.x, enemy.y, turret.x, turret.y) &&
          __tfaiSegmentHitsWall(enemy.x, enemy.y, turret.x, turret.y, geom, 3),
      )
    ) {
      value += 76;
    }
  }
  for (const bullet of e.bullets) {
    if (
      bullet.dead ||
      bullet.life <= 0 ||
      bullet.owner === t.slot ||
      G(e, bullet.owner, t.slot)
    ) {
      continue;
    }
    const seconds = Math.min(0.58, bullet.life);
    if (
      __tfaiSegmentHitsWall(
        bullet.x,
        bullet.y,
        bullet.x + bullet.vx * seconds,
        bullet.y + bullet.vy * seconds,
        geom,
        4,
      )
    ) {
      value += 110;
    }
  }
  return value;
}

function __tfaiFortify(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "fortify") {
    return __tfaiDone(e, t, "fortify", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const actual = Sa(e, t, "fortify");
  if (actual.valid && actual.wall) {
    const value = __tfaiFortifyValue(e, t, __tfaiWallGeometry(e, actual.wall));
    if (value >= 62 && __tfaiReady(t)) {
      return __tfaiDone(e, t, "fortify", "build", "blocks-threat", base, {
        throttle: Math.min(base.throttle ?? 0, -0.32),
        fire: true,
      });
    }
  }
  return __tfaiDone(e, t, "fortify", "hold", "no-cover-value", base, {
    fire: false,
  });
}

/* ── 傀儡 ─────────────────────────────────────────────────────────── */

function __tfaiPuppet(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || (plan.mode !== "puppet" && plan.mode !== "upgradeTurret")) {
    return __tfaiDone(e, t, "puppet", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const upgrade = __tfaiUpgradeCandidate(e, t, "puppet");
  const profile = __tfaiProfile(t);
  if (plan.mode === "upgradeTurret" && upgrade && upgrade.distance <= profile.upgradeReach + 1) {
    const ready = __tfaiReady(t);
    if (upgrade.distance <= upgrade.overlap && ready) {
      return __tfaiDone(e, t, "puppet", "upgrade", "turret-overlap", base, {
        fire: true,
      });
    }
    if (!He(e, t) && upgrade.distance <= profile.upgradeReach) {
      const turret = upgrade.turret;
      const desired = Math.atan2(turret.y - t.y, turret.x - t.x);
      const delta = __tfaiAngleDelta(desired, t.angle);
      return __tfaiDone(e, t, "puppet", "upgrade", "approach-turret", base, {
        throttle: Math.abs(delta) < 0.95 ? 1 : 0.22,
        steer: __tfaiSteer(t, desired),
        fire: false,
      });
    }
  }
  if (plan.mode === "puppet" && __tfaiReady(t)) {
    return __tfaiDone(e, t, "puppet", "deploy", "push-with-puppet", base, {
      fire: true,
    });
  }
  return __tfaiDone(e, t, "puppet", "hold", "cooldown", base, {
    fire: false,
  });
}

/* ── 辅助技能贴炮台升级 ───────────────────────────────────────────── */

function __tfaiSupportUpgrade(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "upgradeTurret" || !__tfaiReady(t)) return null;
  const overlap = tt(t) + lt + 0.75;
  const turrets = __tfaiOwnTurrets(e, t).filter(
    (turret) => turret.weapon !== action,
  );
  if (!turrets.length) return null;
  turrets.sort(
    (a, b) =>
      Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
  );
  const turret = turrets[0];
  const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
  const profile = __tfaiProfile(t);
  if (distance > profile.upgradeReach) return null;
  const hostile = __tfaiVisibleHostiles(e, t);
  const nearestEnemy = hostile.reduce(
    (best, enemy) =>
      Math.min(best, Math.hypot(enemy.x - t.x, enemy.y - t.y)),
    Infinity,
  );
  const unsafe = He(e, t) || nearestEnemy < 105;
  if (distance <= overlap) {
    if (unsafe) return null;
    return __tfaiDone(
      e,
      t,
      action,
      "upgrade",
      "turret-overlap",
      base,
      { fire: true },
    );
  }
  if (
    unsafe ||
    distance > 165 ||
    !pt(e.maze, t.x, t.y, turret.x, turret.y)
  ) {
    return null;
  }
  const desired = Math.atan2(turret.y - t.y, turret.x - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);
  return __tfaiDone(
    e,
    t,
    action,
    "upgrade",
    "approach-turret",
    base,
    {
      throttle: Math.abs(delta) < 0.95 ? 0.9 : 0.2,
      steer: __tfaiSteer(t, desired),
      fire: false,
    },
  );
}

/* ── 炮台落点 ─────────────────────────────────────────────────────── */

function __tfaiPreviewTurret(e, t, heading) {
  const back = heading + Math.PI;
  const clearance = lt + It / 2;
  const distances = [In, In + 8, In + 16, In + 24];
  const offsets = [0, 0.35, -0.35, 0.7, -0.7, 1.05, -1.05, 1.4, -1.4];
  for (const distance of distances) {
    for (const offset of offsets) {
      const angle = back + offset;
      const x = t.x + Math.cos(angle) * distance;
      const y = t.y + Math.sin(angle) * distance;
      if (
        x < clearance ||
        y < clearance ||
        x > e.maze.width - clearance ||
        y > e.maze.height - clearance ||
        B(e.maze, x, y, lt)
      ) {
        continue;
      }
      if (
        e.tanks.some(
          (tank) =>
            tank.alive && Math.hypot(tank.x - x, tank.y - y) <= tt(tank) + lt + 1,
        ) ||
        e.turrets.some(
          (turret) =>
            !turret.dead && Math.hypot(turret.x - x, turret.y - y) <= lt * 2 + 1,
        ) ||
        e.crates.some(
          (crate) =>
            !crate.taken &&
            crate.fall <= 0 &&
            Math.hypot(crate.x - x, crate.y - y) <= lt + yn,
        )
      ) {
        continue;
      }
      return { x, y };
    }
  }
  return null;
}

function __tfaiTurretSpotScore(e, t, spot) {
  if (!spot) return -Infinity;
  let walls = 0;
  for (const radius of [lt + 13, lt + 28]) {
    for (let index = 0; index < 12; index += 1) {
      const angle = (index / 12) * Math.PI * 2;
      const x = spot.x + Math.cos(angle) * radius;
      const y = spot.y + Math.sin(angle) * radius;
      if (
        x <= 0 ||
        y <= 0 ||
        x >= e.maze.width ||
        y >= e.maze.height ||
        B(e.maze, x, y, lt * 0.65)
      ) {
        walls += 1;
      }
    }
  }
  const cover = walls === 0 ? -10 : 27 - Math.abs(walls - 4) * 2.4;
  const enemies = __tfaiHostiles(e, t);
  let nearest = Infinity;
  let visible = 0;
  for (const enemy of enemies) {
    const distance = Math.hypot(enemy.x - spot.x, enemy.y - spot.y);
    nearest = Math.min(nearest, distance);
    if (
      distance <= Xc(e.maze, e.time, e.turretRangeGrowthRate) &&
      pt(e.maze, spot.x, spot.y, enemy.x, enemy.y)
    ) {
      visible += 1;
    }
  }
  const coverage = visible > 0 ? Math.min(20, 7 + visible * 6) : 0;
  const projection =
    nearest === Infinity ? 0 : Math.max(0, 13 - Math.max(0, nearest - 85) / 35);
  const tooForward = nearest < 105 ? -12 : 0;
  let cluster = 0;
  for (const turret of __tfaiOwnTurrets(e, t)) {
    const distance = Math.hypot(turret.x - spot.x, turret.y - spot.y);
    if (distance > lt * 2 + 4 && distance < 145) cluster = 6;
  }
  return cover + coverage + projection + tooForward + cluster;
}

function __tfaiChooseTurretHeading(e, t) {
  let best = null;
  const samples = 24;
  for (let index = 0; index <= samples; index += 1) {
    const turn = (index / samples) * Math.PI * 2;
    const heading = t.angle + turn;
    const spot = __tfaiPreviewTurret(e, t, heading);
    const raw = __tfaiTurretSpotScore(e, t, spot);
    if (!Number.isFinite(raw)) continue;
    const total = raw - Math.abs(__tfaiAngleDelta(heading, t.angle)) * 1.7;
    if (!best || total > best.total) {
      best = { heading, spot, raw, total };
    }
  }
  return best;
}

function __tfaiTurret(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "turret") {
    return __tfaiDone(e, t, "turret", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const profile = __tfaiProfile(t);
  const currentSpot = __tfaiPreviewTurret(e, t, t.angle);
  const currentRaw = __tfaiTurretSpotScore(e, t, currentSpot);
  const ready = __tfaiReady(t);
  const danger = He(e, t);
  if (
    ready &&
    currentSpot &&
    (currentRaw >= 18 || (currentRaw >= -3 && base.fire && danger))
  ) {
    return __tfaiDone(e, t, "turret", "place", "corner-and-coverage", base, {
      fire: true,
    });
  }
  const choice = __tfaiChooseTurretHeading(e, t);
  if (
    profile.turretReposition &&
    choice &&
    !danger &&
    choice.raw > Math.max(currentRaw + 4, 5) &&
    Math.abs(__tfaiAngleDelta(choice.heading, t.angle)) > 0.16
  ) {
    return __tfaiDone(e, t, "turret", "reposition", "search-cover", base, {
      throttle: 0,
      steer: __tfaiSteer(t, choice.heading),
      fire: false,
    });
  }
  return __tfaiDone(
    e,
    t,
    "turret",
    danger ? "dodge" : "hold",
    currentSpot ? "wait-for-cover" : "no-free-spot",
    base,
    { fire: false },
  );
}

/* ── 火池 ─────────────────────────────────────────────────────────── */

function __tfaiIntercept(origin, target, projectileSpeed, fallbackTime = 0) {
  let time = fallbackTime;
  let x = target.x;
  let y = target.y;
  for (let index = 0; index < 4; index += 1) {
    x = target.x + Math.cos(target.angle) * target.speed * time;
    y = target.y + Math.sin(target.angle) * target.speed * time;
    time = Math.min(1.62, Math.hypot(x - origin.x, y - origin.y) / projectileSpeed);
  }
  x = target.x + Math.cos(target.angle) * target.speed * time;
  y = target.y + Math.sin(target.angle) * target.speed * time;
  return { x, y, time };
}

function __tfaiFirePool(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || plan.mode !== "firePool") {
    return __tfaiDone(e, t, "firePool", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const profile = __tfaiProfile(t);
  const enemies = __tfaiVisibleHostiles(e, t);
  if (!enemies.length) {
    return __tfaiDone(e, t, "firePool", "hold", "no-visible-target", base, {
      fire: false,
    });
  }
  let target = null;
  let targetAngle = 0;
  let targetDistance = Infinity;
  let bestScore = -Infinity;
  for (const enemy of enemies) {
    const lead = profile.leadTargets
      ? __tfaiIntercept(t, enemy, it.firePool.speed, 0.2)
      : { x: enemy.x, y: enemy.y, time: 0 };
    const angle = Math.atan2(lead.y - t.y, lead.x - t.x);
    const ux = Math.cos(angle);
    const uy = Math.sin(angle);
    let cluster = 0;
    for (const other of enemies) {
      const ox = other.x - t.x;
      const oy = other.y - t.y;
      const along = ox * ux + oy * uy;
      const across = Math.abs(ox * uy - oy * ux);
      if (along > 0 && along < 680 && across < 46) cluster += 1;
    }
    const distance = Math.hypot(lead.x - t.x, lead.y - t.y);
    const facing = Math.abs(__tfaiAngleDelta(angle, t.angle));
    const score =
      cluster * 21 +
      Math.min(16, enemy.shield * 7) -
      distance * 0.012 -
      facing * 7;
    if (score > bestScore) {
      bestScore = score;
      target = enemy;
      targetAngle = angle;
      targetDistance = distance;
    }
  }
  if (!target) {
    return __tfaiDone(e, t, "firePool", "hold", "no-target", base, {
      fire: false,
    });
  }
  const ready = __tfaiReady(t);
  const tolerance = Math.atan2(18, Math.max(34, targetDistance)) + 0.025;
  if (He(e, t)) {
    const after = __tfaiAfterSteer(t, base.steer, targetAngle);
    return __tfaiDone(e, t, "firePool", "dodge", "incoming-fire", base, {
      fire: ready && after <= tolerance,
    });
  }
  const steer = __tfaiSteer(t, targetAngle);
  const after = __tfaiAfterSteer(t, steer, targetAngle);
  return __tfaiDone(
    e,
    t,
    "firePool",
    after <= tolerance ? "cast" : "aim",
    after <= tolerance ? "line-them-up" : "lead-target",
    base,
    {
      throttle: after <= tolerance ? 0 : 0.08,
      steer,
      fire: ready && after <= tolerance,
    },
  );
}

/* ── 真伤弹 ───────────────────────────────────────────────────────── */

function __tfaiTrueDamage(e, t, base) {
  const plan = __tfaiActivePlan(t);
  if (!plan || (plan.mode !== "trueDamage" && plan.mode !== "upgradeTurret")) {
    return __tfaiDone(e, t, "trueDamage", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const enemies = __tfaiVisibleHostiles(e, t);
  const nearestEnemy = enemies.reduce(
    (best, enemy) => {
      const distance = Math.hypot(enemy.x - t.x, enemy.y - t.y);
      return distance < best ? distance : best;
    },
    Infinity,
  );
  const upgrade = __tfaiUpgradeCandidate(e, t, "trueDamage");

  if (
    plan.mode === "upgradeTurret" &&
    upgrade &&
    nearestEnemy > 105 &&
    !He(e, t)
  ) {
    const turret = upgrade.turret;
    const turretDistance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const clear = !enemies.some(
      (enemy) =>
        Math.hypot(enemy.x - turret.x, enemy.y - turret.y) < 110 ||
        (Math.hypot(enemy.x - t.x, enemy.y - t.y) < turretDistance + 36 &&
          Ne(
            enemy.x,
            enemy.y,
            t.x,
            t.y,
            turret.x,
            turret.y,
            tt(enemy) + 9,
          )),
    );
    if (clear) {
      const desired = Math.atan2(turret.y - t.y, turret.x - t.x);
      const steer = __tfaiSteer(t, desired);
      const after = __tfaiAfterSteer(t, steer, desired);
      const tolerance = Math.atan2(lt + 2, Math.max(28, upgrade.distance)) * 0.92;
      const ready = __tfaiReady(t);
      return __tfaiDone(
        e,
        t,
        "trueDamage",
        ready && after <= tolerance ? "upgrade" : "aim-upgrade",
        ready && after <= tolerance ? "empower-turret" : "line-up-turret",
        base,
        {
          throttle: after <= tolerance ? 0 : 0.08,
          steer,
          fire: ready && after <= tolerance,
        },
      );
    }
  }

  let best = null;
  let bestScore = -Infinity;
  for (const enemy of enemies) {
    if (!pt(e.maze, t.x, t.y, enemy.x, enemy.y)) continue;
    const initial = Math.hypot(enemy.x - t.x, enemy.y - t.y) / it.trueDamage.speed;
    const aim = __tfaiIntercept(t, enemy, it.trueDamage.speed, initial);
    const distance = Math.hypot(aim.x - t.x, aim.y - t.y);
    const facing = Math.abs(
      __tfaiAngleDelta(Math.atan2(aim.y - t.y, aim.x - t.x), t.angle),
    );
    const score =
      58 +
      Math.min(45, Math.max(0, enemy.shield) * 23) +
      (enemy.weapon !== "shell" ? 9 : 0) -
      distance * 0.018 -
      facing * 2;
    if (score > bestScore) {
      bestScore = score;
      best = { x: aim.x, y: aim.y, distance, radius: tt(enemy) };
    }
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (!pt(e.maze, t.x, t.y, turret.x, turret.y)) continue;
    const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const facing = Math.abs(
      __tfaiAngleDelta(Math.atan2(turret.y - t.y, turret.x - t.x), t.angle),
    );
    const score =
      93 +
      (turret.weapon !== "shell" ? 38 : 0) -
      distance * 0.025 -
      facing * 2;
    if (score > bestScore) {
      bestScore = score;
      best = {
        x: turret.x,
        y: turret.y,
        distance,
        radius: lt,
      };
    }
  }
  if (!best) {
    return __tfaiDone(e, t, "trueDamage", "hold", "no-clear-shot", base, {
      fire: false,
    });
  }
  const angle = Math.atan2(best.y - t.y, best.x - t.x);
  const ready = __tfaiReady(t);
  const tolerance = Math.atan2(best.radius + 2.5, Math.max(24, best.distance)) * 0.92;
  if (He(e, t)) {
    const after = __tfaiAfterSteer(t, base.steer, angle);
    return __tfaiDone(e, t, "trueDamage", "dodge", "incoming-fire", base, {
      fire: ready && after <= tolerance,
    });
  }
  const steer = __tfaiSteer(t, angle);
  const after = __tfaiAfterSteer(t, steer, angle);
  return __tfaiDone(
    e,
    t,
    "trueDamage",
    after <= tolerance ? "shoot" : "aim",
    after <= tolerance ? "priority-target" : "track-target",
    base,
    {
      throttle: after <= tolerance ? 0.05 : 0.12,
      steer,
      fire: ready && after <= tolerance,
    },
  );
}

/* ── 高层局势判断：规则 / 评分 / 有限推演 ─────────────────────────── */

function __tfaiProfile(t) {
  return __tfaiProfiles[t.aiKind] ?? __tfaiProfiles.strengthened;
}

function __tfaiActivePlan(t) {
  return __tfaiPlans.get(t)?.plan ?? null;
}

function __tfaiResourceHead(t) {
  return t.utilityQueue[0] ?? (ve(t.weapon) ? t.weapon : null);
}

function __tfaiNearestHostile(e, t) {
  let best = null;
  let distance = Infinity;
  for (const enemy of __tfaiVisibleHostiles(e, t)) {
    const candidate = Math.hypot(enemy.x - t.x, enemy.y - t.y);
    if (candidate < distance) {
      distance = candidate;
      best = enemy;
    }
  }
  return best ? { enemy: best, distance } : null;
}

function __tfaiEnemyAimingAt(enemy, target) {
  if (!enemy || !target || Math.abs(enemy.speed) < 8) return false;
  const facing = Math.abs(
    __tfaiAngleDelta(
      enemy.angle,
      Math.atan2(target.y - enemy.y, target.x - enemy.x),
    ),
  );
  return facing < 0.62;
}

function __tfaiPlanSignature(e, t) {
  const turrets = __tfaiOwnTurrets(e, t)
    .map((turret) => `${turret.id}:${turret.weapon}`)
    .sort()
    .join(",");
  const enemies = __tfaiVisibleHostiles(e, t)
    .map((enemy) => `${enemy.slot}:${enemy.frozen > 0.12 ? 1 : 0}`)
    .sort()
    .join(",");
  return [
    t.weapon,
    t.ammo,
    t.utilityQueue[0] ?? "",
    t.utilityQueue.length,
    t.shield,
    turrets,
    enemies,
  ].join("|");
}

function __tfaiPlanValid(e, t, plan) {
  if (!plan) return false;
  if (plan.sourceKind && __tfaiResourceHead(t) !== plan.sourceKind) return false;
  if (
    plan.mode === "loot" &&
    !e.crates.some(
      (crate) => crate.id === plan.crateId && !crate.taken && crate.fall <= 0,
    )
  ) {
    return false;
  }
  if (plan.targetSlot !== undefined && plan.targetSlot >= 0) {
    const target = e.tanks[plan.targetSlot];
    if (!target?.alive || target.cloak > 0) return false;
  }
  if (plan.targetTurretId !== undefined) {
    const turret = e.turrets.find(
      (candidate) => candidate.id === plan.targetTurretId && !candidate.dead,
    );
    if (!turret || turret.weapon === plan.sourceKind) return false;
  }
  if (plan.wall && !Pe(e.maze, plan.wall)) return false;
  return true;
}

function __tfaiLootOpportunity(e, t) {
  let best = null;
  let bestScore = -Infinity;
  for (const crate of e.crates) {
    if (crate.taken || crate.fall > 0) continue;
    if (crate.weapon === "shield" && t.shield >= 5) continue;
    const currentWeight = Ja[t.weapon] ?? 0;
    const crateWeight = Ja[crate.weapon] ?? 2;
    if (
      crate.weapon !== "shield" &&
      crateWeight < currentWeight &&
      t.utilityQueue.length === 0
    ) {
      continue;
    }
    const distance = Math.hypot(crate.x - t.x, crate.y - t.y);
    const ownSpeed = Math.max(70, Math.abs(t.speed) + 95);
    let enemyDistance = Infinity;
    for (const enemy of __tfaiHostiles(e, t)) {
      enemyDistance = Math.min(
        enemyDistance,
        Math.hypot(enemy.x - crate.x, enemy.y - crate.y),
      );
    }
    const advantage = enemyDistance - distance;
    let score =
      35 +
      crateWeight * 2.25 -
      distance * 0.075 +
      Math.min(18, Math.max(-18, advantage * 0.18));
    if (crate.weapon === "shield") score += 14;
    if (t.weapon === "shell") score += 10;
    if (t.utilityQueue.length > 0) score += 4;
    if (pt(e.maze, t.x, t.y, crate.x, crate.y)) score += 5;
    if (advantage < -34) score -= 18;
    const favorable =
      (crate.weapon === "shield" || crateWeight >= currentWeight || t.weapon === "shell") &&
      (advantage > -18 || crate.weapon === "shield") &&
      distance < 520;
    if (score > bestScore) {
      bestScore = score;
      best = {
        mode: "loot",
        score,
        priority: favorable ? 80 : 8,
        reason: `crate-${crate.weapon}`,
        crateId: crate.id,
        x: crate.x,
        y: crate.y,
        distance,
        favorable,
        eta: distance / ownSpeed,
      };
    }
  }
  return best;
}

function __tfaiCollectOpportunities(e, t) {
  const profile = __tfaiProfile(t);
  const opportunities = [];
  const visible = __tfaiVisibleHostiles(e, t);
  const nearestInfo = __tfaiNearestHostile(e, t);
  const nearestDistance = nearestInfo?.distance ?? Infinity;
  const danger = He(e, t);
  const aimedThreat = visible.some((enemy) => __tfaiEnemyAimingAt(enemy, t));
  const resource = __tfaiResourceHead(t);

  if (
    danger ||
    (nearestDistance < 105 && t.shield <= 0 && aimedThreat)
  ) {
    opportunities.push({
      mode: "survive",
      score: 112 + (danger ? 18 : 0) - Math.min(22, nearestDistance * 0.08),
      priority: 100,
      reason: danger ? "incoming-fire" : "close-aimed-threat",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  const frozen = visible
    .filter((enemy) => enemy.frozen > 0.12 && Math.hypot(enemy.x - t.x, enemy.y - t.y) < 430)
    .sort(
      (a, b) =>
        Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
    )[0];
  if (frozen && resource !== "fortify") {
    opportunities.push({
      mode: "finish",
      score: 93 + Math.min(12, frozen.frozen * 8) - Math.hypot(frozen.x - t.x, frozen.y - t.y) * 0.018,
      priority: 94,
      reason: "frozen-window",
      targetSlot: frozen.slot,
    });
  }

  const upgradeAction =
    resource &&
    (__tfaiUtilitySet.has(resource) ||
      __tfaiSupportUpgradeSet.has(resource) ||
      resource === "trueDamage")
      ? resource
      : null;
  if (upgradeAction && upgradeAction !== "fortify") {
    const candidate = __tfaiUpgradeCandidate(e, t, upgradeAction);
    if (
      candidate &&
      candidate.distance <= profile.upgradeReach + 1 &&
      !(upgradeAction === "trueDamage" && nearestDistance <= 105)
    ) {
      const unsafe = danger || nearestDistance < (profile.name === "strengthened" ? 120 : 105);
      const overlapBonus = candidate.distance <= candidate.overlap ? 11 : 0;
      const supportBonus = candidate.turret.weapon === "shell" ? 0 : 7;
      opportunities.push({
        mode: "upgradeTurret",
        score:
          76 +
          overlapBonus +
          supportBonus -
          candidate.distance * 0.045 -
          (unsafe ? 34 : 0),
        priority: unsafe ? 38 : 91,
        reason: `${upgradeAction}-to-turret`,
        targetTurretId: candidate.turret.id,
        sourceKind: upgradeAction,
        targetSlot: -1,
        distance: candidate.distance,
        unsafe,
      });
    }
  }

  if (resource === "demolition" || resource === "electricArc") {
    const threshold = resource === "electricArc" ? 58 : 62;
    const actual = Sa(e, t, resource);
    let wallCandidate = null;
    if (actual.valid && actual.wall) {
      const value = __tfaiWallValue(e, t, actual.wall, resource);
      if (Number.isFinite(value) && value >= threshold) {
        wallCandidate = {
          wall: actual.wall,
          value,
          distance: 0,
          direct: true,
        };
      }
    }
    if (!wallCandidate && profile.wallReach > 0) {
      const wall = __tfaiBestWallMove(e, t, resource, profile.wallReach);
      if (wall) {
        const geom = __tfaiWallGeometry(e, wall);
        const point = __tfaiApproachPoint(e, t, geom);
        const value = __tfaiWallValue(e, t, wall, resource);
        if (point && Number.isFinite(value)) {
          wallCandidate = {
            wall,
            value,
            distance: Math.hypot(point.x - t.x, point.y - t.y),
            direct: false,
          };
        }
      }
    }
    if (wallCandidate) {
      const terrainScore =
        43 +
        wallCandidate.value * 0.32 -
        wallCandidate.distance * 0.065 +
        (wallCandidate.direct ? 12 : 0) -
        (danger ? 30 : 0);
      opportunities.push({
        mode: resource,
        score: terrainScore,
        priority: wallCandidate.direct ? 88 : 82,
        reason: wallCandidate.direct ? "wall-already-open" : "seek-valuable-wall",
        wall: wallCandidate.wall,
        sourceKind: resource,
        targetSlot: -1,
        distance: wallCandidate.distance,
        terrainValue: wallCandidate.value,
      });
    }
  }

  if (resource === "fortify") {
    const actual = Sa(e, t, "fortify");
    if (actual.valid && actual.wall) {
      const value = __tfaiFortifyValue(e, t, __tfaiWallGeometry(e, actual.wall));
      if (value >= 62) {
        opportunities.push({
          mode: "fortify",
          score: 52 + value * 0.42 + (danger ? 24 : 0),
          priority: danger ? 96 : 86,
          reason: danger ? "emergency-wall" : "cut-line-or-save-turret",
          sourceKind: "fortify",
          targetSlot: -1,
        });
      }
    }
  }

  if (resource === "puppet") {
    opportunities.push({
      mode: "puppet",
      score:
        52 +
        (visible.length ? 9 : 0) +
        (nearestDistance < 430 ? 6 : 0) -
        (danger ? 12 : 0),
      priority: danger ? 72 : 80,
      reason: visible.length ? "screen-the-fight" : "build-forward-pressure",
      sourceKind: "puppet",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  if (
    t.weapon === "turret" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0
  ) {
    const current = __tfaiPreviewTurret(e, t, t.angle);
    const currentScore = __tfaiTurretSpotScore(e, t, current);
    const choice = __tfaiChooseTurretHeading(e, t);
    const shouldConsider =
      currentScore >= 18 ||
      (profile.turretReposition && choice && choice.raw > 5);
    if (shouldConsider) {
      const targetHeading =
        profile.turretReposition && choice && choice.raw > currentScore + 4
          ? choice.heading
          : t.angle;
      const spotScore = Math.max(currentScore, choice?.raw ?? currentScore);
      opportunities.push({
        mode: "turret",
        score: 50 + spotScore * 0.82 - (danger ? 28 : 0),
        priority: currentScore >= 18 ? 84 : 78,
        reason: currentScore >= 18 ? "current-spot-ready" : "move-to-better-cover",
        sourceKind: "turret",
        targetSlot: -1,
        heading: targetHeading,
        spotScore,
      });
    }
  }

  if (
    t.weapon === "firePool" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0 &&
    visible.length > 0
  ) {
    const shield = Math.max(0, ...visible.map((enemy) => enemy.shield));
    opportunities.push({
      mode: "firePool",
      score:
        65 +
        visible.length * 4.5 +
        shield * 2 -
        nearestDistance * 0.022,
      priority: danger ? 70 : 85,
      reason: visible.length > 1 ? "multi-target-lane" : "sweep-corridor",
      sourceKind: "firePool",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  if (
    t.weapon === "trueDamage" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0 &&
    (visible.length > 0 || __tfaiHostileTurrets(e, t).length > 0)
  ) {
    const shield = Math.max(0, ...visible.map((enemy) => enemy.shield));
    const turretCount = __tfaiHostileTurrets(e, t).length;
    opportunities.push({
      mode: "trueDamage",
      score:
        67 +
        Math.min(32, shield * 8) +
        turretCount * 12 -
        nearestDistance * 0.018,
      priority: turretCount > 0 ? 87 : 84,
      reason: turretCount > 0 ? "break-turret-or-shield" : "bypass-shield-pressure",
      sourceKind: "trueDamage",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  if (visible.length > 0) {
    const priorityTarget = pi(e, t) ?? nearestInfo?.enemy ?? visible[0];
    const targetDistance = Math.hypot(priorityTarget.x - t.x, priorityTarget.y - t.y);
    const lowShield = priorityTarget.shield <= 0;
    const outranged =
      t.weapon === "fragment" && targetDistance > 240
        ? true
        : t.weapon === "gatling" && targetDistance > 430;
    if (
      t.shield <= 0 &&
      nearestDistance < 135 &&
      aimedThreat &&
      outranged
    ) {
      opportunities.push({
        mode: "kite",
        score: 68 + (135 - nearestDistance) * 0.14,
        priority: 82,
        reason: "bad-range-without-shield",
        targetSlot: priorityTarget.slot,
        targetDistance,
      });
    }
    opportunities.push({
      mode: "engage",
      score:
        53 +
        (lowShield ? 5 : 0) -
        targetDistance * 0.025 +
        (t.shield > 0 ? 4 : 0) -
        (danger ? 20 : 0),
      priority: danger ? 62 : 68,
      reason: "favorable-fire-window",
      targetSlot: priorityTarget.slot,
      targetDistance,
    });
  }

  const loot = __tfaiLootOpportunity(e, t);
  if (loot) opportunities.push(loot);
  opportunities.push({
    mode: "idle",
    score: 12,
    priority: 0,
    reason: "no-actionable-opportunity",
    targetSlot: -1,
  });
  return opportunities;
}

function __tfaiPickByRules(opportunities) {
  return opportunities
    .slice()
    .sort((a, b) => {
      if (a.priority !== b.priority) return b.priority - a.priority;
      return b.score - a.score;
    })[0];
}

function __tfaiLookaheadValue(e, t, opportunity, all, profile) {
  let value = opportunity.score;
  const sequence = [opportunity.mode];
  const remaining = opportunity.sourceKind ? t.utilityQueue.slice(1) : [];

  if (opportunity.mode === "upgradeTurret" && remaining.length > 0) {
    const followUps = remaining.filter(
      (item) =>
        __tfaiUtilitySet.has(item) ||
        __tfaiSupportUpgradeSet.has(item) ||
        item === "trueDamage",
    );
    value += Math.min(2, followUps.length) * 7.5;
    for (const item of followUps.slice(0, 2)) sequence.push(`upgrade:${item}`);
  }
  if (
    opportunity.mode === "fortify" &&
    remaining[0] === "electricArc" &&
    opportunity.targetSlot !== undefined
  ) {
    value += 10;
    sequence.push("electrify:new-wall");
  }
  if (opportunity.mode === "puppet" && __tfaiOwnTurrets(e, t).length > 0) {
    value += 4;
    sequence.push("support-turret");
  }
  if (
    (opportunity.mode === "firePool" || opportunity.mode === "trueDamage") &&
    opportunity.targetSlot !== undefined
  ) {
    const target = e.tanks[opportunity.targetSlot];
    if (target?.frozen > 0.12 || target?.frosted > 0.3) {
      value += 12;
      sequence.push("hit-slowed-target");
    }
    if (target?.shield > 0 && opportunity.mode === "trueDamage") {
      value += 6;
      sequence.push("strip-shield");
    }
  }

  if (opportunity.mode === "upgradeTurret") {
    const travel = (opportunity.distance ?? 0) / 125 + 0.24;
    let arrival = Infinity;
    for (const enemy of __tfaiVisibleHostiles(e, t)) {
      const distance = Math.hypot(enemy.x - t.x, enemy.y - t.y);
      arrival = Math.min(arrival, Math.max(0, (distance - 92) / 142));
    }
    if (arrival < travel + 0.65) {
      value -= Math.min(22, (travel + 0.65 - arrival) * 24);
      sequence.push("boss-arrives-during-setup");
    }
  }
  if (opportunity.mode === "loot") {
    const horizonAdvantage = opportunity.favorable ? 4 : -8;
    value += horizonAdvantage;
    if (opportunity.eta <= profile.horizon * 0.65) {
      sequence.push("arrive-within-horizon");
    }
  }
  if (
    opportunity.mode === "survive" &&
    t.utilityQueue.some((item) =>
      ["blink", "smoke", "invisibility", "freeze", "sprint"].includes(item),
    )
  ) {
    value += 8;
    sequence.push("spend-escape-card");
  }
  return { ...opportunity, score: value, sequence };
}

function __tfaiChoosePlan(e, t, opportunities, profile) {
  if (profile.method === "rules") {
    const selected = __tfaiPickByRules(opportunities);
    return { ...selected, sequence: [selected.mode], method: "rules" };
  }
  if (profile.method === "utility") {
    const selected = opportunities
      .slice()
      .sort((a, b) => b.score - a.score)[0];
    return { ...selected, sequence: [selected.mode], method: "utility" };
  }
  const ranked = opportunities
    .map((opportunity) =>
      __tfaiLookaheadValue(e, t, opportunity, opportunities, profile),
    )
    .sort((a, b) => b.score - a.score);
  return { ...ranked[0], method: "lookahead" };
}

function __tfaiRecordPlan(e, t, plan, profile, trigger) {
  if (!__tfaiDebugEnabled() || bo.has(e)) return;
  const root = globalThis;
  const debug =
    root.__TANK_FORT_AI_DEBUG__ ??
    (root.__TANK_FORT_AI_DEBUG__ = {
      layer: "tactical-v2",
      states: {},
      actions: {},
      reasons: {},
      shots: {},
      plans: {},
      planModes: {},
      last: null,
    });
  debug.plans ??= {};
  debug.planModes ??= {};
  const key = `${t.aiKind}:${profile.method}`;
  debug.plans[key] = {
    interval: profile.interval,
    horizon: profile.horizon,
    evaluations: (debug.plans[key]?.evaluations ?? 0) + 1,
    lastMode: plan.mode,
    lastScore: Math.round(plan.score * 10) / 10,
    lastSequence: plan.sequence,
    lastTrigger: trigger,
  };
  const modeKey = `${t.aiKind}:${plan.mode}`;
  debug.planModes[modeKey] = (debug.planModes[modeKey] ?? 0) + 1;
}

function __tfaiUpdatePlan(e, t) {
  const profile = __tfaiProfile(t);
  const state =
    __tfaiPlans.get(t) ??
    {
      round: -1,
      plan: null,
      score: -Infinity,
      lastAt: -Infinity,
      nextAt: -Infinity,
      signature: "",
    };
  __tfaiPlans.set(t, state);
  const now = e.time;
  const signature = __tfaiPlanSignature(e, t);
  if (state.round !== e.round) {
    state.round = e.round;
    state.plan = null;
    state.score = -Infinity;
    state.lastAt = -Infinity;
    state.signature = "";
    state.nextAt = now + profile.interval;
  }
  const emergency = He(e, t) || signature !== state.signature;
  const periodic = now >= state.nextAt;
  const sinceLast = now - state.lastAt;
  const early =
    emergency &&
    state.plan &&
    sinceLast >= profile.emergencyGap &&
    (now >= state.nextAt || !__tfaiPlanValid(e, t, state.plan) || He(e, t) || signature !== state.signature);
  if (state.plan && now < state.nextAt && !early) return state.plan;

  const opportunities = __tfaiCollectOpportunities(e, t);
  let next = __tfaiChoosePlan(e, t, opportunities, profile);
  const trigger = !state.plan ? "initial" : emergency ? "event" : "timer";
  if (
    state.plan &&
    __tfaiPlanValid(e, t, state.plan) &&
    profile.switchMargin > 0 &&
    next.mode !== state.plan.mode &&
    next.score < state.score + profile.switchMargin
  ) {
    next = {
      ...state.plan,
      score: Math.max(next.score, state.score - 1),
      carriedOver: true,
      sequence: state.plan.sequence ?? [state.plan.mode],
      method: profile.method,
    };
  }
  next = {
    ...next,
    createdAt: now,
    interval: profile.interval,
    horizon: profile.horizon,
    method: profile.method,
  };
  state.plan = next;
  state.score = next.score;
  state.lastAt = now;
  state.signature = signature;
  const jitter =
    (((Math.abs(t.slot) * 0.173 + Math.abs(e.round) * 0.037) % 1) - 0.5) *
    profile.interval *
    0.08;
  state.nextAt = now + profile.interval + jitter;
  __tfaiRecordPlan(e, t, next, profile, trigger);
  return next;
}

function __tfaiLootMove(e, t, base, plan) {
  if (!plan || plan.mode !== "loot" || He(e, t)) return null;
  if (
    __tfaiVisibleHostiles(e, t).some(
      (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) < 105,
    )
  ) {
    return null;
  }
  const crate = e.crates.find(
    (candidate) =>
      candidate.id === plan.crateId && !candidate.taken && candidate.fall <= 0,
  );
  if (!crate) return null;
  let goal = { x: crate.x, y: crate.y };
  if (!pt(e.maze, t.x, t.y, crate.x, crate.y)) {
    const path = Zo(e, En(e, t.x, t.y), En(e, crate.x, crate.y));
    if (path.length > 1) {
      const next = path[1];
      goal = mt(e.maze, next % e.maze.cols, Math.floor(next / e.maze.cols));
    }
  }
  const desired = Math.atan2(goal.y - t.y, goal.x - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);
  const steer = __tfaiSteer(t, desired);
  return __tfaiDone(e, t, "loot", "move", plan.reason, base, {
    throttle: Math.abs(delta) < 0.95 ? 1 : 0.25,
    steer,
    fire: false,
  });
}

function __tfaiUtility(e, t, base, action) {
  if (action === "puppet") return __tfaiPuppet(e, t, base);
  if (action === "fortify") return __tfaiFortify(e, t, base);
  return __tfaiSiegeUtility(e, t, base, action);
}

function __tfaiApply(e, t, input) {
  if (!input || __tfaiMarked.has(input)) return input;
  __tfaiMarked.add(input);
  if (
    !t ||
    !t.isBot ||
    !t.alive ||
    t.frozen > 0 ||
    !__tfaiVeteran.has(t.aiKind)
  ) {
    return input;
  }
  const utility =
    t.utilityQueue[0] ?? (ve(t.weapon) ? t.weapon : null);
  // 搜索推演会创建大量临时世界；它们复用克隆时的计划，不重复做完整局势扫描。
  const plan = bo.has(e) ? __tfaiActivePlan(t) : __tfaiUpdatePlan(e, t);
  if (!plan) return input;
  if (plan.mode === "loot") {
    const lootMove = __tfaiLootMove(e, t, input, plan);
    if (lootMove) return lootMove;
  }
  if (utility && __tfaiSupportUpgradeSet.has(utility)) {
    const upgraded = __tfaiSupportUpgrade(e, t, input, utility);
    if (upgraded) return upgraded;
  }
  if (utility && __tfaiUtilitySet.has(utility)) {
    return __tfaiUtility(e, t, input, utility);
  }
  if (t.utilityQueue.length === 0 && __tfaiAttackSet.has(t.weapon)) {
    if (t.weapon === "turret") return __tfaiTurret(e, t, input);
    if (t.weapon === "firePool") return __tfaiFirePool(e, t, input);
    return __tfaiTrueDamage(e, t, input);
  }
  return input;
}

/* 测试与诊断钩子；不影响正常对局。 */
const __tfaiInspect = Object.freeze({
  version: "2026.12.15-ai-strategy-3",
  applies: (tank) => __tfaiVeteran.has(tank?.aiKind),
  apply: __tfaiApply,
  previewTurret: __tfaiPreviewTurret,
  turretScore: __tfaiTurretSpotScore,
  wallValue: __tfaiWallValue,
  supportUpgrade: __tfaiSupportUpgrade,
  updatePlan: __tfaiUpdatePlan,
  activePlan: __tfaiActivePlan,
  profiles: __tfaiProfiles,
  debugEnabled: __tfaiDebugEnabled,
});

export { __tfaiInspect as __tankFortAI };
