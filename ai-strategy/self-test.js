import * as engine from "../assets/ai-CTuJcFfW.js?v=15";

const resultNode = document.querySelector("#result");
const lines = [];
let failed = 0;

function check(name, condition, detail = "") {
  if (!condition) failed += 1;
  lines.push(`${condition ? "PASS" : "FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
}

function tank(slot, x, y, angle = 0, overrides = {}) {
  return {
    slot,
    team: null,
    alive: true,
    cloak: 0,
    turretCloaked: false,
    isBot: true,
    aiKind: "strengthened",
    frozen: 0,
    cool: 0,
    overheat: 0,
    utilityCooldown: 0,
    utilityQueue: [],
    weapon: "shell",
    ammo: -1,
    x,
    y,
    angle,
    speed: 0,
    shield: 0,
    fireHeld: false,
    collapsed: 0,
    expanded: 0,
    laserCharge: 0,
    ai: {},
    ...overrides,
  };
}

function world(seed = 19) {
  const maze = engine.v(2, seed);
  return {
    mode: "ffa",
    players: 2,
    round: 1,
    maze,
    tick: 10,
    time: 1,
    tanks: [],
    turrets: [],
    puppets: [],
    crates: [],
    bullets: [],
    mines: [],
    smokes: [],
    electricArcs: [],
    firePools: [],
  };
}

function openWorld() {
  const cols = 6;
  const rows = 6;
  return {
    mode: "ffa",
    players: 2,
    round: 1,
    maze: {
      cols,
      rows,
      cell: 80,
      width: cols * 80,
      height: rows * 80,
      vWalls: new Uint8Array((cols + 1) * rows),
      hWalls: new Uint8Array(cols * (rows + 1)),
      boxes: new Float32Array(0),
    },
    tick: 10,
    time: 1,
    tanks: [],
    turrets: [],
    puppets: [],
    crates: [],
    bullets: [],
    mines: [],
    smokes: [],
    electricArcs: [],
    firePools: [],
  };
}

function center(maze, col, row) {
  return { x: col * 80 + 40, y: row * 80 + 40 };
}

function baseInput(overrides = {}) {
  return { throttle: 0.7, steer: 0.15, fire: true, ...overrides };
}

try {
  const api = engine.__tankFortAI;
  check("strategy hook is exported", api?.version === "2026.12.16-ai-strategy-15");

  {
    const w = world();
    const bot = tank(0, 50, 50, 0, {
      weapon: "demolition",
      utilityQueue: [],
      aiKind: "original",
    });
    w.tanks = [bot];
    const input = baseInput();
    check(
      "original AI remains untouched",
      api.apply(w, bot, input) === input &&
        input.fire === true,
    );
  }

  {
    const w = world();
    const bot = tank(1, 100, 100, 0, {
      weapon: "demolition",
      utilityQueue: ["demolition"],
    });
    w.tanks = [bot];
    const decision = api.apply(w, bot, baseInput());
    check(
      "demolition does not waste itself without a target",
      decision.fire === false,
      JSON.stringify(decision),
    );
  }

  {
    const w = world(19);
    const bot = tank(0, 0, 0, 0, {
      weapon: "demolition",
      utilityQueue: ["demolition"],
    });
    const enemy = tank(1, 0, 0, Math.PI, { aiKind: "elite" });
    let best = null;
    const maze = w.maze;
    for (let x = 1; x < maze.cols && !best; x += 1) {
      for (let y = 0; y < maze.rows && !best; y += 1) {
        const wall = { orientation: 0, x, y };
        const geom = engine.h(maze, wall);
        const points = [
          { x: geom.cx - 36, y: geom.cy },
          { x: geom.cx + 36, y: geom.cy },
        ];
        for (const point of points) {
          if (
            point.x < 20 ||
            point.x > maze.width - 20 ||
            engine.c(maze, point.x, point.y, 15)
          ) {
            continue;
          }
          const botTry = { ...bot, x: point.x, y: point.y };
          const enemyTry = {
            ...enemy,
            x: point.x < geom.cx ? point.x + 115 : point.x - 115,
            y: geom.cy,
          };
          if (engine.c(maze, enemyTry.x, enemyTry.y, 15)) continue;
          w.tanks = [botTry, enemyTry];
          const value = api.wallValue(w, botTry, wall, "demolition");
          if (Number.isFinite(value) && value >= 62) {
            best = { wall, geom, bot: botTry, enemy: enemyTry };
            break;
          }
        }
      }
    }
    check("fixture found a demolition wall", !!best);
    if (best) {
      w.tanks = [best.bot, best.enemy];
      best.bot.angle = Math.atan2(best.geom.cy - best.bot.y, best.geom.cx - best.bot.x);
      const decision = api.apply(w, best.bot, baseInput());
      check(
        "demolition opens a wall between it and the enemy",
        decision.fire === true,
        JSON.stringify(decision),
      );
      best.bot.angle += Math.PI;
      const approach = api.apply(
        w,
        best.bot,
        baseInput({ throttle: 0.2, steer: 0, fire: false }),
      );
      check(
        "demolition turns toward a valuable wall when it is facing away",
        approach.fire === false &&
          approach.throttle >= 0 &&
          Math.abs(approach.steer) > 0,
        JSON.stringify(approach),
      );
    }
  }

  {
    const w = world(7);
    const maze = w.maze;
    const wall = { orientation: 0, x: 2, y: 1 };
    const geom = engine.h(maze, wall);
    const bot = tank(0, geom.cx + 36, geom.cy, Math.PI, {
      weapon: "electricArc",
      utilityQueue: ["electricArc"],
    });
    const enemy = tank(1, geom.cx + 30, geom.cy, 0, { aiKind: "elite" });
    if (engine.c(maze, bot.x, bot.y, 15)) {
      bot.x = geom.cx - 36;
      bot.angle = 0;
      enemy.x = geom.cx - 30;
    }
    w.tanks = [bot, enemy];
    w.electricArcs = [];
    const value = api.wallValue(w, bot, wall, "electricArc");
    const decision = api.apply(w, bot, baseInput());
    check(
      "electric arc chooses a wall that an enemy is hugging",
      Number.isFinite(value) && value >= 58 && decision.fire === true,
      `value=${value}, ${JSON.stringify(decision)}`,
    );
  }

  {
    const w = openWorld();
    const bot = tank(0, 56, 240, 0, { weapon: "fortify", utilityQueue: ["fortify"] });
    const enemy = tank(1, 340, 240, Math.PI, { aiKind: "elite" });
    w.tanks = [bot, enemy];
    const decision = api.apply(w, bot, baseInput());
    check(
      "fortify builds when it separates two tanks",
      decision.fire === true && decision.throttle < 0,
      JSON.stringify(decision),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 200, 0, { weapon: "firePool", ammo: 1 });
    const enemy = tank(1, 410, 200, Math.PI, { aiKind: "elite" });
    w.tanks = [bot, enemy];
    const decision = api.apply(w, bot, baseInput({ throttle: 0.2, steer: 0 }));
    check(
      "firePool holds its charge until close enough to land the first burn",
      decision.fire === false &&
        (decision.throttle > 0 || Math.abs(decision.steer) > 0.2),
      JSON.stringify(decision),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const probe = tank(1, 0, 200, Math.PI, { aiKind: "elite" });
    const commit = api.firePoolCommitRange(probe);
    const bot = tank(0, 100, 200, 0, { weapon: "firePool", ammo: 1 });
    const enemy = tank(1, 100 + commit - 8, 200, Math.PI, { aiKind: "elite" });
    w.tanks = [bot, enemy];
    const decision = api.apply(w, bot, baseInput({ throttle: 0.2, steer: 0 }));
    check(
      "firePool fires immediately once the target is inside commit range",
      commit > 80 &&
        decision.fire === true &&
        Math.abs(decision.steer) < 0.02,
      `commit=${commit} ${JSON.stringify(decision)}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 200, 0, { aiKind: "alpha", weapon: "shell" });
    const enemy = tank(1, 154, 200, Math.PI, {
      aiKind: "elite",
      weapon: "firePool",
      ammo: 1,
    });
    w.tanks = [bot, enemy];
    const decision = api.apply(
      w,
      bot,
      baseInput({ throttle: 1, steer: 0, fire: true }),
    );
    check(
      "enemy-held firePool creates a predictive no-touch buffer",
      decision.fire === false &&
        (decision.throttle < 0 || Math.abs(decision.steer) > 0),
      JSON.stringify(decision),
    );
  }

  {
    const w = openWorld();
    const bot = tank(0, 100, 200, Math.PI / 2, { weapon: "trueDamage", ammo: 1 });
    const enemy = tank(1, 320, 200, 0, { aiKind: "elite", shield: 4 });
    const turret = {
      id: 1,
      owner: 1,
      x: 300,
      y: 120,
      weapon: "gatling",
      dead: false,
    };
    w.tanks = [bot, enemy];
    w.turrets = [turret];
    bot.angle = Math.atan2(turret.y - bot.y, turret.x - bot.x);
    const decision = api.apply(w, bot, baseInput());
    check(
      "trueDamage prioritizes and fires at an enemy turret",
      decision.fire === true,
      JSON.stringify(decision),
    );
  }

  {
    const w = world();
    const bot = tank(0, 140, 140, 0, {
      weapon: "puppet",
      utilityQueue: ["puppet"],
    });
    w.turrets = [{ id: 3, owner: 0, x: 155, y: 140, weapon: "gatling", dead: false }];
    w.tanks = [bot];
    const decision = api.apply(w, bot, baseInput());
    check(
      "puppet immediately upgrades an overlapping friendly turret",
      decision.fire === true,
      JSON.stringify(decision),
    );
  }

  {
    const w = world();
    const bot = tank(0, 140, 140, 0, {
      weapon: "shell",
      utilityQueue: ["freeze"],
    });
    w.turrets = [
      { id: 5, owner: 0, x: 154, y: 140, weapon: "shell", dead: false },
    ];
    w.tanks = [bot, tank(1, 380, 380, Math.PI, { aiKind: "elite" })];
    const decision = api.apply(w, bot, baseInput({ fire: false }));
    check(
      "freeze intentionally overlaps a friendly turret to upgrade it",
      decision.fire === true,
      JSON.stringify(decision),
    );
  }

  {
    const w = world();
    const bot = tank(0, 140, 140, 0, {
      weapon: "shell",
      utilityQueue: ["sprint"],
    });
    w.turrets = [
      { id: 6, owner: 0, x: 200, y: 140, weapon: "shell", dead: false },
    ];
    w.tanks = [bot, tank(1, 380, 380, Math.PI, { aiKind: "elite" })];
    const decision = api.apply(w, bot, baseInput({ throttle: 0, steer: 0, fire: true }));
    check(
      "sprint approaches a nearby friendly turret before triggering",
      decision.fire === false && decision.throttle > 0,
      JSON.stringify(decision),
    );
  }

  {
    const w = world();
    const bot = tank(0, 140, 140, 0, {
      weapon: "shell",
      utilityQueue: ["smoke"],
    });
    w.turrets = [
      { id: 7, owner: 0, x: 152, y: 140, weapon: "shell", dead: false },
    ];
    w.tanks = [bot, tank(1, 215, 140, Math.PI, { aiKind: "elite" })];
    const input = baseInput();
    const decision = api.apply(w, bot, input);
    check(
      "support skills do not greedily upgrade while an enemy is on top of the tank",
      decision === input && input.fire === true,
    );
  }

  {
    const w = world();
    const bot = tank(0, 140, 140, 0, { weapon: "turret", ammo: 2, shield: 2 });
    w.tanks = [bot, tank(1, 300, 160, Math.PI, { aiKind: "elite" })];
    let bestHeading = 0;
    let bestScore = -Infinity;
    for (let index = 0; index < 24; index += 1) {
      const heading = (index / 24) * Math.PI * 2;
      const spot = api.previewTurret(w, bot, heading);
      const score = api.turretScore(w, bot, spot);
      if (score > bestScore) {
        bestScore = score;
        bestHeading = heading;
      }
    }
    bot.angle = bestHeading;
    const decision = api.apply(w, bot, baseInput());
    check(
      "turret placement searches a better corner and fires there",
      decision.fire === true,
      `bestScore=${bestScore}, ${JSON.stringify(decision)}`,
    );
  }

  {
    const plans = {};
    for (const kind of ["strengthened", "awakened", "alpha"]) {
      const w = openWorld();
      w.time = 5;
      const bot = tank(0, 100, 100, 0, { aiKind: kind, weapon: "shell" });
      const enemy = tank(1, 380, 380, Math.PI, {
        aiKind: "elite",
        shield: 4,
      });
      w.tanks = [bot, enemy];
      w.crates = [
        { id: 90, x: 130, y: 100, weapon: "shield", taken: false, fall: 0 },
      ];
      const decision = api.apply(w, bot, baseInput());
      plans[kind] = { plan: api.activePlan(bot), decision };
    }
    check(
      "strengthened AI uses first-match rules and takes the favorable crate",
      plans.strengthened.plan?.mode === "loot" &&
        plans.strengthened.plan?.method === "rules" &&
        plans.strengthened.plan?.horizon === 0,
      JSON.stringify(plans.strengthened.plan),
    );
    check(
      "awakened AI compares scored plans and chooses the nearby shield",
      plans.awakened.plan?.mode === "loot" &&
        plans.awakened.plan?.method === "utility" &&
        plans.awakened.decision.fire === false,
      JSON.stringify(plans.awakened.plan),
    );
    check(
      "alpha AI adds the projected horizon when choosing the same loot plan",
      plans.alpha.plan?.mode === "loot" &&
        plans.alpha.plan?.method === "lookahead" &&
        plans.alpha.plan?.score > plans.awakened.plan?.score,
      JSON.stringify(plans.alpha.plan),
    );
  }

  {
    const created = {};
    for (const kind of ["strengthened", "awakened", "alpha"]) {
      const w = openWorld();
      w.time = 5;
      const bot = tank(0, 100, 100, 0, { aiKind: kind, weapon: "shell" });
      w.tanks = [bot, tank(1, 380, 380, Math.PI, { aiKind: "elite", shield: 2 })];
      const first = api.updatePlan(w, bot);
      w.time = 5.4;
      const middle = api.updatePlan(w, bot);
      w.time = 5.7;
      const late = api.updatePlan(w, bot);
      created[kind] = {
        first: first.createdAt,
        middle: middle.createdAt,
        late: late.createdAt,
      };
    }
    check(
      "strengthened AI deliberates roughly every 1.2 seconds",
      created.strengthened.first === 5 &&
        created.strengthened.middle === 5 &&
        created.strengthened.late === 5,
      JSON.stringify(created.strengthened),
    );
    check(
      "awakened AI deliberates roughly every 0.6 seconds",
      created.awakened.first === 5 &&
        created.awakened.middle === 5 &&
        created.awakened.late === 5.7,
      JSON.stringify(created.awakened),
    );
    check(
      "alpha AI deliberates roughly every 0.3 seconds",
      created.alpha.first === 5 &&
        created.alpha.middle === 5.4 &&
        created.alpha.late === 5.7,
      JSON.stringify(created.alpha),
    );
  }

  {
    const makeWorld = (kind) => {
      const w = openWorld();
      w.time = 5;
      const bot = tank(0, 140, 140, 0, {
        aiKind: kind,
        weapon: "shell",
        utilityQueue: ["freeze", "smoke"],
      });
      w.turrets = [
        { id: 8, owner: 0, x: 154, y: 140, weapon: "shell", dead: false },
      ];
      w.tanks = [bot, tank(1, 380, 380, Math.PI, { aiKind: "elite", shield: 2 })];
      return { w, bot };
    };
    const awakenedWorld = makeWorld("awakened");
    const alphaWorld = makeWorld("alpha");
    const awakened = api.updatePlan(awakenedWorld.w, awakenedWorld.bot);
    const alpha = api.updatePlan(alphaWorld.w, alphaWorld.bot);
    check(
      "awakened AI evaluates only the current upgrade",
      awakened.mode === "upgradeTurret" &&
        awakened.sequence.length === 1,
      JSON.stringify(awakened),
    );
    check(
      "alpha AI projects the queued follow-up upgrade",
      alpha.mode === "upgradeTurret" &&
        alpha.sequence.includes("upgrade:smoke") &&
        alpha.score > awakened.score,
      JSON.stringify(alpha),
    );
  }

  {
    const clicks = api.previewClicks(
      { weapon: "gatling", ammo: 10, utilityQueue: ["freeze", "smoke"] },
      3,
    );
    check(
      "click preview expands queue head before main weapon",
      clicks.map((item) => item.kind).join(",") === "freeze,smoke,gatling" &&
        clicks[0].queueAfter === 1 &&
        clicks[1].queueAfter === 0,
      JSON.stringify(clicks),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 200, 0, { aiKind: "alpha", shield: 2 });
    w.tanks = [bot];
    w.firePools = [
      { id: 1, x: 180, y: 200, vx: -90, vy: 0, radius: 25, owner: 1, dead: false },
    ];
    const decision = api.apply(
      w,
      bot,
      baseInput({ throttle: 1, steer: 0, fire: true }),
    );
    check(
      "area-hazard reflex evades an approaching fire pool",
      decision.fire === false &&
        (decision.throttle < 0 || Math.abs(decision.steer) > 0),
      JSON.stringify(decision),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    w.turretRangeGrowthRate = 3;
    const bot = tank(0, 130, 100, 0, { aiKind: "alpha", shield: 0 });
    const enemy = tank(1, 270, 100, Math.PI, { aiKind: "elite", shield: 2 });
    w.tanks = [bot, enemy];
    w.turrets = [
      {
        id: 42,
        owner: 1,
        x: 220,
        y: 100,
        weapon: "freeze",
        spawnedAt: 0,
        dead: false,
      },
    ];
    const local = api.assessLocalCombat(w, bot, api.assessGameState(w, bot));
    const plan = api.updatePlan(w, bot);
    check(
      "shieldless AI avoids a locally losing turret fight",
      local.verdict === "avoid" && plan.mode !== "engage",
      `${JSON.stringify(local.verdict)} ${JSON.stringify(plan.mode)}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 100, 0, { aiKind: "awakened" });
    const enemy = tank(1, 180, 100, Math.PI, { aiKind: "elite" });
    w.tanks = [bot, enemy];
    w.crates = [
      { id: 91, x: 135, y: 100, weapon: "shield", taken: false, fall: 0, expire: 15 },
    ];
    const plan = api.updatePlan(w, bot);
    check(
      "close crate race records both ETAs and becomes a contest",
      plan.mode === "loot" &&
        plan.contest === true &&
        Number.isFinite(plan.enemyEta),
      JSON.stringify(plan),
    );
  }

  {
    const w = openWorld();
    const bot = tank(0, 100, 100, 0, { aiKind: "strengthened" });
    w.tanks = [bot, tank(1, 430, 430, Math.PI, { aiKind: "elite" })];
    const safe = api.turretScore(w, bot, { x: 90, y: 90 }, "growth");
    const forward = api.turretScore(w, bot, { x: 270, y: 270 }, "growth");
    check(
      "growth turret scoring prefers the safe rear over the forward zone",
      safe > forward,
      `safe=${safe}, forward=${forward}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 40, 350, Math.PI, {
      weapon: "shell",
      utilityQueue: ["freeze"],
    });
    w.turrets = [
      { id: 31, owner: 0, x: 400, y: 40, weapon: "shell", spawnedAt: 5, dead: false },
    ];
    w.tanks = [bot, tank(1, 460, 440, Math.PI, { aiKind: "elite" })];
    const plan = api.updatePlan(w, bot);
    const decision = api.apply(w, bot, baseInput({ throttle: 0, steer: 0, fire: false }));
    check(
      "support upgrade becomes a travel task for a distant owned turret",
      plan.mode === "upgradeTurret" &&
        plan.sourceKind === "freeze" &&
        plan.targetTurretId === 31 &&
        (decision.throttle > 0 || Math.abs(decision.steer) > 0.2) &&
        decision.fire === false,
      `${JSON.stringify(plan)} ${JSON.stringify(decision)}`,
    );
  }

  for (const weapon of ["fragment", "gatling", "laser", "sray", "ricochet"]) {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 40, 300, 0, {
      weapon,
      ammo: weapon === "gatling" ? 10 : 1,
    });
    w.turrets = [
      { id: 41, owner: 0, x: 360, y: 300, weapon: "shell", spawnedAt: 5, dead: false },
    ];
    w.tanks = [bot, tank(1, 450, 40, Math.PI, { aiKind: "elite", shield: 2 })];
    const plan = api.updatePlan(w, bot);
    const decision = api.apply(w, bot, baseInput({ throttle: 1, steer: 1, fire: false }));
    check(
      `${weapon} is aimed at an owned turret to upgrade it`,
      plan.mode === "upgradeTurret" &&
        plan.sourceKind === weapon &&
        decision.fire === true &&
        Math.abs(decision.steer) < 0.02,
      `${JSON.stringify(plan)} ${JSON.stringify(decision)}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 100, 0, { aiKind: "alpha", ammo: 1 });
    const enemy = tank(1, 420, 380, Math.PI, { aiKind: "elite", shield: 1 });
    w.turretRangeGrowthRate = 3;
    w.tanks = [bot, enemy];
    w.turrets = [
      { id: 51, owner: 0, x: 190, y: 100, weapon: "shell", spawnedAt: 5, dead: false },
      {
        id: 52,
        owner: 1,
        x: 320,
        y: 380,
        weapon: "gatling",
        spawnedAt: 5,
        dead: false,
      },
    ];
    const goal = api.deployGoal(w, bot, "turret");
    const separation = goal
      ? Math.hypot(goal.x - 190, goal.y - 100)
      : 0;
    const exposed = api.turretScore(w, bot, { x: 320, y: 380 }, "combat");
    const covered = api.turretScore(w, bot, { x: 110, y: 110 }, "combat");
    check(
      "second-turret planning keeps a real crossfire gap",
      goal && separation >= 92,
      `goal=${JSON.stringify(goal)} separation=${separation}`,
    );
    check(
      "turret-site scoring rejects a spot inside hostile turret coverage",
      covered > exposed,
      `covered=${covered} exposed=${exposed}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 100, 0, { aiKind: "alpha" });
    w.tanks = [bot, tank(1, 430, 430, Math.PI, { aiKind: "elite" })];
    const opportunities = api.collectOpportunities(w, bot);
    const plan = api.updatePlan(w, bot);
    const move = api.apply(w, bot, baseInput({ throttle: 0, steer: 0, fire: false }));
    check(
      "no opportunistic target never falls back to idle spinning",
      !opportunities.some((item) => item.mode === "idle") &&
        plan.mode === "roam" &&
        plan.goal &&
        (move.throttle > 0 || Math.abs(move.steer) > 0.2) &&
        move.fire === false,
      `${JSON.stringify(plan)} ${JSON.stringify(move)}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 40, 280, 0, { aiKind: "alpha" });
    w.tanks = [bot];
    w.turretRangeGrowthRate = 3;
    w.turrets = [
      { id: 71, owner: 1, x: 240, y: 280, weapon: "gatling", spawnedAt: 5, dead: false },
    ];
    const route = api.planRoute(w, bot, { x: 440, y: 280 }, "roam");
    const passesTurret = route.some((cell) => {
      const point = center(w.maze, cell % w.maze.cols, Math.floor(cell / w.maze.cols));
      return Math.hypot(point.x - 240, point.y - 280) < 136;
    });
    check(
      "weighted route search takes a longer detour around hostile turret coverage",
      route.length > 6 && route[0] === 18 && route[route.length - 1] === 23 && !passesTurret,
      JSON.stringify(route),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 207, 200, 0, { aiKind: "alpha" });
    w.tanks = [bot];
    for (let row = 1; row <= 3; row += 1) w.maze.vWalls[3 * w.maze.rows + row] = 1;
    w.maze.boxes = Float32Array.from([233, 80, 14, 240]);
    const decision = api.moveAlongPath(
      w,
      bot,
      baseInput({ throttle: 0.8, steer: 0, fire: true }),
      { x: 440, y: 200 },
      "roam",
      "wall-probe",
    );
    check(
      "route follower never applies forward throttle while the nose is against a wall",
      decision &&
        decision.throttle <= 0 &&
        decision.fire === false &&
        Math.abs(decision.steer) > 0.2,
      JSON.stringify(decision),
    );
  }

  {
    const w = openWorld();
    w.time = 1;
    const bot = tank(0, 40, 40, 0, { aiKind: "alpha" });
    w.tanks = [bot];
    const objective = { x: 440, y: 40 };
    const first = api.moveAlongPath(
      w,
      bot,
      baseInput({ throttle: 0, steer: 0, fire: true }),
      objective,
      "roam",
      "progress-probe",
    );
    w.time = 1.3;
    const second = api.moveAlongPath(
      w,
      bot,
      baseInput({ throttle: 0, steer: 0, fire: true }),
      objective,
      "roam",
      "progress-probe",
    );
    check(
      "no forward displacement while driving triggers reverse recovery",
      first.throttle > 0 && second.throttle < 0 && second.fire === false,
      `${JSON.stringify(first)} ${JSON.stringify(second)}`,
    );
  }

  {
    const w = world(19);
    w.time = 5;
    const bot = tank(0, 100, 100, 0, {
      weapon: "demolition",
      utilityQueue: ["demolition"],
    });
    w.tanks = [bot];
    let tested = null;
    for (let x = 1; x < w.maze.cols && !tested; x += 1) {
      for (let y = 0; y < w.maze.rows && !tested; y += 1) {
        const wall = { orientation: 0, x, y };
        const stances = api.wallStances(w, bot, wall, "demolition");
        if (stances.length) tested = { wall, stances };
      }
    }
    const geom = tested ? engine.h(w.maze, tested.wall) : null;
    check(
      "wall-edit goals use game-validated perpendicular neighbor cells",
      !!tested &&
        tested.stances.every((stance) => {
          const preview = {
            ...bot,
            x: stance.point.x,
            y: stance.point.y,
            angle: stance.angle,
          };
          const resolved = engine.F(w, preview, "demolition");
          return (
            Math.abs(stance.point.x - geom.cx) === 40 &&
            Math.abs(stance.point.y - geom.cy) === 0 &&
            resolved.valid &&
            resolved.wall.x === tested.wall.x &&
            resolved.wall.y === tested.wall.y &&
            resolved.wall.orientation === tested.wall.orientation
          );
        }),
      JSON.stringify(tested),
    );
  }

  {
    const w = world(19);
    w.time = 5;
    const bot = tank(0, 100, 100, 0, {
      weapon: "fortify",
      utilityQueue: ["fortify"],
    });
    w.tanks = [bot];
    let fortifyStance = null;
    for (let x = 1; x < w.maze.cols && !fortifyStance; x += 1) {
      for (let y = 0; y < w.maze.rows && !fortifyStance; y += 1) {
        const wall = { orientation: 0, x, y };
        if (w.maze.vWalls[x * w.maze.rows + y] !== 0) continue;
        const preview = {
          ...bot,
          x: (x - 1) * w.maze.cell + w.maze.cell / 2,
          y: y * w.maze.cell + w.maze.cell / 2,
          angle: 0,
        };
        if (engine.c(w.maze, preview.x, preview.y, 15)) continue;
        const stances = api.wallStances(w, bot, wall, "fortify");
        if (stances.length) fortifyStance = stances[0];
      }
    }
    check(
      "fortify plans an empty wall only from a cell where clicking builds that wall",
      !!fortifyStance,
      JSON.stringify(fortifyStance),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 100, 100, 0, {
      aiKind: "alpha",
      weapon: "shell",
    });
    w.tanks = [bot, tank(1, 430, 430, Math.PI, { aiKind: "elite" })];
    w.crates = [
      { id: 91, x: 132, y: 100, weapon: "shield", taken: false, fall: 0 },
      { id: 92, x: 140, y: 118, weapon: "gatling", taken: false, fall: 0 },
    ];
    const stale = api.updatePlan(w, bot);
    bot.weapon = "turret";
    bot.ammo = 2;
    w.crates.push(
      { id: 93, x: 400, y: 440, weapon: "firePool", taken: false, fall: 0 },
    );
    w.time = 5.1;
    const reserved = api.updatePlan(w, bot);
    const opportunities = api.collectOpportunities(w, bot);
    check(
      "unspent turret cancels a stale loot plan and reserves development for deployment",
      stale.mode === "loot" &&
        (reserved.mode === "carry" || reserved.mode === "turret") &&
        reserved.primaryTask === "develop" &&
        reserved.confidence.develop === 1 &&
        opportunities
          .filter((item) => item.mode === "loot")
          .every((item) => item.reason === "crate-shield" && item.preservesTurret),
      `stale=${JSON.stringify(stale)} reserved=${JSON.stringify(reserved)}`,
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 40, 280, 0, {
      aiKind: "alpha",
      weapon: "turret",
      ammo: 2,
    });
    w.tanks = [bot];
    w.crates = [
      { id: 94, x: 200, y: 280, weapon: "gatling", taken: false, fall: 0 },
    ];
    const route = api.planRoute(w, bot, { x: 440, y: 280 }, "carry");
    check(
      "turret-carry route detours around weapon crates that would overwrite it",
      route.length > 0 &&
        route.includes(18) &&
        route.includes(23) &&
        !route.includes(20),
      JSON.stringify(route),
    );
  }

  {
    const w = openWorld();
    w.time = 5;
    const bot = tank(0, 40, 280, 0, {
      aiKind: "alpha",
      weapon: "turret",
      ammo: 2,
    });
    w.tanks = [bot];
    w.crates = [
      { id: 95, x: 200, y: 280, weapon: "shield", taken: false, fall: 0 },
    ];
    const route = api.planRoute(w, bot, { x: 440, y: 280 }, "carry");
    check(
      "turret-carry route may pass through shields because they do not replace the turret",
      route.includes(18) && route.includes(20) && route.includes(23),
      JSON.stringify(route),
    );
  }
} catch (error) {
  failed += 1;
  lines.push(`FAIL  test harness threw: ${error?.stack ?? error}`);
}

resultNode.textContent = `${lines.join("\n")}\n\n${failed === 0 ? "ALL PASS" : `${failed} FAILED`}`;
resultNode.className = failed === 0 ? "pass" : "fail";
document.body.dataset.testStatus = failed === 0 ? "pass" : "fail";
