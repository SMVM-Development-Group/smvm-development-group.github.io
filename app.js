(function () {
  const I18N = {
    en: {
      'nav.work': 'Projects',
      'nav.focus': 'Engineering',
      'nav.team': 'Team',
      'hero.eyebrow': 'Germany · Independent Development Group',
      'hero.title': 'Software, games, and native tools built without clutter.',
      'hero.lead': 'SMVM Development Group is a small team of three developers building desktop utilities, Unity games, and low-level C++ and Rust applications — including our main team project, <em>Isles of Wealth</em>.',
      'hero.ctaPrimary': 'Selected work',
      'hero.ctaSecondary': 'Browse all repositories →',
      'ledger.org': 'Organization',
      'ledger.flagship': 'Main project',
      'ledger.location': 'Location',
      'ledger.locationVal': 'Germany',
      'ledger.team': 'Developers',
      'ledger.publicRepos': 'Public repos',
      'ledger.languages': 'Core stack',
      'work.kicker': 'PROJECTS',
      'work.title': 'Selected repositories',
      'filter.all': 'All',
      'filter.games': 'Games',
      'work.note': 'In addition to public repositories, the group maintains private internal projects — including active Rust development in <code>BetterNodes</code>.',
      'focus.kicker': 'DISCIPLINES',
      'focus.title': 'What we build',
      'pillar1.title': 'Desktop Software',
      'pillar1.desc': 'Native Windows applications built with C#, WPF, and .NET 8 — focused on responsive UI, system telemetry, and clean packaging.',
      'pillar2.title': 'Games & Simulation',
      'pillar2.desc': '2D economy mechanics and game prototypes in Unity, alongside our ongoing collaborative title <em>Isles of Wealth</em>.',
      'pillar3.title': 'Native & Systems Code',
      'pillar3.desc': 'Performance-sensitive tooling in modern C++ and Rust — including DirectX rendering, ImGui interfaces, and cross-platform builds.',
      'team.kicker': 'PEOPLE',
      'team.title': 'Team',
      'footer.origin': 'Germany',
      'footer.repos': 'Repositories',
      'updated': 'Updated'
    },
    de: {
      'nav.work': 'Projekte',
      'nav.focus': 'Technik',
      'nav.team': 'Team',
      'hero.eyebrow': 'Deutschland · Unabhängige Entwicklergruppe',
      'hero.title': 'Software, Spiele und native Tools — ohne Ballast.',
      'hero.lead': 'Die SMVM Development Group ist ein dreiköpfiges Entwicklerteam für Desktop-Software, Unity-Spiele sowie C++- und Rust-Anwendungen — darunter unser Hauptprojekt <em>Isles of Wealth</em>.',
      'hero.ctaPrimary': 'Ausgewählte Projekte',
      'hero.ctaSecondary': 'Alle Repositories →',
      'ledger.org': 'Organisation',
      'ledger.flagship': 'Hauptprojekt',
      'ledger.location': 'Standort',
      'ledger.locationVal': 'Deutschland',
      'ledger.team': 'Entwickler',
      'ledger.publicRepos': 'Öffentliche Repos',
      'ledger.languages': 'Kern-Stack',
      'work.kicker': 'PROJEKTE',
      'work.title': 'Ausgewählte Repositories',
      'filter.all': 'Alle',
      'filter.games': 'Spiele',
      'work.note': 'Neben den öffentlichen Repositories pflegt die Gruppe interne Privatprojekte — darunter aktive Rust-Entwicklung in <code>BetterNodes</code>.',
      'focus.kicker': 'SCHWERPUNKTE',
      'focus.title': 'Woran wir arbeiten',
      'pillar1.title': 'Desktop-Software',
      'pillar1.desc': 'Native Windows-Anwendungen in C#, WPF und .NET 8 — mit Fokus auf schnelle Oberflächen, System-Telemetrie und sauberes Packaging.',
      'pillar2.title': 'Spiele & Simulation',
      'pillar2.desc': '2D-Wirtschaftsmechaniken und Prototypen in Unity sowie unser gemeinsames Hauptprojekt <em>Isles of Wealth</em>.',
      'pillar3.title': 'Native & Systems-Code',
      'pillar3.desc': 'Performance-orientierte Tools in modernem C++ und Rust — mit DirectX-Rendering, ImGui-Interfaces und plattformübergreifenden Builds.',
      'team.kicker': 'TEAM',
      'team.title': 'Entwickler',
      'footer.origin': 'Deutschland',
      'footer.repos': 'Repositories',
      'updated': 'Stand'
    }
  };

  const PROJECTS = [
    {
      repo: 'TaskManger-',
      title: 'TaskManager++',
      tags: ['csharp'],
      lang: 'C#',
      color: '#178600',
      desc: {
        en: 'Windows desktop system monitor built with WPF and .NET 8 — tracking system RAM, CPU, per-process usage, GPU counters, and AI analysis.',
        de: 'Windows-Systemmonitor auf Basis von WPF und .NET 8 — mit RAM-, CPU-, Prozess-, GPU-Überwachung und integrierter KI-Analyse.'
      },
      url: 'https://github.com/SMVM-Development-Group/TaskManger-',
      pushed: '2026-10'
    },
    {
      repo: 'OwOEsp',
      title: 'OwOEsp',
      tags: ['cpp'],
      lang: 'C++',
      color: '#f34b7d',
      desc: {
        en: 'Native C++ CS2 overlay, live radar, injector, and ImGui preview suite.',
        de: 'Native C++-CS2-Overlay-, Live-Radar-, Injector- und ImGui-Vorschau-Suite.'
      },
      url: 'https://github.com/SMVM-Development-Group/OwOEsp',
      pushed: '2026-12'
    },
    {
      repo: '2D-Wirschaft',
      title: '2D Wirtschaft',
      tags: ['csharp', 'game'],
      lang: 'C# · Unity',
      color: '#178600',
      desc: {
        en: '2D economy simulation game built with Unity and C#.',
        de: '2D-Wirtschaftssimulation entwickelt mit Unity und C#.'
      },
      url: 'https://github.com/SMVM-Development-Group/2D-Wirschaft',
      pushed: '2026-10'
    },
    {
      repo: 'Space-',
      title: 'Space-',
      tags: ['csharp', 'game'],
      lang: 'C#',
      color: '#178600',
      desc: {
        en: 'Collaborative C# project inside SMVM Development Group.',
        de: 'Gemeinsames C#-Projekt der SMVM Development Group.'
      },
      url: 'https://github.com/SMVM-Development-Group/Space-',
      pushed: '2026-12'
    }
  ];

  let lang = localStorage.getItem('smvm-lang') || 'en';
  let activeFilter = 'all';

  function applyI18n() {
    document.documentElement.lang = lang;
    const dict = I18N[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });
    const toggle = document.getElementById('langToggle');
    if (toggle) toggle.textContent = lang === 'en' ? 'DE' : 'EN';
    renderProjects();
  }

  function renderProjects() {
    const list = document.getElementById('projectList');
    if (!list) return;
    const filtered = PROJECTS.filter((p) => activeFilter === 'all' || p.tags.includes(activeFilter));
    list.innerHTML = filtered
      .map((p, i) => {
        const idx = String(i + 1).padStart(2, '0');
        return `
          <a class="project-row" href="${p.url}" target="_blank" rel="noopener">
            <span class="project-idx">${idx}</span>
            <div>
              <h3 class="project-title">${p.title}</h3>
              <span class="project-repo">SMVM-Development-Group/${p.repo}</span>
            </div>
            <p class="project-desc">${p.desc[lang]}</p>
            <div class="project-meta">
              <span class="lang-tag"><span class="lang-dot" style="background:${p.color}"></span>${p.lang}</span>
              <span>${I18N[lang].updated} ${p.pushed}</span>
            </div>
            <span class="project-arrow" aria-hidden="true">↗</span>
          </a>`;
      })
      .join('');
  }

  async function hydrateFromGitHub() {
    try {
      const res = await fetch('https://api.github.com/orgs/SMVM-Development-Group/repos?per_page=100');
      if (!res.ok) return;
      const repos = await res.json();
      const nonArchived = repos.filter((r) => !r.archived && r.name !== '.github' && r.name !== 'smvm-development-group.github.io');
      const countEl = document.getElementById('statPublicRepos');
      if (countEl) countEl.textContent = String(nonArchived.length).padStart(2, '0');
      repos.forEach((r) => {
        const match = PROJECTS.find((p) => p.repo === r.name);
        if (match && r.pushed_at) {
          match.pushed = r.pushed_at.slice(0, 7);
        }
      });
      renderProjects();
    } catch (_) {
      // Static fallback stays intact when offline or rate-limited.
    }
  }

  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('smvm-theme', next);
  });

  document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'en' ? 'de' : 'en';
    localStorage.setItem('smvm-lang', lang);
    applyI18n();
  });

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeFilter = btn.dataset.filter || 'all';
      renderProjects();
    });
  });

  applyI18n();
  hydrateFromGitHub();
})();
