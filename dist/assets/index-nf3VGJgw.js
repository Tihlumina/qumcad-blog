(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[{slug:`qumcad-resurrecting-1856-railway-interlocking`,title:`Qumcad: Resurrecting 1856 Railway Interlocking for Parallel AI Agents`,date:``,summary:`How a Victorian signal box became a mutual-exclusion control tower for software agents — and how property-based testing proved the fault.`,body:`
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
  `}],t=document.getElementById(`app`),n={appUrl:`https://qumcad.vercel.app`,repoUrl:`https://github.com/Tihlumina/qumcad`,evidenceUrl:`https://qumcad.vercel.app/#/evidence`};function r(){let e=window.location.hash.replace(/^#\/?/,``);return e.startsWith(`post/`)?e.slice(5):null}function i(e){return`
    <nav class="nav">
      <a class="nav-brand" href="#/">Qum<span>cad</span> <em>Journal</em></a>
      <div class="nav-links">
        <a href="#/" class="${e===`index`?`active`:``}">Posts</a>
        <a href="${n.appUrl}">Live app</a>
        <a href="${n.evidenceUrl}">Evidence</a>
        <a href="${n.repoUrl}">GitHub</a>
      </div>
    </nav>
  `}function a(){return`
    <section class="hero">
      <div class="hero-eyebrow">Kiroween 2026 · Resurrection</div>
      <h1 class="hero-title">Building Qumcad</h1>
      <p class="hero-lede">
        Notes on resurrecting an 1856 railway signal box as a mutual-exclusion control tower
        for parallel AI agents — the architecture, the property-based proofs, and the Kiro
        workflow that kept the code accountable to the spec.
      </p>
      <div class="hero-stats">
        <div class="hero-stat"><span class="hero-stat-value">8</span><span class="hero-stat-label">interlocked levers</span></div>
        <div class="hero-stat"><span class="hero-stat-value">54</span><span class="hero-stat-label">passing tests</span></div>
        <div class="hero-stat"><span class="hero-stat-value">6</span><span class="hero-stat-label">step minimal counterexample</span></div>
        <div class="hero-stat"><span class="hero-stat-value">2</span><span class="hero-stat-label">correctness properties</span></div>
      </div>
    </section>
  `}function o(e){return`
    <section class="featured">
      <div class="featured-label">Featured post</div>
      <a class="featured-card" href="#/post/${e.slug}">
        <h2 class="featured-title">${e.title}</h2>
        <p class="featured-summary">${e.summary}</p>
        <div class="featured-meta">Read the post →</div>
      </a>
    </section>
  `}function s(e){return`
    <section class="posts">
      <div class="section-head">
        <h2>All posts</h2>
        <span class="section-count">${e.length} ${e.length===1?`entry`:`entries`}</span>
      </div>
      <div class="post-grid">
        ${e.map(e=>`
          <a class="post-card" href="#/post/${e.slug}">
  <div class="post-card-title">${e.title}</div>
  <p class="post-card-summary">${e.summary}</p>
  <span class="post-card-cta">Read →</span>
</a>
        `).join(``)}
      </div>
    </section>
  `}function c(){return`
    <section class="about-strip">
      <div class="about-col">
        <h3>The problem</h3>
        <p>Parallel AI agents collide on shared resources — schema, lockfile, deployment. The failures are silent.</p>
      </div>
      <div class="about-col">
        <h3>The resurrection</h3>
        <p>Mechanical interlocking made conflicting railway routes physically impossible. Qumcad applies the same discipline to agent intents.</p>
      </div>
      <div class="about-col">
        <h3>The proof</h3>
        <p>An independent oracle asserts P1 and P2 after every step. fast-check finds the fault and shrinks it to six steps.</p>
      </div>
    </section>
  `}function l(){return`
    <footer class="site-footer">
      <div class="footer-brand">Qum<span>cad</span></div>
      <div class="footer-tag">Make conflicting intents impossible.</div>
      <div class="footer-links">
        <a href="${n.appUrl}">Live app</a>
        <a href="${n.evidenceUrl}">Evidence Room</a>
        <a href="${n.repoUrl}">Source code</a>
      </div>
      <div class="footer-fine">Built for Kiroween 2026 · Resurrection category · TIHLUMINA</div>
    </footer>
  `}function u(){let[t,...n]=[...e].sort((e,t)=>t.date.localeCompare(e.date));return`
    <main class="page">
      ${a()}
      ${t?o(t):``}
      ${n.length?s(n):``}
      ${c()}
      ${l()}
    </main>
  `}function d(e){return`
    <main class="page page-narrow">
      <a class="back-link" href="#/">← All posts</a>
      <header class="post-header">
        <div class="post-meta">Qumcad</div>
        <h1>${e.title}</h1>
        <p class="post-dek">${e.summary}</p>
      </header>
      <article class="post-body">${e.body}</article>
      <footer class="post-footer">
        <a class="back-link" href="#/">← All posts</a>
        <a class="btn-link" href="${n.appUrl}">Try the live demo →</a>
      </footer>
    </main>
  `}function f(){return`
    <main class="page page-narrow">
      <h1>Post not found</h1>
      <p>The post you are looking for does not exist.</p>
      <a class="btn-link" href="#/">← Back to all posts</a>
    </main>
  `}function p(){let n=r();if(n){let r=e.find(e=>e.slug===n);t.innerHTML=i(`post`)+(r?d(r):f())}else t.innerHTML=i(`index`)+u();window.scrollTo({top:0,behavior:`instant`})}window.addEventListener(`hashchange`,p),p();