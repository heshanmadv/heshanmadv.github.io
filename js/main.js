/* ==========================================================================
   THE CONTROL PLANE — main.js
   0  DATA            all editable content lives here (CV facts + placeholders)
   1  Utilities
   2  Content rendering (reads DATA, writes the markup)
   3  Theme · Toast · Confetti
   4  Boot sequence
   5  Nav · scroll engine · reveal system
   6  Hero: scramble, role rotator, pod canvas
   7  Pointer effects: magnetic buttons, tilt
   8  Stack graph
   9  Journey (tabs, stage lighting, accordions)
   10 Projects: details modal, CT widget
   12 Contact
   13 Command palette · Terminal
   14 Init
   ========================================================================== */
'use strict';

/* ==========================================================================
   0. DATA — edit this object to change the site's content
   Any value starting with "YOUR_" is a placeholder (rendered as a disabled link).
   ========================================================================== */
// Skill item: name, optional icon (d:<devicon slug> or s:<simple-icons slug>). Items without an icon show as text chips.
const T = (n, i) => ({ n, i });

const DATA = {
  name: 'Vimuktha Heshan',
  first: 'Vimuktha',
  last: 'Heshan',
  roles: ['DevOps Engineer', 'AI Agent Builder', 'Full-Stack Developer'],
  sub: 'CSE undergraduate at the University of Moratuwa, interested in cloud-native DevOps, full-stack development and AI agents.',

  contact: {
    email: 'vimuktha.22@cse.mrt.ac.lk',
    phone: '+94 70 355 9132',
    phoneRaw: '+94703559132',
    // Create a free form at https://formspree.io and paste its ID here. Until then the form opens your mail app.
    formEndpoint: 'https://formspree.io/f/YOUR_FORM_ID'
  },
  links: {
    github: 'https://github.com/heshanmadv',   // CV shows the handle "heshanmadv"; please verify the URL
    linkedin: 'https://www.linkedin.com/in/vimuktha-heshan-659733356/'              // CV shows "Vimuktha Heshan" with no URL text
  },

  // About: a short intro. The full internship detail lives in Journey, projects in Projects.
  bio: [
    'I\'m a <strong>Computer Science &amp; Engineering</strong> undergraduate at the <strong>University of Moratuwa</strong> with interests in <strong>cloud-native DevOps</strong>, <strong>full-stack development</strong> and <strong>LLM-based agentic systems</strong>.',
    'During my internship at <strong>CodeGen International</strong>, I built <strong>CI/CD pipelines</strong> with GitLab CI and Docker, deployed services to <strong>Kubernetes on AWS</strong> with Terraform, and developed an <strong>agentic chatbot</strong> using LangGraph. I\'m currently working on my final-year research in <strong>resource-efficient chest CT classification</strong>.'
  ],

  // Only numbers that appear in the CV.
  stats: [
    { n: 6, label: 'months internship' },
    { n: 7, suffix: '+', label: 'projects' }
  ],

  skills: {
    groups: [
      { id: 'lang', name: 'Languages', glyph: '{ }', desc: 'Core languages across backend, frontend, systems and data work.',
        items: [T('Java', 'd:java'), T('Python', 'd:python'), T('JavaScript', 'd:javascript'), T('TypeScript', 'd:typescript'), T('C++', 'd:cplusplus'), T('SQL')] },
      { id: 'web', name: 'Web Development', glyph: '</>', desc: 'Frontends and backend services, from React and Angular to Spring Boot and FastAPI.',
        items: [T('React.js', 'd:react'), T('Node.js', 'd:nodejs'), T('Angular', 'd:angular'), T('Spring Boot', 'd:spring'), T('FastAPI', 'd:fastapi'), T('RabbitMQ', 'd:rabbitmq'), T('JWT / OAuth'), T('Microservices')] },
      { id: 'devops', name: 'DevOps', glyph: '⚙', desc: 'Containers, Kubernetes, infrastructure as code, CI/CD, GitOps and monitoring.',
        items: [T('Docker', 'd:docker'), T('Kubernetes', 'd:kubernetes'), T('Helm', 'd:helm'), T('Terraform', 'd:terraform'), T('Argo CD', 'd:argocd'), T('GitHub Actions', 'd:githubactions'), T('GitLab CI', 'd:gitlab'), T('Prometheus', 'd:prometheus'), T('Grafana', 'd:grafana'), T('Consul', 'd:consul'), T('JFrog', 's:jfrog'), T('Backstage', 's:backstage')] },
      { id: 'cloud', name: 'Cloud', glyph: '☁', desc: 'Public cloud platforms and managed services.',
        items: [T('AWS', 'd:amazonwebservices'), T('Google Cloud', 'd:googlecloud'), T('Oracle', 'd:oracle')] },
      { id: 'data', name: 'Databases', glyph: 'DB', desc: 'Relational, document and search databases.',
        items: [T('PostgreSQL', 'd:postgresql'), T('MySQL', 'd:mysql'), T('MongoDB', 'd:mongodb'), T('MariaDB', 'd:mariadb'), T('OpenSearch', 's:opensearch')] },
      { id: 'ai', name: 'AI Automation', glyph: '✦', desc: 'LLM integration, agent frameworks and MCP servers.',
        items: [T('LangChain', 's:langchain'), T('LangGraph', 's:langgraph'), T('MCP Servers', 's:modelcontextprotocol'), T('PyTorch', 'd:pytorch'), T('LLM Integration')] }
    ],
    // Which tools work together (drives the hover highlight)
    edges: [
      ['Docker', 'Kubernetes'], ['Kubernetes', 'Helm'], ['Kubernetes', 'Argo CD'], ['Kubernetes', 'EKS'], ['Kubernetes', 'Prometheus'],
      ['Prometheus', 'Grafana'], ['Terraform', 'EKS'], ['Terraform', 'Consul'], ['Terraform', 'AWS'], ['EKS', 'AWS'], ['ECS', 'AWS'],
      ['ECS', 'Docker'], ['GitLab CI', 'Docker'], ['GitLab CI', 'JFrog'], ['GitHub Actions', 'Docker'], ['GitHub Actions', 'Google Cloud'],
      ['Argo CD', 'Helm'], ['Backstage', 'Argo CD'], ['Backstage', 'React.js'], ['Backstage', 'TypeScript'],
      ['Backstage', 'PostgreSQL'], ['FastAPI', 'Python'], ['FastAPI', 'EKS'], ['FastAPI', 'LangGraph'], ['LangGraph', 'LangChain'],
      ['LangGraph', 'OpenSearch'], ['LangGraph', 'MCP Servers'], ['LangChain', 'LLM Integration'], ['LLM Integration', 'MCP Servers'],
      ['Spring Boot', 'Java'], ['Spring Boot', 'JFrog'], ['Spring Boot', 'RabbitMQ'], ['Spring Boot', 'PostgreSQL'], ['Spring Boot', 'MongoDB'],
      ['Spring Boot', 'Microservices'], ['Microservices', 'Kubernetes'], ['Microservices', 'RabbitMQ'], ['JWT / OAuth', 'Angular'],
      ['JWT / OAuth', 'Spring Boot'], ['JWT / OAuth', 'FastAPI'], ['Node.js', 'React.js'], ['Node.js', 'MySQL'], ['Node.js', 'JavaScript'],
      ['React.js', 'TypeScript'], ['React.js', 'JavaScript'], ['Angular', 'TypeScript'], ['PyTorch', 'Python'], ['Oracle', 'MariaDB'],
      ['Oracle', 'Java'], ['MariaDB', 'Java'], ['SQL', 'PostgreSQL'], ['SQL', 'MySQL'], ['SQL', 'MariaDB']
    ]
  },

  // Journey > Experience: the only place internship work is described.
  // Stages follow the real work (the CV makes no testing or monitoring claims for the internship).
  pipeline: {
    run: {
      title: 'Software Engineering Intern',
      org: 'CodeGen International · Virgin Holiday Team',
      period: 'Dec 2025 – Jun 2026'
    },
    stages: [
      { label: 'Build', state: 'artifacts published', items: [
        'Built <b>GitLab CI pipelines</b> and <b>Docker images</b> for the Python (FastAPI) AI service.',
        'Prepared the Java backend for production: <b>6 services</b> and <b>8 shared libraries</b>, with CI pipelines publishing them to <b>JFrog</b>.'
      ] },
      { label: 'Secure', state: 'guardrails in place', items: [
        'Designed and implemented a <b>PII anonymization layer</b> that stops personal data from reaching the LLM.',
        'Implemented <b>JWT authentication</b> across Angular, Java and Python services, using TBX Pass as the identity provider.'
      ] },
      { label: 'Deploy', state: 'running on EKS', items: [
        'Took the AI service to production on <b>Kubernetes (EKS)</b>, with <b>Terraform</b> infrastructure and <b>Consul</b> configuration.',
        'Started the <b>EKS deployment pipeline</b> for the Java backend.'
      ] },
      { label: 'Deliver', state: 'features delivered', items: [
        'Built an <b>agentic chatbot</b> with LangGraph and OpenSearch.',
        'Developed Angular and FastAPI features for the <b>Business Trends</b> page.',
        'Built a Java scheduler that processes <b>millions of Oracle records</b> into MariaDB.'
      ] }
    ]
  },

  // Journey > Education and Certifications
  education: [
    { title: 'BSc Eng Hons, Computer Science & Engineering', place: 'University of Moratuwa', when: '2023 – Present', lines: [] },
    { title: 'Kuliyapitiya Central College', place: 'Kuliyapitiya', when: 'School', lines: [{ text: 'G.C.E A/L 2021/2022: 3A', badge: 'Island Rank 54' }, 'G.C.E O/L 2018: 9A'] },
    { title: 'Vice-Captain, School Cricket Team', place: 'Kuliyapitiya Central College', when: 'Extracurricular', lines: [] }
  ],
  certifications: [
    { title: 'Introduction to LangChain - Python', place: 'LangChain Academy', url: 'https://academy.langchain.com/certificates/clitm7efjz' },
    { title: 'Introduction to LangGraph - Python', place: 'LangChain Academy', url: 'https://academy.langchain.com/certificates/biscugrai1' },
    { title: 'Kubernetes for Beginners', place: 'KodeKloud', url: 'https://kodekloud.com/courses/crash-course-kubernetes-for-absolute-beginners?certificate_id=c6ffe56d-59a4-4168-b628-fe061104c800' },
    { title: 'Terraform Challenges', place: 'KodeKloud', url: 'https://kodekloud.com/courses/terraform-challenges?certificate_id=6fc2769b-184e-4fde-8d81-681c44069da7' },
    { title: 'Amazon Elastic Container Service (AWS ECS)', place: 'KodeKloud', url: 'https://kodekloud.com/courses/amazon-elastic-container-service-aws-ecs?certificate_id=a843afad-3f8f-4b74-a8b6-36b4bb02f9ea' }
  ],

  // Projects: the only place projects are described. `short` shows on the card, the rest in the details popup.
  projects: [
    {
      id: 'fyp', status: 'progress', period: '2026 – Present', widget: 'ct',
      title: 'Resource-Efficient Multi-Abnormality Chest CT Classification',
      tag: 'FYP',
      short: 'A resource-efficient, 2D slice-based chest CT classification pipeline using pretrained vision encoders.',
      stack: ['Python', 'PyTorch'],
      links: [],
      problem: 'Classify multiple abnormalities in chest CT studies in a resource-efficient way, and keep performance up across different CT domains.',
      approach: 'A 2D slice-based pipeline: pretrained vision encoders embed individual slices, study-level aggregation combines them, and a multi-label classifier predicts the abnormalities. I am investigating computationally efficient slice selection and local domain adaptation.',
      outcome: 'In progress (2026 – present). No results are published here yet.'
    },
    {
      id: 'idp', art: 'idp', status: 'progress', period: '2026 – Present',
      title: 'Adaptive Internal Developer Platform',
      tag: 'Platform',
      short: 'A self-service developer portal with adaptive deployment templates, GitOps delivery and monitoring.',
      stack: ['Backstage', 'Terraform', 'Argo CD', 'Helm', 'Grafana', 'Kubernetes', 'Prometheus', 'Docker', 'React', 'TypeScript', 'PostgreSQL'],
      links: [{ label: 'GitHub', url: 'https://github.com/heshanmadv/IDP' }],
      problem: 'Projects with different architectures and deployment targets need different deployment setups.',
      approach: 'A self-service portal built on Backstage: software catalog, project templates, documentation, GitHub authentication and role-based access. Adaptive deployment templates cover different project architectures and targets, delivered with GitOps (Argo CD) and monitored with Prometheus and Grafana.',
      outcome: 'In progress (2026 – present).'
    },
    {
      id: 'levelup', art: 'levelup', status: 'shipped', period: '2025',
      title: 'LevelUp: E-Learning Platform',
      tag: 'E-learning',
      short: 'A subscription-based online course platform built as microservices.',
      stack: ['Spring Boot', 'React', 'MongoDB', 'PostgreSQL', 'RabbitMQ', 'Docker', 'Kubernetes', 'GitHub Actions', 'Google Cloud'],
      links: [{ label: 'GitHub', url: 'https://github.com/orgs/CS3203SEP-Group-11/repositories' }, { label: 'Video', url: 'https://www.youtube.com/watch?v=Fw5Ln21RdPA' }],
      problem: 'A subscription-based learning platform needs secure access, content delivery and learner progress in one system.',
      approach: 'Microservices architecture with Spring Boot and React; JWT and OAuth authentication with role-based access; RabbitMQ in the stack; Docker, Kubernetes, GitHub Actions and Google Cloud for delivery.',
      outcome: 'Course content delivery, quizzes, progress tracking, certificate generation and email notifications.'
    },
    {
      id: 'nexi', art: 'nexi', status: 'shipped', period: '2024',
      title: 'Nexi SCMS: Supply Chain Management System',
      tag: 'Logistics',
      short: 'A full-stack logistics system for order tracking and delivery scheduling.',
      stack: ['React', 'Node.js', 'MySQL'],
      links: [{ label: 'GitHub', url: 'https://github.com/hirunanimesh/Nexi_SCMS' }],
      problem: 'Logistics needs order tracking and delivery scheduling across rail and truck delivery modes.',
      approach: 'A full-stack system with React, Node.js and MySQL: order tracking, delivery scheduling, driver assignment, and an analytics dashboard for monitoring deliveries.',
      outcome: 'Delivered in 2024 as a full-stack logistics system with an analytics dashboard.'
    },
    {
      id: 'tasks', art: 'tasks', status: 'shipped', period: '',
      title: 'Task Manager: Microservices System',
      tag: 'Microservices',
      short: 'A task management system built as Spring Boot microservices with secure JWT authentication.',
      stack: ['Spring Boot', 'Eureka', 'Spring Cloud Gateway', 'React', 'Redux Toolkit', 'Tailwind CSS', 'MySQL', 'JWT', 'Maven'],
      links: [{ label: 'GitHub', url: 'https://github.com/heshanmadv/Task-Manegment' }],
      problem: 'A task system with users, roles and task submissions needs independent services behind one secure entry point.',
      approach: 'Separate Spring Boot services for users and authentication, tasks and submissions, registered with a Eureka service-discovery server and exposed through an API gateway. JWT-based authentication with Spring Security and BCrypt-hashed passwords; a React frontend with Redux Toolkit and Tailwind CSS.',
      outcome: 'Task create, read, update and delete, user role management, task submissions with GitHub links, and a secure API gateway.'
    },
    {
      id: 'rpal', art: 'rpal', status: 'shipped', period: 'Semester 4',
      title: 'RPAL Interpreter',
      tag: 'Compilers',
      short: 'An interpreter for the Right-reference Pure Applicative Language, built for the Programming Languages module.',
      stack: ['Python', 'Pytest'],
      links: [{ label: 'GitHub', url: 'https://github.com/heshanmadv/Rpal-Interpreter' }],
      problem: 'Build a working interpreter for RPAL (CS3513, Programming Languages) whose output matches the reference rpal.exe.',
      approach: 'A full pipeline in Python: lexical analyser, recursive-descent parser, Abstract Syntax Tree (AST) generator, Standardized Tree (ST) transformer, and an evaluator based on a Control Stack Environment (CSE) machine. Command-line flags print the source, the AST or the ST.',
      outcome: 'Runs RPAL programs end to end, with Pytest suites checking the AST and ST output against expected results.'
    }
  ],

  cricketLine: 'Off the pitch, I still celebrate a clean deploy like a wicket. Howzat?'
};

/* ==========================================================================
   1. UTILITIES
   ========================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const reduceMQ = window.matchMedia('(prefers-reduced-motion: reduce)');
const fineMQ = window.matchMedia('(hover: hover) and (pointer: fine)');
const prefersReduced = () => reduceMQ.matches;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const isPlaceholder = (u) => !u || /^YOUR_/.test(u);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const mulberry32 = (a) => () => { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const GROUP_COLOR = { lang: '--g-lang', web: '--g-backend', data: '--g-data', devops: '--g-devops', cloud: '--g-cloud', ai: '--g-ai' };
const groupVar = (id) => `var(${GROUP_COLOR[id] || '--green'})`;

/* A link that is still a placeholder is rendered as a disabled control, never as a broken link. */
function linkHTML(label, url, cls = 'link-btn') {
  if (isPlaceholder(url)) {
    return `<a class="${cls} is-placeholder" href="#contact" data-placeholder="${esc(url || 'URL')}" title="Add this link in js/main.js (${esc(url || '')})" aria-disabled="true">${esc(label)}<span class="sr-only"> (link not added yet)</span></a>`;
  }
  return `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`;
}

/* ==========================================================================
   2. CONTENT RENDERING
   ========================================================================== */
function renderContent() {
  // Hero
  $('#heroSub').textContent = DATA.sub;
  $('#roleRotator').textContent = DATA.roles[0];
  $('#nameFirst').textContent = DATA.first;
  $('#nameLast').textContent = DATA.last;
  $('#year').textContent = new Date().getFullYear();
  $('#heroSocial').innerHTML = [
    linkHTML('GitHub', DATA.links.github, 'social'),
    linkHTML('LinkedIn', DATA.links.linkedin, 'social'),
    `<a class="social" href="mailto:${esc(DATA.contact.email)}">Email</a>`
  ].map((a) => `<li>${a}</li>`).join('');

  // About
  $('#aboutBio').innerHTML = DATA.bio.map((p) => `<p>${p}</p>`).join('');
  $('#stats').innerHTML = DATA.stats.map((s) =>
    `<li class="stat"><span class="stat-num" data-count="${s.n}" data-dec="${s.dec || 0}" data-suffix="${s.suffix || ''}">0</span><span class="stat-label">${esc(s.label)}</span></li>`).join('');

  // Skills: chips + mobile list
  const chips = [`<button class="cat-chip" type="button" data-group="all" aria-pressed="true" style="--c:var(--green)"><i></i>All</button>`]
    .concat(DATA.skills.groups.map((g) => `<button class="cat-chip" type="button" data-group="${g.id}" aria-pressed="false" style="--c:${groupVar(g.id)}"><i></i>${esc(g.name)}</button>`));
  $('#skillChips').innerHTML = chips.join('');
  $('#skillCards').innerHTML = DATA.skills.groups.map((g) => {
    const tools = g.items.filter((it) => it.i), chips = g.items.filter((it) => !it.i);
    return `<article class="skill-card" style="--c:${groupVar(g.id)}">
      <header><span class="skill-ico mono" aria-hidden="true">${esc(g.glyph)}</span><h3>${esc(g.name)}</h3></header>
      <p>${esc(g.desc)}</p>
      <ul class="tools">${tools.map(toolHTML).join('')}</ul>
      ${chips.length ? `<ul class="skill-chips">${chips.map((it) => `<li>${esc(it.n)}</li>`).join('')}</ul>` : ''}
    </article>`;
  }).join('');

  // Journey: experience pipeline, education, certifications
  const r = DATA.pipeline.run;
  $('#runCard').innerHTML = `
    <div><h3>${esc(r.title)}</h3><p class="mono">${esc(r.org)}</p></div>
    <span class="badge badge-green mono">${esc(r.period)}</span>`;
  $('#pipeIntern').innerHTML = stagesHTML(DATA.pipeline.stages, 'in');
  $('#eduList').innerHTML = DATA.education.map((e) => entryHTML(e.when, e.title, e.place, e.lines)).join('');
  $('#certList').innerHTML = DATA.certifications.map((c) => entryHTML('Certificate', c.title, c.place, [], c.url ? linkHTML('View certificate', c.url, 'link-btn cert-link') : '')).join('');

  // Projects
  $('#projectsGrid').innerHTML = DATA.projects.map(projectCardHTML).join('');
  $('#projectsMore').innerHTML = linkHTML('All repositories on GitHub', DATA.links.github, 'link-btn');

  // Contact
  const c = DATA.contact;
  const em = $('#emailLink'); em.textContent = c.email; em.href = `mailto:${c.email}`;
  const ph = $('#phoneLink'); ph.textContent = c.phone; ph.href = `tel:${c.phoneRaw}`;
  $('#cricketLine').textContent = DATA.cricketLine;

  // Stagger indexes and alternating slide directions
  $$('[data-reveal="stagger"]').forEach((g) => Array.from(g.children).forEach((ch, i) => ch.style.setProperty('--i', i)));
  $$('.skill-card').forEach((el, i) => el.setAttribute('data-reveal', i % 2 ? 'right' : 'left'));
  $$('.stage-card').forEach((el, i) => el.setAttribute('data-reveal', i % 2 ? 'right' : 'left'));
  $$('.entry').forEach((el, i) => el.setAttribute('data-reveal', i % 2 ? 'right' : 'left'));
  $$('.pcard').forEach((el, i) => el.setAttribute('data-reveal', i % 2 ? 'right' : 'left'));
  $$('.hero-inner > *').forEach((el, i) => el.style.setProperty('--i', i));
}

function entryHTML(when, title, place, lines, action = '') {
  return `<li class="entry"><span class="entry-when mono">${esc(when)}</span>
    <div><h3>${esc(title)}</h3><p class="entry-place mono">${esc(place)}</p>${lines.length ? `<ul>${lines.map((l) => typeof l === 'string' ? `<li>${esc(l)}</li>` : `<li>${esc(l.text)} <span class="rank mono">★ ${esc(l.badge)}</span></li>`).join('')}</ul>` : ''}${action}</div></li>`;
}

function stagesHTML(stages, key) {
  return stages.map((s, i) => `
    <li class="stage" data-stage="${i}">
      <div class="stage-rail"><span class="stage-node" aria-hidden="true"></span><span class="stage-line" aria-hidden="true"></span></div>
      <div class="stage-card">
        <button class="stage-head" type="button" aria-expanded="true" aria-controls="sb-${key}-${i}" id="sh-${key}-${i}">
          <h3>${esc(s.label)}<span class="state">${esc(s.state)}</span></h3><span class="chev" aria-hidden="true">+</span>
        </button>
        <div class="stage-body" id="sb-${key}-${i}" role="region" aria-labelledby="sh-${key}-${i}"><div>
          <ul>${s.items.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div></div>
      </div>
    </li>`).join('');
}

function iconURL(spec) {
  const [kind, slug] = spec.split(':');
  return kind === 's' ? `https://cdn.simpleicons.org/${slug}` : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${slug}/${slug}-original.svg`;
}
function toolHTML(it) {
  return `<li class="tool"><span class="tool-ico"><img src="${iconURL(it.i)}" alt="" width="30" height="30" loading="lazy" decoding="async"></span><span class="tool-name">${esc(it.n)}</span></li>`;
}
// If an icon fails to load (offline, blocked CDN), fall back to initials so the tile never looks broken.
document.addEventListener('error', (e) => {
  const img = e.target;
  if (!img || img.tagName !== 'IMG' || !img.closest('.tool-ico')) return;
  const ico = img.parentElement, name = ico.nextElementSibling ? ico.nextElementSibling.textContent : '?';
  ico.textContent = name.split(/[\s./]+/).filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase(); ico.classList.add('noimg');
}, true);

function statusBadge(p) {
  return p.status === 'shipped'
    ? `<span class="badge badge-green mono">Shipped</span>`
    : `<span class="badge badge-amber mono"><span class="pulse-dot amber" aria-hidden="true"></span>In progress</span>`;
}

// Simple line-art banners (currentColor strokes, .acc is the amber accent)
const ART = {
  idp: `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="38" y="36" width="96" height="34" rx="8"/><rect x="38" y="83" width="96" height="34" rx="8"/><rect x="38" y="130" width="96" height="34" rx="8"/><path d="M52 53h36M52 100h50M52 147h28" opacity=".55"/><path d="M134 53C168 53 168 100 202 100M134 100h68M134 147C168 147 168 100 202 100"/><path d="M232 66l30 17v34l-30 17-30-17V83z"/><path d="M262 100h38M292 92l8 8-8 8"/><circle class="acc" cx="340" cy="100" r="14"/></svg>`,
  levelup: `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="46" y="38" width="190" height="116" rx="12"/><path class="acc" d="M122 74l44 24-44 24z"/><path d="M64 140h154" opacity=".45"/><path class="acc" d="M64 140h84" stroke-width="4"/><rect x="262" y="62" width="96" height="76" rx="8"/><path d="M278 84h64M278 100h42" opacity=".55"/><circle class="acc" cx="336" cy="120" r="9"/><path d="M331 128l-4 14 9-5 9 5-4-14"/></svg>`,
  nexi: `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M50 150C100 150 112 70 182 70S292 138 350 56" stroke-dasharray="3 8"/><circle cx="50" cy="150" r="10"/><circle cx="182" cy="70" r="10"/><circle class="acc" cx="350" cy="56" r="11"/><g transform="translate(112 112)"><rect width="46" height="26" rx="4"/><path d="M46 8h16l8 10v8H46z"/><circle class="acc" cx="14" cy="30" r="5"/><circle class="acc" cx="58" cy="30" r="5"/></g><path d="M214 176h150M214 186h150" opacity=".5"/><path d="M228 172v18M252 172v18M276 172v18M300 172v18M324 172v18M348 172v18" opacity=".35"/></svg>`,
  tasks: `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="40" y="76" width="64" height="48" rx="8"/><path d="M56 100h32M56 92h20" opacity=".55"/><path d="M104 100h46"/><rect class="acc" x="150" y="72" width="56" height="56" rx="10"/><path d="M164 100l8 8 16-18"/><path d="M206 88C240 72 250 52 282 52M206 112C240 128 250 148 282 148M206 100h76"/><rect x="282" y="36" width="78" height="32" rx="7"/><rect x="282" y="84" width="78" height="32" rx="7"/><rect x="282" y="132" width="78" height="32" rx="7"/><path d="M296 52h30M296 100h40M296 148h24" opacity=".55"/></svg>`,
  rpal: `<svg viewBox="0 0 400 200" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle class="acc" cx="110" cy="40" r="14"/><path d="M100 52L70 92M120 52L150 92"/><circle cx="64" cy="102" r="13"/><circle cx="156" cy="102" r="13"/><path d="M56 113L40 148M72 113L88 148M148 113L132 148M164 113L180 148"/><circle cx="36" cy="156" r="9"/><circle cx="90" cy="156" r="9"/><circle cx="130" cy="156" r="9"/><circle cx="184" cy="156" r="9"/><path d="M226 100h38M254 92l10 8-10 8"/><rect x="284" y="52" width="82" height="96" rx="10"/><path d="M300 76h50M300 98h34M300 120h44" opacity=".55"/><path class="acc" d="M300 76h20"/></svg>`
};

function projectCardHTML(p) {
  const MAX = 6, shown = p.stack.slice(0, MAX), more = p.stack.length - shown.length;
  const links = p.links.map((l) => linkHTML(l.label, l.url)).join('');
  const state = p.status === 'shipped' ? 'Shipped' : 'In progress';
  const badge = `<span class="pbadge mono ${p.status}"><i aria-hidden="true"></i>${esc(p.tag)} · ${state}</span>`;
  const banner = p.widget === 'ct'
    ? `<div class="pbanner ct">${badge}${ctWidgetHTML()}</div>`
    : `<div class="pbanner" aria-hidden="true">${badge}${ART[p.art] || ''}</div>`;
  return `<article class="pcard" data-id="${p.id}" aria-label="${esc(p.title)}">
    ${banner}
    <div class="pbody">
      <h3>${esc(p.title)}</h3>
      <p class="desc">${esc(p.short)}</p>
      <ul class="stack-chips" aria-label="Tech stack">${shown.map((t) => `<li>${esc(t)}</li>`).join('')}${more > 0 ? `<li class="more">+${more} more</li>` : ''}</ul>
      <div class="pcard-actions"><button class="link-btn solid" type="button" data-details="${p.id}">View details</button>${links}</div>
    </div>
  </article>`;
}

function ctWidgetHTML() {
  return `
    <div class="ct-widget" id="ctWidget">
      <canvas id="ctCanvas" width="200" height="200" role="img" aria-label="Illustrative, procedurally generated CT-like slice. Not patient data."></canvas>
      <div class="ct-side">
        <div class="ct-head mono"><span>slice scrubber</span><span class="badge badge-amber mono">illustrative</span></div>
        <div class="ct-slider mono"><label for="ctRange">slice</label><input id="ctRange" type="range" min="1" max="32" value="14" step="1"><output id="ctOut" for="ctRange">14/32</output></div>
        <div class="ct-scores" id="ctScores" aria-hidden="true"></div>
        <p class="ct-note mono">Generated shapes, not real scans. Amber bars hint at slices picked for study-level aggregation.</p>
      </div>
    </div>`;
}

/* ==========================================================================
   3. THEME · TOAST · CONFETTI
   ========================================================================== */
const Theme = {
  init() {
    this.btn = $('#themeBtn');
    this.apply(document.documentElement.getAttribute('data-theme') || 'dark', false);
    this.btn.addEventListener('click', () => this.toggle());
  },
  apply(t, persist = true) {
    document.documentElement.setAttribute('data-theme', t);
    this.btn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    this.btn.setAttribute('aria-pressed', String(t === 'light'));
    const meta = $('meta[name="theme-color"]'); if (meta) meta.setAttribute('content', t === 'dark' ? '#0d0b09' : '#e8f0fb');
    if (persist) { try { localStorage.setItem('vh-theme', t); } catch (e) { /* storage unavailable */ } }
    window.dispatchEvent(new CustomEvent('themechange'));
  },
  toggle() { this.apply(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'); }
};

const Toast = {
  t: null,
  show(msg) {
    const el = $('#toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(this.t); this.t = setTimeout(() => el.classList.remove('show'), 2200);
  }
};

const Confetti = {
  run() {
    if (prefersReduced()) return;
    const cv = $('#confetti'), ctx = cv.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; ctx.scale(dpr, dpr);
    const cs = getComputedStyle(document.documentElement);
    const palette = [cs.getPropertyValue('--green').trim(), cs.getPropertyValue('--amber').trim(), cs.getPropertyValue('--text').trim()];
    const parts = Array.from({ length: 150 }, () => ({
      x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight * .65,
      vx: (Math.random() - .5) * 16, vy: -Math.random() * 18 - 6, w: 6 + Math.random() * 6, h: 3 + Math.random() * 5,
      r: Math.random() * 6, vr: (Math.random() - .5) * .4, c: palette[(Math.random() * palette.length) | 0]
    }));
    const t0 = performance.now();
    (function frame(now) {
      const t = now - t0; ctx.clearRect(0, 0, innerWidth, innerHeight);
      parts.forEach((p) => {
        p.vy += .38; p.vx *= .992; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = clamp(1 - (t - 1800) / 1200, 0, 1);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (t < 3000) requestAnimationFrame(frame); else ctx.clearRect(0, 0, innerWidth, innerHeight);
    })(t0);
  }
};

/* ==========================================================================
   4. BOOT SEQUENCE (max ~2s, skippable, once per session)
   ========================================================================== */
function initBoot(onDone) {
  const boot = $('#boot');
  if (document.documentElement.classList.contains('no-boot')) { onDone(); return; }
  const log = $('#bootLog');
  const lines = [
    [0, '$ connect --cluster vimuktha'],
    [330, 'connecting to cluster... <span class="ok">ok</span>'],
    [680, 'pods ready... <span class="ok">ok</span>'],
    [1020, 'loading portfolio v1.0...'],
    [1330, '<span class="ok">portfolio v1.0 online</span> ▌']
  ];
  let finished = false;
  const timers = [];
  document.body.style.overflow = 'hidden';
  lines.forEach(([t, html]) => timers.push(setTimeout(() => { log.insertAdjacentHTML('beforeend', html + '\n'); }, t)));
  function finish() {
    if (finished) return; finished = true;
    timers.forEach(clearTimeout);
    try { sessionStorage.setItem('vh-booted', '1'); } catch (e) { /* ignore */ }
    boot.classList.add('done');
    document.body.style.overflow = '';
    setTimeout(() => { boot.remove(); }, 700);
    onDone();
  }
  timers.push(setTimeout(finish, 1750));
  boot.addEventListener('click', finish);
  $('#bootSkip').addEventListener('click', finish);
  window.addEventListener('keydown', function onKey(e) {
    if (finished) { window.removeEventListener('keydown', onKey); return; }
    if (['Enter', 'Escape', ' '].includes(e.key)) { e.preventDefault(); finish(); }
  });
}

/* ==========================================================================
   5. NAV · SCROLL ENGINE · REVEAL SYSTEM
   ========================================================================== */
const Scroll = {
  fns: [],
  add(fn) { this.fns.push(fn); },
  init() {
    let ticking = false;
    const run = () => { ticking = false; this.fns.forEach((f) => f(window.scrollY)); };
    const req = () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } };
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    run();
  }
};

function initNav() {
  const nav = $('#nav'), menuBtn = $('#menuBtn'), links = $('.nav-main');
  const bar = $('#scrollBar'), toTop = $('#toTop');
  const parallax = $$('[data-parallax]');

  // Progress bar, back-to-top, parallax
  Scroll.add((y) => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    toTop.classList.toggle('show', y > 700);
    if (!prefersReduced()) parallax.forEach((el) => { el.style.transform = `translate3d(0, ${(y * parseFloat(el.dataset.parallax)).toFixed(1)}px, 0)`; });
  });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' }));

  // Mobile menu
  const setMenu = (open) => { links.classList.toggle('open', open); menuBtn.setAttribute('aria-expanded', String(open)); menuBtn.textContent = open ? 'Close' : 'Menu'; };
  menuBtn.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  $$('a', links).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Scroll-spy
  const map = new Map($$('[data-spy]').map((a) => [a.dataset.spy, a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      map.forEach((a) => { a.classList.remove('active'); a.removeAttribute('aria-current'); });
      const a = map.get(en.target.id);
      if (a) { a.classList.add('active'); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach((s) => spy.observe(s));

  // Local time in Sri Lanka
  const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'Asia/Colombo' });
  const tick = () => {
    const t = fmt.format(new Date());
    $('#localTimeText').textContent = `${t} Sri Lanka`;
  };
  tick(); setInterval(tick, 15000);
}

function initReveal() {
  const els = $$('[data-reveal]');
  if (prefersReduced() || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); runCounters(document); return; }
  // Wipe headings are fully clipped before reveal, so their parent is observed instead of the element itself.
  const proxy = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = proxy.get(en.target) || en.target;
      el.classList.add('in');
      runCounters(el);
      io.unobserve(en.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((e) => {
    if (e.dataset.reveal === 'wipe') { proxy.set(e.parentElement, e); io.observe(e.parentElement); } else io.observe(e);
  });
}

function runCounters(root) {
  $$('[data-count]', root).concat(root.matches && root.matches('[data-count]') ? [root] : []).forEach((el) => {
    if (el.dataset.done) return; el.dataset.done = '1';
    const target = parseFloat(el.dataset.count), dec = parseInt(el.dataset.dec || '0', 10);
    const suf = el.dataset.suffix || '';
    if (prefersReduced()) { el.textContent = target.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(now) {
      const p = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * e).toFixed(dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    })(t0);
  });
}

/* ==========================================================================
   6. HERO: SCRAMBLE · ROLE ROTATOR · POD CANVAS
   ========================================================================== */
function scramble(el, text, duration = 1100) {
  if (prefersReduced()) { el.textContent = text; return; }
  const glyphs = '!<>-_\\/[]{}=+*^?#0123456789';
  const rnd = mulberry32(text.length * 7919 + Math.floor(performance.now()));
  const settle = Array.from(text, (_, i) => (i / text.length) * .55 + rnd() * .4);
  const t0 = performance.now();
  el.dataset.busy = '1';
  (function frame(now) {
    const t = clamp((now - t0) / duration, 0, 1);
    el.textContent = Array.from(text, (ch, i) => (ch === ' ' || t >= settle[i]) ? ch : glyphs[(rnd() * glyphs.length) | 0]).join('');
    if (t < 1) requestAnimationFrame(frame); else { el.textContent = text; delete el.dataset.busy; }
  })(t0);
}

function heroIntro() {
  const hero = $('#hero');
  hero.classList.add('go');
  scramble($('#nameFirst'), DATA.first, 1000);
  setTimeout(() => scramble($('#nameLast'), DATA.last, 1000), 160);
  const h1 = $('#heroName');
  h1.addEventListener('pointerenter', () => {
    if ($('#nameFirst').dataset.busy || $('#nameLast').dataset.busy) return;
    scramble($('#nameFirst'), DATA.first, 700); scramble($('#nameLast'), DATA.last, 700);
  });
}

function initRoleRotator() {
  const el = $('#roleRotator'); let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    el.classList.add('out');
    setTimeout(() => {
      i = (i + 1) % DATA.roles.length; el.textContent = DATA.roles[i];
      el.classList.remove('out'); el.classList.add('pre'); void el.offsetWidth; el.classList.remove('pre');
    }, prefersReduced() ? 0 : 480);
  }, 2800);
}

function initPods() {
  const hero = $('#hero'), cv = $('#podCanvas'), ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, pods = [], raf = 0, visible = true, colors = {};
  const mouse = { x: -9999, y: -9999, on: false };
  const rnd = mulberry32(42);

  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colors = { green: cs.getPropertyValue('--green').trim(), amber: cs.getPropertyValue('--amber').trim() };
  };
  const resize = () => {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = clamp(Math.floor((W * H) / 17000), 22, 68);
    pods = Array.from({ length: n }, () => ({
      x: rnd() * W, y: rnd() * H, vx: (rnd() - .5) * .35, vy: (rnd() - .5) * .35,
      s: 5 + rnd() * 5, warn: rnd() < .12, ph: rnd() * 6.28
    }));
    if (prefersReduced()) draw(0);
  };
  const hex = (x, y, r) => { ctx.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 3 * i + Math.PI / 6; ctx.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); } ctx.closePath(); };

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    const LINK = 135, MR = 170;
    ctx.lineWidth = 1;
    for (let i = 0; i < pods.length; i++) {
      const a = pods[i];
      for (let j = i + 1; j < pods.length; j++) {
        const b = pods[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
        if (d < LINK) { ctx.globalAlpha = (1 - d / LINK) * .28; ctx.strokeStyle = colors.green; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      if (mouse.on) {
        const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (d < MR) { ctx.globalAlpha = (1 - d / MR) * .6; ctx.strokeStyle = colors.amber; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
      }
    }
    pods.forEach((p) => {
      const c = p.warn ? colors.amber : colors.green;
      const pulse = p.warn ? .6 + .4 * Math.sin(t / 380 + p.ph) : 1;
      ctx.globalAlpha = .75 * pulse; ctx.strokeStyle = c; ctx.lineWidth = 1.2; hex(p.x, p.y, p.s); ctx.stroke();
      ctx.globalAlpha = .9 * pulse; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, 6.283); ctx.fill();
    });
    ctx.globalAlpha = 1;
  }
  function step(t) {
    pods.forEach((p) => {
      if (mouse.on) { const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy); if (d < 140 && d > 0) { p.vx += (dx / d) * .05; p.vy += (dy / d) * .05; } }
      p.vx *= .985; p.vy *= .985;
      if (Math.abs(p.vx) < .08) p.vx += (rnd() - .5) * .02; if (Math.abs(p.vy) < .08) p.vy += (rnd() - .5) * .02;
      p.x += p.vx; p.y += p.vy;
      if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
      if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
    });
    draw(t);
    raf = visible && !document.hidden ? requestAnimationFrame(step) : 0;
  }
  const start = () => { if (!raf && !prefersReduced()) raf = requestAnimationFrame(step); };

  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; });
  hero.addEventListener('pointerleave', () => { mouse.on = false; });
  new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) start(); }).observe(hero);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) start(); });
  window.addEventListener('themechange', () => { readColors(); if (prefersReduced()) draw(0); });
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(resize, 150); });
  readColors(); resize(); start();
}

/* ==========================================================================
   7. POINTER EFFECTS: MAGNETIC · TILT
   ========================================================================== */
function initPointerFx() {
  if (prefersReduced() || !fineMQ.matches) return;

  // Magnetic buttons
  $$('.magnetic').forEach((btn) => {
    const inner = $('span', btn);
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      btn.style.transform = `translate(${dx * .22}px, ${dy * .3}px)`;
      if (inner) inner.style.transform = `translate(${dx * .1}px, ${dy * .14}px)`;
    });
    btn.addEventListener('pointerleave', () => { btn.style.transform = ''; if (inner) inner.style.transform = ''; });
  });

  // Photo tilt
  const pt = $('#photoTilt');
  if (pt) {
    pt.addEventListener('pointermove', (e) => {
      const r = pt.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      pt.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
    });
    pt.addEventListener('pointerleave', () => { pt.style.transform = ''; });
  }

  // Project card tilt
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.pcard');
    if (!card) return;
    const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`); card.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest && e.target.closest('.pcard');
    if (card && !card.contains(e.relatedTarget)) { card.style.setProperty('--ry', '0deg'); card.style.setProperty('--rx', '0deg'); }
  });

}

/* ==========================================================================
   8. STACK GRAPH
   ========================================================================== */
function initStackGraph() {
  const wrap = $('#graphWrap'), nodesEl = $('#graphNodes'), edgesEl = $('#graphEdges');
  const groups = DATA.skills.groups;
  const nodes = [], byLabel = new Map(), hubs = [];
  groups.forEach((g, gi) => g.items.forEach((it) => { const label = it.n;
    const n = { id: label, label, group: g.id, gi, x: 0, y: 0, tx: 0, ty: 0, w: 90, h: 28, s: 1, ts: 1, out: false, el: null, nb: new Set() };
    nodes.push(n); byLabel.set(label, n);
  }));
  const NS = 'http://www.w3.org/2000/svg';
  const lines = DATA.skills.edges.filter(([a, b]) => byLabel.has(a) && byLabel.has(b)).map(([a, b]) => {
    const A = byLabel.get(a), B = byLabel.get(b); A.nb.add(B); B.nb.add(A);
    const el = document.createElementNS(NS, 'line'); edgesEl.appendChild(el);
    return { a: A, b: B, el };
  });
  nodes.forEach((n) => {
    const el = document.createElement('span');
    el.className = 'node'; el.textContent = n.label; el.style.setProperty('--c', groupVar(n.group));
    el.insertAdjacentHTML('afterbegin', '<i></i>');
    nodesEl.appendChild(el); n.el = el;
    el.addEventListener('pointerenter', () => highlight(n));
    el.addEventListener('pointerleave', () => highlight(null));
  });
  groups.forEach((g, gi) => {
    const el = document.createElement('span'); el.className = 'node hub'; el.textContent = g.name; el.style.setProperty('--c', groupVar(g.id));
    nodesEl.appendChild(el); hubs.push({ id: g.id, group: g.id, isHub: true, gi, el, x: 0, y: 0, tx: 0, ty: 0, w: 80, h: 24, s: 1, ts: 1, out: false });
  });

  let filter = 'all', started = false, raf = 0, W = 0, H = 0;

  function highlight(n) {
    const hot = n ? new Set([n, ...n.nb]) : null;
    nodes.forEach((m) => {
      m.el.classList.toggle('hot', !!n && m === n);
      m.el.classList.toggle('related', !!n && m !== n && n.nb.has(m));
      m.el.classList.toggle('faded', !!n && !hot.has(m));
    });
    lines.forEach((l) => {
      const on = !!n && (l.a === n || l.b === n);
      l.el.classList.toggle('hot', on); l.el.classList.toggle('faded', !!n && !on);
    });
  }

  function measure() {
    W = wrap.clientWidth; H = wrap.clientHeight;
    nodes.concat(hubs).forEach((n) => { n.w = n.el.offsetWidth || n.w; n.h = n.el.offsetHeight || n.h; });
  }

  function solve(movable, fixed) {
    const all = movable.concat(fixed), pad = 9;
    movable.forEach((n) => { n.fixed = false; }); fixed.forEach((n) => { n.fixed = true; });
    // Solver works on px/py (target space) so the drawn positions (x/y) can animate toward it.
    for (let it = 0; it < 280; it++) {
      const k = .04 * (1 - it / 340);
      movable.forEach((n) => { n.px += (n.cx - n.px) * k; n.py += (n.cy - n.py) * k; });
      for (let i = 0; i < all.length; i++) for (let j = i + 1; j < all.length; j++) {
        const a = all[i], b = all[j]; if (a.fixed && b.fixed) continue;
        const dx = b.px - a.px, dy = b.py - a.py;
        const ox = (a.w + b.w) / 2 + pad - Math.abs(dx), oy = (a.h + b.h) / 2 + pad - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          const wa = a.fixed ? 0 : (b.fixed ? 1 : .5), wb = b.fixed ? 0 : (a.fixed ? 1 : .5);
          if (ox < oy) { const s = dx >= 0 ? 1 : -1; a.px -= s * ox * wa; b.px += s * ox * wb; }
          else { const s = dy >= 0 ? 1 : -1; a.py -= s * oy * wa; b.py += s * oy * wb; }
        }
      }
      movable.forEach((n) => { n.px = clamp(n.px, n.w / 2 + 10, W - n.w / 2 - 10); n.py = clamp(n.py, n.h / 2 + 30, H - n.h / 2 - 28); });
    }
  }

  function layout() {
    measure(); if (W < 50) return;
    const gc = (gi, rx, ry) => { const a = -Math.PI / 2 + (gi / groups.length) * Math.PI * 2; return { x: W / 2 + Math.cos(a) * rx, y: H / 2 + Math.sin(a) * ry }; };
    const everyone = nodes.concat(hubs);
    // The category label takes part in the layout too, so it never sits on top of another cluster.
    const seed = (list, c) => list.forEach((n, i) => {
      if (n.isHub) { n.px = n.cx = c.x; n.py = n.cy = c.y - 74; return; }
      const a = i * 2.4, r = 16 + i * 12; n.px = c.x + Math.cos(a) * r * 1.7; n.py = c.y + Math.sin(a) * r; n.cx = c.x; n.cy = c.y;
    });
    const members = (id) => everyone.filter((n) => n.group === id);

    if (filter === 'all') {
      groups.forEach((g, gi) => { seed(members(g.id), gc(gi, W * .37, H * .33)); });
      solve(everyone, []);
    } else {
      const sel = members(filter), rest = everyone.filter((n) => n.group !== filter);
      seed(sel, { x: W / 2, y: H / 2 + 14 }); solve(sel, []);
      groups.forEach((g, gi) => { if (g.id !== filter) seed(members(g.id), gc(gi, W * .46, H * .44)); });
      solve(rest, sel);
    }
    everyone.forEach((n) => { n.out = filter !== 'all' && n.group !== filter; n.ts = n.out ? .86 : 1; n.tx = n.px; n.ty = n.py; });
    // Items animate from their previous drawn positions (or the centre on first run)
    everyone.forEach((n) => { if (!n.init) { n.x = W / 2; n.y = H / 2; n.s = .3; n.init = true; } });
    wrap.classList.add('ready');
    nodes.forEach((n) => { n.el.classList.toggle('out', n.out); n.el.style.pointerEvents = n.out ? 'none' : ''; });
    hubs.forEach((h) => { h.el.style.opacity = h.out ? '.18' : ''; });
    if (prefersReduced()) { nodes.concat(hubs).forEach((n) => { n.x = n.tx; n.y = n.ty; n.s = n.ts; }); paint(); } else kick();
  }

  function paint() {
    nodes.concat(hubs).forEach((n) => { n.el.style.transform = `translate3d(${(n.x - n.w / 2).toFixed(1)}px, ${(n.y - n.h / 2).toFixed(1)}px, 0) scale(${n.s.toFixed(3)})`; });
    lines.forEach((l) => { l.el.setAttribute('x1', l.a.x.toFixed(1)); l.el.setAttribute('y1', l.a.y.toFixed(1)); l.el.setAttribute('x2', l.b.x.toFixed(1)); l.el.setAttribute('y2', l.b.y.toFixed(1)); });
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function tick() {
    let moving = false;
    nodes.concat(hubs).forEach((n) => {
      const dx = n.tx - n.x, dy = n.ty - n.y, ds = n.ts - n.s;
      if (Math.abs(dx) > .2 || Math.abs(dy) > .2 || Math.abs(ds) > .004) { moving = true; n.x += dx * .13; n.y += dy * .13; n.s += ds * .13; } else { n.x = n.tx; n.y = n.ty; n.s = n.ts; }
    });
    paint(); raf = moving ? requestAnimationFrame(tick) : 0;
  }

  function setFilter(id) {
    filter = id;
    $$('.cat-chip').forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.group === id)));
    highlight(null); layout();
  }
  $('#skillChips').addEventListener('click', (e) => { const b = e.target.closest('.cat-chip'); if (b) setFilter(b.dataset.group === filter && filter !== 'all' ? 'all' : b.dataset.group); });

  // Start the fly-out when the graph scrolls into view
  new IntersectionObserver((entries, obs) => { if (entries[0].isIntersecting && !started) { started = true; layout(); obs.disconnect(); } }, { threshold: .2 }).observe(wrap);
  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (started) layout(); }, 200); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (started) layout(); });
}

/* ==========================================================================
   9. PIPELINE: TABS · STAGE LIGHTING · ACCORDIONS
   ========================================================================== */
function initPipeline() {
  const tabs = $$('.tab');
  function select(id) {
    tabs.forEach((t) => {
      const on = t.id === id;
      t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    lightStages();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.id));
    t.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const n = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length]; n.focus(); select(n.id);
    });
  });

  // Accordions
  $$('.stage-head').forEach((b) => b.addEventListener('click', () => b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded') !== 'true'))));

  // Stages light up one by one as they scroll into view
  const rowMQ = window.matchMedia('(min-width: 901px)');
  const lit = new WeakSet();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting || lit.has(en.target)) return;
      lit.add(en.target);
      const idx = parseInt(en.target.dataset.stage, 10);
      const delay = prefersReduced() ? 0 : (rowMQ.matches ? idx * 520 : 120);
      setTimeout(() => en.target.classList.add('lit'), delay);
    });
  }, { threshold: .35 });
  function lightStages() { $$('.stage').forEach((s) => { if (!s.closest('[hidden]')) io.observe(s); }); }
  lightStages();
}

/* ==========================================================================
   10. PROJECTS: DETAILS MODAL · CT WIDGET
   ========================================================================== */
function initProjectModal() {
  const dlg = $('#projectDialog'), body = $('#pdBody');
  function open(id) {
    const p = DATA.projects.find((x) => x.id === id); if (!p) return;
    const links = p.links.map((l) => linkHTML(l.label, l.url)).join('');
    body.innerHTML = `
      <button class="modal-close" type="button" data-close aria-label="Close details">✕</button>
      ${statusBadge(p)}
      <h3 id="pdTitle">${esc(p.title)}</h3>
      <dl>
        <div><dt>Problem</dt><dd>${esc(p.problem)}</dd></div>
        <div><dt>Approach</dt><dd>${esc(p.approach)}</dd></div>
        <div><dt>Stack</dt><dd><ul class="stack-chips">${p.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></dd></div>
        <div><dt>Outcome</dt><dd>${esc(p.outcome)}</dd></div>
      </dl>
      <div class="pcard-actions"><span class="mono dim">${esc([p.tag, p.period].filter(Boolean).join(' · '))}</span>${links}</div>`;
    dlg.showModal();
  }
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-details]'); if (b) open(b.dataset.details); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-close]')) dlg.close(); });
  return { open };
}

function initCT() {
  const cv = $('#ctCanvas'); if (!cv) return;
  const ctx = cv.getContext('2d'), range = $('#ctRange'), out = $('#ctOut'), scoresEl = $('#ctScores');
  const N = 32, S = 200;
  const img = ctx.createImageData(S, S);
  // value noise
  const hash = (x, y, z) => { let h = (x * 374761393 + y * 668265263 + z * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; };
  const smooth = (t) => t * t * (3 - 2 * t);
  const vnoise = (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = smooth(x - xi), yf = smooth(y - yi);
    const a = hash(xi, yi, z), b = hash(xi + 1, yi, z), c = hash(xi, yi + 1, z), d = hash(xi + 1, yi + 1, z);
    return lerp(lerp(a, b, xf), lerp(c, d, xf), yf);
  };
  const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  // illustrative "slice relevance": a smooth bump plus jitter; top slices are marked as selected
  const rnd = mulberry32(7);
  const scores = Array.from({ length: N }, (_, i) => .2 + .6 * Math.exp(-Math.pow((i / (N - 1) - .5) / .24, 2)) + rnd() * .2);
  const picked = new Set(scores.map((s, i) => [s, i]).sort((a, b) => b[0] - a[0]).slice(0, 7).map((x) => x[1]));
  scoresEl.innerHTML = scores.map((s, i) => `<i data-i="${i}" class="${picked.has(i) ? 'sel' : ''}" style="height:${Math.round(s * 100)}%"></i>`).join('');

  function render(k) {
    const t = k / (N - 1), z = k;
    const lungS = Math.sin(Math.PI * (.08 + .84 * t)), lw = .1 + .26 * lungS, lh = .12 + .46 * lungS;
    const heart = sstep(.22, .4, t) * (1 - sstep(.78, .95, t));
    const liver = sstep(.72, .92, t);
    const noduleOn = t > .4 && t < .6;
    for (let py = 0; py < S; py++) for (let px = 0; px < S; px++) {
      const x = (px / S) * 2 - 1, y = (py / S) * 2 - 1;
      const body = Math.pow(x / .9, 2) + Math.pow((y - .04) / .7, 2);
      let v = 0;
      if (body <= 1) {
        v = .42 + .05 * vnoise(x * 14, y * 14, z) ;
        v += .12 * sstep(.86, 1, body);                                    // skin / fat edge
        const ang = Math.atan2(y - .04, x);
        if (body > .66 && body < .86) v = lerp(v, .82, .55 * (.5 + .5 * Math.sin(ang * 12 + t * 5)) * sstep(.66, .72, body) * (1 - sstep(.8, .86, body))); // ribs
        // lungs
        for (let side = -1; side <= 1; side += 2) {
          const dx = (x - side * .38) / lw, dy = (y + .02) / lh, d = dx * dx + dy * dy;
          if (d < 1.1) {
            const m = 1 - sstep(.8, 1, d);
            const vessel = .1 + .26 * Math.pow(vnoise(x * 22 + z * .6, y * 22, z + 4), 2.2);
            v = lerp(v, .05 + vessel * (1 - .4 * d), m);
          }
        }
        // heart
        const hx = (x - .1) / .22, hy = (y - .1) / .22, hd = hx * hx + hy * hy;
        if (heart > 0) v = lerp(v, .6, heart * (1 - sstep(.7, 1, hd)));
        // liver (right side of patient = image left)
        const lx = (x + .38) / .42, ly = (y - .22) / .3, ld = lx * lx + ly * ly;
        if (liver > 0) v = lerp(v, .62, liver * (1 - sstep(.7, 1, ld)));
        // spine + canal
        const sx = x / .11, sy = (y - .56) / .1, sd = sx * sx + sy * sy;
        v = lerp(v, .96, 1 - sstep(.7, 1, sd));
        const cx2 = x / .035, cy2 = (y - .54) / .035; if (cx2 * cx2 + cy2 * cy2 < 1) v = .25;
        // illustrative "finding"
        if (noduleOn) { const nx = (x + .42) / .06, ny = (y - .02) / .06, nd = nx * nx + ny * ny; v = lerp(v, .78, 1 - sstep(.5, 1, nd)); }
      } else v = .02 * vnoise(x * 30, y * 30, z);
      const g = clamp(v + (hash(px, py, z + 99) - .5) * .05, 0, 1) * 255;
      const i4 = (py * S + px) * 4; img.data[i4] = g * .93; img.data[i4 + 1] = g; img.data[i4 + 2] = g * .94; img.data[i4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    ctx.font = '11px "JetBrains Mono", monospace'; ctx.fillStyle = 'rgba(125,255,155,.85)';
    ctx.fillText(`Z ${String(k + 1).padStart(2, '0')}/${N}`, 8, 16);
    ctx.fillStyle = 'rgba(255,181,71,.9)'; ctx.fillText('ILLUSTRATIVE', S - 92, S - 8);
    ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillText('R', 6, S / 2); ctx.fillText('L', S - 14, S / 2);
    $$('i', scoresEl).forEach((el, i) => el.classList.toggle('cur', i === k));
  }
  function set(v) { const k = clamp(parseInt(v, 10) - 1, 0, N - 1); out.textContent = `${k + 1}/${N}`; range.setAttribute('aria-valuetext', `slice ${k + 1} of ${N}`); render(k); }
  range.addEventListener('input', () => set(range.value));
  scoresEl.addEventListener('click', (e) => { const i = e.target.closest('i'); if (i) { range.value = +i.dataset.i + 1; set(range.value); } });
  set(range.value);
}

/* ==========================================================================
   12. CONTACT
   ========================================================================== */
function initContact() {
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch (e) { const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (err) { /* ignore */ } ta.remove(); }
  }
  window.copyText = async (what) => {
    const v = what === 'email' ? DATA.contact.email : DATA.contact.phone;
    await copy(v); Toast.show(`Copied ${what}: ${v}`);
  };
  $$('[data-copy]').forEach((b) => b.addEventListener('click', () => window.copyText(b.dataset.copy)));

  // Disabled placeholder links
  document.addEventListener('click', (e) => {
    const a = e.target.closest('.is-placeholder'); if (!a) return;
    e.preventDefault(); Toast.show(`Placeholder link: set ${a.dataset.placeholder} in js/main.js`);
  });

  const form = $('#contactForm'), note = $('#formNote');
  const mailto = (d) => {
    const subject = encodeURIComponent(`Portfolio message from ${d.name}`);
    const body = encodeURIComponent(`${d.message}\n\n— ${d.name} (${d.email})`);
    window.location.href = `mailto:${DATA.contact.email}?subject=${subject}&body=${body}`;
  };
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    const fd = new FormData(form); if (fd.get('_gotcha')) return;
    const d = { name: fd.get('name'), email: fd.get('email'), message: fd.get('message') };
    if (isPlaceholder(DATA.contact.formEndpoint.split('/').pop()) || /YOUR_FORM_ID/.test(DATA.contact.formEndpoint)) {
      note.textContent = 'Form backend not configured yet, so your mail app opened instead.'; mailto(d); return;
    }
    note.textContent = 'Sending…';
    try {
      const res = await fetch(DATA.contact.formEndpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('bad status');
      form.reset(); note.textContent = 'Thanks, message sent.'; Toast.show('Message sent');
    } catch (err) { note.textContent = 'Could not reach the form service, opening your mail app instead.'; mailto(d); }
  });
}

/* ==========================================================================
   13. COMMAND PALETTE · TERMINAL
   ========================================================================== */
function goTo(id) { const el = document.getElementById(id); if (el) { el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' }); } }

function initPalette(actions) {
  const dlg = $('#palette'), input = $('#palIn'), list = $('#palList');
  const cmds = [
    ...[['about', 'About'], ['stack', 'Skills'], ['journey', 'Journey (experience, education, certifications)'], ['projects', 'Projects'], ['contact', 'Contact']]
      .map(([id, label]) => ({ label: `Go to ${label}`, kind: 'navigate', run: () => goTo(id) })),
    { label: 'Toggle light / dark theme', kind: 'action', run: () => Theme.toggle() },
    { label: 'Download CV (PDF)', kind: 'action', run: () => { const a = document.createElement('a'); a.href = 'assets/cv.pdf'; a.download = 'Vimuktha-Heshan-CV.pdf'; document.body.appendChild(a); a.click(); a.remove(); } },
    { label: 'Copy email address', kind: 'action', run: () => window.copyText('email') },
    { label: 'Copy phone number', kind: 'action', run: () => window.copyText('phone') },
    { label: 'Open mini terminal', kind: 'action', run: () => actions.openTerminal() },
    { label: 'Open GitHub profile', kind: 'link', run: () => { if (!isPlaceholder(DATA.links.github)) window.open(DATA.links.github, '_blank', 'noopener'); else Toast.show('GitHub URL not set'); } },
    { label: 'sudo hire vimuktha', kind: 'easter egg', run: () => actions.hire() }
  ];
  let shown = [], sel = 0;
  const draw = () => {
    list.innerHTML = shown.length
      ? shown.map((c, i) => `<li role="option" id="pal-${i}" aria-selected="${i === sel}" data-i="${i}"><span>${esc(c.label)}</span><small>${esc(c.kind)}</small></li>`).join('')
      : '<li class="empty" role="option" aria-selected="false">No matching command</li>';
    input.setAttribute('aria-activedescendant', shown.length ? `pal-${sel}` : '');
    const cur = $(`#pal-${sel}`); if (cur) cur.scrollIntoView({ block: 'nearest' });
  };
  const filter = () => {
    const q = input.value.trim().toLowerCase();
    shown = cmds.filter((c) => !q || q.split(/\s+/).every((w) => (c.label + ' ' + c.kind).toLowerCase().includes(w)));
    sel = 0; draw();
  };
  const run = (i) => { const c = shown[i]; if (!c) return; dlg.close(); setTimeout(c.run, 60); };
  const open = () => { if (dlg.open) return; input.value = ''; filter(); dlg.showModal(); input.focus(); };
  input.addEventListener('input', filter);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(shown.length, 1); draw(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + shown.length) % Math.max(shown.length, 1); draw(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
  });
  list.addEventListener('click', (e) => { const li = e.target.closest('li[data-i]'); if (li) run(+li.dataset.i); });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  $('#cmdBtn').addEventListener('click', open);
  window.addEventListener('keydown', (e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); } });
}

function initTerminal() {
  const panel = $('#termPanel'), toggle = $('#termToggle'), out = $('#termOut'), form = $('#termForm'), input = $('#termIn');
  const hist = []; let hi = 0;
  const print = (html, cls = '') => { out.insertAdjacentHTML('beforeend', `<div class="${cls}">${html}</div>`); out.scrollTop = out.scrollHeight; };
  const open = () => { panel.hidden = false; toggle.setAttribute('aria-expanded', 'true'); if (!out.dataset.init) { out.dataset.init = '1'; print('Welcome. Type <b>help</b> to see what I can do.'); } input.focus(); };
  const close = () => { panel.hidden = true; toggle.setAttribute('aria-expanded', 'false'); };
  toggle.addEventListener('click', () => (panel.hidden ? open() : close()));
  $('#termClose').addEventListener('click', () => { close(); toggle.focus(); });
  panel.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); toggle.focus(); } });

  const C = DATA.contact;
  const commands = {
    help: () => print(['help', 'whoami', 'skills', 'projects', 'contact', 'theme', 'clear', 'exit', 'sudo hire vimuktha'].map((c) => `  <b>${c}</b>`).join('\n')),
    whoami: () => print(`<b>${esc(DATA.name)}</b>\nCSE undergraduate, University of Moratuwa\nCloud-native DevOps · full-stack · LLM-based agentic systems`),
    skills: () => print(DATA.skills.groups.map((g) => `<b>${esc(g.name)}</b>: ${esc(g.items.map((x) => x.n).join(', '))}`).join('\n')),
    projects: () => print(DATA.projects.map((p) => `<b>${esc(p.title)}</b> [${p.status === 'shipped' ? 'Shipped' : 'In progress'}${p.period ? ', ' + esc(p.period) : ''}]\n  ${esc(p.stack.join(' | '))}`).join('\n')),
    contact: () => print(`email : <a href="mailto:${esc(C.email)}">${esc(C.email)}</a>\nphone : ${esc(C.phone)}\ngithub: ${isPlaceholder(DATA.links.github) ? '(not set)' : `<a href="${esc(DATA.links.github)}" target="_blank" rel="noopener noreferrer">${esc(DATA.links.github)}</a>`}`),
    theme: () => { Theme.toggle(); print(`theme → ${document.documentElement.getAttribute('data-theme')}`); },
    clear: () => { out.innerHTML = ''; },
    exit: () => close()
  };
  function hire() {
    print('<span class="cmd">[sudo]</span> authenticating...\naccess granted ✔\nmerging <b>vimuktha</b> into <b>your-team/main</b>...\n<b>Offer sent. Best decision of the quarter.</b> 🎉\nNow email me: ' + esc(C.email));
    Confetti.run(); Toast.show('Merged! Welcome aboard.');
  }
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = ''; if (!raw) return;
    hist.push(raw); hi = hist.length;
    print(`<span class="cmd">$ ${esc(raw)}</span>`);
    const cmd = raw.toLowerCase().replace(/\s+/g, ' ');
    if (commands[cmd]) commands[cmd]();
    else if (cmd === 'sudo hire vimuktha') hire();
    else if (cmd.startsWith('sudo ')) print('Nice try. Maybe <b>sudo hire vimuktha</b>?', 'err');
    else print(`command not found: ${esc(raw)}. Try <b>help</b>.`, 'err');
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hi = Math.max(0, hi - 1); input.value = hist[hi]; }
    else if (e.key === 'ArrowDown' && hist.length) { e.preventDefault(); hi = Math.min(hist.length, hi + 1); input.value = hist[hi] || ''; }
  });
  return { open, hire };
}

/* ==========================================================================
   14. INIT
   ========================================================================== */
function init() {
  renderContent();
  Theme.init();
  initNav();
  initReveal();
  initRoleRotator();
  initPods();
  initPointerFx();
  initStackGraph();
  initPipeline();
  initProjectModal();
  initCT();
  initContact();
  const term = initTerminal();
  initPalette({ openTerminal: term.open, hire: term.hire });

  // Photo scan distance
  const setScan = () => { const pt = $('#photoTilt'); if (pt) pt.style.setProperty('--scan-h', `${pt.offsetHeight}px`); };
  setScan(); window.addEventListener('resize', setScan);

  Scroll.init(); // after every module has registered its scroll handler
  initBoot(heroIntro);
  setTimeout(() => $('#hero').classList.add('go'), 4000); // safety net so the hero is never left hidden
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
