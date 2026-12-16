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
const __tfaiHazardState = new WeakMap();
const __tfaiSiegeState = new WeakMap();
const __tfaiMoveState = new WeakMap();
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
const __tfaiSiegeWeapons = new Set([
  "shell", "fragment", "gatling", "laser", "sray", "split",
  "ricochet", "nuke", "trueDamage", "firePool",
]);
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
    hazardHorizon: 0.45,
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
    hazardHorizon: 0.65,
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
    hazardHorizon: 0.85,
  },
});
const __tfaiCratePriority = Object.freeze({
  shield: 25,
  turret: 28,
  puppet: 25,
  freeze: 22,
  electricArc: 21,
  trueDamage: 21,
  firePool: 19,
  demolition: 18,
  frost: 16,
  invisibility: 16,
  smoke: 15,
  sprint: 14,
  blink: 14,
  nuke: 17,
  ricochet: 17,
  laser: 17,
  sray: 18,
  homing: 15,
  split: 15,
  gatling: 14,
  fragment: 13,
  mine: 13,
  expansion: 13,
  collapse: 12,
  fortify: 12,
  remoteMissile: 12,
});
const __tfaiGunUpgradeSet = new Set([
  "fragment",
  "gatling",
  "homing",
  "split",
  "nuke",
  "ricochet",
  "laser",
  "sray",
  "trueDamage",
]);
const __tfaiGrowthTurretActions = new Set([
  "puppet",
  "smoke",
  "invisibility",
  "sprint",
]);
const __tfaiCombatTurretActions = new Set([
  "freeze",
  "frost",
  "trueDamage",
  "electricArc",
  "demolition",
  "fragment",
  "gatling",
  "homing",
  "split",
  "nuke",
  "ricochet",
  "laser",
  "sray",
]);

function __tfaiClamp(value, low, high) {
  return Math.max(low, Math.min(high, value));
}

function __tfaiHoldingTurret(t) {
  return t.weapon === "turret" && (t.ammo ?? 0) > 0;
}

function __tfaiCratePreservesTurret(weapon) {
  // 游戏拾取规则：护盾直接加层；实用武器进入独立队列；只有主武器箱会覆盖
  // tank.weapon。因此携带炮台时只有“会覆盖主武器”的箱子是禁区。
  return weapon === "shield" || ve(weapon);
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

/* ── 新版场地武器与炮台范围威胁 ───────────────────────────────────── */

function __tfaiOwnedBy(e, t, owner) {
  return owner === t.slot || G(e, owner, t.slot);
}

function __tfaiCollectHazards(e, t) {
  const pools = (e.firePools ?? []).filter(
    (pool) => !pool.dead && !__tfaiOwnedBy(e, t, pool.owner),
  );
  const arcs = [];
  for (const arc of e.electricArcs ?? []) {
    if (arc.dead || __tfaiOwnedBy(e, t, arc.owner)) continue;
    for (const wall of arc.walls ?? []) {
      arcs.push(__tfaiWallGeometry(e, wall));
    }
  }
  const auras = [];
  const lasers = [];
  const armedFirePools = [];
  for (const enemy of e.tanks) {
    if (!enemy.alive || enemy.slot === t.slot || !be(e, t, enemy)) continue;
    if (__tfaiResourceHead(enemy) !== "firePool") continue;
    armedFirePools.push({
      x: enemy.x,
      y: enemy.y,
      owner: enemy.slot,
    });
  }
  for (const turret of __tfaiHostileTurrets(e, t)) {
    if (turret.weapon === "freeze" || turret.weapon === "frost") {
      const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
      auras.push({
        x: turret.x,
        y: turret.y,
        radius: Xc(e.maze, age, e.turretRangeGrowthRate) * 0.96,
        weapon: turret.weapon,
      });
    } else if (turret.weapon === "laser" && (turret.laserCharge > 0 || turret.cool > 0.9)) {
      lasers.push(turret);
    }
  }
  return { pools, arcs, auras, lasers, armedFirePools };
}

function __tfaiHazardsPresent(hazards) {
  return (
    hazards.pools.length > 0 ||
    hazards.arcs.length > 0 ||
    hazards.auras.length > 0 ||
    hazards.lasers.length > 0 ||
    hazards.armedFirePools.length > 0
  );
}

function __tfaiHazardRiskAt(e, t, hazards, x, y, time) {
  let risk = 0;
  const tankRadius = tt(t);
  for (const pool of hazards.pools) {
    const px = pool.x + (pool.vx ?? 0) * time;
    const py = pool.y + (pool.vy ?? 0) * time;
    const gap =
      Math.hypot(x - px, y - py) -
      (pool.radius ?? 20) -
      tankRadius -
      7;
    if (gap <= 0) risk += 900 + (-gap + 1) * 90;
    else if (gap < 30) risk += (30 - gap) * 6;
  }
  for (const geom of hazards.arcs) {
    const gap =
      __tfaiPointWallDistance(x, y, geom) -
      tankRadius -
      It / 2 -
      6;
    if (gap <= 0) risk += 760 + (-gap + 1) * 80;
    else if (gap < 26) risk += (26 - gap) * 5;
  }
  for (const aura of hazards.auras) {
    const gap = Math.hypot(x - aura.x, y - aura.y) - (aura.radius - tankRadius);
    if (gap <= 0) risk += aura.weapon === "freeze" ? 520 : 190;
    else if (gap < 24) risk += (24 - gap) * 2;
  }
  for (const turret of hazards.lasers) {
    if (!pt(e.maze, turret.x, turret.y, x, y)) continue;
    const dx = x - turret.x;
    const dy = y - turret.y;
    const lateral = Math.abs(
      dx * Math.sin(turret.angle) - dy * Math.cos(turret.angle),
    );
    if (lateral <= tankRadius + 10) risk += 620 * (turret.laserCharge > 0 ? 1 : 0.55);
  }
  for (const enemy of hazards.armedFirePools) {
    // 对手手里的火池和已经落地的火池是两种威胁。这里约束的是“还没交”的牌：
    // 进入爆发半径后，第一跳可能在来不及开出掩体前命中；邻接缓冲区用于让车体
    // 提前转向并拉开，而不是等火池出现后再从边缘往外挤。
    const poolRadius = Number.isFinite(Er) ? Er : 78;
    const moveSpeed = Number.isFinite(ds) ? ds : 90;
    const cooldown = Number.isFinite(Pr) ? Pr : 2;
    const burstRadius = poolRadius + tankRadius + 20;
    const buffer = Math.max(38, moveSpeed * Math.min(0.62, cooldown * 0.31));
    const distance = Math.hypot(x - enemy.x, y - enemy.y);
    const gap = distance - burstRadius;
    if (gap <= 0) {
      risk += 760 + (-gap + 1) * 34;
    } else if (gap < buffer) {
      risk += (buffer - gap) * (roleRushGuard(t) ? 5.4 : 8.2);
    }
  }
  return risk;
}

function roleRushGuard(t) {
  return (t.shield ?? 0) >= 2 && (t.weapon === "firePool" || t.weapon === "gatling");
}

function __tfaiCurrentHazardRisk(e, t) {
  const hazards = __tfaiCollectHazards(e, t);
  if (!__tfaiHazardsPresent(hazards)) return 0;
  return __tfaiHazardRiskAt(e, t, hazards, t.x, t.y, 0);
}

function __tfaiHazardDodge(e, t, input, profile) {
  const hazards = __tfaiCollectHazards(e, t);
  if (!__tfaiHazardsPresent(hazards)) return null;
  const hazardState =
    __tfaiHazardState.get(t) ?? { steer: 0, throttle: 0, until: -1 };
  __tfaiHazardState.set(t, hazardState);
  const ticks = Math.max(18, Math.ceil(profile.hazardHorizon / __tfaiTick));
  const forwardSpeed = 130;
  const reverseSpeed = 90;
  const maze = e.maze;

  function simulate(throttle, steer) {
    let x = t.x;
    let y = t.y;
    let angle = t.angle;
    let risk = 0;
    let closest = Infinity;
    for (let index = 1; index <= ticks; index += 1) {
      angle += steer * __tfaiTurn * __tfaiTick;
      const speed = throttle > 0 ? forwardSpeed * throttle : reverseSpeed * throttle;
      const nx = x + Math.cos(angle) * speed * __tfaiTick;
      const ny = y + Math.sin(angle) * speed * __tfaiTick;
      if (!B(maze, nx, y, U)) x = nx;
      if (!B(maze, x, ny, U)) y = ny;
      const stepRisk = __tfaiHazardRiskAt(
        e,
        t,
        hazards,
        x,
        y,
        index * __tfaiTick,
      );
      risk += stepRisk;
      closest = Math.min(closest, stepRisk);
      if (risk > 5000) break;
    }
    return { risk, closest, throttle, steer };
  }

  const baseline = simulate(input.throttle ?? 0, input.steer ?? 0);
  if (baseline.risk <= 0) {
    if (e.time >= hazardState.until) {
      hazardState.steer = 0;
      hazardState.throttle = 0;
    }
    return null;
  }
  const candidates = [{ throttle: input.throttle ?? 0, steer: input.steer ?? 0, bias: 0 }];
  for (const throttle of [0, 1, -1]) {
    candidates.push({ throttle, steer: 0, bias: 3 });
    for (const desired of [
      t.angle - 1.25,
      t.angle + 1.25,
      t.angle - 0.65,
      t.angle + 0.65,
      t.angle + Math.PI,
      t.angle + 1.75,
      t.angle - 1.75,
    ]) {
      candidates.push({
        throttle,
        steer: __tfaiSteer(t, desired),
        bias: 9,
      });
    }
  }
  let best = baseline;
  let bestScore = baseline.risk;
  for (const candidate of candidates) {
    const result = simulate(candidate.throttle, candidate.steer);
    const continuity =
      e.time < hazardState.until &&
      Math.sign(candidate.steer) === Math.sign(hazardState.steer) &&
      Math.sign(candidate.throttle) === Math.sign(hazardState.throttle)
        ? -18
        : 0;
    const score = result.risk + candidate.bias + continuity;
    if (score < bestScore) {
      bestScore = score;
      best = { ...result, bias: candidate.bias };
    }
  }
  if (bestScore >= baseline.risk - 1) return null;
  hazardState.steer = best.steer;
  hazardState.throttle = best.throttle;
  hazardState.until = e.time + 0.38;
  return {
    throttle: best.throttle,
    steer: best.steer,
    fire: false,
  };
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

/*
 * 墙体编辑类技能只认“垂直于墙面、紧邻墙段的合法施工格”，并且射线第一堵墙
 * 必须正好是目标。单纯朝墙心开车会在斜角或隔壁格被墙挡住，点击解析到另一段
 * 墙，于是一直空点。这里枚举墙两侧的邻格并用游戏自己的 Sa() 逐格验证：
 * 站在该格中心、正对墙段时，实际点击结果必须 valid 且 wall 完全一致。
 */
function __tfaiWallStances(e, t, wall, action) {
  if (!wall || !Qn(e.maze, wall)) return [];
  const geom = __tfaiWallGeometry(e, wall);
  const cells = [];
  if (wall.orientation === 0) {
    cells.push(
      { col: wall.x - 1, row: wall.y, side: -1 },
      { col: wall.x, row: wall.y, side: 1 },
    );
  } else {
    cells.push(
      { col: wall.x, row: wall.y - 1, side: -1 },
      { col: wall.x, row: wall.y, side: 1 },
    );
  }
  const stances = [];
  for (const cell of cells) {
    if (
      cell.col < 0 ||
      cell.row < 0 ||
      cell.col >= e.maze.cols ||
      cell.row >= e.maze.rows
    ) {
      continue;
    }
    const point = mt(e.maze, cell.col, cell.row);
    if (B(e.maze, point.x, point.y, tt(t) + 1)) continue;
    const angle = Math.atan2(geom.cy - point.y, geom.cx - point.x);
    const preview = { ...t, x: point.x, y: point.y, angle };
    const resolved = Sa(e, preview, action);
    if (!resolved.valid || !resolved.wall || !__tfaiSameWall(resolved.wall, wall)) {
      continue;
    }
    stances.push({
      point,
      cell: En(e, point.x, point.y),
      angle,
      side: cell.side,
    });
  }
  return stances;
}

function __tfaiBestWallStance(e, t, wall, action) {
  const stances = __tfaiWallStances(e, t, wall, action);
  if (!stances.length) return null;
  const hazards = __tfaiCollectHazards(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t).map((turret) => ({
    turret,
    range: __tfaiTurretRange(e, turret),
  }));
  let best = null;
  let bestScore = -Infinity;
  for (const stance of stances) {
    const travel = Math.hypot(stance.point.x - t.x, stance.point.y - t.y);
    let risk = 0;
    if (__tfaiHazardsPresent(hazards)) {
      risk += Math.min(80, __tfaiHazardRiskAt(e, t, hazards, stance.point.x, stance.point.y, 0) * 0.09);
    }
    for (const { turret, range } of hostileTurrets) {
      const distance = Math.hypot(stance.point.x - turret.x, stance.point.y - turret.y);
      if (distance < range + 16) risk += 40 + (range + 16 - distance) * 0.2;
    }
    for (const enemy of __tfaiHostiles(e, t)) {
      const distance = Math.hypot(stance.point.x - enemy.x, stance.point.y - enemy.y);
      if (distance < tt(enemy) + U + 6) risk += 180;
      else if (distance < 115) risk += (115 - distance) * 0.5;
    }
    const facing = Math.abs(__tfaiAngleDelta(stance.angle, t.angle));
    const score = -travel * 0.2 - facing * 2.2 - risk;
    if (score > bestScore) {
      bestScore = score;
      best = { ...stance, travel, facing, risk, score };
    }
  }
  return best;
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

function __tfaiApproachWallStance(e, t, base, wall, stance, action, reason) {
  if (!wall || !stance) return null;
  const distance = Math.hypot(stance.point.x - t.x, stance.point.y - t.y);
  if (distance > 10) {
    return __tfaiMoveAlongPath(
      e,
      t,
      base,
      stance.point,
      action,
      reason,
    );
  }
  const geom = __tfaiWallGeometry(e, wall);
  const desired = Math.atan2(geom.cy - t.y, geom.cx - t.x);
  return __tfaiDone(e, t, action, "align-wall", "face-target-wall-perpendicularly", base, {
    throttle: 0,
    steer: __tfaiSteer(t, desired),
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
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length < 1 || exits.length > 2) continue;
    const col = cell % e.maze.cols;
    const row = Math.floor(cell / e.maze.cols);
    for (const neighbor of exits) {
      const ncol = neighbor % e.maze.cols;
      const nrow = Math.floor(neighbor / e.maze.cols);
      const edge =
        ncol === col + 1
          ? { orientation: 0, x: col + 1, y: row }
          : ncol === col - 1
            ? { orientation: 0, x: col, y: row }
            : nrow === row + 1
              ? { orientation: 1, x: col, y: row + 1 }
              : { orientation: 1, x: col, y: row };
      if (__tfaiSameWall(edge, wall)) value -= exits.length === 1 ? 110 : 74;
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
    const stance = __tfaiBestWallStance(e, t, wall, action);
    if (!stance || stance.travel > maxDistance) continue;
    const score =
      value * 0.72 +
      stance.score -
      stance.travel * 0.15 -
      stance.risk;
    if (score > bestScore) {
      bestScore = score;
      best = {
        wall,
        stance,
        value,
        distance: stance.travel,
        score,
      };
    }
  }
  return best;
}

/* ── 升级己方炮台 ─────────────────────────────────────────────────── */

function __tfaiUpgradeCandidate(e, t, action) {
  let best = null;
  let bestScore = -Infinity;
  const overlap = tt(t) + lt + 0.75;
  const profile = __tfaiProfile(t);
  const state = __tfaiAssessGameState(e, t);
  for (const turret of __tfaiOwnTurrets(e, t)) {
    if (turret.weapon === action) continue;
    const distance = Math.hypot(turret.x - t.x, turret.y - t.y);
    const role = __tfaiTurretActionRole(action);
    const roleScore = __tfaiTurretRoleScore(e, t, turret, action, state);
    // 升级是一个“回防并强化已有资产”的任务，不再要求炮台恰好落在技能射程里。
    // 射界暂时被墙挡住并不代表不可达；移动层会绕路。这里只比较用途匹配与奔赴成本。
    const score =
      roleScore +
      (distance <= profile.upgradeReach ? 8 : 0) -
      distance * 0.045 -
      (turret.weapon === "shell" ? 0 : 2);
    if (score > bestScore) {
      bestScore = score;
      best = { turret, distance, score, role };
    }
  }
  return best
    ? {
        turret: best.turret,
        distance: best.distance,
        overlap,
        score: best.score,
        role: best.role,
      }
    : null;
}

function __tfaiTurretActionRole(action) {
  if (__tfaiGrowthTurretActions.has(action) || action === "puppet") {
    return "growth";
  }
  if (
    __tfaiCombatTurretActions.has(action) ||
    __tfaiGunUpgradeSet.has(action)
  ) {
    return "combat";
  }
  return null;
}

function __tfaiPreferredTurretRole(e, t, explicit = null) {
  if (explicit === "growth" || explicit === "combat") return explicit;
  const queued = [...t.utilityQueue, t.weapon];
  for (const action of queued) {
    const role = __tfaiTurretActionRole(action);
    if (role) return role;
  }
  const state = __tfaiAssessGameState(e, t);
  return state.posture === "develop" || state.posture === "recover"
    ? "growth"
    : "combat";
}

function __tfaiClearance(e, t, angle, limit = 52) {
  const radius = tt(t);
  for (let distance = 8; distance <= limit; distance += 5) {
    const x = t.x + Math.cos(angle) * distance;
    const y = t.y + Math.sin(angle) * distance;
    if (x <= radius || y <= radius || x >= e.maze.width - radius || y >= e.maze.height - radius) {
      return distance - 5;
    }
    if (B(e.maze, x, y, radius + 0.75)) return distance - 5;
  }
  return limit;
}

function __tfaiRouteContext(e, t) {
  return {
    enemies: __tfaiHostiles(e, t),
    hostileTurrets: __tfaiHostileTurrets(e, t).map((turret) => ({
      turret,
      range: __tfaiTurretRange(e, turret),
    })),
    ownTurrets: __tfaiOwnTurrets(e, t).map((turret) => ({
      turret,
      range: __tfaiTurretRange(e, turret),
    })),
    hazards: __tfaiCollectHazards(e, t),
  };
}

function __tfaiRouteCellRisk(e, t, cell, kind, context) {
  const point = mt(
    e.maze,
    cell % e.maze.cols,
    Math.floor(cell / e.maze.cols),
  );
  let risk = 0;
  for (const enemy of context.enemies) {
    const distance = Math.hypot(point.x - enemy.x, point.y - enemy.y);
    if (distance >= 250) continue;
    const proximity = 1 - distance / 250;
    // 追近对手以交火/投火池是主动目标；其他赶路才应绕开对手的拦截范围。
    const weight = kind === "firePool" ? 0.12 : 1;
    risk += proximity * proximity * 13 * weight;
    if (
      weight > 0.5 &&
      distance < 210 &&
      pt(e.maze, point.x, point.y, enemy.x, enemy.y)
    ) {
      risk += proximity * 4;
    }
  }
  for (const { turret, range } of context.hostileTurrets) {
    const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
    if (distance < range + 18) {
      risk += 12 + ((range + 18 - distance) / Math.max(1, range)) * 18;
    }
  }
  if (__tfaiHazardsPresent(context.hazards)) {
    risk += Math.min(
      42,
      __tfaiHazardRiskAt(e, t, context.hazards, point.x, point.y, 0) * 0.055,
    );
  }
  if (__tfaiHoldingTurret(t)) {
    for (const crate of e.crates) {
      if (
        crate.taken ||
        crate.fall > 0 ||
        crate.weapon === "turret" ||
        __tfaiCratePreservesTurret(crate.weapon)
      ) {
        continue;
      }
      if (Math.hypot(point.x - crate.x, point.y - crate.y) <= tt(t) + yn + 22) {
        // 自动接触拾取会直接覆盖主武器炮台；携带期间把其他箱子当作必须绕开的禁区。
        risk += 240;
      }
    }
  }
  let protectedByOwnZone = false;
  for (const { turret, range } of context.ownTurrets) {
    if (Math.hypot(point.x - turret.x, point.y - turret.y) <= range * 0.92) {
      protectedByOwnZone = true;
      break;
    }
  }
  return { risk, protectedByOwnZone };
}

function __tfaiPlanRoute(e, t, objective, kind) {
  const start = En(e, t.x, t.y);
  const goal = En(e, objective.x, objective.y);
  if (start === goal) return [start];
  const count = e.maze.cols * e.maze.rows;
  if (start < 0 || goal < 0 || start >= count || goal >= count) return [];
  const context = __tfaiRouteContext(e, t);
  const costs = new Float64Array(count);
  costs.fill(Infinity);
  costs[start] = 0;
  const previous = new Int32Array(count);
  previous.fill(-1);
  const visited = new Uint8Array(count);
  for (let iteration = 0; iteration < count; iteration += 1) {
    let current = -1;
    let best = Infinity;
    for (let cell = 0; cell < count; cell += 1) {
      if (!visited[cell] && costs[cell] < best) {
        best = costs[cell];
        current = cell;
      }
    }
    if (current < 0) break;
    if (current === goal) break;
    visited[current] = 1;
    for (const neighbor of Oi(e, current)) {
      if (neighbor < 0 || neighbor >= count || visited[neighbor]) continue;
      const currentColumn = current % e.maze.cols;
      const neighborColumn = neighbor % e.maze.cols;
      // 边界墙缺失的测试场地也不能从最左格穿到上一行最右格。
      if (
        (neighbor === current - 1 && currentColumn === 0) ||
        (neighbor === current + 1 && neighborColumn === 0)
      ) {
        continue;
      }
      const evaluation = __tfaiRouteCellRisk(e, t, neighbor, kind, context);
      // 基础步长为 1；危险、敌炮台覆盖和未交出的火池会增加这条路线的代价。
      // 己方控制区只提供小幅优惠，不能为了绕远路永远不离开基地。
      const step =
        1 +
        evaluation.risk -
        (evaluation.protectedByOwnZone ? 0.08 : 0);
      const candidate = best + Math.max(0.35, step);
      if (candidate < costs[neighbor]) {
        costs[neighbor] = candidate;
        previous[neighbor] = current;
      }
    }
  }
  if (previous[goal] < 0 && goal !== start) return [];
  const route = [];
  for (let cell = goal; cell >= 0; cell = previous[cell]) {
    route.push(cell);
    if (cell === start) break;
  }
  route.reverse();
  return route[0] === start ? route : [];
}

function __tfaiMoveAlongPath(e, t, base, objective, kind, reason) {
  if (!objective || He(e, t)) return null;
  const now = e.time;
  const state = __tfaiMoveState.get(t) ?? {
    key: "",
    route: [],
    replanAt: -1,
    reverseUntil: -1,
    nextEscapeAt: -1,
    driveSince: -1,
    driveX: t.x,
    driveY: t.y,
    nextProgressAt: -1,
  };
  __tfaiMoveState.set(t, state);
  const goalKey = `${kind}:${Math.round(objective.x / 18)}:${Math.round(objective.y / 18)}`;
  if (state.key !== goalKey) {
    state.key = goalKey;
    state.route = [];
    state.replanAt = -1;
    state.reverseUntil = -1;
    state.nextEscapeAt = -1;
    state.driveSince = -1;
    state.nextProgressAt = -1;
  }
  const currentCell = En(e, t.x, t.y);
  if (
    state.replanAt <= now ||
    !state.route.includes(currentCell)
  ) {
    state.route = __tfaiPlanRoute(e, t, objective, kind);
    state.replanAt = now + 0.3;
  }
  let goal = { x: objective.x, y: objective.y };
  if (state.route.length > 1) {
    const index = state.route.indexOf(currentCell);
    const nextCell = state.route[Math.min(state.route.length - 1, Math.max(1, index + 1))];
    goal = mt(
      e.maze,
      nextCell % e.maze.cols,
      Math.floor(nextCell / e.maze.cols),
    );
  } else if (state.route.length === 0 && !pt(e.maze, t.x, t.y, objective.x, objective.y)) {
    return null;
  }
  const desired = Math.atan2(goal.y - t.y, goal.x - t.x);
  const delta = __tfaiAngleDelta(desired, t.angle);

  const front = __tfaiClearance(e, t, t.angle, 54);
  const rear = __tfaiClearance(e, t, t.angle + Math.PI, 42);
  const startRecovery = () => {
    state.nextEscapeAt = now + 0.9;
    state.replanAt = -1;
    state.driveSince = -1;
    state.nextProgressAt = -1;
    if (rear >= 16) {
      state.reverseUntil = now + 0.3;
      return __tfaiDone(e, t, kind, "unstick", "reverse-away-from-wall", base, {
        throttle: -0.9,
        steer: 0,
        fire: false,
      });
    }
    const left = __tfaiClearance(e, t, t.angle - 1.05, 48);
    const right = __tfaiClearance(e, t, t.angle + 1.05, 48);
    const side = left >= right ? -1 : 1;
    return __tfaiDone(e, t, kind, "unstick", "turn-in-place-clear-of-wall", base, {
      throttle: 0,
      steer: side,
      fire: false,
    });
  };

  if (now < state.reverseUntil) {
    return __tfaiDone(e, t, kind, "unstick", "reverse-away-from-wall", base, {
      throttle: -0.9,
      steer: 0,
      fire: false,
    });
  }

  // 大角度差时先在原地转向。带油门硬转会让车头斜着顶住墙角，越转越卡。
  if (Math.abs(delta) > 0.38) {
    state.driveSince = -1;
    state.nextProgressAt = -1;
    return __tfaiDone(e, t, kind, "turn", "rotate-before-advance", base, {
      throttle: 0,
      steer: __tfaiSteer(t, desired),
      fire: false,
    });
  }

  // 路径给的是格子中心，但车体有半径；出口稍窄或车头偏斜时仍可能被墙卡住。
  // 前向探针失败时绝不继续给正油门。
  if (front < 17) {
    if (now >= state.nextEscapeAt) return startRecovery();
    const left = __tfaiClearance(e, t, t.angle - 1.05, 48);
    const right = __tfaiClearance(e, t, t.angle + 1.05, 48);
    return __tfaiDone(e, t, kind, "turn", "wait-for-clear-front", base, {
      throttle: 0,
      steer: left >= right ? -1 : 1,
      fire: false,
    });
  }

  if (state.driveSince < 0) {
    state.driveSince = now;
    state.driveX = t.x;
    state.driveY = t.y;
    state.nextProgressAt = now + 0.28;
  } else if (now >= state.nextProgressAt) {
    const moved = Math.hypot(t.x - state.driveX, t.y - state.driveY);
    if (moved < 1.5 && now >= state.nextEscapeAt) {
      return startRecovery();
    }
    if (moved >= 1.5) {
      state.driveX = t.x;
      state.driveY = t.y;
    }
    state.nextProgressAt = now + 0.24;
  }

  return __tfaiDone(e, t, kind, "move", reason, base, {
    throttle: Math.abs(delta) < 0.16 ? 0.95 : 0.42,
    steer: __tfaiSteer(t, desired),
    fire: false,
  });
}

function __tfaiUpgradeTravel(e, t, base, action, candidate = null) {
  const target = candidate ?? __tfaiUpgradeCandidate(e, t, action);
  if (!target) return null;
  const nearest = __tfaiVisibleHostiles(e, t).reduce(
    (best, enemy) => Math.min(best, Math.hypot(enemy.x - t.x, enemy.y - t.y)),
    Infinity,
  );
  if (nearest < 108) return null;
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    target.turret,
    "upgradeTravel",
    `return-to-${action}-turret`,
  );
}

function __tfaiSegmentEnemyBlocks(tank, turret, enemies, radius) {
  const vx = turret.x - tank.x;
  const vy = turret.y - tank.y;
  const lengthSquared = vx * vx + vy * vy;
  if (lengthSquared < 1e-6) return false;
  return enemies.some((enemy) => {
    const px = enemy.x - tank.x;
    const py = enemy.y - tank.y;
    const along = (px * vx + py * vy) / lengthSquared;
    if (along <= 0.02 || along >= 0.99) return false;
    const closestX = tank.x + vx * along;
    const closestY = tank.y + vy * along;
    return Math.hypot(enemy.x - closestX, enemy.y - closestY) <= radius;
  });
}

/*
 * 散射、加特林、爆裂、核弹、反弹、跟踪、激光、S射线和真伤弹都能直接命中己方
 * 炮台并把它升级。旧逻辑只定义了这个集合，却从未让这些武器对准炮台。
 * 这里只在弹道无墙、且不会先打到敌人的稳定窗口开火；换线前先走到可射击位置。
 */
function __tfaiGunUpgrade(e, t, base, action) {
  const plan = __tfaiActivePlan(t);
  if (
    !plan ||
    plan.mode !== "upgradeTurret" ||
    plan.sourceKind !== action ||
    t.utilityQueue.length > 0 ||
    t.ammo <= 0
  ) {
    return __tfaiDone(e, t, "gunUpgrade", "hold", "not-current-upgrade", base, {
      fire: false,
    });
  }
  const candidate = __tfaiUpgradeCandidate(e, t, action);
  if (!candidate) {
    return __tfaiDone(e, t, "gunUpgrade", "hold", "no-turret", base, {
      fire: false,
    });
  }
  const turret = candidate.turret;
  const dx = turret.x - t.x;
  const dy = turret.y - t.y;
  const distance = Math.hypot(dx, dy);
  const clear =
    pt(e.maze, t.x, t.y, turret.x, turret.y) &&
    !__tfaiSegmentEnemyBlocks(
      t,
      turret,
      __tfaiHostiles(e, t),
      lt + tt(t) + 8,
    );
  if (!clear) {
    return (
      __tfaiUpgradeTravel(e, t, base, action, candidate) ??
      __tfaiDone(e, t, "gunUpgrade", "hold", "blocked-firing-line", base, {
        throttle: 0,
        steer: 0,
        fire: false,
      })
    );
  }
  const desired = Math.atan2(dy, dx);
  const steer = __tfaiSteer(t, desired);
  const after = __tfaiAfterSteer(t, steer, desired);
  const tolerance = Math.min(
    0.16,
    Math.max(0.018, Math.atan2(lt + 4, Math.max(34, distance)) * 0.78),
  );
  const ready = __tfaiReady(t) && (t.ammo ?? 0) > 0;
  return __tfaiDone(
    e,
    t,
    "gunUpgrade",
    ready && after <= tolerance ? "empower" : "aim",
    ready && after <= tolerance ? "feed-weapon-to-turret" : "line-up-own-turret",
    base,
    {
      throttle: 0,
      steer,
      fire: ready && after <= tolerance,
    },
  );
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
    if (
      plan.mode === action &&
      __tfaiReady(t) &&
      value >= threshold &&
      (!plan.wall || __tfaiSameWall(actual.wall, plan.wall))
    ) {
      return __tfaiDone(e, t, action, "cast", "valuable-wall", base, {
        throttle: 0,
        steer: 0,
        fire: true,
      });
    }
  }

  if (He(e, t)) {
    return __tfaiDone(e, t, action, "dodge", "incoming-fire", base, {
      fire: false,
    });
  }

  let wall = plan.mode === action ? plan.wall : null;
  let stance = plan.mode === action && plan.approach
    ? { point: plan.approach, angle: 0 }
    : null;
  if (plan.mode === action && (!wall || !stance)) {
    const choice = wall
      ? { wall, stance: __tfaiBestWallStance(e, t, wall, action) }
      : __tfaiBestWallMove(e, t, action, __tfaiProfile(t).wallReach);
    if (choice) {
      wall = choice.wall;
      stance = choice.stance ?? stance;
    }
  }
  if (wall && stance) {
    const move = __tfaiApproachWallStance(
      e,
      t,
      base,
      wall,
      stance,
      action,
      "move-to-valid-wall-action-cell",
    );
    if (move) return move;
  }

  return __tfaiDone(e, t, action, "hold", "no-valuable-wall", base, {
    throttle: 0,
    steer: 0,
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
  if (plan.wall) {
    if (
      actual.valid &&
      __tfaiSameWall(actual.wall, plan.wall) &&
      __tfaiReady(t)
    ) {
      return __tfaiDone(e, t, "fortify", "build", plan.reason, base, {
        throttle: Math.min(base.throttle ?? 0, -0.32),
        fire: true,
      });
    }
    if (!He(e, t) && plan.approach) {
      const move = __tfaiApproachWallStance(
        e,
        t,
        base,
        plan.wall,
        { point: plan.approach },
        "fortify",
        "move-to-valid-fortify-cell",
      );
      if (move) return move;
    }
  }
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
  const carryFallback =
    plan?.mode === "carry" &&
    plan.carriedKind === "puppet" &&
    (He(e, t) ||
      base.fire ||
      __tfaiVisibleHostiles(e, t).some(
        (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) < 170,
      ));
  if (
    !plan ||
    (plan.mode !== "puppet" && plan.mode !== "upgradeTurret" && !carryFallback)
  ) {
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
      const approach = __tfaiMoveAlongPath(
        e,
        t,
        base,
        turret,
        "puppet",
        "approach-turret-for-upgrade",
      );
      if (approach) return approach;
    }
  }
  if ((plan.mode === "puppet" || carryFallback) && __tfaiReady(t)) {
    return __tfaiDone(e, t, "puppet", "deploy", carryFallback ? "fallback-secondary-site" : "push-with-puppet", base, {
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
  const candidate = __tfaiUpgradeCandidate(e, t, action);
  if (!candidate) return null;
  const { turret, distance, overlap } = candidate;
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
    distance > 165
  ) {
    return null;
  }
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    turret,
    action,
    "approach-turret-for-upgrade",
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

/*
 * 新炮台从 0 岁开始只有基础射程，不能拿全局时间 e.time 当作它的成长时间。
 * 落点价值由四部分组成：
 *   1. 真实交火覆盖：以敌方当前位置、前方出口、向己方移动的路径、资源点和
 *      路口作为加权样本，必须在该炮台实际射界与无遮挡射线下才算覆盖；
 *   2. 布防质量：敌方炮台覆盖区是重罚项；掩体看车体周围墙体，而不是只看
 *      “离墙近”；与己炮台距离适中形成交叉火力，过近则视为重复布防；
 *   3. 武器用途：傀儡/烟雾等成长炮台藏在我方控制区；冰冻、加特林、激光、
 *      电弧、真伤等压制炮台前出到能封住敌人来路的位置；
 *   4. 奔赴成本：同一份价值下不绕远路，第二座尽量补足第一座的射界盲区。
 */
function __tfaiTurretSiteCoverage(
  e,
  t,
  spot,
  role,
  range,
  enemies,
  ownTurrets,
) {
  const weights = new Map();
  const add = (cell, weight) => {
    if (!Number.isInteger(cell) || cell < 0 || cell >= e.maze.cols * e.maze.rows) {
      return;
    }
    weights.set(cell, Math.max(weights.get(cell) ?? 0, weight));
  };
  for (const enemy of enemies) {
    const cell = En(e, enemy.x, enemy.y);
    add(cell, 10);
    for (const exit of Oi(e, cell)) add(exit, 4.8);
    const path = Zo(e, cell, En(e, t.x, t.y));
    for (let index = 1; index < Math.min(path.length, 13); index += 1) {
      add(path[index], Math.max(1.25, 5.8 - index * 0.36));
    }
  }
  for (const crate of e.crates) {
    if (crate.taken || crate.fall > 0) continue;
    const weight = Math.min(5.2, 1.8 + (__tfaiCratePriority[crate.weapon] ?? 12) * 0.12);
    add(En(e, crate.x, crate.y), weight);
  }
  const ownCell = En(e, t.x, t.y);
  for (const exit of Oi(e, ownCell)) add(exit, role === "growth" ? 3.2 : 2.2);

  let raw = 0;
  let covered = 0;
  let unique = 0;
  const existing = ownTurrets.map((turret) => ({
    turret,
    range: __tfaiTurretRange(e, turret),
  }));
  for (let cell = 0; cell < e.maze.cols * e.maze.rows; cell += 1) {
    const exits = Oi(e, cell);
    const corridor =
      exits.length >= 3 ? 1.15 : exits.length <= 1 ? 0.55 : exits.length === 2 ? 0.38 : 0;
    if (corridor > 0) {
      weights.set(cell, Math.max(weights.get(cell) ?? 0, corridor));
    }
  }
  for (const [cell, weight] of weights) {
    const point = mt(
      e.maze,
      cell % e.maze.cols,
      Math.floor(cell / e.maze.cols),
    );
    if (Math.hypot(point.x - spot.x, point.y - spot.y) > range) continue;
    if (!pt(e.maze, spot.x, spot.y, point.x, point.y)) continue;
    raw += weight;
    const alreadyCovered = existing.some(
      ({ turret, range: oldRange }) =>
        Math.hypot(point.x - turret.x, point.y - turret.y) <= oldRange &&
        pt(e.maze, turret.x, turret.y, point.x, point.y),
    );
    if (!alreadyCovered) {
      covered += weight;
      unique += weight;
    } else {
      covered += weight * 0.32;
    }
  }
  // 交叉火力有价值，但第二座炮台首先应该补盲，而不是复制第一座的射界。
  return {
    covered: raw > 0 ? covered / Math.sqrt(raw) : 0,
    unique: raw > 0 ? unique / Math.sqrt(raw) : 0,
  };
}

function __tfaiTurretSpotScore(e, t, spot, role = null) {
  if (!spot) return -Infinity;
  const state = __tfaiAssessGameState(e, t);
  const turretRole = __tfaiPreferredTurretRole(e, t, role);
  const enemies = __tfaiHostiles(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);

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

  let nearest = Infinity;
  let visible = 0;
  let directThreat = 0;
  for (const enemy of enemies) {
    const distance = Math.hypot(enemy.x - spot.x, enemy.y - spot.y);
    nearest = Math.min(nearest, distance);
    if (
      distance <= 245 &&
      pt(e.maze, spot.x, spot.y, enemy.x, enemy.y)
    ) {
      visible += 1;
      directThreat = Math.max(directThreat, 1 - distance / 245);
    }
  }

  // 初始射程不是 e.time 的函数；按刚落地后很短一段成长窗口评估最可靠。
  const range = Xc(e.maze, 1.5, e.turretRangeGrowthRate ?? 0);
  const lanes = __tfaiTurretSiteCoverage(
    e,
    t,
    spot,
    turretRole,
    range,
    enemies,
    ownTurrets,
  );
  const coverage =
    turretRole === "growth"
      ? Math.min(22, lanes.covered * 3.6 + lanes.unique * 1.3)
      : Math.min(42, lanes.covered * 5.2 + lanes.unique * 4.6);

  let hostileCoveragePenalty = 0;
  let insideHostile = 0;
  for (const turret of hostileTurrets) {
    const oldRange = __tfaiTurretRange(e, turret);
    const distance = Math.hypot(spot.x - turret.x, spot.y - turret.y);
    if (distance < oldRange + lt + 13) {
      insideHostile += 1;
      hostileCoveragePenalty -=
        (turretRole === "growth" ? 58 : 39) *
        (1 - Math.min(1, distance / (oldRange + lt + 13)) + 0.35);
    }
  }
  if (insideHostile >= 2) hostileCoveragePenalty -= 24;
  hostileCoveragePenalty = Math.max(-105, hostileCoveragePenalty);

  const hazards = __tfaiCollectHazards(e, t);
  const hazardPenalty = __tfaiHazardsPresent(hazards)
    ? Math.min(
        turretRole === "growth" ? 48 : 32,
        __tfaiHazardRiskAt(e, t, hazards, spot.x, spot.y, 0) * 0.22,
      )
    : 0;

  let coveredByOwnZone = false;
  for (const turret of ownTurrets) {
    if (
      Math.hypot(spot.x - turret.x, spot.y - turret.y) <=
      __tfaiTurretRange(e, turret) + 18
    ) {
      coveredByOwnZone = true;
      break;
    }
  }
  if (
    (e.puppets ?? []).some(
      (puppet) =>
        !puppet.dead &&
        __tfaiOwnedBy(e, t, puppet.owner) &&
        Math.hypot(spot.x - puppet.x, spot.y - puppet.y) <= 115,
    )
  ) {
    coveredByOwnZone = true;
  }

  let crossfire = 0;
  for (const turret of ownTurrets) {
    const distance = Math.hypot(turret.x - spot.x, turret.y - spot.y);
    if (distance < lt * 2 + 12) crossfire -= 18;
    else if (distance < 92) crossfire -= 9;
    else if (distance <= 235) crossfire += turretRole === "growth" ? 4 : 9;
  }

  let roleScore = 0;
  if (turretRole === "growth") {
    roleScore += nearest > 270 ? 18 : nearest > 225 ? 10 : nearest < 175 ? -28 : 0;
    if (directThreat > 0) roleScore -= 12 + directThreat * 24;
    if (coveredByOwnZone) roleScore += 12;
    roleScore -= Math.max(0, 72 - Math.min(
      spot.x,
      spot.y,
      e.maze.width - spot.x,
      e.maze.height - spot.y,
    )) * 0.11;
  } else {
    roleScore += nearest > 115 && nearest < 410 ? 13 : nearest <= 96 ? -24 : 0;
    if (visible > 0) roleScore += 7;
    // 交战炮台应该逼住路线，但不应无遮拦地站在对手枪口下。
    if (nearest < 210 && directThreat > 0.55 && walls < 3) roleScore -= 15;
  }
  return (
    cover +
    coverage +
    crossfire +
    roleScore +
    hostileCoveragePenalty -
    hazardPenalty
  );
}

function __tfaiChooseTurretHeading(e, t, role = null) {
  let best = null;
  const samples = 24;
  for (let index = 0; index <= samples; index += 1) {
    const turn = (index / samples) * Math.PI * 2;
    const heading = t.angle + turn;
    const spot = __tfaiPreviewTurret(e, t, heading);
    const raw = __tfaiTurretSpotScore(e, t, spot, role);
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
  const carryFallback =
    plan?.mode === "carry" &&
    plan.carriedKind === "turret" &&
    (He(e, t) ||
      base.fire ||
      e.time - plan.createdAt >= 8);
  if (!plan || (plan.mode !== "turret" && !carryFallback)) {
    return __tfaiDone(e, t, "turret", "hold", "plan-defers-item", base, {
      fire: false,
    });
  }
  const profile = __tfaiProfile(t);
  const role = plan.turretRole ?? null;
  const arrivingBaseTurret = new Set([
    "arrive-base-turret",
    "carry-deadline-drop",
    "fallback-secondary-site",
  ]).has(plan.reason);
  const currentSpot = __tfaiPreviewTurret(e, t, t.angle);
  const currentRaw = __tfaiTurretSpotScore(e, t, currentSpot, role);
  const ready = __tfaiReady(t);
  const immediateDanger = He(e, t);
  const areaDanger = __tfaiCurrentHazardRisk(e, t);
  const danger = immediateDanger || areaDanger > 0;
  if (
    ready &&
    currentSpot &&
    (arrivingBaseTurret ||
      currentRaw >= 18 ||
      (currentRaw >= -3 && base.fire && danger) ||
      (carryFallback && currentRaw >= -14))
  ) {
    return __tfaiDone(e, t, "turret", "place", "corner-and-coverage", base, {
      fire: true,
    });
  }
  const choice = __tfaiChooseTurretHeading(e, t, role);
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

function __tfaiFirePoolCommitRange(enemy) {
  const radius = Number.isFinite(Er) ? Er : 78;
  return radius + tt(enemy) + 32;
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
    const commit = __tfaiFirePoolCommitRange(enemy);
    const inWindow = distance <= commit;
    const score =
      (inWindow ? 92 : 0) +
      cluster * 21 +
      Math.min(16, enemy.shield * 7) -
      Math.max(0, distance - commit) * 0.19 -
      distance * 0.008 -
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
  const commit = __tfaiFirePoolCommitRange(target);
  if (targetDistance > commit) {
    // 火池的伤害是离散跳伤，远距离先交技能通常只得到一枚能绕开的火团。
    // 持牌靠近到能覆盖第一跳的窗口再发，期间不把火池当作远程消耗品。
    return (
      __tfaiMoveAlongPath(
        e,
        t,
        base,
        { x: target.x, y: target.y },
        "firePool",
        "approach-into-commit-window",
      ) ??
      __tfaiDone(e, t, "firePool", "hold", "unable-to-close-distance", base, {
        fire: false,
      })
    );
  }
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
    after <= tolerance ? "commit" : "aim-close",
    after <= tolerance ? "close-range-first-burn" : "turn-and-enter-window",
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
  if (t.utilityQueue[0]) return t.utilityQueue[0];
  if (ve(t.weapon)) return t.weapon;
  // 这些是主武器栏里的可消耗弹种，不是游戏原生的“实用武器队列”，
  // 但它们命中己方炮台同样完成升级，必须参与资源识别和计划有效性校验。
  if (__tfaiGunUpgradeSet.has(t.weapon) && (t.ammo ?? 0) > 0) {
    return t.weapon;
  }
  if (t.weapon === "firePool" && (t.ammo ?? 0) > 0) return t.weapon;
  return null;
}

function __tfaiPreviewClicks(t, count = 3) {
  const preview = [];
  const queue = [...t.utilityQueue];
  let weapon = t.weapon;
  let ammo = t.ammo;
  for (let index = 0; index < count; index += 1) {
    let kind;
    let source;
    if (queue.length > 0) {
      kind = queue.shift();
      source = "queue";
    } else if (ve(weapon) && ammo > 0) {
      kind = weapon;
      source = "weapon";
      weapon = "shell";
      ammo = -1;
    } else {
      kind = weapon === "split" && ammo === 0 ? "detonate-split" : weapon;
      source = "weapon";
      if (!ve(kind)) ammo = Math.max(-1, ammo - (ammo > 0 ? 1 : 0));
    }
    preview.push({ click: index + 1, kind, source, queueAfter: queue.length });
  }
  return preview;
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
    plan.mode === "carry" &&
    plan.goal &&
    Math.hypot(plan.goal.x - t.x, plan.goal.y - t.y) <= 22
  ) {
    return false;
  }
  if (
    plan.mode === "roam" &&
    plan.goal &&
    Math.hypot(plan.goal.x - t.x, plan.goal.y - t.y) <= 26
  ) {
    return false;
  }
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
    if (!turret) return false;
    if (plan.mode === "upgradeTurret" && turret.weapon === plan.sourceKind) return false;
  }
  if (plan.wall) {
    if (plan.mode === "fortify") {
      if (!Qn(e.maze, plan.wall) || Pe(e.maze, plan.wall)) return false;
    } else if (!Pe(e.maze, plan.wall)) {
      return false;
    }
  }
  return true;
}

function __tfaiTurretPower(turret) {
  if (turret.weapon === "shell") return 12;
  if (turret.weapon === "puppet" || turret.weapon === "gatling" || turret.weapon === "freeze" || turret.weapon === "trueDamage") {
    return 26;
  }
  return 20;
}

function __tfaiAssessGameState(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const enemyTurrets = __tfaiHostileTurrets(e, t);
  const ownPuppets = (e.puppets ?? []).filter(
    (puppet) => !puppet.dead && __tfaiOwnedBy(e, t, puppet.owner),
  );
  const enemyPuppets = (e.puppets ?? []).filter(
    (puppet) => !puppet.dead && !__tfaiOwnedBy(e, t, puppet.owner),
  );
  let ownPower = t.shield * 22;
  ownPower += ownTurrets.reduce((sum, turret) => sum + __tfaiTurretPower(turret), 0);
  ownPower += ownPuppets.length * 12;
  let enemyPower = 0;
  for (const enemy of enemies) {
    enemyPower += Math.max(0, enemy.shield) * 17;
  }
  enemyPower += enemyTurrets.reduce((sum, turret) => sum + __tfaiTurretPower(turret), 0);
  enemyPower += enemyPuppets.length * 11;

  let coveredByOwnZone = false;
  let enemiesInOwnZones = 0;
  for (const enemy of enemies) {
    if (
      ownTurrets.some((turret) => {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        return (
          Math.hypot(enemy.x - turret.x, enemy.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate) * 0.92
        );
      }) ||
      ownPuppets.some((puppet) => Math.hypot(enemy.x - puppet.x, enemy.y - puppet.y) <= 115)
    ) {
      enemiesInOwnZones += 1;
    }
  }
  for (const turret of ownTurrets) {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    if (
      Math.hypot(t.x - turret.x, t.y - turret.y) <=
      Xc(e.maze, age, e.turretRangeGrowthRate)
    ) {
      coveredByOwnZone = true;
    }
  }
  if (
    ownPuppets.some(
      (puppet) => Math.hypot(t.x - puppet.x, t.y - puppet.y) <= 125,
    )
  ) {
    coveredByOwnZone = true;
  }
  const edge = ownPower - enemyPower;
  const posture =
    t.shield <= 0 && edge < 8
      ? "recover"
      : edge <= -12 || (ownTurrets.length === 0 && ownPuppets.length === 0 && t.shield <= 1)
        ? "develop"
        : edge >= 14 || enemiesInOwnZones > 0
          ? "pressure"
          : "trade";
  return {
    ownPower,
    enemyPower,
    edge,
    posture,
    ownTurrets,
    ownPuppets,
    coveredByOwnZone,
    enemiesInOwnZones,
  };
}

function __tfaiTurretRoleScore(e, t, turret, action, state) {
  const enemies = __tfaiHostiles(e, t);
  const nearest = enemies.reduce(
    (best, enemy) =>
      Math.min(best, Math.hypot(enemy.x - turret.x, enemy.y - turret.y)),
    Infinity,
  );
  const exposed = enemies.some(
    (enemy) =>
      Math.hypot(enemy.x - turret.x, enemy.y - turret.y) < 260 &&
      pt(e.maze, enemy.x, enemy.y, turret.x, turret.y),
  );
  if (__tfaiGrowthTurretActions.has(action) || action === "puppet") {
    let score = 0;
    if (nearest > 240) score += 16;
    else if (nearest < 150) score -= 22;
    if (!exposed) score += 11;
    else score -= 15;
    if (state.posture === "develop" || state.posture === "recover") score += 7;
    return score;
  }
  if (__tfaiCombatTurretActions.has(action)) {
    let score = 0;
    if (nearest < 310) score += 12;
    if (nearest < 125) score -= 10;
    if (exposed) score += 8;
    if (state.posture === "pressure" || state.posture === "trade") score += 7;
    return score;
  }
  return 0;
}

function __tfaiAssessLocalCombat(e, t, gameState = __tfaiAssessGameState(e, t)) {
  const radius = 310;
  const enemies = __tfaiHostiles(e, t).filter(
    (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) <= radius,
  );
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const threateningTurrets = hostileTurrets.filter((turret) => {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    return (
      Math.hypot(t.x - turret.x, t.y - turret.y) <=
        Xc(e.maze, age, e.turretRangeGrowthRate) * 0.95 ||
      (turret.weapon === "freeze" || turret.weapon === "frost") &&
        Math.hypot(t.x - turret.x, t.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate)
    );
  });
  const enemyPuppets = (e.puppets ?? []).filter(
    (puppet) =>
      !puppet.dead &&
      !__tfaiOwnedBy(e, t, puppet.owner) &&
      Math.hypot(puppet.x - t.x, puppet.y - t.y) <= radius,
  );
  const ownSupport =
    gameState.ownTurrets.reduce((sum, turret) => {
      const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
      return (
        sum +
        (Math.hypot(t.x - turret.x, t.y - turret.y) <=
        Xc(e.maze, age, e.turretRangeGrowthRate)
          ? __tfaiTurretPower(turret) * 0.72
          : 0)
      );
    }, 0) +
    gameState.ownPuppets.filter(
      (puppet) => Math.hypot(t.x - puppet.x, t.y - puppet.y) <= 155,
    ).length *
      9;
  const escapeCards = t.utilityQueue.filter((item) =>
    ["blink", "sprint", "smoke", "invisibility", "freeze"].includes(item),
  ).length;
  const areaRisk = __tfaiCurrentHazardRisk(e, t);
  let ownScore =
    24 +
    t.shield * 22 +
    ownSupport +
    Math.min(2, escapeCards) * 9 +
    (gameState.coveredByOwnZone ? 9 : 0);
  let enemyScore =
    enemies.length * 23 +
    enemies.reduce((sum, enemy) => sum + enemy.shield * 12, 0) +
    threateningTurrets.length * 27 +
    enemyPuppets.length * 5 +
    (areaRisk > 0 ? 24 : 0);
  const exposedPuppets = enemyPuppets.filter(
    (puppet) =>
      !hostileTurrets.some(
        (turret) => Math.hypot(puppet.x - turret.x, puppet.y - turret.y) < 145,
      ),
  );
  const protectedPuppets = enemyPuppets.length - exposedPuppets.length;
  const delta = ownScore - enemyScore;
  const verdict =
    threateningTurrets.length > 0 && t.shield <= 1 && ownScore < enemyScore + 20
      ? "avoid"
      : delta >= 10
        ? "favorable"
        : delta >= -12
          ? "contested"
          : "unfavorable";
  return {
    verdict,
    ownScore,
    enemyScore,
    delta,
    enemies,
    threateningTurrets,
    enemyPuppets,
    exposedPuppets,
    protectedPuppets,
    areaRisk,
  };
}

function __tfaiSafeDevelopCell(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const hazards = __tfaiCollectHazards(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      let nearest = 520;
      for (const enemy of enemies) {
        nearest = Math.min(nearest, Math.hypot(enemy.x - point.x, enemy.y - point.y));
      }
      let safety = nearest;
      for (const turret of hostileTurrets) {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        const range = Xc(e.maze, age, e.turretRangeGrowthRate);
        const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
        if (distance < range + 45) safety -= (range + 45 - distance) * 1.2;
      }
      if (__tfaiHazardsPresent(hazards)) {
        safety -= __tfaiHazardRiskAt(e, t, hazards, point.x, point.y, 0) * 0.18;
      }
      safety -= Math.hypot(point.x - t.x, point.y - t.y) * 0.035;
      if (safety > bestScore) {
        bestScore = safety;
        best = point;
      }
    }
  }
  return best;
}

/*
 * 无迫近威胁、也没有明确高价值目标时使用的主动发育锚点。
 * 它不再直接返回“离敌人最远的角落”，而是在可安全到达的交汇路口、
 * 资源可达方向、己方炮台保护圈之间选一个可执行位置；到达后会换下一个，
 * 因此不会把同一个点当成长期发呆位置，更不会把 idle 当成合法计划。
 */
function __tfaiDevelopmentCell(e, t) {
  const enemies = __tfaiHostiles(e, t);
  const hostileTurrets = __tfaiHostileTurrets(e, t);
  const ownTurrets = __tfaiOwnTurrets(e, t);
  const hazards = __tfaiCollectHazards(e, t);
  const crates = e.crates.filter((crate) => !crate.taken && crate.fall <= 0);
  const centerX = e.maze.width / 2;
  const centerY = e.maze.height / 2;
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      if (travel < 34) continue;
      let nearestEnemy = 500;
      for (const enemy of enemies) {
        nearestEnemy = Math.min(
          nearestEnemy,
          Math.hypot(point.x - enemy.x, point.y - enemy.y),
        );
      }
      let score = Math.min(nearestEnemy, 390) * 0.46;
      for (const turret of hostileTurrets) {
        const distance = Math.hypot(point.x - turret.x, point.y - turret.y);
        const range = __tfaiTurretRange(e, turret);
        if (distance < range + 52) {
          score -= 120 + (range + 52 - distance) * 1.3;
        }
      }
      if (__tfaiHazardsPresent(hazards)) {
        score -= Math.min(
          140,
          __tfaiHazardRiskAt(e, t, hazards, point.x, point.y, 0) * 0.2,
        );
      }
      const exits = Oi(e, En(e, point.x, point.y)).length;
      score += exits >= 3 ? 27 : exits === 2 ? 12 : exits === 1 ? -8 : 0;
      const centerDistance = Math.hypot(point.x - centerX, point.y - centerY);
      score += Math.max(0, 17 - centerDistance / 34);
      if (crates.length > 0) {
        let nearestCrate = Infinity;
        for (const crate of crates) {
          nearestCrate = Math.min(
            nearestCrate,
            Math.hypot(point.x - crate.x, point.y - crate.y),
          );
        }
        score += Math.max(0, 21 - nearestCrate / 19);
      }
      if (ownTurrets.length > 0) {
        const nearestTurret = ownTurrets.reduce(
          (value, turret) =>
            Math.min(value, Math.hypot(point.x - turret.x, point.y - turret.y)),
          Infinity,
        );
        score += nearestTurret >= 72 && nearestTurret <= 185 ? 18 : 0;
      }
      score -= travel * 0.058;
      if (score > bestScore) {
        bestScore = score;
        best = { ...point, score };
      }
    }
  }
  return best;
}

function __tfaiDeployPrimaryGoal(e, t, kind) {
  const secondTurret = kind === "turret" && t.ammo === 1;
  const role =
    kind === "puppet"
      ? "growth"
      : secondTurret
        ? "combat"
        : __tfaiPreferredTurretRole(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      if (B(e.maze, point.x, point.y, U + 6)) continue;
      const occupied =
        e.turrets.some(
          (turret) =>
            !turret.dead &&
            Math.hypot(turret.x - point.x, turret.y - point.y) < lt * 2 + 8,
        ) ||
        e.tanks.some(
          (tank) =>
            tank.alive &&
            Math.hypot(tank.x - point.x, tank.y - point.y) < tt(tank) + lt + 7,
        ) ||
        e.crates.some(
          (crate) =>
            !crate.taken &&
            crate.fall <= 0 &&
            Math.hypot(crate.x - point.x, crate.y - point.y) < lt + yn + 12,
        );
      if (occupied) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      const score =
        __tfaiTurretSpotScore(e, t, point, role) -
        travel * (role === "growth" ? 0.052 : 0.046);
      if (score > bestScore) {
        bestScore = score;
        best = point;
      }
    }
  }
  return best;
}

function __tfaiRemoteCoversExit(e, t, cell) {
  const point = mt(e.maze, cell % e.maze.cols, Math.floor(cell / e.maze.cols));
  for (const turret of __tfaiOwnTurrets(e, t)) {
    const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
    if (
      Math.hypot(point.x - turret.x, point.y - turret.y) <=
      Xc(e.maze, age, e.turretRangeGrowthRate) * 0.95
    ) {
      return true;
    }
  }
  return (e.puppets ?? []).some(
    (puppet) =>
      !puppet.dead &&
      __tfaiOwnedBy(e, t, puppet.owner) &&
      Math.hypot(point.x - puppet.x, point.y - puppet.y) <= 115,
  );
}

function __tfaiContainmentOpportunity(e, t) {
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length === 1) {
      const point = mt(e.maze, exits[0] % e.maze.cols, Math.floor(exits[0] / e.maze.cols));
      return { goal: point, enemySlot: enemy.slot, exits: 1 };
    }
    if (exits.length === 2) {
      for (const exit of exits) {
        if (!__tfaiRemoteCoversExit(e, t, exit)) continue;
        const other = exits.find((candidate) => candidate !== exit);
        const point = mt(e.maze, other % e.maze.cols, Math.floor(other / e.maze.cols));
        return { goal: point, enemySlot: enemy.slot, exits: 2, coveredExit: exit };
      }
    }
  }
  return null;
}

function __tfaiContainmentTarget(e, t, maxDistance) {
  let best = null;
  for (const enemy of e.tanks.filter((tank) => tank.alive && be(e, t, tank))) {
    const cell = En(e, enemy.x, enemy.y);
    const exits = Oi(e, cell);
    if (exits.length < 1 || exits.length > 2) continue;
    const col = cell % e.maze.cols;
    const row = Math.floor(cell / e.maze.cols);
    for (const neighbor of exits) {
      const ncol = neighbor % e.maze.cols;
      const nrow = Math.floor(neighbor / e.maze.cols);
      let wall;
      if (ncol === col + 1) wall = { orientation: 0, x: col + 1, y: row };
      else if (ncol === col - 1) wall = { orientation: 0, x: col, y: row };
      else if (nrow === row + 1) wall = { orientation: 1, x: col, y: row + 1 };
      else if (nrow === row - 1) wall = { orientation: 1, x: col, y: row };
      else continue;
      if (!Qn(e.maze, wall) || Pe(e.maze, wall)) continue;
      const stance = __tfaiBestWallStance(e, t, wall, "fortify");
      if (!stance) continue;
      const approach = stance.point;
      const distance = stance.travel;
      if (distance > maxDistance) continue;
      const value =
        (exits.length === 1 ? 138 : 94) +
        (enemy.shield <= 0 ? 12 : 0) -
        distance * 0.055 +
        (enemy.frozen > 0.12 ? 16 : 0);
      if (!best || value > best.value) {
        best = {
          wall,
          approach,
          distance,
          value,
          enemySlot: enemy.slot,
          exits: exits.length,
        };
      }
    }
  }
  return best;
}

function __tfaiLootOpportunity(e, t) {
  const holdingTurret = __tfaiHoldingTurret(t);
  const gameState = __tfaiAssessGameState(e, t);
  let best = null;
  let bestScore = -Infinity;
  for (const crate of e.crates) {
    if (crate.taken || crate.fall > 0) continue;
    if (crate.weapon === "shield" && t.shield >= 5) continue;
    const preservesTurret =
      holdingTurret && __tfaiCratePreservesTurret(crate.weapon);
    if (holdingTurret && !preservesTurret) continue;
    const currentWeight = Ja[t.weapon] ?? 0;
    const crateWeight = Ja[crate.weapon] ?? 2;
    const strategicValue = __tfaiCratePriority[crate.weapon] ?? 12;
    if (
      !preservesTurret &&
      crate.weapon !== "shield" &&
      crateWeight < currentWeight &&
      t.utilityQueue.length === 0
    ) {
      continue;
    }
    const distance = Math.hypot(crate.x - t.x, crate.y - t.y);
    const ownSpeed = Math.max(70, Math.abs(t.speed) + 95);
    let enemyDistance = Infinity;
    let racer = null;
    for (const enemy of __tfaiHostiles(e, t)) {
      const candidateDistance = Math.hypot(enemy.x - crate.x, enemy.y - crate.y);
      if (candidateDistance < enemyDistance) {
        enemyDistance = candidateDistance;
        racer = enemy;
      }
    }
    const advantage = enemyDistance - distance;
    const ownEta = distance / ownSpeed;
    const enemyEta = enemyDistance / Math.max(70, Math.abs(racer?.speed ?? 0) + 108);
    const raceGap = enemyEta - ownEta;
    const contest = Math.abs(raceGap) <= 0.22 && Number.isFinite(enemyEta);
    const tooSlow = raceGap < -0.28;
    let score =
      29 +
      strategicValue * 1.8 -
      distance * 0.082 +
      Math.min(18, Math.max(-18, raceGap * 12));
    let decision = "combat";
    if (crate.weapon === "shield") {
      score += t.shield <= 1 ? 35 : t.shield >= 3 ? -10 : 18;
      decision = "recover";
    }
    if (crate.weapon === "turret") {
      score += gameState.ownTurrets.length === 0 ? 24 : 3;
      decision = "develop";
    }
    if (crate.weapon === "puppet") {
      score += gameState.ownPuppets.length === 0 ? 20 : 4;
      decision = "develop";
    }
    if (["frost", "sprint", "smoke", "invisibility"].includes(crate.weapon)) {
      if (gameState.posture === "develop" || gameState.posture === "recover") score += 9;
      decision = "develop";
    }
    if (["freeze", "electricArc", "trueDamage", "firePool", "gatling", "laser"].includes(crate.weapon)) {
      if (gameState.posture === "pressure" || gameState.posture === "trade") score += 9;
      decision = "combat";
    }
    if (typeof crate.expire === "number" && crate.expire <= 5) score += 22;
    if (t.weapon === "shell") score += 10;
    if (t.utilityQueue.length > 0) score += 4;
    if (pt(e.maze, t.x, t.y, crate.x, crate.y)) score += 5;
    if (advantage < -34) score -= 18;
    if (tooSlow) score -= 30;
    if (contest) score += t.shield > 0 ? 8 : 3;
    if (holdingTurret) {
      // 允许顺路拿护盾/即时技能，但评分封顶，低于必须先兑现的炮台部署计划。
      score = Math.min(score, 86);
    }
    const favorable =
      (crate.weapon === "shield" || crateWeight >= currentWeight || t.weapon === "shell") &&
      !tooSlow &&
      (raceGap > -0.18 || crate.weapon === "shield") &&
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
        eta: ownEta,
        enemyEta,
        raceGap,
        contest,
        tooSlow,
        racerSlot: racer?.slot ?? -1,
        crateValue: strategicValue,
        decision,
        preservesTurret,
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
  const immediateDanger = He(e, t);
  const areaDanger = __tfaiCurrentHazardRisk(e, t);
  const danger = immediateDanger || areaDanger > 0;
  const aimedThreat = visible.some((enemy) => __tfaiEnemyAimingAt(enemy, t));
  const resource = __tfaiResourceHead(t);
  const gameState = __tfaiAssessGameState(e, t);
  const localCombat = __tfaiAssessLocalCombat(e, t, gameState);
  const lootOpportunity = __tfaiLootOpportunity(e, t);

  if (
    danger ||
    (nearestDistance < 105 && t.shield <= 0 && aimedThreat)
  ) {
    opportunities.push({
      mode: "survive",
      score: 112 + (danger ? 18 : 0) - Math.min(22, nearestDistance * 0.08),
      priority: 100,
      reason: areaDanger > 0
        ? "area-weapon-threat"
        : immediateDanger
          ? "incoming-fire"
          : "close-aimed-threat",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }
  if (
    __tfaiActivePlan(t)?.mode === "siegeTurret" &&
    (danger || nearestDistance < 155 || localCombat.verdict === "avoid")
  ) {
    const retreatGoal = __tfaiSafeDevelopCell(e, t);
    opportunities.push({
      mode: "retreat",
      goal: retreatGoal,
      score: 132,
      priority: 99,
      reason: "interrupt-siege-and-escape",
      targetSlot: nearestInfo?.enemy.slot ?? -1,
    });
  }

  const frozen = visible
    .filter((enemy) => enemy.frozen > 0.12 && Math.hypot(enemy.x - t.x, enemy.y - t.y) < 430)
    .sort(
      (a, b) =>
        Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
    )[0];
  if (frozen && resource !== "fortify" && localCombat.verdict !== "avoid") {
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
      __tfaiGunUpgradeSet.has(resource))
      ? resource
      : null;
  let upgradeCandidate = null;
  if (upgradeAction && upgradeAction !== "fortify") {
    const candidate = __tfaiUpgradeCandidate(e, t, upgradeAction);
    upgradeCandidate = candidate;
    if (candidate) {
      const nearby = candidate.distance <= profile.upgradeReach + 1;
      const unsafe =
        danger ||
        nearestDistance < (profile.name === "strengthened" ? 120 : 105) ||
        (upgradeAction === "trueDamage" && nearestDistance <= 105);
      // 近处直接做；较远时只在当前没有交火压力的情况下回防。
      const worthTravel =
        nearby || (!danger && nearestDistance > 132 && candidate.distance <= 760);
      if (worthTravel && !(unsafe && !nearby)) {
        const overlapBonus = candidate.distance <= candidate.overlap ? 11 : 0;
        const supportBonus = candidate.turret.weapon === "shell" ? 0 : 7;
        const roleScore = __tfaiTurretRoleScore(
          e,
          t,
          candidate.turret,
          upgradeAction,
          gameState,
        );
        opportunities.push({
          mode: "upgradeTurret",
          score:
            83 +
            overlapBonus +
            supportBonus -
            candidate.distance * 0.042 -
            (unsafe ? 30 : 0) +
            roleScore,
          priority: unsafe || roleScore < -12 ? 36 : nearby ? 93 : 88,
          reason: nearby
            ? `${upgradeAction}-empower-nearby-turret`
            : `travel-to-${upgradeAction}-turret`,
          targetTurretId: candidate.turret.id,
          sourceKind: upgradeAction,
          targetSlot: -1,
          distance: candidate.distance,
          unsafe,
          roleScore,
          nearby,
        });
      }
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
      const choice = __tfaiBestWallMove(e, t, resource, profile.wallReach);
      if (choice && choice.stance) {
        wallCandidate = {
          wall: choice.wall,
          approach: choice.stance.point,
          value: choice.value,
          distance: choice.distance,
          direct: false,
        };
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
        approach: wallCandidate.approach,
        sourceKind: resource,
        targetSlot: -1,
        distance: wallCandidate.distance,
        terrainValue: wallCandidate.value,
      });
    }
  }

  if (resource === "fortify") {
    const actual = Sa(e, t, "fortify");
    let added = false;
    if (actual.valid && actual.wall) {
      const value = __tfaiFortifyValue(e, t, __tfaiWallGeometry(e, actual.wall));
      if (value >= 62) {
        added = true;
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
    if (!added) {
      const contain = __tfaiContainmentTarget(
        e,
        t,
        profile.name === "strengthened" ? 170 : profile.wallReach,
      );
      if (contain) {
        opportunities.push({
          mode: "fortify",
          score:
            54 +
            contain.value * 0.42 -
            contain.distance * 0.05 +
            (contain.exits === 1 ? 8 : 0),
          priority: contain.exits === 1 ? 91 : 84,
          reason:
            contain.exits === 1
              ? "seal-last-enemy-exit"
              : "compress-cornered-enemy",
          wall: contain.wall,
          approach: contain.approach,
          sourceKind: "fortify",
          targetSlot: contain.enemySlot,
        });
      }
    }
  }

  if (resource === "puppet") {
    const goal = __tfaiDeployPrimaryGoal(e, t, "puppet");
    const carry = goal && Math.hypot(goal.x - t.x, goal.y - t.y) > 58;
    if (carry && !danger && nearestDistance > 155 && !upgradeCandidate) {
      opportunities.push({
        mode: "carry",
        carriedKind: "puppet",
        goal,
        score: 79,
        priority: 85,
        reason: "carry-puppet-to-development-site",
        sourceKind: "puppet",
        targetSlot: -1,
      });
    } else {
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
  }

  if (
    t.weapon === "turret" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0
  ) {
    const turretRole =
      gameState.posture === "develop" || gameState.posture === "recover"
        ? "growth"
        : "combat";
    const current = __tfaiPreviewTurret(e, t, t.angle);
    const currentScore = __tfaiTurretSpotScore(e, t, current, turretRole);
    const choice = __tfaiChooseTurretHeading(e, t, turretRole);
    const shouldConsider =
      currentScore >= 18 ||
      (profile.turretReposition && choice && choice.raw > 5);
    const primaryGoal = __tfaiDeployPrimaryGoal(e, t, "turret");
    const carryPlan = __tfaiActivePlan(t);
    const carryAge =
      carryPlan?.mode === "carry" && carryPlan.carriedKind === "turret"
        ? e.time - carryPlan.createdAt
        : 0;
    const forcedDrop =
      current &&
      (carryAge >= 8 ||
        !primaryGoal ||
        danger ||
        nearestDistance < 170);
    const needsTravel =
      primaryGoal &&
      Math.hypot(primaryGoal.x - t.x, primaryGoal.y - t.y) > 30 &&
      !danger &&
      nearestDistance > 145;
    if (forcedDrop) {
      opportunities.push({
        mode: "turret",
        score: 112,
        priority: 99,
        reason: carryAge >= 8
          ? "carry-deadline-drop"
          : !primaryGoal
            ? "no-better-site-place-now"
            : danger || nearestDistance < 170
              ? "emergency-secondary-site"
              : "fallback-secondary-site",
        sourceKind: "turret",
        turretRole,
        targetSlot: -1,
        heading: t.angle,
        spotScore: currentScore,
      });
    } else if (needsTravel) {
      opportunities.push({
        mode: "carry",
        carriedKind: "turret",
        turretRole,
        goal: primaryGoal,
        score: 94,
        priority: 97,
        reason: `carry-turret-to-${turretRole}-site`,
        sourceKind: "turret",
        targetSlot: -1,
      });
    } else if (
      primaryGoal &&
      Math.hypot(primaryGoal.x - t.x, primaryGoal.y - t.y) <= 42 &&
      current
    ) {
      opportunities.push({
        mode: "turret",
        score: 94,
        priority: 96,
        reason: "arrive-base-turret",
        sourceKind: "turret",
        turretRole,
        targetSlot: -1,
        heading: t.angle,
        spotScore: currentScore,
      });
    } else if (shouldConsider) {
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
        turretRole,
        targetSlot: -1,
        heading: targetHeading,
        spotScore,
      });
    }
  }

  if (
    __tfaiSiegeWeapons.has(t.weapon) &&
    t.utilityQueue.length === 0 &&
    __tfaiHostileTurrets(e, t).length > 0 &&
    !danger &&
    nearestDistance > 175 &&
    localCombat.verdict !== "avoid" &&
    localCombat.verdict !== "unfavorable" &&
    !(
      lootOpportunity?.favorable &&
      !lootOpportunity.tooSlow &&
      lootOpportunity.crateValue >= 20
    )
  ) {
    const target = __tfaiHostileTurrets(e, t)
      .slice()
      .sort(
        (a, b) =>
          Math.hypot(a.x - t.x, a.y - t.y) - Math.hypot(b.x - t.x, b.y - t.y),
      )[0];
    opportunities.push({
      mode: "siegeTurret",
      targetTurretId: target.id,
      targetSlot: -1,
      sourceKind: t.weapon,
      score: 104 + (target.weapon === "shell" ? 0 : 8),
      priority: 93,
      reason: "outrange-and-break-turret",
    });
  }

  if (
    t.weapon === "firePool" &&
    t.ammo > 0 &&
    t.utilityQueue.length === 0 &&
    visible.length > 0
  ) {
    const shield = Math.max(0, ...visible.map((enemy) => enemy.shield));
    const fireTarget = nearestInfo?.enemy ?? visible[0];
    const commit = __tfaiFirePoolCommitRange(fireTarget);
    const inWindow = nearestDistance <= commit;
    opportunities.push({
      mode: "firePool",
      score: inWindow
        ? 96 + shield * 2 + visible.length * 3 - nearestDistance * 0.025
        : 59 +
          visible.length * 3 +
          shield * 1.5 -
          Math.max(0, nearestDistance - commit) * 0.035,
      priority: inWindow ? (danger ? 79 : 95) : danger ? 68 : 81,
      reason: inWindow
        ? "close-range-commit-now"
        : "seek-close-range-firepool-window",
      sourceKind: "firePool",
      targetSlot: fireTarget.slot,
      commitRange: commit,
      inWindow,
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
    const exposedShieldless =
      lowShield &&
      targetDistance < 340 &&
      pt(e.maze, t.x, t.y, priorityTarget.x, priorityTarget.y) &&
      localCombat.verdict === "favorable" &&
      !__tfaiHostileTurrets(e, t).some((turret) => {
        const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
        return (
          Math.hypot(priorityTarget.x - turret.x, priorityTarget.y - turret.y) <=
          Xc(e.maze, age, e.turretRangeGrowthRate)
        );
      }) &&
      localCombat.verdict !== "avoid";
    if (exposedShieldless) {
      opportunities.push({
        mode: "finish",
        score: 104 - targetDistance * 0.022 + (t.shield > 0 ? 7 : 0),
        priority: 98,
        reason: "enemy-exposed-without-shield",
        targetSlot: priorityTarget.slot,
      });
    }
    const outranged =
      t.weapon === "fragment" && targetDistance > 240
        ? true
        : t.weapon === "gatling" && targetDistance > 430;
    if (
      t.shield <= 0 &&
      ((nearestDistance < 135 && aimedThreat && outranged) ||
        localCombat.verdict === "unfavorable" ||
        localCombat.verdict === "avoid")
    ) {
      const avoidPenalty =
        localCombat.verdict === "avoid" ? 26 : localCombat.verdict === "unfavorable" ? 15 : 0;
      opportunities.push({
        mode: "kite",
        score: 68 + (135 - Math.min(135, nearestDistance)) * 0.14 + avoidPenalty,
        priority: localCombat.verdict === "avoid" ? 92 : 82,
        reason:
          localCombat.verdict === "avoid"
            ? "avoid-enemy-defended-zone"
            : "bad-local-fight-without-shield",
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
        (danger ? 20 : 0) +
        (localCombat.verdict === "favorable"
          ? 10
          : localCombat.verdict === "contested"
            ? -3
            : localCombat.verdict === "unfavorable"
              ? -22
              : -36),
      priority:
        danger || localCombat.verdict === "avoid" || localCombat.verdict === "unfavorable"
          ? 34
          : localCombat.verdict === "favorable"
            ? 74
            : 68,
      reason: `local-${localCombat.verdict}`,
      targetSlot: priorityTarget.slot,
      targetDistance,
    });
  }
  const containment = __tfaiContainmentOpportunity(e, t);
  if (
    containment &&
    localCombat.verdict !== "avoid" &&
    !danger
  ) {
    opportunities.push({
      mode: "contain",
      goal: containment.goal,
      enemySlot: containment.enemySlot,
      exits: containment.exits,
      score: containment.exits === 1 ? 112 : 105,
      priority: containment.exits === 1 ? 97 : 95,
      reason:
        containment.exits === 1
          ? "occupy-dead-end-exit"
          : "pincer-two-controlled-exits",
      targetSlot: containment.enemySlot,
    });
  }

  const loot = lootOpportunity;
  // 明确抢不到的资源不构成移动任务；否则会为了一个注定消失的箱子持续追跑。
  if (loot && !loot.tooSlow) opportunities.push(loot);
  if (
    (gameState.posture === "develop" || gameState.posture === "recover") &&
    localCombat.verdict !== "favorable" &&
    (!loot || loot.score < 58)
  ) {
    const goal = __tfaiSafeDevelopCell(e, t);
    if (goal) {
      opportunities.push({
        mode: "roam",
        score: 63 + (gameState.posture === "recover" ? 7 : 0),
        priority: 79,
        reason: "roam-and-develop-away-from-pressure",
        goal,
        x: goal.x,
        y: goal.y,
        targetSlot: -1,
      });
    }
  }
  const hasExecutableDevelopment = opportunities.some((item) => {
    if (__tfaiTaskOf(item) !== "develop") return false;
    if (item.mode === "upgradeTurret" && item.unsafe) return false;
    return true;
  });
  if (!hasExecutableDevelopment || (!loot && !danger)) {
    const goal = __tfaiDevelopmentCell(e, t);
    if (goal) {
      opportunities.push({
        mode: "roam",
        score:
          66 +
          (gameState.posture === "develop" || gameState.posture === "recover"
            ? 8
            : 3) +
          (hasExecutableDevelopment ? -7 : 0),
        priority: hasExecutableDevelopment ? 77 : 86,
        reason: hasExecutableDevelopment
          ? "reposition-for-next-development-window"
          : "proactive-development-anchor",
        goal: { x: goal.x, y: goal.y },
        x: goal.x,
        y: goal.y,
        targetSlot: -1,
        fallbackDevelopment: !hasExecutableDevelopment,
      });
    }
  }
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

function __tfaiTaskOf(opportunity) {
  if (["finish", "siegeTurret", "contain", "engage", "trueDamage", "firePool", "demolition", "electricArc"].includes(opportunity.mode)) {
    return "kill";
  }
  if (["loot", "roam", "carry", "turret", "puppet", "upgradeTurret", "fortify"].includes(opportunity.mode)) {
    return "develop";
  }
  return "safety";
}

function __tfaiArbitrateTasks(e, t, opportunities) {
  const safety = opportunities
    .filter((item) => __tfaiTaskOf(item) === "safety" && item.priority >= 90)
    .sort((a, b) => b.priority - a.priority)[0];
  if (safety) {
    return {
      task: "safety",
      pKill: 0,
      pDevelop: 0,
      reason: safety.reason,
      pool: [safety],
    };
  }
  if (__tfaiHoldingTurret(t)) {
    const reserved = opportunities
      .filter(
        (item) =>
          item.mode === "turret" ||
          (item.mode === "carry" && item.carriedKind === "turret") ||
          (item.mode === "loot" && item.preservesTurret === true),
      )
      .sort(
        (a, b) =>
          (b.mode === "turret" ? b.priority + 20 : b.priority) -
            (a.mode === "turret" ? a.priority + 20 : a.priority) ||
          b.score - a.score,
      );
    if (reserved.length) {
      return {
        task: "develop",
        pKill: 0,
        pDevelop: 1,
        reason: "reserved-unspent-turret",
        alternative: "deploy-before-any-loot-or-combat",
        bonusKill: 0,
        bonusDevelop: 0,
        pool: reserved,
      };
    }
  }
  const killItems = opportunities.filter((item) => __tfaiTaskOf(item) === "kill");
  const developItems = opportunities.filter((item) => __tfaiTaskOf(item) === "develop");
  const best = (items) => items.slice().sort((a, b) => b.score - a.score)[0];
  const k = best(killItems);
  const d = best(developItems);
  const norm = (value) => __tfaiClamp(((value ?? 0) - 40) / 60, 0, 1);
  let killScore = norm(k?.score);
  let developScore = norm(d?.score);
  let bonusKill = 0;
  let bonusDevelop = 0;
  const killReason = k?.reason ?? "no-kill-window";
  const developReason = d?.reason ?? "no-development-action";
  if (["enemy-exposed-without-shield", "frozen-window"].includes(k?.reason)) bonusKill += 0.4;
  if (["pincer-two-controlled-exits", "occupy-dead-end-exit"].includes(k?.reason)) bonusKill += 0.36;
  if (k?.mode === "siegeTurret") bonusKill += 0.27;
  if (["firePool", "trueDamage"].includes(k?.mode)) bonusKill += 0.3;
  if (["demolition", "electricArc"].includes(k?.mode)) bonusKill += 0.22;
  if (k?.mode === "engage" && k?.reason === "local-favorable") bonusKill += 0.18;
  if (d?.mode === "loot" && d.decision === "recover" && t.shield <= 1) bonusDevelop += 0.38;
  if (d?.mode === "loot" && d.decision === "develop") bonusDevelop += 0.32;
  if (d?.mode === "carry" && d.carriedKind === "turret") bonusDevelop += 0.24;
  if (d?.mode === "roam") bonusDevelop += d.fallbackDevelopment ? 0.16 : 0.06;
  if (d?.mode === "upgradeTurret") bonusDevelop += 0.15;
  const current = __tfaiActivePlan(t);
  const planState = __tfaiPlans.get(t);
  const roundAge = Math.max(0, e.time - (planState?.roundStartedAt ?? e.time));
  const livingEnemies = e.tanks.filter((tank) => tank.alive && be(e, t, tank)).length;
  const decisiveKill =
    ["enemy-exposed-without-shield", "frozen-window", "pincer-two-controlled-exits", "occupy-dead-end-exit"].includes(k?.reason) ||
    k?.mode === "siegeTurret";
  if (roundAge < 6 && !decisiveKill) bonusDevelop += 0.08;
  if (livingEnemies <= 2 && t.shield > 0 && k) bonusKill += 0.08;
  const state = __tfaiAssessGameState(e, t);
  if (state.posture === "pressure" && k) bonusKill += 0.07;
  const inertia =
    current?.primaryTask === "kill"
      ? 0.08
      : current?.primaryTask === "develop"
        ? -0.08
        : 0;
  const theta = 0.05;
  const tau = 0.06;
  const margin =
    killScore + bonusKill - (developScore + bonusDevelop) - theta + inertia;
  const pKill = 1 / (1 + Math.exp(-margin / tau));
  const pDevelop = 1 - pKill;
  const task = pKill >= 0.5 ? "kill" : "develop";
  let pool = task === "kill" ? killItems : developItems;
  if (!pool.length) pool = task === "kill" ? developItems : killItems;
  return {
    task: pool.length && __tfaiTaskOf(pool[0]) !== task ? __tfaiTaskOf(pool[0]) : task,
    pKill,
    pDevelop,
    reason: task === "kill" ? killReason : developReason,
    alternative: task === "kill" ? developReason : killReason,
    bonusKill,
    bonusDevelop,
    pool,
  };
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
  const arbitration = __tfaiArbitrateTasks(e, t, opportunities);
  const pool = arbitration.pool.length ? arbitration.pool : opportunities;
  let selected;
  if (profile.method === "rules") {
    selected = __tfaiPickByRules(pool);
  } else if (profile.method === "utility") {
    selected = pool
      .slice()
      .sort((a, b) => b.score - a.score)[0];
  } else {
    const ranked = pool
      .map((opportunity) =>
        __tfaiLookaheadValue(e, t, opportunity, pool, profile),
      )
      .sort((a, b) => b.score - a.score);
    selected = ranked[0];
  }
  return {
    ...selected,
    sequence: selected.sequence ?? [selected.mode],
    method: profile.method,
    primaryTask: arbitration.task,
    confidence: {
      kill: Math.round(arbitration.pKill * 1000) / 1000,
      develop: Math.round(arbitration.pDevelop * 1000) / 1000,
      reason: arbitration.reason,
      alternative: arbitration.alternative,
      bonusKill: arbitration.bonusKill,
      bonusDevelop: arbitration.bonusDevelop,
    },
  };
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
    state.roundStartedAt = now;
  }
  const turretReservationInterrupt =
    __tfaiHoldingTurret(t) &&
    t.utilityQueue.length === 0 &&
    state.plan &&
    state.plan.mode !== "turret" &&
    state.plan.mode !== "carry";
  if (turretReservationInterrupt) {
    // 行走中刚碰到炮台箱时，旧计划可能仍是 loot/engage。该帧立即解除锁定，
    // 防止按旧目标继续滑进下一只箱子，把尚未放置的炮台覆盖掉。
    state.plan.lockedUntil = -Infinity;
    state.nextAt = now;
  }
  if (
    state.plan?.goal &&
    ["roam", "carry", "retreat"].includes(state.plan.mode) &&
    now - state.plan.createdAt > 0.48
  ) {
    const remaining = Math.hypot(
      state.plan.goal.x - t.x,
      state.plan.goal.y - t.y,
    );
    if (state.progressPlan !== state.plan) {
      state.progressPlan = state.plan;
      state.progressBest = remaining;
      state.progressAt = now;
    } else if (remaining < state.progressBest - 2.5) {
      state.progressBest = remaining;
      state.progressAt = now;
    } else if (now - state.progressAt > 0.9) {
      // 目标仍“有效”但车体没有靠近，继续锁住只会转圈；立刻释放并重判。
      state.plan.lockedUntil = -Infinity;
      state.nextAt = now;
    }
  }
  const nearestThreat = __tfaiNearestHostile(e, t)?.distance ?? Infinity;
  const siegeInterrupted =
    state.plan?.mode === "siegeTurret" &&
    (He(e, t) ||
      __tfaiCurrentHazardRisk(e, t) > 0 ||
      nearestThreat < 155 ||
      __tfaiAssessLocalCombat(e, t).verdict === "avoid");
  if (
    state.plan &&
    state.plan.lockedUntil > now &&
    __tfaiPlanValid(e, t, state.plan) &&
    !He(e, t) &&
    !siegeInterrupted
  ) {
    return state.plan;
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
    !siegeInterrupted &&
    !turretReservationInterrupt &&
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
  const clicks = __tfaiPreviewClicks(t, 3);
  const lockSeconds =
    next.mode === "carry"
      ? next.carriedKind === "turret"
        ? 8.5
        : 6
      : {
          contain: 9,
          siegeTurret: 12,
          fortify: 8,
          demolition: 8,
          electricArc: 8,
          turret: 1.2,
          puppet: 1.5,
          upgradeTurret: 6,
          loot: 4,
        }[next.mode] ?? 0;
  next = {
    ...next,
    clicks,
    clickKind: next.sourceKind ?? clicks[0]?.kind ?? t.weapon,
    createdAt: now,
    interval: profile.interval,
    horizon: profile.horizon,
    method: profile.method,
    lockedUntil: now + lockSeconds,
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
  if (
    !plan ||
    !["loot", "roam", "carry", "contain", "retreat"].includes(plan.mode) ||
    He(e, t)
  ) {
    return null;
  }
  if (
    __tfaiVisibleHostiles(e, t).some(
      (enemy) => Math.hypot(enemy.x - t.x, enemy.y - t.y) < 105,
    )
  ) {
    return null;
  }
  let objective = plan.goal;
  if (plan.mode === "loot") {
    const crate = e.crates.find(
      (candidate) =>
        candidate.id === plan.crateId && !candidate.taken && candidate.fall <= 0,
    );
    if (!crate) return null;
    objective = { x: crate.x, y: crate.y };
  }
  if (!objective) return null;
  return __tfaiMoveAlongPath(
    e,
    t,
    base,
    objective,
    plan.mode,
    plan.reason,
  );
}

function __tfaiTurretRange(e, turret) {
  const age = Math.max(0, e.time - (turret.spawnedAt ?? e.time));
  return Xc(e.maze, age, e.turretRangeGrowthRate);
}

function __tfaiFindSiegeAngle(e, turret, origin, weapon, tank) {
  const direct = Math.atan2(turret.y - origin.y, turret.x - origin.x);
  if (
    weapon === "laser" ||
    weapon === "firePool" ||
    pt(e.maze, origin.x, origin.y, turret.x, turret.y)
  ) {
    return direct;
  }
  if (weapon === "sray") {
    for (let step = 0; step < 96; step += 1) {
      const angle = direct + ((step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * Math.PI * 2) / 96;
      const path = ga(e.maze, origin.x, origin.y, angle, 14);
      if (Ft(path, turret.x, turret.y, lt + 3)) return angle;
    }
    return null;
  }
  const meta = it[weapon];
  if (!meta || meta.speed <= 0) return null;
  const target = [{ x: turret.x, y: turret.y, vx: 0, vy: 0, slot: -9999 }];
  const maxSteps = Math.ceil(Math.min(meta.life, 6) / J);
  const start = _e(e.maze, tank);
  for (let step = 0; step < 72; step += 1) {
    const angle = direct + ((step % 2 === 0 ? 1 : -1) * Math.ceil(step / 2) * Math.PI * 2) / 72;
    if (Kn(e.maze, start.x, start.y, angle, meta.speed, target, tank, maxSteps)) {
      return angle;
    }
  }
  return null;
}

function __tfaiSiegeRetreatGoal(e, t, turret) {
  const safe = __tfaiTurretRange(e, turret) + 62;
  let best = null;
  let bestDist = Infinity;
  for (let row = 0; row < e.maze.rows; row += 1) {
    for (let col = 0; col < e.maze.cols; col += 1) {
      const point = mt(e.maze, col, row);
      const fromTurret = Math.hypot(point.x - turret.x, point.y - turret.y);
      if (fromTurret < safe || B(e.maze, point.x, point.y, U + 5)) continue;
      if (!pt(e.maze, point.x, point.y, turret.x, turret.y)) continue;
      const travel = Math.hypot(point.x - t.x, point.y - t.y);
      if (travel < bestDist) {
        bestDist = travel;
        best = point;
      }
    }
  }
  return best;
}

function __tfaiSiegeTurret(e, t, base, plan) {
  const turret = e.turrets.find((candidate) => candidate.id === plan.targetTurretId && !candidate.dead);
  if (!turret) return base;
  const state = __tfaiSiegeState.get(t) ?? {};
  __tfaiSiegeState.set(t, state);
  if (state.turretId !== turret.id) {
    state.turretId = turret.id;
    state.goal = null;
    state.angle = null;
  }
  const range = __tfaiTurretRange(e, turret);
  const distance = Math.hypot(t.x - turret.x, t.y - turret.y);
  if (distance < range + 46) {
    state.goal ??= __tfaiSiegeRetreatGoal(e, t, turret);
    const goal = state.goal ?? { x: t.x - (turret.x - t.x), y: t.y - (turret.y - t.y) };
    const away = Math.atan2(goal.y - t.y, goal.x - t.x);
    const faceTurret = Math.abs(__tfaiAngleDelta(Math.atan2(turret.y - t.y, turret.x - t.x), t.angle));
    if (faceTurret < 0.45) {
      return __tfaiDone(e, t, "siegeTurret", "retreat", "leave-turret-range", base, {
        throttle: -1,
        steer: __tfaiSteer(t, Math.atan2(turret.y - t.y, turret.x - t.x)),
        fire: false,
      });
    }
    return __tfaiDone(e, t, "siegeTurret", "retreat", "find-safe-range", base, {
      throttle: 1,
      steer: __tfaiSteer(t, away),
      fire: false,
    });
  }
  state.goal = null;
  if (!state.angle || e.time - state.at > 0.22) {
    state.angle = __tfaiFindSiegeAngle(e, turret, _e(e.maze, t), t.weapon, t);
    state.at = e.time;
  }
  if (state.angle === null) {
    return __tfaiDone(e, t, "siegeTurret", "hold", "no-direct-or-bank-shot", base, {
      throttle: 0,
      steer: 0,
      fire: false,
    });
  }
  const steer = __tfaiSteer(t, state.angle);
  const after = __tfaiAfterSteer(t, steer, state.angle);
  const tolerance = Math.atan2(lt + 4, Math.max(32, distance)) * 0.9;
  const canDamage = t.weapon === "trueDamage" || (turret.immune ?? 0) <= J;
  return __tfaiDone(
    e,
    t,
    "siegeTurret",
    after <= tolerance ? "siege" : "aim",
    after <= tolerance ? "lock-body-and-fire" : "turn-only-outside-range",
    base,
    {
      throttle: 0,
      steer,
      fire: __tfaiReady(t) && canDamage && after <= tolerance,
    },
  );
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
  const utility = __tfaiResourceHead(t);
  // 搜索推演会创建大量临时世界；它们复用克隆时的计划，不重复做完整局势扫描。
  const plan = bo.has(e) ? __tfaiActivePlan(t) : __tfaiUpdatePlan(e, t);
  const hazardDodge = __tfaiHazardDodge(e, t, input, __tfaiProfile(t));
  if (hazardDodge) {
    return __tfaiDone(e, t, "hazard", "dodge", "new-weapon-area", input, hazardDodge);
  }
  if (!plan) return input;
  if (plan.mode === "loot" && !plan.contest) {
    const lootMove = __tfaiLootMove(e, t, input, plan);
    if (lootMove) return lootMove;
  }
  if (plan.mode === "roam" || plan.mode === "retreat") {
    const roamMove = __tfaiLootMove(e, t, input, plan);
    if (roamMove) return roamMove;
  }
  if (plan.mode === "carry") {
    const carryMove = __tfaiLootMove(e, t, input, plan);
    if (carryMove) return carryMove;
  }
  if (plan.mode === "contain") {
    const containMove = __tfaiLootMove(e, t, input, plan);
    if (containMove) return containMove;
    return input;
  }
  if (plan.mode === "siegeTurret") {
    return __tfaiSiegeTurret(e, t, input, plan);
  }
  if (plan.mode === "upgradeTurret" && utility) {
    const action = plan.sourceKind ?? utility;
    if (
      utility === action &&
      __tfaiGunUpgradeSet.has(action) &&
      action !== "trueDamage"
    ) {
      return __tfaiGunUpgrade(e, t, input, action);
    }
    const target = __tfaiUpgradeCandidate(e, t, action);
    if (target && target.distance > __tfaiProfile(t).upgradeReach + 1) {
      const travel = __tfaiUpgradeTravel(e, t, input, action, target);
      if (travel) return travel;
      return __tfaiDone(
        e,
        t,
        "upgradeTravel",
        "hold",
        "enemy-interrupts-upgrade-approach",
        input,
        { fire: false },
      );
    }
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
  version: "2026.12.16-ai-strategy-15",
  applies: (tank) => __tfaiVeteran.has(tank?.aiKind),
  apply: __tfaiApply,
  previewTurret: __tfaiPreviewTurret,
  turretScore: __tfaiTurretSpotScore,
  wallValue: __tfaiWallValue,
  supportUpgrade: __tfaiSupportUpgrade,
  gunUpgrade: __tfaiGunUpgrade,
  upgradeCandidate: __tfaiUpgradeCandidate,
  deployGoal: __tfaiDeployPrimaryGoal,
  developmentCell: __tfaiDevelopmentCell,
  firePoolCommitRange: __tfaiFirePoolCommitRange,
  collectOpportunities: __tfaiCollectOpportunities,
  resourceHead: __tfaiResourceHead,
  planRoute: __tfaiPlanRoute,
  clearance: __tfaiClearance,
  moveAlongPath: __tfaiMoveAlongPath,
  wallStances: __tfaiWallStances,
  bestWallMove: __tfaiBestWallMove,
  updatePlan: __tfaiUpdatePlan,
  activePlan: __tfaiActivePlan,
  profiles: __tfaiProfiles,
  debugEnabled: __tfaiDebugEnabled,
  previewClicks: __tfaiPreviewClicks,
  assessGameState: __tfaiAssessGameState,
  assessLocalCombat: __tfaiAssessLocalCombat,
  containmentTarget: __tfaiContainmentTarget,
});

export { __tfaiInspect as __tankFortAI };
