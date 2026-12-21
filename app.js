(function () {
      'use strict';

      /* ----------------------------------------------------------------------
         00. CENTRALIZED STUDIO & PROJECT CONFIGURATION
         Edit your studio links and add/update individual projects here.
         ---------------------------------------------------------------------- */
      const CONFIG = {
        prefersReducedMotion: Boolean(
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ),

        // Localization dictionary: English (US) and Spanish (Puerto Rico)
        i18n: {
          storageKey: 'decima_lang',
          defaultLocale: 'en-US',
          supported: ['en-US', 'es-PR'],
          strings: {
            'en-US': {
              meta: {
                title: 'Décima Interactive — Independent Video Game Studio',
                description:
                  'Décima Interactive is an independent video game studio based in Corozal, Puerto Rico, crafting original interactive worlds.',
              },
              nav: { games: 'Games', studio: 'Studio', contact: 'Contact' },
              hero: {
                eyebrow: 'Independent Video Game Studio',
                replayAria: 'Décima Interactive. Click to replay the décima deciphering sequence.',
                replayHint: 'Tap or click to replay cadence',
                scrollCue: 'Explore Games &#8595;',
              },
              games: {
                index: 'Games',
                subnote: '',
                previewTeaser: 'Preview Teaser',
                watchTeaser: 'Watch Teaser &#8599;',
                platformsLabel: 'Platforms',
                stageLabel: 'Stage',
                releaseLabel: 'Release',
                channelsLabel: 'Project Channels',
                channelsSub: 'Official profiles for this title',
              },
              studio: {
                index: 'Studio',
                heading: 'Independent games, unbound by genre or convention.',
                p1: 'Décima Interactive is an independent game studio founded in Puerto Rico. We design original interactive experiences driven by deliberate mechanics, evocative worlds, and focused craftsmanship—exploring whatever genre or mood best serves the idea.',
                p2: 'Whether quiet and atmospheric or fast and kinetic, every project is built from the ground up to leave a lasting impression long after the credits roll.',
                nameLabel: 'On the Name',
                nameBody:
                  'Our name pays homage to the Puerto Rican <em class="font-serif italic text-[var(--text-primary)] text-lg">décima</em>&mdash;a ten-line poetic tradition of structure and improvisation. It serves as our cultural root rather than a creative boundary.',
                teamLabel: 'The Team',
                teamHeading: 'The people behind the craft.',
                teamSub: '',
              },
              contact: {
                index: 'Contact',
                copyTitle: 'Click to copy email address',
                copied: 'Copied',
                inquiries: 'Publishing, press & general inquiries — click address to copy',
                channelsLabel: 'Studio Channels',
                channelsSub: 'News & updates across all Décima Interactive projects',
              },
              footer: {
                backToTop: 'Back to Top &#8593;',
              },
              modal: {
                close: 'Close &times;',
              },
            },
            'es-PR': {
              meta: {
                title: 'Décima Interactive — Estudio Independiente de Videojuegos',
                description:
                  'Décima Interactive es un estudio independiente de videojuegos en Corozal, Puerto Rico, dedicado a crear mundos interactivos originales.',
              },
              nav: { games: 'Juegos', studio: 'Estudio', contact: 'Contacto' },
              hero: {
                eyebrow: 'Estudio Independiente de Videojuegos',
                replayAria: 'Décima Interactive. Haz clic para repetir la secuencia de descifrado de la décima.',
                replayHint: 'Toca o haz clic para repetir la cadencia',
                scrollCue: 'Explorar Juegos &#8595;',
              },
              games: {
                index: 'Juegos',
                subnote: 'Cada título cuenta con sus propios canales',
                previewTeaser: 'Ver Avance',
                watchTeaser: 'Ver Avance &#8599;',
                platformsLabel: 'Plataformas',
                stageLabel: 'Etapa',
                releaseLabel: 'Lanzamiento',
                channelsLabel: 'Canales del Proyecto',
                channelsSub: 'Perfiles oficiales de este título',
              },
              studio: {
                index: 'Estudio',
                heading: 'Videojuegos independientes, sin límites de género ni convención.',
                p1: 'Décima Interactive es un estudio independiente de videojuegos fundado en Puerto Rico. Diseñamos experiencias interactivas originales impulsadas por mecánicas precisas, mundos evocadores y un oficio enfocado—explorando el género o la atmósfera que mejor sirva a cada idea.',
                p2: 'Ya sea sereno y atmosférico o veloz y cinético, cada proyecto se construye desde cero para dejar una huella duradera mucho después de los créditos finales.',
                nameLabel: 'Sobre el Nombre',
                nameBody:
                  'Nuestro nombre rinde homenaje a la <em class="font-serif italic text-[var(--text-primary)] text-lg">décima</em> puertorriqueña&mdash;una tradición poética de diez versos marcada por la estructura y la improvisación. Sirve como nuestra raíz cultural, más que como un límite creativo.',
                teamLabel: 'El Equipo',
                teamHeading: 'Las personas detrás del oficio.',
                teamSub: 'Equipo pequeño, oficio enfocado',
              },
              contact: {
                index: 'Contacto',
                copyTitle: 'Haz clic para copiar el correo electrónico',
                copied: 'Copiado',
                inquiries: 'Publicación, prensa y consultas generales — haz clic en el correo para copiar',
                channelsLabel: 'Canales del Estudio',
                channelsSub: 'Noticias y actualizaciones de todos los proyectos de Décima Interactive',
              },
              footer: {
                backToTop: 'Volver Arriba &#8593;',
              },
              modal: {
                close: 'Cerrar &times;',
              },
            },
          },
        },

        // Studio-wide umbrella profiles (posts about every project & studio news)
        studioChannels: [
          { label: 'Steam', url: 'https://store.steampowered.com/' },
          { label: 'Instagram', url: 'https://instagram.com/' },
          { label: 'X', url: 'https://x.com/' },
          { label: 'TikTok', url: 'https://tiktok.com/' },
        ],

        // Studio team members — add or remove objects freely.
        // The grid layout, card heights, and initials fallback adjust automatically.
        // `title` can be a plain string or a localized { 'en-US': '...', 'es-PR': '...' } object.
        team: [
          {
            id: 'member-01',
            name: 'Alexander Matos Gorritz',
            title: {
              'en-US': 'Lead Programmer & Creative Producer',
              'es-PR': 'Programador Principal & Productor Creativo',
            },
            photo: 'assets/team-01.jpg',
            photoAlt: {
              'en-US': 'Portrait of Alexander Matos Gorritz',
              'es-PR': 'Retrato de Alexander Matos Gorritz',
            },
            socials: [
              { label: 'X', url: 'https://x.com/' },
              { label: 'Instagram', url: 'https://instagram.com/' },
              { label: 'LinkedIn', url: 'https://linkedin.com/' },
            ],
          },
          {
            id: 'member-02',
            name: 'Gabriel Robles Hernández',
            title: {
              'en-US': 'Art Director & Creative Director',
              'es-PR': 'Director de Arte & Director Creativo',
            },
            photo: 'assets/team-02.jpg',
            photoAlt: {
              'en-US': 'Portrait of Gabriel Robles Hernández',
              'es-PR': 'Retrato de Gabriel Robles Hernández',
            },
            socials: [
              { label: 'X', url: 'https://x.com/' },
              { label: 'GitHub', url: 'https://github.com/' },
              { label: 'LinkedIn', url: 'https://linkedin.com/' },
            ],
          },
        ],

        // Individual game projects — each with localized en-US / es-PR copy and dedicated channels.
        // To add Project 02, duplicate the object below and update its fields & channels.
        projects: [
          {
            id: 'project-01',
            thumbnail: 'assets/misterios-del-ayer-thumbnail.png',
            thumbnailFallback: 'https://placehold.co/1200x675/111111/C8A25A?text=Project+01+Thumbnail',
            thumbnailAlt: {
              'en-US': 'Misterios del Ayer key art thumbnail',
              'es-PR': 'Miniatura del arte principal de Misterios del Ayer',
            },
            telemetry: {
              'en-US': 'PRJ_01 // PRE-ALPHA',
              'es-PR': 'PRJ_01 // PRE-ALFA',
            },
            eyebrow: {
              'en-US': 'In Development · Original IP',
              'es-PR': 'En Desarrollo · Propiedad Original',
            },
            title: {
              'en-US': 'Misterios del Ayer',
              'es-PR': 'Misterios del Ayer',
            },
            description: {
              'en-US':
                'Our debut interactive title, currently in active development. An original world built around atmosphere, tactile systems, and player discovery.',
              'es-PR':
                'Nuestro título interactivo debut, actualmente en desarrollo activo. Un mundo original construido en torno a la atmósfera, mecánicas táctiles y el descubrimiento del jugador.',
            },
            specs: {
              platforms: { 'en-US': 'PC', 'es-PR': 'PC' },
              stage: { 'en-US': 'Pre-Production', 'es-PR': 'Preproducción' },
              release: { 'en-US': 'TBA', 'es-PR': 'Por Anunciar' },
            },
            teaser: {
              modalTitle: {
                'en-US': 'Misterios del Ayer — Teaser Preview',
                'es-PR': 'Misterios del Ayer — Avance',
              },
              statusLabel: {
                'en-US': 'In Production',
                'es-PR': 'En Producción',
              },
              headline: {
                'en-US': 'Reveal Trailer Coming Soon',
                'es-PR': 'Tráiler de Revelación Muy Pronto',
              },
              copy: {
                'en-US':
                  'Footage from Misterios del Ayer is currently under wraps. Follow its dedicated channels for the first gameplay look and development updates.',
                'es-PR':
                  'El material de Misterios del Ayer aún se mantiene bajo reserva. Sigue sus canales dedicados para ver el primer vistazo de jugabilidad y actualizaciones de desarrollo.',
              },
              // Paste a YouTube embed URL here when ready (e.g. "https://www.youtube.com/embed/VIDEO_ID")
              embedUrl: '',
            },
            // Dedicated social & storefront accounts specifically for Project 01
            channels: [
              { label: 'Steam', url: 'https://store.steampowered.com/' },
              { label: 'Instagram', url: 'https://instagram.com/' },
              { label: 'X', url: 'https://x.com/' },
              { label: 'TikTok', url: 'https://tiktok.com/' },
            ],
          },
        ],

        // 5 wide video corridors positioned between the 6 vertical chords (chord i -> chord i+1).
        // Currently populated with royalty-free Pexels stock clips so you can preview real video motion.
        // Replace `videoUrl` with your own muted .mp4 / .webm gameplay clips whenever ready.
        heroSweepClips: [
          {
            project: 'PRJ 01',
            label: { 'en-US': '01 · Pulse', 'es-PR': '01 · Pulso' },
            videoUrl: 'https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4',
            fallbackScene: 'lightShaft',
          },
          {
            project: 'PRJ 01',
            label: { 'en-US': '02 · Drift', 'es-PR': '02 · Deriva' },
            videoUrl: 'https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4',
            fallbackScene: 'monolith',
          },
          {
            project: 'PRJ 01',
            label: { 'en-US': '03 · Tide', 'es-PR': '03 · Marea' },
            videoUrl: 'https://videos.pexels.com/video-files/13361171/13361171-hd_1920_1080_60fps.mp4',
            fallbackScene: 'gridHorizon',
          },
          {
            project: 'PRJ 01',
            label: { 'en-US': '04 · Horizon', 'es-PR': '04 · Horizonte' },
            videoUrl: 'https://videos.pexels.com/video-files/2169880/2169880-hd_1920_1080_30fps.mp4',
            fallbackScene: 'eclipse',
          },
          {
            project: 'PRJ 01',
            label: { 'en-US': '05 · Dusk', 'es-PR': '05 · Ocaso' },
            videoUrl: 'https://videos.pexels.com/video-files/1739010/1739010-hd_1920_1080_30fps.mp4',
            fallbackScene: 'embers',
          },
        ],

        decima: {
          line1: 'DÉCIMA',
          line2: 'INTERACTIVE',
          scheme: ['A', 'B', 'B', 'A', 'A', 'C', 'C', 'D', 'D', 'C'],
          beatDurationMs: 320,
          initialPauseMs: 280,
          cycleIntervalMs: 75,
          settleDelayMs: 560,
          sessionKey: 'decima_intro_played',
        },

        strings: {
          count: 6,
          stiffness: 0.085,
          damping: 0.92,
          baseAlpha: 0.06,
          pointerImpulse: 4.2,
          beatImpulse: 5.8,
        },
      };

      /* ----------------------------------------------------------------------
         00A. INLINE SOCIAL BRAND ICONS (Monochrome Vector Marks)
         ---------------------------------------------------------------------- */
      const SocialIcons = {
        get(label, className = 'w-4 h-4 shrink-0') {
          const key = (label || '').toLowerCase().trim();
          switch (key) {
            case 'steam':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-9.95 9.07l5.35 2.21a2.86 2.86 0 0 1 1.62-.5c.09 0 .19 0 .28.02l2.38-3.45v-.05a3.82 3.82 0 1 1 3.82 3.82h-.09l-3.4 2.43c0 .08.01.16.01.24a2.87 2.87 0 0 1-5.68.58l-3.83-1.58A10 10 0 1 0 12 2zm-3.03 14.95-1.22-.5a2.15 2.15 0 0 0 3.93-1.21 2.15 2.15 0 0 0-2.15-2.15c-.26 0-.51.05-.74.14l1.26.52a1.58 1.58 0 1 1-1.08 1.2zm6.53-5.13a2.55 2.55 0 1 0 0-5.1 2.55 2.55 0 0 0 0 5.1zm0-4.15a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2z"/></svg>`;
            case 'instagram':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none"/></svg>`;
            case 'x':
            case 'twitter':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`;
            case 'tiktok':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/></svg>`;
            case 'linkedin':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`;
            case 'github':
              return `<svg class="${className}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`;
            default:
              return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8"/></svg>`;
          }
        },
      };

      /* ----------------------------------------------------------------------
         00B. LOCALIZATION MODULE (en-US / es-PR)
         Detects browser language, persists selection in localStorage, and
         translates both static DOM bindings and dynamic project/sweep content.
         ---------------------------------------------------------------------- */
      const LocalizationModule = {
        currentLocale: CONFIG.i18n.defaultLocale,

        init() {
          this.currentLocale = this.detectInitialLocale();
          this.bindSwitcher();
          this.applyStaticTranslations();
          this.updateSwitcherUI();
        },

        detectInitialLocale() {
          try {
            const saved = localStorage.getItem(CONFIG.i18n.storageKey);
            if (saved && CONFIG.i18n.supported.includes(saved)) {
              return saved;
            }
          } catch (err) {
            // Ignore storage access restrictions
          }

          const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
          if (browserLang.startsWith('es')) {
            return 'es-PR';
          }
          return CONFIG.i18n.defaultLocale;
        },

        bindSwitcher() {
          const buttons = document.querySelectorAll('[data-lang-btn]');
          buttons.forEach((btn) => {
            btn.addEventListener('click', () => {
              const targetLocale = btn.getAttribute('data-lang-btn');
              if (targetLocale) {
                this.setLocale(targetLocale);
              }
            });
          });
        },

        setLocale(locale) {
          if (!CONFIG.i18n.supported.includes(locale) || locale === this.currentLocale) return;
          this.currentLocale = locale;

          try {
            localStorage.setItem(CONFIG.i18n.storageKey, locale);
          } catch (err) {
            // Ignore storage access restrictions
          }

          this.applyStaticTranslations();
          this.updateSwitcherUI();
          ProjectsModule.renderProjects(true);
          TeamModule.render();
          ChordVideoSweepModule.updateCaptions();
        },

        t(key) {
          const dict = CONFIG.i18n.strings[this.currentLocale] || CONFIG.i18n.strings[CONFIG.i18n.defaultLocale];
          const fallbackDict = CONFIG.i18n.strings[CONFIG.i18n.defaultLocale];
          const resolve = (obj, path) =>
            path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);

          const result = resolve(dict, key);
          if (result !== undefined) return result;
          const fallback = resolve(fallbackDict, key);
          return fallback !== undefined ? fallback : key;
        },

        pick(value) {
          if (value && typeof value === 'object') {
            return value[this.currentLocale] || value[CONFIG.i18n.defaultLocale] || '';
          }
          return value || '';
        },

        applyStaticTranslations() {
          document.documentElement.lang = this.currentLocale;

          const pageTitle = this.t('meta.title');
          if (pageTitle) document.title = pageTitle;

          const metaDesc = document.querySelector('meta[name="description"]');
          if (metaDesc) metaDesc.setAttribute('content', this.t('meta.description'));

          document.querySelectorAll('[data-i18n]').forEach((el) => {
            el.textContent = this.t(el.getAttribute('data-i18n'));
          });

          document.querySelectorAll('[data-i18n-html]').forEach((el) => {
            el.innerHTML = this.t(el.getAttribute('data-i18n-html'));
          });

          document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
            el.setAttribute('aria-label', this.t(el.getAttribute('data-i18n-aria')));
          });

          document.querySelectorAll('[data-i18n-title]').forEach((el) => {
            el.setAttribute('title', this.t(el.getAttribute('data-i18n-title')));
          });
        },

        updateSwitcherUI() {
          document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
            const isActive = btn.getAttribute('data-lang-btn') === this.currentLocale;
            btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            btn.classList.toggle('text-[var(--accent-gold)]', isActive);
            btn.classList.toggle('text-[var(--text-secondary)]', !isActive);
          });
        },
      };

      /* ----------------------------------------------------------------------
         00C. MOBILE NAVIGATION DRAWER MODULE
         ---------------------------------------------------------------------- */
      const MobileNavModule = {
        btn: null,
        drawer: null,
        iconOpen: null,
        iconClose: null,
        isOpen: false,

        init() {
          this.btn = document.getElementById('mobile-menu-btn');
          this.drawer = document.getElementById('mobile-nav-drawer');
          this.iconOpen = document.getElementById('mobile-menu-icon-open');
          this.iconClose = document.getElementById('mobile-menu-icon-close');
          if (!this.btn || !this.drawer) return;

          this.btn.addEventListener('click', () => this.toggle());

          document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
            link.addEventListener('click', () => this.close());
          });

          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.isOpen) this.close();
          });

          window.addEventListener('resize', () => {
            if (window.innerWidth >= 640 && this.isOpen) this.close();
          });
        },

        toggle() {
          if (this.isOpen) {
            this.close();
          } else {
            this.open();
          }
        },

        open() {
          this.isOpen = true;
          this.drawer.classList.remove('hidden');
          this.btn.setAttribute('aria-expanded', 'true');
          if (this.iconOpen) this.iconOpen.classList.add('hidden');
          if (this.iconClose) this.iconClose.classList.remove('hidden');
        },

        close() {
          this.isOpen = false;
          this.drawer.classList.add('hidden');
          this.btn.setAttribute('aria-expanded', 'false');
          if (this.iconOpen) this.iconOpen.classList.remove('hidden');
          if (this.iconClose) this.iconClose.classList.add('hidden');
        },
      };

      /* ----------------------------------------------------------------------
         01. PROJECTS & STUDIO CHANNELS RENDERER MODULE
         ---------------------------------------------------------------------- */
      const ProjectsModule = {
        init() {
          this.renderProjects(false);
          this.renderStudioChannels();
        },

        renderProjects(skipReveal) {
          const container = document.getElementById('projects-container');
          if (!container) return;

          const t = (key) => LocalizationModule.t(key);
          const pick = (val) => LocalizationModule.pick(val);

          container.innerHTML = CONFIG.projects
            .map((project) => {
              const channelsHtml = project.channels
                .map(
                  (ch) => `
                  <a href="${ch.url}" target="_blank" rel="noopener noreferrer"
                    class="project-channel-pill group inline-flex items-center justify-between gap-2 px-3.5 py-2.5 min-h-[42px] rounded-lg font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-primary)] opacity-85 hover:opacity-100">
                    <span class="inline-flex items-center gap-2.5">
                      ${SocialIcons.get(ch.label, 'w-3.5 h-3.5 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors')}
                      <span>${ch.label}</span>
                    </span>
                    <span class="text-[var(--text-secondary)] opacity-75 group-hover:text-[var(--accent-gold)] transition-colors" aria-hidden="true">&#8599;</span>
                  </a>
                `
                )
                .join('');

              const fallbackThumb =
                project.thumbnailFallback ||
                'https://placehold.co/1200x675/111111/C8A25A?text=Project+Thumbnail';

              return `
                <article class="${skipReveal ? '' : 'reveal '}modern-card rounded-2xl overflow-hidden">
                  <!-- Interactive Game Viewport Banner -->
                  <button type="button" data-open-teaser="${project.id}"
                    class="game-banner-trigger group relative block w-full aspect-[16/10] sm:aspect-video bg-[#111111] overflow-hidden text-left focus:outline-none">
                    <img
                      src="${project.thumbnail}"
                      alt="${pick(project.thumbnailAlt)}"
                      loading="lazy"
                      onerror="this.onerror=null;this.src='${fallbackThumb}';"
                      class="banner-thumb w-full h-full object-cover block"
                    />

                    <!-- Subtle Engine Viewport Reticles -->
                    <span class="pointer-events-none absolute top-3.5 left-3.5 sm:top-5 sm:left-5 w-3.5 h-3.5 border-t border-l border-[#C8A25A]/60" aria-hidden="true"></span>
                    <span class="pointer-events-none absolute top-3.5 right-3.5 sm:top-5 sm:right-5 w-3.5 h-3.5 border-t border-r border-[#C8A25A]/60" aria-hidden="true"></span>
                    <span class="pointer-events-none absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 w-3.5 h-3.5 border-b border-l border-[#C8A25A]/60" aria-hidden="true"></span>
                    <span class="pointer-events-none absolute bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 w-3.5 h-3.5 border-b border-r border-[#C8A25A]/60" aria-hidden="true"></span>

                    <!-- Top Telemetry Stamp -->
                    <div class="absolute top-4 left-4 sm:top-6 sm:left-6 flex items-center px-2.5 py-1 rounded bg-[#090909]/80 border border-white/10 backdrop-blur-sm">
                      <span class="font-mono text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-[#F2F2F2]/90">
                        ${pick(project.telemetry)}
                      </span>
                    </div>

                    <!-- Center Playable Teaser Cue -->
                    <div class="absolute inset-0 flex items-center justify-center bg-[#090909]/20 group-hover:bg-[#090909]/10 transition-colors">
                      <span class="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-[#090909]/85 border border-[#C8A25A]/45 font-mono text-[10px] sm:text-[11px] tracking-[0.2em] uppercase text-[#F2F2F2] group-hover:text-[#C8A25A] transition-colors shadow-lg">
                        <span>${t('games.previewTeaser')}</span>
                        <span class="text-[#C8A25A]" aria-hidden="true">&#9654;</span>
                      </span>
                    </div>
                  </button>

                  <!-- Project Details Body -->
                  <div class="p-6 sm:p-8 md:p-10">
                    <div class="flex flex-col md:flex-row md:items-start justify-between gap-6">
                      <div class="max-w-2xl">
                        <p class="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[var(--accent-gold)] mb-2.5">
                          ${pick(project.eyebrow)}
                        </p>
                        <h2 class="font-serif font-light text-2xl sm:text-4xl text-[var(--text-primary)] leading-tight mb-3.5">
                          ${pick(project.title)}
                        </h2>
                        <p class="font-sans font-light text-sm sm:text-base text-[var(--text-secondary)] leading-[1.85]">
                          ${pick(project.description)}
                        </p>
                      </div>

                      <div class="shrink-0">
                        <button type="button" data-open-teaser="${project.id}"
                          class="w-full sm:w-auto inline-flex items-center justify-center px-5 py-3 min-h-[44px] rounded-xl border border-[var(--hairline-gold)] bg-[var(--accent-tint)] hover:bg-[var(--accent-tint-hover)] font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-primary)] hover:text-[var(--accent-gold)] transition-colors">
                          ${t('games.watchTeaser')}
                        </button>
                      </div>
                    </div>

                    <!-- Game Specs Strip (Horizontal rows on mobile, 3-column grid on desktop) -->
                    <div class="mt-7 pt-6 border-t border-[var(--hairline)] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5">
                      <div class="flex sm:flex-col items-baseline sm:items-start justify-between gap-2 px-4 py-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--hairline)]">
                        <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]">${t('games.platformsLabel')}</span>
                        <span class="font-mono text-xs tracking-[0.12em] text-[var(--text-primary)]">${pick(project.specs.platforms)}</span>
                      </div>
                      <div class="flex sm:flex-col items-baseline sm:items-start justify-between gap-2 px-4 py-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--hairline)]">
                        <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]">${t('games.stageLabel')}</span>
                        <span class="font-mono text-xs tracking-[0.12em] text-[var(--text-primary)]">${pick(project.specs.stage)}</span>
                      </div>
                      <div class="flex sm:flex-col items-baseline sm:items-start justify-between gap-2 px-4 py-3 rounded-xl bg-[var(--bg-inset)] border border-[var(--hairline)]">
                        <span class="font-mono text-[10px] tracking-[0.2em] uppercase text-[var(--text-secondary)]">${t('games.releaseLabel')}</span>
                        <span class="font-mono text-xs tracking-[0.12em] text-[var(--text-primary)]">${pick(project.specs.release)}</span>
                      </div>
                    </div>

                    <!-- Dedicated Project Channels -->
                    <div class="mt-7 pt-6 border-t border-[var(--hairline)]">
                      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3.5">
                        <p class="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--accent-gold)]">
                          ${t('games.channelsLabel')}
                        </p>
                        <p class="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-secondary)] opacity-80">
                          ${t('games.channelsSub')}
                        </p>
                      </div>
                      <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        ${channelsHtml}
                      </div>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('');

          TeaserModalModule.bindTriggers();
        },

        renderStudioChannels() {
          const grid = document.getElementById('studio-channels-grid');
          if (!grid) return;

          grid.innerHTML = CONFIG.studioChannels
            .map(
              (ch) => `
              <a href="${ch.url}" target="_blank" rel="noopener noreferrer"
                class="modern-card modern-card-interactive group rounded-xl px-4 py-3.5 min-h-[48px] flex items-center justify-between text-[var(--text-primary)] opacity-85 hover:opacity-100 hover:text-[var(--accent-gold)]">
                <span class="inline-flex items-center gap-2.5">
                  ${SocialIcons.get(ch.label, 'w-4 h-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)] transition-colors')}
                  <span>${ch.label}</span>
                </span>
                <span class="text-[var(--text-secondary)] opacity-75 group-hover:text-[var(--accent-gold)] transition-colors" aria-hidden="true">&#8599;</span>
              </a>
            `
            )
            .join('');
        },
      };

      /* ----------------------------------------------------------------------
         01B. TEAM RENDERER MODULE
         Dynamically adapts grid columns to member count, supports longer names
         and titles without truncation, and auto-generates initials fallbacks.
         ---------------------------------------------------------------------- */
      const TeamModule = {
        init() {
          this.render();
        },

        render() {
          const section = document.getElementById('team-section');
          const grid = document.getElementById('team-grid');
          if (!grid) return;

          const members = Array.isArray(CONFIG.team) ? CONFIG.team : [];
          const count = members.length;

          if (section) {
            section.classList.toggle('hidden', count === 0);
          }
          if (count === 0) {
            grid.innerHTML = '';
            return;
          }

          // Adapt grid columns so 1, 2, 3, 4, or 5+ members always look balanced
          let gridCols = 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
          if (count === 1) {
            gridCols = 'grid-cols-1 max-w-md';
          } else if (count === 2) {
            gridCols = 'grid-cols-1 sm:grid-cols-2 max-w-3xl';
          } else if (count === 4) {
            gridCols = 'grid-cols-1 sm:grid-cols-2';
          }
          grid.className = `grid ${gridCols} gap-3.5 sm:gap-4 items-stretch`;

          const pick = (val) => LocalizationModule.pick(val);

          grid.innerHTML = members
            .map((member) => {
              const nameText = pick(member.name) || 'Team Member';
              const titleText = pick(member.title);
              const altText = pick(member.photoAlt) || nameText;

              const initials = nameText
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0])
                .join('')
                .toUpperCase();
              const fallbackPhoto =
                member.photoFallback ||
                `https://placehold.co/300x300/111111/C8A25A?text=${encodeURIComponent(initials || 'DI')}`;

              const photoSrc = member.photo || fallbackPhoto;

              const socialsHtml = (member.socials || [])
                .map(
                  (s) => `
                  <a href="${s.url}" target="_blank" rel="noopener noreferrer"
                    aria-label="${nameText} on ${s.label}" title="${s.label}"
                    class="project-channel-pill inline-flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent-gold)]">
                    ${SocialIcons.get(s.label, 'w-3.5 h-3.5')}
                  </a>
                `
                )
                .join('');

              return `
                <article class="modern-card modern-card-interactive group rounded-xl p-4 sm:p-5 h-full flex items-start gap-4">
                  <!-- Compact Square Portrait -->
                  <div class="relative w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-lg bg-[var(--bg-inset)] overflow-hidden border border-[var(--hairline)] mt-0.5">
                    <img
                      src="${photoSrc}"
                      alt="${altText}"
                      loading="lazy"
                      onerror="this.onerror=null;this.src='${fallbackPhoto}';"
                      class="w-full h-full object-cover block grayscale-[35%] group-hover:grayscale-0 transition-all duration-500 sm:group-hover:scale-105"
                    />
                  </div>

                  <!-- Member Info & Compact Icon Socials (Wraps cleanly for longer names & titles) -->
                  <div class="min-w-0 flex-1 h-full flex flex-col">
                    <h4 class="font-serif font-light text-xl text-[var(--text-primary)] leading-snug break-words">
                      ${nameText}
                    </h4>
                    ${
                      titleText
                        ? `<p class="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-gold)] leading-relaxed mt-1 break-words">${titleText}</p>`
                        : ''
                    }
                    ${
                      socialsHtml
                        ? `<div class="mt-auto pt-3 flex flex-wrap gap-1.5">${socialsHtml}</div>`
                        : ''
                    }
                  </div>
                </article>
              `;
            })
            .join('');
        },
      };

      /* ----------------------------------------------------------------------
         02. SCROLL REVEAL MODULE
         ---------------------------------------------------------------------- */
      const ScrollRevealModule = {
        init() {
          const elements = document.querySelectorAll('.reveal');
          if (!elements.length) return;

          if (CONFIG.prefersReducedMotion || !('IntersectionObserver' in window)) {
            elements.forEach((el) => el.classList.add('is-visible'));
            return;
          }

          const observer = new IntersectionObserver(
            (entries, obs) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  entry.target.classList.add('is-visible');
                  obs.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
          );

          elements.forEach((el) => observer.observe(el));
        },
      };

      /* ----------------------------------------------------------------------
         03. TEASER MODAL MODULE
         ---------------------------------------------------------------------- */
      const TeaserModalModule = {
        modal: null,
        closeBtn: null,
        titleEl: null,
        mediaEl: null,
        placeholderMarkup: '',

        init() {
          this.modal = document.getElementById('teaser-modal');
          this.closeBtn = document.getElementById('close-teaser-btn');
          this.titleEl = document.getElementById('modal-title');
          this.mediaEl = document.getElementById('modal-media-container');
          if (!this.modal || !this.mediaEl) return;

          this.placeholderMarkup = this.mediaEl.innerHTML;

          if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
          }

          this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) this.close();
          });

          document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !this.modal.classList.contains('hidden')) {
              this.close();
            }
          });

          this.bindTriggers();
        },

        bindTriggers() {
          document.querySelectorAll('[data-open-teaser]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const projectId = btn.getAttribute('data-open-teaser');
              this.open(projectId);
            });
          });
        },

        open(projectId) {
          if (!this.modal || !this.mediaEl) return;
          const project = CONFIG.projects.find((p) => p.id === projectId) || CONFIG.projects[0];
          if (!project) return;

          const pick = (val) => LocalizationModule.pick(val);

          if (this.titleEl) {
            this.titleEl.textContent = pick(project.teaser.modalTitle);
          }

          if (project.teaser.embedUrl) {
            this.mediaEl.innerHTML = `
              <iframe class="w-full h-full" src="${project.teaser.embedUrl}"
                title="${pick(project.teaser.modalTitle)}"
                frameborder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowfullscreen></iframe>
            `;
          } else {
            this.mediaEl.innerHTML = this.placeholderMarkup;
            const statusEl = this.mediaEl.querySelector('#modal-status-label');
            const headlineEl = this.mediaEl.querySelector('#modal-headline');
            const copyEl = this.mediaEl.querySelector('#modal-copy');
            if (statusEl) statusEl.textContent = pick(project.teaser.statusLabel);
            if (headlineEl) headlineEl.textContent = pick(project.teaser.headline);
            if (copyEl) copyEl.textContent = pick(project.teaser.copy);
          }

          this.modal.classList.remove('hidden');
          this.modal.classList.add('flex');
          document.body.classList.add('overflow-hidden');
          if (this.closeBtn) this.closeBtn.focus();
        },

        close() {
          if (!this.modal) return;
          this.modal.classList.add('hidden');
          this.modal.classList.remove('flex');
          document.body.classList.remove('overflow-hidden');
          if (this.mediaEl && this.mediaEl.querySelector('iframe')) {
            this.mediaEl.innerHTML = this.placeholderMarkup;
          }
        },
      };

      /* ----------------------------------------------------------------------
         04. ONE-CLICK EMAIL COPY MODULE
         ---------------------------------------------------------------------- */
      const EmailCopyModule = {
        timer: null,

        init() {
          const btn = document.getElementById('copy-email-btn');
          const emailEl = document.getElementById('studio-email');
          const statusEl = document.getElementById('copy-status');
          if (!btn || !emailEl || !statusEl) return;

          btn.addEventListener('click', () => {
            const text = emailEl.textContent.trim();
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.setAttribute('readonly', '');
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();

            try {
              document.execCommand('copy');
              statusEl.classList.remove('opacity-0');
              statusEl.classList.add('opacity-100');
              clearTimeout(this.timer);
              this.timer = setTimeout(() => {
                statusEl.classList.remove('opacity-100');
                statusEl.classList.add('opacity-0');
              }, 2200);
            } catch (err) {
              console.error('Copy failed:', err);
            } finally {
              document.body.removeChild(textarea);
            }
          });
        },
      };

      /* ----------------------------------------------------------------------
         05. CHORD-TO-CHORD VIDEO SWEEP MODULE (5 Wide Corridors)
         ---------------------------------------------------------------------- */
      const ChordVideoSweepModule = {
        container: null,
        slots: [],
        glimpseTimers: [],
        animTime: 0,
        isRunning: false,

        init() {
          this.container = document.getElementById('chord-video-sweep');
          if (!this.container) return;

          this.container.innerHTML = '';
          this.slots = [];
          this.glimpseTimers = [];

          CONFIG.heroSweepClips.forEach((clip, idx) => {
            const slotEl = document.createElement('div');
            slotEl.className = 'chord-video-slot';
            slotEl.dataset.slotIndex = String(idx);

            const slot = {
              el: slotEl,
              clip,
              video: null,
              canvas: null,
              ctx: null,
              captionEl: null,
              width: 0,
              height: 0,
            };

            if (clip.videoUrl) {
              const video = document.createElement('video');
              video.className = 'chord-video-media';
              video.src = clip.videoUrl;
              video.preload = 'auto';
              video.autoplay = true;
              video.muted = true;
              video.defaultMuted = true;
              video.loop = true;
              video.playsInline = true;
              video.setAttribute('playsinline', '');
              video.setAttribute('webkit-playsinline', '');
              video.setAttribute('muted', '');
              video.setAttribute('autoplay', '');
              video.setAttribute('loop', '');

              // Gracefully fall back to procedural canvas if a remote clip fails to load
              video.addEventListener('error', () => {
                if (slot.canvas) return;
                video.remove();
                slot.video = null;
                this.attachFallbackCanvas(slot);
                this.syncLayout(HarmonicCanvasModule.getStringPositions());
                this.ensureFallbackLoop();
              });

              slotEl.appendChild(video);
              slot.video = video;
              video.play().catch(() => {});
            } else {
              this.attachFallbackCanvas(slot);
            }

            const captionEl = document.createElement('span');
            captionEl.className = 'chord-video-caption font-mono';
            captionEl.textContent = LocalizationModule.pick(clip.label);
            slotEl.appendChild(captionEl);
            slot.captionEl = captionEl;

            this.container.appendChild(slotEl);
            this.slots.push(slot);
          });

          this.syncLayout(HarmonicCanvasModule.getStringPositions());
          this.ensureFallbackLoop();
        },

        attachFallbackCanvas(slot) {
          const canvas = document.createElement('canvas');
          canvas.className = 'chord-video-media';
          slot.canvas = canvas;
          slot.ctx = canvas.getContext('2d');
          slot.el.insertBefore(canvas, slot.captionEl || null);
        },

        ensureFallbackLoop() {
          if (!this.isRunning && this.slots.some((s) => s.canvas)) {
            this.isRunning = true;
            this.animateFallbackScenes();
          }
        },

        updateCaptions() {
          this.slots.forEach((slot) => {
            if (slot.captionEl) {
              slot.captionEl.textContent = LocalizationModule.pick(slot.clip.label);
            }
          });
        },

        syncLayout(positions) {
          if (!this.slots.length || !positions || positions.length < 2) return;
          const heroHeight = HarmonicCanvasModule.height || window.innerHeight;
          const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

          this.slots.forEach((slot, idx) => {
            const x1 = positions[idx];
            const x2 = positions[idx + 1];
            if (x1 === undefined || x2 === undefined) return;

            const slotWidth = Math.max(0, x2 - x1);
            slot.el.style.left = `${x1}px`;
            slot.el.style.width = `${slotWidth}px`;
            slot.width = slotWidth;
            slot.height = heroHeight;

            if (slot.canvas && slot.ctx && slotWidth > 0 && heroHeight > 0) {
              slot.canvas.width = Math.max(1, Math.floor(slotWidth * dpr));
              slot.canvas.height = Math.max(1, Math.floor(heroHeight * dpr));
              slot.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            }
          });
        },

        activateBeat(beatIndex) {
          if (!this.slots.length) return;
          const activeSlot = Math.floor(beatIndex / 2);
          const prevSlot = activeSlot - 1;

          this.slots.forEach((slot, idx) => {
            const isActive = idx === activeSlot;
            slot.el.classList.remove('is-glimpse');
            slot.el.classList.toggle('is-active', isActive);
            slot.el.classList.toggle('is-trailing', idx === prevSlot);
            if (isActive && slot.video && slot.video.paused) {
              slot.video.play().catch(() => {});
            }
          });
        },

        clearSweep() {
          this.slots.forEach((slot) => {
            slot.el.classList.remove('is-active', 'is-trailing');
          });
        },

        pulseSlot(slotIdx) {
          if (DecimaDecipherModule.isAnimating) return;
          if (slotIdx < 0 || slotIdx >= this.slots.length) return;

          const slot = this.slots[slotIdx];
          if (slot.video && slot.video.paused) {
            slot.video.play().catch(() => {});
          }
          slot.el.classList.add('is-glimpse');
          clearTimeout(this.glimpseTimers[slotIdx]);
          this.glimpseTimers[slotIdx] = setTimeout(() => {
            slot.el.classList.remove('is-glimpse');
          }, 900);
        },

        animateFallbackScenes() {
          this.animTime += 0.016;
          for (let i = 0; i < this.slots.length; i++) {
            const slot = this.slots[i];
            if (!slot.canvas || !slot.ctx || slot.width <= 0 || slot.height <= 0) continue;
            const isVisible =
              slot.el.classList.contains('is-active') ||
              slot.el.classList.contains('is-trailing') ||
              slot.el.classList.contains('is-glimpse');
            if (isVisible) {
              this.drawFallbackScene(slot, this.animTime + i * 1.35);
            }
          }
          requestAnimationFrame(() => this.animateFallbackScenes());
        },

        drawFallbackScene(slot, t) {
          const { ctx, width: w, height: h, clip } = slot;
          ctx.clearRect(0, 0, w, h);

          // Monochrome obsidian atmospheric base
          const bg = ctx.createLinearGradient(0, 0, 0, h);
          bg.addColorStop(0, 'rgba(14, 14, 14, 0.95)');
          bg.addColorStop(0.5, 'rgba(24, 24, 24, 0.92)');
          bg.addColorStop(1, 'rgba(10, 10, 10, 0.98)');
          ctx.fillStyle = bg;
          ctx.fillRect(0, 0, w, h);

          const cx = w * 0.5;
          const cy = h * 0.48;

          switch (clip.fallbackScene) {
            case 'lightShaft': {
              const drift = Math.sin(t * 0.8) * (w * 0.16);
              const grad = ctx.createLinearGradient(cx + drift - w * 0.4, 0, cx + drift + w * 0.4, h);
              grad.addColorStop(0, 'rgba(200, 162, 90, 0.04)');
              grad.addColorStop(0.5, 'rgba(200, 162, 90, 0.28)');
              grad.addColorStop(1, 'rgba(242, 242, 242, 0.08)');
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.moveTo(cx + drift - w * 0.18, 0);
              ctx.lineTo(cx + drift + w * 0.22, 0);
              ctx.lineTo(cx + drift + w * 0.48, h);
              ctx.lineTo(cx + drift - w * 0.42, h);
              ctx.closePath();
              ctx.fill();
              break;
            }
            case 'monolith': {
              const pulse = 0.22 + Math.sin(t * 1.2) * 0.08;
              const rad = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(w, h * 0.32));
              rad.addColorStop(0, `rgba(200, 162, 90, ${pulse + 0.12})`);
              rad.addColorStop(1, 'rgba(9, 9, 9, 0)');
              ctx.fillStyle = rad;
              ctx.fillRect(0, 0, w, h);

              const mw = Math.max(14, w * 0.24);
              const mh = h * 0.44;
              ctx.fillStyle = 'rgba(9, 9, 9, 0.8)';
              ctx.strokeStyle = 'rgba(200, 162, 90, 0.55)';
              ctx.lineWidth = 1;
              ctx.fillRect(cx - mw / 2, cy - mh / 2, mw, mh);
              ctx.strokeRect(cx - mw / 2, cy - mh / 2, mw, mh);
              break;
            }
            case 'gridHorizon': {
              const horizonY = h * 0.54;
              const glow = ctx.createRadialGradient(cx, horizonY, 2, cx, horizonY, w * 0.85);
              glow.addColorStop(0, 'rgba(200, 162, 90, 0.36)');
              glow.addColorStop(1, 'rgba(200, 162, 90, 0)');
              ctx.fillStyle = glow;
              ctx.fillRect(0, horizonY - h * 0.25, w, h * 0.5);

              ctx.strokeStyle = 'rgba(200, 162, 90, 0.36)';
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(0, horizonY);
              ctx.lineTo(w, horizonY);
              ctx.stroke();

              const offset = (t * 28) % 28;
              ctx.strokeStyle = 'rgba(242, 242, 242, 0.16)';
              for (let y = horizonY + offset; y < h; y += 28) {
                ctx.beginPath();
                ctx.moveTo(0, y);
                ctx.lineTo(w, y);
                ctx.stroke();
              }
              break;
            }
            case 'eclipse': {
              const r = Math.min(w * 0.34, 64);
              const corona = ctx.createRadialGradient(cx, cy, r * 0.7, cx, cy, r * 2.2);
              corona.addColorStop(0, 'rgba(242, 242, 242, 0.4)');
              corona.addColorStop(0.4, 'rgba(200, 162, 90, 0.32)');
              corona.addColorStop(1, 'rgba(9, 9, 9, 0)');
              ctx.fillStyle = corona;
              ctx.beginPath();
              ctx.arc(cx, cy, r * 2.2, 0, Math.PI * 2);
              ctx.fill();

              ctx.fillStyle = '#090909';
              ctx.beginPath();
              ctx.arc(cx + Math.sin(t * 0.9) * 3, cy, r * 0.82, 0, Math.PI * 2);
              ctx.fill();

              ctx.strokeStyle = 'rgba(242, 242, 242, 0.55)';
              ctx.lineWidth = 1.2;
              ctx.beginPath();
              ctx.arc(cx, cy, r, 0, Math.PI * 2);
              ctx.stroke();
              break;
            }
            case 'embers':
            default: {
              const haze = ctx.createLinearGradient(0, h, 0, h * 0.25);
              haze.addColorStop(0, 'rgba(200, 162, 90, 0.3)');
              haze.addColorStop(1, 'rgba(200, 162, 90, 0)');
              ctx.fillStyle = haze;
              ctx.fillRect(0, h * 0.25, w, h * 0.75);

              for (let p = 0; p < 14; p++) {
                const px = ((Math.sin(p * 12.7 + t * 0.45) * 0.42 + 0.5) * w);
                const py = h - (((t * (32 + (p % 5) * 9) + p * 73) % (h * 0.85)) + h * 0.08);
                const size = 1.4 + (p % 3) * 0.9;
                ctx.fillStyle = p % 2 === 0 ? 'rgba(242, 242, 242, 0.72)' : 'rgba(200, 162, 90, 0.82)';
                ctx.beginPath();
                ctx.arc(px, py, size, 0, Math.PI * 2);
                ctx.fill();
              }
              break;
            }
          }
        },
      };

      /* ----------------------------------------------------------------------
         06. INTERACTIVE 6-STRING HARMONIC CANVAS MODULE
         ---------------------------------------------------------------------- */
      const HarmonicCanvasModule = {
        canvas: null,
        ctx: null,
        heroEl: null,
        strings: [],
        width: 0,
        height: 0,
        lastPointerX: null,
        isLoopRunning: false,

        init() {
          this.canvas = document.getElementById('strings-canvas');
          this.heroEl = document.getElementById('hero');
          if (!this.canvas || !this.heroEl) return;

          this.ctx = this.canvas.getContext('2d');
          this.resize();
          this.bindEvents();
          if (!this.isLoopRunning) {
            this.isLoopRunning = true;
            this.animate();
          }
        },

        getStringPositions() {
          const count = CONFIG.strings.count;
          if (this.width <= 0 || count < 2) return [];
          const margin = Math.max(16, this.width * 0.06);
          const usable = Math.max(1, this.width - margin * 2);
          const positions = [];
          for (let i = 0; i < count; i++) {
            positions.push(margin + (usable * i) / (count - 1));
          }
          return positions;
        },

        resize() {
          if (!this.canvas || !this.ctx || !this.heroEl) return;
          const rect = this.heroEl.getBoundingClientRect();
          const dpr = Math.min(window.devicePixelRatio || 1, 2);

          this.width = Math.max(1, rect.width);
          this.height = Math.max(1, rect.height);
          this.canvas.width = Math.floor(this.width * dpr);
          this.canvas.height = Math.floor(this.height * dpr);
          this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          const positions = this.getStringPositions();
          this.strings = positions.map((x, idx) => {
            const prev = this.strings[idx];
            return {
              x,
              amplitude: prev ? prev.amplitude : 0,
              velocity: prev ? prev.velocity : 0,
              glow: prev ? prev.glow : 0,
              pluckY: prev ? prev.pluckY : this.height * 0.5,
            };
          });

          ChordVideoSweepModule.syncLayout(positions);
        },

        bindEvents() {
          if (!this.heroEl) return;

          this.heroEl.addEventListener('mousemove', (e) => {
            this.handlePointerMove(e.clientX, e.clientY);
          });

          this.heroEl.addEventListener('mouseleave', () => {
            this.lastPointerX = null;
          });

          this.heroEl.addEventListener(
            'touchstart',
            (e) => {
              if (e.touches && e.touches.length) {
                const t = e.touches[0];
                this.handleTouchStart(t.clientX, t.clientY);
              }
            },
            { passive: true }
          );

          this.heroEl.addEventListener(
            'touchmove',
            (e) => {
              if (e.touches && e.touches.length) {
                const t = e.touches[0];
                this.handlePointerMove(t.clientX, t.clientY);
              }
            },
            { passive: true }
          );

          const resetTouch = () => {
            this.lastPointerX = null;
          };
          this.heroEl.addEventListener('touchend', resetTouch, { passive: true });
          this.heroEl.addEventListener('touchcancel', resetTouch, { passive: true });
        },

        handleTouchStart(clientX, clientY) {
          if (!this.heroEl || !this.strings.length) return;
          const rect = this.heroEl.getBoundingClientRect();
          const x = clientX - rect.left;
          const y = clientY - rect.top;

          let nearestIdx = -1;
          let minDist = 48;
          for (let i = 0; i < this.strings.length; i++) {
            const dist = Math.abs(this.strings[i].x - x);
            if (dist < minDist) {
              minDist = dist;
              nearestIdx = i;
            }
          }

          if (nearestIdx !== -1) {
            const dir = x >= this.strings[nearestIdx].x ? 1 : -1;
            this.pluck(nearestIdx, dir * CONFIG.strings.pointerImpulse, y);
            const slotIdx = Math.min(ChordVideoSweepModule.slots.length - 1, Math.max(0, nearestIdx));
            ChordVideoSweepModule.pulseSlot(slotIdx);
          }

          this.lastPointerX = x;
        },

        handlePointerMove(clientX, clientY) {
          if (!this.heroEl || !this.strings.length) return;
          const rect = this.heroEl.getBoundingClientRect();
          const x = clientX - rect.left;
          const y = clientY - rect.top;

          if (this.lastPointerX !== null) {
            const minX = Math.min(this.lastPointerX, x);
            const maxX = Math.max(this.lastPointerX, x);
            const dir = x >= this.lastPointerX ? 1 : -1;

            for (let i = 0; i < this.strings.length; i++) {
              const sx = this.strings[i].x;
              if (sx >= minX && sx <= maxX) {
                this.pluck(i, dir * CONFIG.strings.pointerImpulse, y);
                const slotIdx = dir > 0 ? i : i - 1;
                ChordVideoSweepModule.pulseSlot(
                  Math.max(0, Math.min(ChordVideoSweepModule.slots.length - 1, slotIdx))
                );
              }
            }
          }

          this.lastPointerX = x;
        },

        pluck(index, impulse, yPos) {
          const s = this.strings[index];
          if (!s) return;
          s.velocity += impulse;
          s.glow = 1;
          s.pluckY = typeof yPos === 'number' ? yPos : this.height * 0.5;
        },

        draw() {
          if (!this.ctx) return;
          const { stiffness, damping, baseAlpha } = CONFIG.strings;
          this.ctx.clearRect(0, 0, this.width, this.height);

          for (let i = 0; i < this.strings.length; i++) {
            const s = this.strings[i];

            const force = -stiffness * s.amplitude;
            s.velocity = (s.velocity + force) * damping;
            s.amplitude += s.velocity;

            if (Math.abs(s.amplitude) < 0.02 && Math.abs(s.velocity) < 0.02) {
              s.amplitude = 0;
              s.velocity = 0;
            }
            s.glow *= 0.955;
            if (s.glow < 0.004) s.glow = 0;

            const alpha = baseAlpha + s.glow * 0.45;
            this.ctx.beginPath();
            this.ctx.moveTo(s.x, 0);
            this.ctx.quadraticCurveTo(s.x + s.amplitude, s.pluckY, s.x, this.height);
            this.ctx.strokeStyle =
              s.glow > 0.02
                ? `rgba(200, 162, 90, ${alpha.toFixed(3)})`
                : `rgba(242, 242, 242, ${alpha.toFixed(3)})`;
            this.ctx.lineWidth = 1 + s.glow * 0.65;
            this.ctx.stroke();
          }
        },

        animate() {
          this.draw();
          requestAnimationFrame(() => this.animate());
        },
      };

      /* ----------------------------------------------------------------------
         07. DÉCIMA 10-BEAT DECIPHERING TITLE MODULE
         Synchronizes character lock-in, cadence bar, 6 chords & 5 video slots.
         ---------------------------------------------------------------------- */
      const DecimaDecipherModule = {
        line1El: null,
        line2El: null,
        triggerEl: null,
        cadenceEls: [],
        chars: [],
        timers: [],
        cycleTimer: null,
        isAnimating: false,

        init() {
          this.line1El = document.getElementById('decipher-line-1');
          this.line2El = document.getElementById('decipher-line-2');
          this.triggerEl = document.getElementById('decipher-replay-trigger');
          this.cadenceEls = Array.from(document.querySelectorAll('#cadence-bar .cadence-letter'));
          if (!this.line1El || !this.line2El) return;

          this.buildSpans();
          this.bindReplay();
          this.startAfterFonts();
        },

        buildSpans() {
          const line1Beats = [0, 0, 1, 2, 3, 4];
          const line2Beats = [5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 9];
          this.chars = [];

          const mountLine = (el, text, beats) => {
            el.innerHTML = '';
            for (let i = 0; i < text.length; i++) {
              const span = document.createElement('span');
              span.className = 'decipher-char is-resolved';
              span.textContent = text[i];
              el.appendChild(span);
              this.chars.push({
                el: span,
                target: text[i],
                beat: beats[i] !== undefined ? beats[i] : 9,
                resolved: true,
              });
            }
          };

          mountLine(this.line1El, CONFIG.decima.line1, line1Beats);
          mountLine(this.line2El, CONFIG.decima.line2, line2Beats);
        },

        measureWidths() {
          const wasAnimating = this.isAnimating;
          this.chars.forEach((ch) => {
            const prevText = ch.el.textContent;
            ch.el.style.minWidth = '';
            ch.el.textContent = ch.target;
            const w = ch.el.getBoundingClientRect().width;
            if (w > 0) {
              ch.el.style.minWidth = `${w.toFixed(1)}px`;
            }
            if (wasAnimating) {
              ch.el.textContent = prevText;
            }
          });
        },

        bindReplay() {
          if (!this.triggerEl) return;
          this.triggerEl.addEventListener('click', () => this.play(true));
          this.triggerEl.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.play(true);
            }
          });
        },

        startAfterFonts() {
          let hasStarted = false;
          const launch = () => {
            if (hasStarted) return;
            hasStarted = true;
            this.measureWidths();
            HarmonicCanvasModule.resize();
            this.play(false);
          };

          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(launch).catch(launch);
            setTimeout(launch, 650);
          } else {
            setTimeout(launch, CONFIG.decima.initialPauseMs);
          }
        },

        clearTimers() {
          this.timers.forEach((id) => clearTimeout(id));
          this.timers = [];
          if (this.cycleTimer) {
            clearInterval(this.cycleTimer);
            this.cycleTimer = null;
          }
        },

        resetCadenceBar() {
          this.cadenceEls.forEach((el) => {
            el.classList.remove('is-active', 'is-past');
          });
        },

        play() {
          this.clearTimers();
          this.resetCadenceBar();
          this.isAnimating = true;

          const { scheme, beatDurationMs, cycleIntervalMs, settleDelayMs } = CONFIG.decima;
          const stringCount = CONFIG.strings.count;

          // Immediately switch all characters into cycling gold décima glyphs
          this.chars.forEach((ch, idx) => {
            ch.resolved = false;
            ch.el.classList.remove('is-resolved');
            ch.el.classList.add('is-cycling');
            ch.el.textContent = scheme[(ch.beat + idx) % scheme.length];
          });

          // Rapidly cycle unresolved characters through A B B A A C C D D C
          let tick = 0;
          this.cycleTimer = setInterval(() => {
            tick += 1;
            let unresolved = 0;
            for (let i = 0; i < this.chars.length; i++) {
              const ch = this.chars[i];
              if (!ch.resolved) {
                ch.el.textContent = scheme[(tick + i) % scheme.length];
                unresolved += 1;
              }
            }
            if (unresolved === 0 && this.cycleTimer) {
              clearInterval(this.cycleTimer);
              this.cycleTimer = null;
            }
          }, cycleIntervalMs);

          // Schedule each of the 10 décima beats
          for (let beat = 0; beat < 10; beat++) {
            const beatStart = beat * beatDurationMs;
            const lockAt = beatStart + Math.round(beatDurationMs * 0.85);

            // Beat start: highlight cadence bar, pluck corresponding chord, sweep video corridor
            this.timers.push(
              setTimeout(() => {
                this.cadenceEls.forEach((el, idx) => {
                  el.classList.toggle('is-active', idx === beat);
                  el.classList.toggle('is-past', idx < beat);
                });

                const stringIdx = Math.min(stringCount - 1, Math.floor((beat * stringCount) / 10));
                const dir = beat % 2 === 0 ? 1 : -1;
                HarmonicCanvasModule.pluck(stringIdx, dir * CONFIG.strings.beatImpulse);
                ChordVideoSweepModule.activateBeat(beat);
              }, beatStart)
            );

            // Beat lock-in: resolve characters belonging to this beat (including D & É on Beat 0)
            this.timers.push(
              setTimeout(() => {
                for (let i = 0; i < this.chars.length; i++) {
                  const ch = this.chars[i];
                  if (ch.beat === beat) {
                    ch.resolved = true;
                    ch.el.textContent = ch.target;
                    ch.el.classList.remove('is-cycling');
                    ch.el.classList.add('is-resolved');
                  }
                }
              }, lockAt)
            );
          }

          // Staggered trail-out: Corridor 4 fades out first while Corridor 5 steps to trailing
          const sweepEndMs = 10 * beatDurationMs;
          this.timers.push(
            setTimeout(() => {
              ChordVideoSweepModule.activateBeat(10);
            }, sweepEndMs)
          );

          // Final settle: fade out Corridor 5 and clear cadence highlights
          this.timers.push(
            setTimeout(() => {
              this.clearTimers();
              this.isAnimating = false;
              this.resetCadenceBar();
              ChordVideoSweepModule.clearSweep();
            }, sweepEndMs + settleDelayMs)
          );
        },
      };

      /* ----------------------------------------------------------------------
         08. APPLICATION BOOTSTRAP
         ---------------------------------------------------------------------- */
      const App = {
        init() {
          MobileNavModule.init();
          LocalizationModule.init();
          ProjectsModule.init();
          TeamModule.init();
          ScrollRevealModule.init();
          TeaserModalModule.init();
          EmailCopyModule.init();
          HarmonicCanvasModule.init();
          ChordVideoSweepModule.init();
          DecimaDecipherModule.init();

          const handleResize = () => {
            HarmonicCanvasModule.resize();
            DecimaDecipherModule.measureWidths();
          };

          window.addEventListener('resize', handleResize);
          window.addEventListener('load', handleResize);

          const heroEl = document.getElementById('hero');
          if (heroEl && 'ResizeObserver' in window) {
            const ro = new ResizeObserver(() => HarmonicCanvasModule.resize());
            ro.observe(heroEl);
          }
        },
      };

      App.init();
    })();