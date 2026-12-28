const PROFILE = {
  brand: '<naswih />',
  name: 'Naswih Abdurahiman',
  role: 'IT Support & Infrastructure Engineer',
  headlineMuted: 'I build reliable IT & network systems',
  location: 'Barka, Oman',
  email: 'hi@naswih.com',
  phone: '+968 98399467',
  phoneHref: 'tel:+96898399467',
  githubHandle: '@nxwi',
  githubUrl: 'https://github.com/nxwi',
  linkedinHandle: '/in/naswih',
  linkedinUrl: 'https://linkedin.com/in/naswih',
  summary:
    'Barka, Oman-based IT Support & Infrastructure Engineer with 3+ years of experience supporting retail IT operations and delivering network installations across healthcare, hospitality, and education environments.',
  year: new Date().getFullYear(),
};

const PROJECTS = [
  {
    slug: 'nesto-retail-it-operations',
    title: 'Retail IT & POS Operations',
    shortDesc:
      'Managing daily IT operations for Nesto Group in Barka, Oman—supporting POS terminals, weighing scales, price checkers, CCTV, and Aruba wireless networks.',
    fullDesc:
      'End-to-end retail IT operations and multi-store support at Nesto Group. Maintaining mission-critical store systems including POS terminals, server jobs for price updates and transaction transfers, Aruba wireless access points, and ERP/POS platforms (SAP, LS Retail, Microsoft Dynamics NAV), alongside remote support for two additional store locations.',
    homeTags: ['POS Systems', 'Aruba Wi-Fi', 'SAP / LS Retail', 'Dynamics NAV'],
    workTags: ['POS Systems', 'Aruba Wi-Fi', 'SAP / LS Retail', 'Dynamics NAV', 'AnyDesk / RDP'],
    detailTags: ['POS Terminals', 'Aruba APs', 'SAP', 'LS Retail', 'Dynamics NAV', 'AnyDesk', 'Windows RDP', 'CCTV'],
    impact: '// Impact: Reliable daily store operations & multi-store remote support',
    challenges: [
      'Maintaining zero-downtime POS terminals, weighing scales, and price checkers during peak retail hours',
      'Configuring and securing Aruba access points with SSID segmentation, MAC filtering, and staff network policies',
      'Monitoring server jobs for real-time price updates and end-of-day transaction transfers to head office',
      'Coordinating remote troubleshooting across two additional stores using AnyDesk and Windows Remote Desktop',
    ],
    features: [
      'Full-stack store hardware and peripheral lifecycle support (POS, printers, scales, price checkers, CCTV)',
      'Segmented Aruba wireless infrastructure with MAC filtering and reliable store-wide Wi-Fi coverage',
      'Proactive server job monitoring for head-office price sync and transaction batch transfers',
      'Application-level troubleshooting across SAP, LS Retail, and Microsoft Dynamics NAV',
    ],
  },
  {
    slug: 'hospital-infrastructure-deployment',
    title: 'Hospital Infrastructure Rollout',
    shortDesc:
      'Coordinated a 10-person team for a multi-floor hospital infrastructure deployment across 6 floors and 2 basement levels—covering networking, CCTV, Wi-Fi, and nurse-call systems.',
    fullDesc:
      'Led on-site execution for a large-scale hospital infrastructure deployment during my tenure at Codepro Systems Pvt Ltd. Directed a 10-worker installation team across 6 floors and 2 basement levels, delivering structured cabling, network racks, Cisco switching, Wi-Fi, CCTV, PA speakers, nurse-call systems, and clinical displays.',
    homeTags: ['Cisco', 'Structured Cabling', 'CCTV / NVR', 'Nurse-Call'],
    workTags: ['Cisco', 'Structured Cabling', 'CCTV / NVR', 'Nurse-Call', 'Team Lead'],
    detailTags: ['Cisco Switches', 'Structured Cabling', 'Ethernet Terminations', 'CCTV', 'Wi-Fi', 'PA Speakers', 'Nurse-Call', 'Network Racks'],
    impact: '// Impact: 2,000+ users & devices served across 8 building levels',
    challenges: [
      'Coordinating a 10-person installation crew simultaneously across 6 floors and 2 basement levels',
      'Maintaining strict cable management, labeling, and Ethernet termination standards in active construction zones',
      'Integrating disparate building systems—data networking, CCTV, Wi-Fi, PA speakers, and nurse-call—into unified rack topologies',
      'Executing site surveys and troubleshooting physical-layer faults under tight handover deadlines',
    ],
    features: [
      'Complete structured cabling backbone and dressed network racks across all 8 levels',
      'Enterprise Cisco switching, routing, and wireless access point deployment with network engineers',
      'Integrated clinical communication systems including nurse-call, PA speakers, and wall displays',
      'Tested and documented port terminations supporting 2,000+ healthcare users and connected devices',
    ],
  },
  {
    slug: 'enterprise-network-surveillance',
    title: 'Enterprise Network & CCTV',
    shortDesc:
      'Delivered network installations and Honeywell IP camera / NVR surveillance systems across healthcare, hospitality, and education environments.',
    fullDesc:
      'Designed and deployed physical and logical network infrastructure alongside enterprise IP surveillance at Codepro Systems Pvt Ltd. Handled everything from initial site surveys and rack/PC installations to Cisco switch/router mounting and Honeywell IP camera & NVR provisioning with remote viewing access.',
    homeTags: ['Cisco Switching', 'Honeywell NVR', 'VLANs', 'Site Surveys'],
    workTags: ['Cisco Switching', 'Honeywell NVR', 'VLANs', 'Site Surveys', 'IP Cameras'],
    detailTags: ['Cisco Routers & Switches', 'Honeywell IP Cameras', 'NVR/DVR', 'Dahua', 'VLANs', 'TCP/IP', 'Site Surveys'],
    impact: '// Impact: Full-cycle deployment across healthcare, hospitality & education',
    challenges: [
      'Designing IP addressing schemes and camera placement for blind-spot-free surveillance coverage',
      'Configuring NVR recording schedules, retention policies, and secure remote access across varied site topologies',
      'Supporting multi-vendor environments spanning Cisco, Aruba, Ubiquiti, Fortinet, Sophos, and TP-Link Omada',
      'Standardizing workstation OS deployments and network readiness across large campus and hospitality sites',
    ],
    features: [
      'Site surveys, coverage mapping, and structured cabling for IP surveillance and data networks',
      'Honeywell and Dahua IP camera & NVR installation with custom recording schedules and remote access',
      'Cisco router, switch, and wireless access point installation with engineer-assisted configuration',
      'End-user workstation provisioning, OS installation, and peripheral integration',
    ],
  },
  {
    slug: 'global-remote-technical-support',
    title: 'Global Remote Tech Support',
    shortDesc:
      'Resolved 85% of technical issues at first contact for clients across the UK, UAE, and India—troubleshooting Windows, macOS, and Linux systems.',
    fullDesc:
      'Provided high-velocity remote technical support at Tachyon Web Technologies LLP for international clients across the UK, UAE, and India. Diagnosed and resolved software, operating system, and installation issues across Windows, macOS, and Linux while translating complex technical steps into clear guidance for non-technical users.',
    homeTags: ['Windows', 'macOS', 'Linux (CLI)', 'AnyDesk / RDP'],
    workTags: ['Windows', 'macOS', 'Linux (CLI)', 'AnyDesk / RDP', 'PuTTY'],
    detailTags: ['Windows', 'macOS', 'Linux (CLI)', 'AnyDesk', 'Remote Desktop', 'PuTTY', 'TCP/IP', 'DNS / DHCP'],
    impact: '// Impact: 85% first-contact resolution across UK, UAE & India',
    challenges: [
      'Diagnosing diverse OS, driver, and software installation failures remotely without physical hardware access',
      'Supporting multi-platform client environments spanning Windows, macOS, and Linux CLI',
      'Bridging time zones and varying technical literacy levels across UK, UAE, and India client bases',
      'Minimizing ticket escalations while maintaining clear communication and thorough root-cause resolution',
    ],
    features: [
      '85% first-contact resolution rate across international support queues',
      'Cross-platform troubleshooting across Windows, macOS, and Linux command-line environments',
      'Secure remote diagnostics and remediation using AnyDesk, Windows Remote Desktop, and PuTTY',
      'Clear, jargon-free documentation and walkthroughs tailored for non-technical stakeholders',
    ],
  },
];

const ICONS = {
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>`,
  github: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`,
  linkedin: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`,
  mail: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  phone: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  send: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  external: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`,
};

function renderDivider(label) {
  return `
    <div class="section-divider">
      <span class="section-divider-slash">//</span>
      <h2 class="section-divider-title">${label}</h2>
      <div class="section-divider-line"></div>
    </div>
  `;
}

function renderProjectCard(project, tagKey = 'homeTags', delayClass = '') {
  const tags = project[tagKey] || project.homeTags;
  return `
    <a href="#/work/${project.slug}" class="card project-card hover-lift animate-fade-in-up ${delayClass}">
      <div>
        <div class="project-card-top">
          <h3 class="project-card-title">${project.title}</h3>
          <span class="project-card-arrow">${ICONS.arrowRight}</span>
        </div>
        <p class="project-card-desc">${project.shortDesc}</p>
      </div>
      <div>
        <div class="tags-row" style="margin-bottom: 1rem;">
          ${tags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
        </div>
        <div class="project-card-impact">${project.impact}</div>
      </div>
    </a>
  `;
}

function renderHome() {
  const delays = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4'];
  return `
    <section class="hero-section bg-grid">
      <div class="container">
        <div class="hero-inner animate-fade-in-up">
          <div class="code-comment-badge">/* <span>${PROFILE.role}</span> */</div>
          <h1 class="hero-title">
            Hi, I'm ${PROFILE.name}.
            <span class="hero-title-muted">${PROFILE.headlineMuted}</span><span class="cursor-blink" aria-hidden="true"></span>
          </h1>
          <p class="hero-lead">${PROFILE.summary}</p>
          <a href="#/work" class="btn btn-primary btn-lg btn-scale">
            View Work ${ICONS.arrowRight}
          </a>
        </div>
      </div>
    </section>

    <section class="page-section">
      <div class="container">
        ${renderDivider('Featured Work')}
        <div class="projects-grid-2">
          ${PROJECTS.map((p, i) => renderProjectCard(p, 'homeTags', delays[i] || '')).join('')}
        </div>
        <div class="view-all-wrap">
          <a href="#/work" class="view-all-link">
            // View all projects ${ICONS.arrowRight}
          </a>
        </div>
      </div>
    </section>
  `;
}

function renderWork() {
  const delays = ['stagger-1', 'stagger-2', 'stagger-3', 'stagger-4'];
  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header animate-fade-in-up">
          <h1 class="page-title">Work</h1>
          <p class="page-subtitle">
            A selection of infrastructure deployments, retail IT operations, and support engagements showcasing networking, systems administration, and hands-on technical problem-solving.
          </p>
        </div>
        ${renderDivider('Projects')}
        <div class="projects-stack">
          ${PROJECTS.map((p, i) => renderProjectCard(p, 'workTags', delays[i] || '')).join('')}
        </div>
      </div>
    </section>
  `;
}

function renderProjectDetail(slug) {
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return renderNotFound();

  return `
    <section class="page-section">
      <div class="container container-narrow animate-fade-in-up">
        <a href="#/work" class="back-link">
          ${ICONS.arrowLeft} Back to Work
        </a>

        <h1 class="page-title">${project.title}</h1>
        <p class="page-subtitle" style="margin-bottom: 1.5rem;">${project.fullDesc}</p>

        <div class="tags-row">
          ${project.detailTags.map((t) => `<span class="tag-chip">${t}</span>`).join('')}
        </div>

        <div class="impact-callout">${project.impact}</div>

        ${renderDivider('Challenges')}
        <ul class="detail-list">
          ${project.challenges
            .map(
              (item) => `
            <li>
              <span class="detail-list-icon">→</span>
              <span>${item}</span>
            </li>
          `
            )
            .join('')}
        </ul>

        ${renderDivider('Scope & Deliverables')}
        <ul class="detail-list">
          ${project.features
            .map(
              (item) => `
            <li>
              <span class="detail-list-icon">✓</span>
              <span>${item}</span>
            </li>
          `
            )
            .join('')}
        </ul>

        <div class="detail-actions">
          <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-md">
            ${ICONS.github} View GitHub
          </a>
          <a href="#/contact" class="btn btn-outline btn-md">
            ${ICONS.external} Discuss Similar Project
          </a>
        </div>
      </div>
    </section>
  `;
}

function renderAbout() {
  const skills = [
    'Networking (TCP/IP, DNS, DHCP, VLANs, STP)',
    'VPN (IPsec/SSL), Routing & SNMP',
    'POS & Retail IT Operations',
    'CCTV & NVR/DVR Surveillance',
    'Windows, macOS & Linux (CLI)',
    'Structured Cabling & Site Surveys',
  ];

  const stack = [
    'Cisco',
    'Aruba',
    'Ubiquiti',
    'Fortinet',
    'Sophos',
    'TP-Link Omada',
    'Honeywell NVR',
    'Dahua',
    'Python',
    'Git',
    'AnyDesk',
    'PuTTY',
  ];

  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header animate-fade-in-up">
          <h1 class="page-title">About</h1>
        </div>

        <div class="about-grid">
          <div class="about-main animate-fade-in-up stagger-1">
            <div class="avatar-box" aria-label="Naswih Abdurahiman">&lt;NA /&gt;</div>

            <p class="bio-p">
              I'm <span class="bio-highlight">${PROFILE.name}</span>, an IT Support &amp; Infrastructure Engineer based in Barka, Oman with over 3 years of hands-on experience keeping retail, healthcare, hospitality, and education environments running reliably.
            </p>
            <p class="bio-p">
              Currently at <span class="bio-highlight">Nesto Group</span>, I manage daily store IT operations—from POS terminals, weighing scales, price checkers, and Aruba Wi-Fi access points to server job monitoring and SAP / LS Retail / Dynamics NAV support. Previously, at <span class="bio-highlight">Codepro Systems</span>, I delivered structured cabling, Cisco switching, and Honeywell IP camera deployments for 2,000+ users, and at <span class="bio-highlight">Tachyon Web Technologies</span>, I achieved an 85% first-contact resolution rate supporting clients across the UK, UAE, and India.
            </p>
            <p class="bio-p">
              I hold a BSc in Computer Science from SAFI Institute of Advanced Study (SIAS), where I also served as Convener &amp; Technical Lead of TECHSIAS and Chief Technology Officer of IEDC SIAS—and was a 2× Winner of the Meta Spark AR Effects Awards (Playtime and Worlds).
            </p>

            ${renderDivider('Philosophy')}
            <div class="philosophy-list">
              <div class="philosophy-item"><span>//</span> Build for uptime, not just deployment</div>
              <div class="philosophy-item"><span>//</span> Measure reliability, not just tickets closed</div>
              <div class="philosophy-item"><span>//</span> Simplify infrastructure, don't obscure it</div>
              <div class="philosophy-item"><span>//</span> Document topologies, not just quick fixes</div>
            </div>
          </div>

          <aside class="about-sidebar animate-fade-in-up stagger-2">
            <div>
              <div class="sidebar-block-title">/* Skills */</div>
              <ul class="sidebar-list">
                ${skills.map((s) => `<li><span class="arrow">→</span> ${s}</li>`).join('')}
              </ul>
            </div>

            <div>
              <div class="sidebar-block-title">/* Stack &amp; Vendors */</div>
              <div class="tags-row">
                ${stack.map((item) => `<span class="tag-chip">${item}</span>`).join('')}
              </div>
            </div>

            <div>
              <div class="sidebar-block-title">/* Experience &amp; Languages */</div>
              <ul class="sidebar-list">
                <li><span class="arrow">→</span> 3+ years in IT &amp; Infrastructure</li>
                <li><span class="arrow">→</span> Retail, Healthcare, Hospitality &amp; Education</li>
                <li><span class="arrow">→</span> English (Full), Malayalam (Native), Arabic (Elementary)</li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderContact() {
  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header animate-fade-in-up">
          <h1 class="page-title">Contact</h1>
          <p class="page-subtitle">
            Have an infrastructure project, IT operations role, or networking challenge in mind? I'm always open to connecting and discussing how I can help.
          </p>
        </div>

        <div class="contact-grid">
          <div class="animate-fade-in-up stagger-1">
            ${renderDivider('Send a Message')}
            <form id="contactForm" class="contact-form">
              <div class="form-group">
                <label for="name" class="form-label">// Name</label>
                <input id="name" name="name" type="text" class="form-input" placeholder="Your name" required />
              </div>
              <div class="form-group">
                <label for="email" class="form-label">// Email</label>
                <input id="email" name="email" type="email" class="form-input" placeholder="your@email.com" required />
              </div>
              <div class="form-group">
                <label for="message" class="form-label">// Message</label>
                <textarea id="message" name="message" rows="6" class="form-textarea" placeholder="Tell me about your project or opportunity..." required></textarea>
              </div>
              <button type="submit" class="btn btn-primary btn-lg">
                Send Message ${ICONS.send}
              </button>
              <div id="formStatus" class="form-status" hidden></div>
            </form>
          </div>

          <div class="animate-fade-in-up stagger-2">
            ${renderDivider('Connect')}
            <div class="connect-cards">
              <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="connect-card">
                <div class="connect-icon-box">${ICONS.github}</div>
                <div>
                  <div class="connect-label">GitHub</div>
                  <div class="connect-value">${PROFILE.githubHandle}</div>
                </div>
              </a>

              <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer" class="connect-card">
                <div class="connect-icon-box">${ICONS.linkedin}</div>
                <div>
                  <div class="connect-label">LinkedIn</div>
                  <div class="connect-value">${PROFILE.linkedinHandle}</div>
                </div>
              </a>

              <a href="mailto:${PROFILE.email}" class="connect-card">
                <div class="connect-icon-box">${ICONS.mail}</div>
                <div>
                  <div class="connect-label">Email</div>
                  <div class="connect-value">${PROFILE.email}</div>
                </div>
              </a>

              <a href="${PROFILE.phoneHref}" class="connect-card">
                <div class="connect-icon-box">${ICONS.phone}</div>
                <div>
                  <div class="connect-label">Phone</div>
                  <div class="connect-value">${PROFILE.phone}</div>
                </div>
              </a>
            </div>

            <div class="availability-card">
              <div class="sidebar-block-title" style="margin-bottom: 0.5rem;">/* Availability */</div>
              <p class="availability-text">
                Based in ${PROFILE.location}. Currently working as an IT Support Engineer and open to infrastructure, networking, and systems administration conversations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderStyleguide() {
  return `
    <section class="page-section">
      <div class="container">
        <div class="page-header animate-fade-in-up">
          <h1 class="page-title">Styleguide</h1>
          <p class="page-subtitle">
            Design system documentation. A reference for colors, typography, and reusable components that make up this portfolio.
          </p>
        </div>

        ${renderDivider('Colors')}
        <div class="swatch-grid">
          <div class="card">
            <div class="swatch-box" style="background: var(--background);"></div>
            <div class="swatch-name">Deep Black</div>
            <div class="swatch-token">--background · #0a0a0a</div>
          </div>
          <div class="card">
            <div class="swatch-box" style="background: var(--card);"></div>
            <div class="swatch-name">Graphite</div>
            <div class="swatch-token">--card · #121212</div>
          </div>
          <div class="card">
            <div class="swatch-box" style="background: var(--primary);"></div>
            <div class="swatch-name">Neon Green</div>
            <div class="swatch-token">--primary · #00ff2b</div>
          </div>
          <div class="card">
            <div class="swatch-box" style="background: var(--muted);"></div>
            <div class="swatch-name">Subtle Gray</div>
            <div class="swatch-token">--muted · #262626</div>
          </div>
        </div>

        ${renderDivider('Typography')}
        <div class="type-showcase">
          <div class="type-group">
            <div class="sidebar-block-title" style="margin-bottom: 0;">/* Headings - Inter */</div>
            <h1 style="font-size: 2.25rem; font-weight: 700;">Heading 1 — System Architecture</h1>
            <h2 style="font-size: 1.875rem; font-weight: 700;">Heading 2 — Network Infrastructure</h2>
            <h3 style="font-size: 1.5rem; font-weight: 600;">Heading 3 — Store IT Operations</h3>
            <h4 style="font-size: 1.25rem; font-weight: 600;">Heading 4 — Endpoint Support</h4>
          </div>
          <div class="type-group">
            <div class="sidebar-block-title" style="margin-bottom: 0;">/* Body - Inter */</div>
            <p>Regular body text designed for comfortable long-form technical reading.</p>
            <p style="font-size: 0.875rem; color: var(--muted-foreground);">Muted small body text for secondary descriptions and metadata.</p>
          </div>
          <div class="type-group">
            <div class="sidebar-block-title" style="margin-bottom: 0;">/* Mono - JetBrains Mono */</div>
            <p class="font-mono">JetBrains Mono — Technical labels, tags, and code-style UI elements.</p>
            <p class="font-mono" style="color: var(--primary);">// Comments and syntax-style elements</p>
          </div>
        </div>

        ${renderDivider('Buttons')}
        <div class="tags-row" style="gap: 1rem; align-items: center;">
          <button type="button" class="btn btn-primary btn-md">Primary Button</button>
          <button type="button" class="btn btn-secondary btn-md">Secondary</button>
          <button type="button" class="btn btn-outline btn-md">Outline</button>
          <button type="button" class="btn btn-ghost btn-md">Ghost</button>
          <button type="button" class="btn btn-link">Link</button>
        </div>

        ${renderDivider('Cards')}
        <div class="projects-grid-2">
          <div class="card">
            <h3 class="project-card-title" style="margin-bottom: 0.5rem;">Card Title</h3>
            <p class="project-card-desc">Standard card container with subtle 1px border and graphite background.</p>
          </div>
          <div class="card card-highlighted">
            <h3 class="project-card-title" style="color: var(--primary); margin-bottom: 0.5rem;">Highlighted Card</h3>
            <p class="project-card-desc">Featured card state with neon green border accent.</p>
          </div>
        </div>

        ${renderDivider('Labels & Tags')}
        <div class="type-showcase">
          <div class="tags-row" style="align-items: center;">
            <span class="code-label">/* Featured */</span>
            <span class="code-label">/* New */</span>
            <span class="code-label">/* In Progress */</span>
          </div>
          <div class="tags-row">
            <span class="tag-chip">Cisco</span>
            <span class="tag-chip">Aruba</span>
            <span class="tag-chip">Linux CLI</span>
            <span class="tag-chip">Honeywell NVR</span>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderNotFound() {
  return `
    <section class="page-section">
      <div class="container container-narrow animate-fade-in-up">
        <div class="code-comment-badge">/* <span>404</span> */</div>
        <h1 class="page-title">Page Not Found</h1>
        <p class="page-subtitle" style="margin-bottom: 2rem;">
          The requested route does not exist on this site.
        </p>
        <a href="#/" class="btn btn-primary btn-md">
          ${ICONS.arrowLeft} Back to Home
        </a>
      </div>
    </section>
  `;
}

function getRoutePath() {
  const hash = window.location.hash || '#/';
  const clean = hash.startsWith('#') ? hash.slice(1) : hash;
  return clean || '/';
}

function updateActiveNav(path) {
  const navLinks = document.querySelectorAll('[data-route]');
  navLinks.forEach((el) => {
    const route = el.getAttribute('data-route');
    const isActive =
      route === '/'
        ? path === '/'
        : path === route || path.startsWith(route + '/');
    el.classList.toggle('active', isActive);
  });
}

function renderRoute() {
  const path = getRoutePath();
  const app = document.getElementById('app');
  let html = '';
  let title = `${PROFILE.name} — ${PROFILE.role}`;

  if (path === '/' || path === '') {
    html = renderHome();
  } else if (path === '/work') {
    html = renderWork();
    title = `Work — ${PROFILE.name}`;
  } else if (path.startsWith('/work/')) {
    const slug = path.replace('/work/', '').replace(/\/$/, '');
    const proj = PROJECTS.find((p) => p.slug === slug);
    html = renderProjectDetail(slug);
    if (proj) title = `${proj.title} — ${PROFILE.name}`;
  } else if (path === '/about') {
    html = renderAbout();
    title = `About — ${PROFILE.name}`;
  } else if (path === '/contact') {
    html = renderContact();
    title = `Contact — ${PROFILE.name}`;
  } else if (path === '/styleguide') {
    html = renderStyleguide();
    title = `Styleguide — ${PROFILE.name}`;
  } else {
    html = renderNotFound();
    title = `404 — ${PROFILE.name}`;
  }

  document.title = title;
  app.innerHTML = html;
  updateActiveNav(path);
  window.scrollTo({ top: 0, behavior: 'instant' });

  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      const statusEl = document.getElementById('formStatus');

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;

      statusEl.hidden = false;
      statusEl.textContent = `// Opening your email client to send a message to ${PROFILE.email}`;
    });
  }
}

function setupDrawer() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const closeBtn = document.getElementById('drawerCloseBtn');
  const backdrop = document.getElementById('drawerBackdrop');
  const drawer = document.getElementById('mobileDrawer');
  const drawerLinks = drawer.querySelectorAll('a');

  function openDrawer() {
    backdrop.classList.add('open');
    drawer.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeDrawer() {
    backdrop.classList.remove('open');
    drawer.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);
  drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupDrawer();
  renderRoute();
});

window.addEventListener('hashchange', renderRoute);
