import { posts } from './posts/index';
import type { Post } from './posts/index';

const app = document.getElementById('app')!;

const SITE = {
  appUrl: 'https://qumcad.vercel.app',
  repoUrl: 'https://github.com/Tihlumina/qumcad',
  evidenceUrl: 'https://qumcad.vercel.app/#/evidence',
};

function currentSlug(): string | null {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return hash.startsWith('post/') ? hash.slice('post/'.length) : null;
}

function renderNav(active: 'index' | 'post'): string {
  return `
    <nav class="nav">
      <a class="nav-brand" href="#/">Qum<span>cad</span> <em>Journal</em></a>
      <div class="nav-links">
        <a href="#/" class="${active === 'index' ? 'active' : ''}">Posts</a>
        <a href="${SITE.appUrl}">Live app</a>
        <a href="${SITE.evidenceUrl}">Evidence</a>
        <a href="${SITE.repoUrl}">GitHub</a>
      </div>
    </nav>
  `;
}

function renderHero(): string {
  return `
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
  `;
}

function renderFeatured(post: Post): string {
  return `
    <section class="featured">
      <div class="featured-label">Featured post</div>
      <a class="featured-card" href="#/post/${post.slug}">
        <h2 class="featured-title">${post.title}</h2>
        <p class="featured-summary">${post.summary}</p>
        <div class="featured-meta">Read the post →</div>
      </a>
    </section>
  `;
}

function renderPostGrid(posts: Post[]): string {
  return `
    <section class="posts">
      <div class="section-head">
        <h2>All posts</h2>
        <span class="section-count">${posts.length} ${posts.length === 1 ? 'entry' : 'entries'}</span>
      </div>
      <div class="post-grid">
        ${posts
          .map(
            (p) => `
          <a class="post-card" href="#/post/${p.slug}">
  <div class="post-card-title">${p.title}</div>
  <p class="post-card-summary">${p.summary}</p>
  <span class="post-card-cta">Read →</span>
</a>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderAboutStrip(): string {
  return `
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
  `;
}

function renderFooter(): string {
  return `
    <footer class="site-footer">
      <div class="footer-brand">Qum<span>cad</span></div>
      <div class="footer-tag">Make conflicting intents impossible.</div>
      <div class="footer-links">
        <a href="${SITE.appUrl}">Live app</a>
        <a href="${SITE.evidenceUrl}">Evidence Room</a>
        <a href="${SITE.repoUrl}">Source code</a>
      </div>
      <div class="footer-fine">Built for Kiroween 2026 · Resurrection category · TIHLUMINA</div>
    </footer>
  `;
}

function renderIndex(): string {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const [featured, ...rest] = sorted;
  return `
    <main class="page">
      ${renderHero()}
      ${featured ? renderFeatured(featured) : ''}
      ${rest.length ? renderPostGrid(rest) : ''}
      ${renderAboutStrip()}
      ${renderFooter()}
    </main>
  `;
}

function renderPost(post: Post): string {
  return `
    <main class="page page-narrow">
      <a class="back-link" href="#/">← All posts</a>
      <header class="post-header">
        <div class="post-meta">Qumcad</div>
        <h1>${post.title}</h1>
        <p class="post-dek">${post.summary}</p>
      </header>
      <article class="post-body">${post.body}</article>
      <footer class="post-footer">
        <a class="back-link" href="#/">← All posts</a>
        <a class="btn-link" href="${SITE.appUrl}">Try the live demo →</a>
      </footer>
    </main>
  `;
}

function renderNotFound(): string {
  return `
    <main class="page page-narrow">
      <h1>Post not found</h1>
      <p>The post you are looking for does not exist.</p>
      <a class="btn-link" href="#/">← Back to all posts</a>
    </main>
  `;
}

function render(): void {
  const slug = currentSlug();
  if (slug) {
    const post = posts.find((p) => p.slug === slug);
    app.innerHTML = renderNav('post') + (post ? renderPost(post) : renderNotFound());
  } else {
    app.innerHTML = renderNav('index') + renderIndex();
  }
  window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
}

window.addEventListener('hashchange', render);
render();