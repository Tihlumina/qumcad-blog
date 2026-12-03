// import type { Post } from './index';

// export const qumcadPost: Post = {
//   slug: 'qumcad-resurrecting-1856-railway-interlocking',
//   title: 'Qumcad: Resurrecting 1856 Railway Interlocking for Parallel AI Agents',
//   date: '2026-12-03',
//   summary:
//     'How a Victorian signal box became a mutual-exclusion control tower for software agents — and how property-based testing proved the fault.',
//   body: `
//     <p>Modern software teams increasingly run multiple AI agents in parallel. One agent migrates a database schema. Another updates a lockfile. A third deploys to production. Individually, each is safe. Run together against shared resources, they collide — and the failures are silent.</p>

//     <p>Traditional coordination — locks, queues, human review — is too coarse and too slow for agents that operate in seconds. The problem demands a mechanism that makes conflicting intents <em>impossible</em>, not merely discouraged.</p>

//     <p>That is the problem Qumcad solves. It is built for Kiroween 2026 in the Resurrection category.</p>

//     <h2>The 1856 solution</h2>

//     <p>In 1856, British railways faced an identical problem. Two signalmen could clear conflicting routes into the same junction, and trains would collide. Their solution was <strong>mechanical interlocking</strong>: iron bars and tappets that made pulling a conflicting lever <em>physically impossible</em>. The machine, not the operator, enforced the rule.</p>

//     <p>Qumcad applies that discipline to software:</p>

//     <ul>
//       <li>Each <strong>lever</strong> is an agent intent — a schema migration, a lockfile update, a deployment.</li>
//       <li>Each <strong>interlocking rule</strong> is a hard constraint expressed in EARS format.</li>
//       <li>When a conflicting pull is attempted, the engine <strong>blocks it</strong> and returns the exact rule it violated.</li>
//       <li>An <strong>independent oracle</strong> asserts two correctness properties against the physical state after every operation.</li>
//       <li>A <strong>property-based test suite</strong> generates random lever sequences, finds any conflict the engine misses, and shrinks it to a minimal counterexample.</li>
//     </ul>

//     <h2>The architecture</h2>

//     <p>Qumcad has three modules, each with one job.</p>

//     <p><strong>The interlocking engine</strong> (<code>src/lib/interlocking.ts</code>) holds the state of eight levers and the Tappet locking matrix. <code>attemptPull(state, lever, preset)</code> returns <code>{ allowed: true }</code> or <code>{ allowed: false, reason: "EARS-ILK-01: ..." }</code>.</p>

//     <p><strong>The independent oracle</strong> (<code>src/lib/topology-oracle.ts</code>) exports a single function:</p>

//     <pre><code>evaluatePhysicalTopology(state: InterlockState): OracleResult</code></pre>

//     <p>It takes <strong>only</strong> the lever state. It has no parameter for the preset ID and no access to the interlocking rules. It asserts two properties:</p>

//     <ul>
//       <li><strong>P1 — No conflicting routes:</strong> no two active routes may occupy overlapping physical track blocks.</li>
//       <li><strong>P2 — Signal/point lock integrity:</strong> every cleared signal must have its points aligned and its FPL plunged.</li>
//     </ul>

//     <p>This separation is the design decision that makes the whole approach work. If the engine has a bug, the oracle does not share it.</p>

//     <p><strong>The property-based test suite</strong> (<code>src/lib/pbt-exorcist.ts</code>) uses fast-check to generate <strong>unfiltered</strong> random sequences of lever operations. After every single step it asks the oracle whether P1 and P2 still hold.</p>

//     <h2>The fault, and the proof</h2>

//     <p>The <code>CURSED_MISSING_CROSSOVER_LOCK</code> preset removes exactly one lock: the crossover between the Builder Agent (<code>signal1</code>) and the Deployer Agent (<code>signal4</code>). Every other rule stays in force.</p>

//     <p>Here is the evidence from a real run:</p>

//     <pre><code>{
//   "runs": 850,
//   "numShrinks": 5,
//   "seed": 1801376230,
//   "failed": true,
//   "shrinkRatio": 1.8333333333333333,
//   "violations": [
//     "P1_NO_CONFLICTING_ROUTES: signal1 and signal4 are both cleared, occupying the shared junction-throat block"
//   ]
// }</code></pre>

//     <p>The original counterexample was eleven steps. Shrinking removed five operations and kept six — the smallest sequence that still reproduces the collision:</p>

//     <pre><code>point5 PULL → point2 PULL → fpl3 PULL → fpl6 PULL → signal1 PULL → signal4 PULL</code></pre>

//     <p>Seed <code>1801376230</code> replays it exactly. Anyone can read that six-step sequence and see the exact operations that break the CURSED preset, without reading a line of implementation code.</p>

//     <h2>Built with Kiro</h2>

//     <p>Qumcad was built with Kiro's Spec-Driven Development workflow.</p>

//     <ul>
//       <li><strong>Specs</strong> in <code>.kiro/specs/qumcad/</code>: EARS requirements, a design with the P1/P2 correctness properties, and a dependency-ordered task plan.</li>
//       <li><strong>Steering</strong> in <code>.kiro/steering/</code>: product, tech constraints (including the oracle-independence rule), and module boundaries.</li>
//       <li><strong>Hooks</strong> in <code>.kiro/hooks/pbt-on-save.json</code>: runs the property suite on every save under <code>src/lib/</code>.</li>
//     </ul>

//     <p>One concrete trace: <code>tech.md</code> states <em>"the oracle must never receive or read presetId."</em> That rule produced the <code>evaluatePhysicalTopology(state: InterlockState)</code> signature with no preset parameter — and that signature is what makes the property-based test trustworthy.</p>

//     <h2>What I learned</h2>

//     <p>Property-based testing changes what "tested" means. A unit test confirms that a specific case works. A property test asks whether an invariant holds across <em>every</em> sequence the generator can produce — and when it fails, the shrinker hands you the smallest counterexample, which is often the most legible form of the bug.</p>

//     <p>The Victorian analogy is not just a theme. Mechanical interlocking and property-based testing are the same idea in two materials: make the failure mode impossible, then prove it.</p>

//     <p><a href="https://qumcad.vercel.app">Live demo</a> · <a href="https://github.com/Tihlumina/qumcad">Source code</a> · <a href="https://qumcad.vercel.app/#/evidence">Evidence Room</a></p>
//   `,
// };



import type { Post } from './types';

export const qumcadPost: Post = {
  slug: 'qumcad-resurrecting-1856-railway-interlocking',
  title: 'Qumcad: Resurrecting 1856 Railway Interlocking for Parallel AI Agents',
  date: '',
  summary:
    'How a Victorian signal box became a mutual-exclusion control tower for software agents — and how property-based testing proved the fault.',
  body: `
    <p>Modern software teams increasingly run multiple AI agents in parallel. One agent migrates a database schema. Another updates a lockfile. A third deploys to production. Individually, each is safe. Run together against shared resources, they collide — and the failures are silent.</p>

    <p>Traditional coordination — locks, queues, human review — is too coarse and too slow for agents that operate in seconds. The problem demands a mechanism that makes conflicting intents <em>impossible</em>, not merely discouraged.</p>

    <p>That is the problem Qumcad solves. It is built for Kiroween 2026 in the Resurrection category.</p>

    <h2>The 1856 solution</h2>

    <p>In 1856, British railways faced an identical problem. Two signalmen could clear conflicting routes into the same junction, and trains would collide. Their solution was <strong>mechanical interlocking</strong>: iron bars and tappets that made pulling a conflicting lever <em>physically impossible</em>. The machine, not the operator, enforced the rule.</p>

    <p>Qumcad applies that discipline to software:</p>

    <ul>
      <li>Each <strong>lever</strong> is an agent intent — a schema migration, a lockfile update, a deployment.</li>
      <li>Each <strong>interlocking rule</strong> is a hard constraint expressed in EARS format.</li>
      <li>When a conflicting pull is attempted, the engine <strong>blocks it</strong> and returns the exact rule it violated.</li>
      <li>An <strong>independent oracle</strong> asserts two correctness properties against the physical state after every operation.</li>
      <li>A <strong>property-based test suite</strong> generates random lever sequences, finds any conflict the engine misses, and shrinks it to a minimal counterexample.</li>
    </ul>

    <h2>The architecture</h2>

    <p>Qumcad has three modules, each with one job.</p>

    <p><strong>The interlocking engine</strong> (<code>src/lib/interlocking.ts</code>) holds the state of eight levers and the Tappet locking matrix. <code>attemptPull(state, lever, preset)</code> returns <code>{ allowed: true }</code> or <code>{ allowed: false, reason: "EARS-ILK-01: ..." }</code>.</p>

    <p><strong>The independent oracle</strong> (<code>src/lib/topology-oracle.ts</code>) exports a single function:</p>

    <pre><code>evaluatePhysicalTopology(state: InterlockState): OracleResult</code></pre>

    <p>It takes <strong>only</strong> the lever state. It has no parameter for the preset ID and no access to the interlocking rules. It asserts two properties:</p>

    <ul>
      <li><strong>P1 — No conflicting routes:</strong> no two active routes may occupy overlapping physical track blocks.</li>
      <li><strong>P2 — Signal/point lock integrity:</strong> every cleared signal must have its points aligned and its FPL plunged.</li>
    </ul>

    <p>This separation is the design decision that makes the whole approach work. If the engine has a bug, the oracle does not share it.</p>

    <p><strong>The property-based test suite</strong> (<code>src/lib/pbt-exorcist.ts</code>) uses fast-check to generate <strong>unfiltered</strong> random sequences of lever operations. After every single step it asks the oracle whether P1 and P2 still hold.</p>

    <h2>The fault, and the proof</h2>

    <p>The <code>CURSED_MISSING_CROSSOVER_LOCK</code> preset removes exactly one lock: the crossover between the Builder Agent (<code>signal1</code>) and the Deployer Agent (<code>signal4</code>). Every other rule stays in force.</p>

    <p>Here is the evidence from a real run:</p>

    <pre><code>{
  "runs": 850,
  "numShrinks": 5,
  "seed": 1801376230,
  "failed": true,
  "shrinkRatio": 1.8333333333333333,
  "violations": [
    "P1_NO_CONFLICTING_ROUTES: signal1 and signal4 are both cleared, occupying the shared junction-throat block"
  ]
}</code></pre>

    <p>The original counterexample was eleven steps. Shrinking removed five operations and kept six — the smallest sequence that still reproduces the collision:</p>

    <pre><code>point5 PULL → point2 PULL → fpl3 PULL → fpl6 PULL → signal1 PULL → signal4 PULL</code></pre>

    <p>Seed <code>1801376230</code> replays it exactly. Anyone can read that six-step sequence and see the exact operations that break the CURSED preset, without reading a line of implementation code.</p>

    <h2>Built with Kiro</h2>

    <p>Qumcad was built with Kiro's Spec-Driven Development workflow.</p>

    <ul>
      <li><strong>Specs</strong> in <code>.kiro/specs/qumcad/</code>: EARS requirements, a design with the P1/P2 correctness properties, and a dependency-ordered task plan.</li>
      <li><strong>Steering</strong> in <code>.kiro/steering/</code>: product, tech constraints (including the oracle-independence rule), and module boundaries.</li>
      <li><strong>Hooks</strong> in <code>.kiro/hooks/pbt-on-save.json</code>: runs the property suite on every save under <code>src/lib/</code>.</li>
    </ul>

    <p>One concrete trace: <code>tech.md</code> states <em>"the oracle must never receive or read presetId."</em> That rule produced the <code>evaluatePhysicalTopology(state: InterlockState)</code> signature with no preset parameter — and that signature is what makes the property-based test trustworthy.</p>

    <h2>What I learned</h2>

    <p>Property-based testing changes what "tested" means. A unit test confirms that a specific case works. A property test asks whether an invariant holds across <em>every</em> sequence the generator can produce — and when it fails, the shrinker hands you the smallest counterexample, which is often the most legible form of the bug.</p>

    <p>The Victorian analogy is not just a theme. Mechanical interlocking and property-based testing are the same idea in two materials: make the failure mode impossible, then prove it.</p>

    <p><a href="https://qumcad.vercel.app">Live demo</a> · <a href="https://github.com/Tihlumina/qumcad">Source code</a> · <a href="https://qumcad.vercel.app/#/evidence">Evidence Room</a></p>
  `,
};