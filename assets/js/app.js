'use strict';

(() => {
    const header = document.querySelector('.header');
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = Array.from(document.querySelectorAll('.nav__link'));
    const langLinks = Array.from(document.querySelectorAll('.lang-switcher__link'));
    const desktopQuery = window.matchMedia('(min-width: 768px)');

    /* ---------- Mobile burger menu ---------- */
    const setMenu = (open) => {
        if (!header || !navToggle) return;
        header.classList.toggle('is-menu-open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', navToggle.dataset[open ? 'labelClose' : 'labelOpen']);
    };

    if (header && navToggle) {
        navToggle.addEventListener('click', () => setMenu(!header.classList.contains('is-menu-open')));
        navLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));
        document.addEventListener('click', (e) => {
            if (!header.contains(e.target)) setMenu(false);
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && header.classList.contains('is-menu-open')) {
                setMenu(false);
                navToggle.focus();
            }
        });
        desktopQuery.addEventListener('change', (e) => {
            if (e.matches) setMenu(false);
        });
    }

    /* ---------- Active section + language switcher keeps the section ---------- */
    const sections = navLinks
        .map((link) => document.querySelector(link.getAttribute('href')))
        .filter(Boolean);
    const baseHrefs = langLinks.map((link) => link.getAttribute('href'));
    let activeId = null;

    const updateLangLinks = (id) => {
        langLinks.forEach((link, i) => {
            link.setAttribute('href', id && id !== 'about' ? `${baseHrefs[i]}#${id}` : baseHrefs[i]);
        });
    };

    const setActive = (id) => {
        if (id === activeId) return;
        activeId = id;
        navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
        updateLangLinks(id);
    };

    const detectActive = () => {
        const doc = document.documentElement;
        const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 4;
        let current = sections[0];
        if (atBottom) {
            current = sections[sections.length - 1];
        } else {
            const line = window.scrollY + window.innerHeight * 0.35;
            sections.forEach((section) => {
                if (section.offsetTop <= line) current = section;
            });
        }
        if (current) setActive(current.id);
    };

    let ticking = false;
    const onScroll = () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
            detectActive();
            ticking = false;
        });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    detectActive();

    /* ---------- Education: filter + expandable courses/specializations ---------- */
    const eduGrid = document.getElementById('edu-grid');

    if (eduGrid) {
        const emptyState = eduGrid.querySelector('.edu-empty');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const topLevelItems = eduGrid.querySelectorAll(':scope > .edu-item');

        const setExpanded = (item, expanded, btn, panel) => {
            item.classList.toggle('is-expanded', expanded);
            if (btn) {
                btn.setAttribute('aria-expanded', String(expanded));
                btn.setAttribute('aria-label', btn.dataset[expanded ? 'labelExpanded' : 'labelCollapsed']);
            }
            if (panel) panel.setAttribute('aria-hidden', String(!expanded));
        };

        const collapseCourse = (course) => {
            setExpanded(course, false, course.querySelector(':scope > .edu-item__body .edu-item__toggle--skills'), course.querySelector(':scope > .edu-skills'));
        };

        const collapseSpec = (spec) => {
            setExpanded(spec, false, spec.querySelector(':scope > .edu-spec__header .edu-spec__toggle'), spec.querySelector(':scope > .edu-spec__courses'));
            spec.querySelectorAll('.edu-item--course.is-expanded').forEach(collapseCourse);
        };

        const collapseAll = () => {
            eduGrid.querySelectorAll('.edu-item--course.is-expanded').forEach(collapseCourse);
            eduGrid.querySelectorAll('.edu-item--specialization.is-expanded').forEach(collapseSpec);
        };

        eduGrid.querySelectorAll('.edu-item--course').forEach((course) => {
            const body = course.querySelector(':scope > .edu-item__body');
            const btn = body.querySelector('.edu-item__toggle--skills');
            const panel = course.querySelector(':scope > .edu-skills');
            body.addEventListener('click', (e) => {
                e.stopPropagation();
                if (e.target.closest('.edu-item__link') || !btn) return;
                setExpanded(course, !course.classList.contains('is-expanded'), btn, panel);
            });
        });

        eduGrid.querySelectorAll('.edu-item--specialization').forEach((spec) => {
            const header = spec.querySelector(':scope > .edu-spec__header');
            const btn = header.querySelector('.edu-spec__toggle');
            const panel = spec.querySelector(':scope > .edu-spec__courses');
            header.addEventListener('click', (e) => {
                if (e.target.closest('.edu-item__link')) return;
                if (spec.classList.contains('is-expanded')) collapseSpec(spec);
                else setExpanded(spec, true, btn, panel);
            });
        });

        const replayFadeIn = (node) => {
            node.classList.remove('fade-in');
            void node.offsetWidth;
            node.classList.add('fade-in');
        };

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                filterBtns.forEach((b) => {
                    b.classList.remove('is-active');
                    b.setAttribute('aria-pressed', 'false');
                });
                btn.classList.add('is-active');
                btn.setAttribute('aria-pressed', 'true');

                const filterValue = btn.dataset.filter;
                collapseAll();

                let visible = 0;
                topLevelItems.forEach((item) => {
                    const match = filterValue === 'all' || item.dataset.category === filterValue;
                    item.classList.toggle('is-hidden', !match);
                    if (match) {
                        visible += 1;
                        replayFadeIn(item);
                    }
                });

                if (emptyState) {
                    emptyState.classList.toggle('is-hidden', visible !== 0);
                    if (visible === 0) replayFadeIn(emptyState);
                }
            });
        });
    }

    /* ---------- Contact: copy email ---------- */
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
        const status = btn.closest('.contact-card')?.querySelector('[data-copy-status]');
        let timer;

        const copyText = async (text) => {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
                return;
            }
            const area = document.createElement('textarea');
            area.value = text;
            area.setAttribute('readonly', '');
            area.style.position = 'fixed';
            area.style.opacity = '0';
            document.body.appendChild(area);
            area.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(area);
            if (!ok) throw new Error('copy failed');
        };

        btn.addEventListener('click', async () => {
            try {
                await copyText(btn.dataset.copyEmail);
            } catch (err) {
                return;
            }
            btn.textContent = btn.dataset.copiedLabel;
            btn.classList.add('is-copied');
            if (status) status.textContent = btn.dataset.copiedLabel;
            clearTimeout(timer);
            timer = setTimeout(() => {
                btn.textContent = btn.dataset.copyLabel;
                btn.classList.remove('is-copied');
                if (status) status.textContent = '';
            }, 2000);
        });
    });

    /* ---------- Footer year ---------- */
    document.querySelectorAll('[data-copyright-year]').forEach((node) => {
        const start = Number(node.dataset.copyrightYear);
        const now = new Date().getFullYear();
        node.textContent = now > start ? `${start}\u2013${now}` : String(start);
    });
})();
