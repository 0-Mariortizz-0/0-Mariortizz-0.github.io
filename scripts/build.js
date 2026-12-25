'use strict';
/**
 * Static site generator (zero dependencies).
 * Usage: node scripts/build.js
 * Reads data/site-data.js and writes index.html, ua/index.html, 404.html, sitemap.xml, robots.txt.
 */
const fs = require('fs');
const path = require('path');
const data = require('../data/site-data.js');

const root = path.join(__dirname, '..');
const { site } = data;

const esc = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const monthYear = (str) => {
    const [mm, yyyy] = String(str).split('.').map(Number);
    return yyyy * 100 + mm;
};

const pluralUk = (n) => {
    const mod10 = n % 10;
    const mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return `${n} курс`;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 10 || mod100 >= 20)) return `${n} курси`;
    return `${n} курсів`;
};

const coursesCountLabel = (edu, n) => {
    if (edu.coursesCount === 'uk-plural') return pluralUk(n);
    const [one, many] = edu.coursesCount;
    return `${n} ${n === 1 ? one : many}`;
};

const loc = (value, lang) => (value && typeof value === 'object' ? (value[lang] ?? value.en ?? '') : (value ?? ''));

const pad = (text, n) => text.split('\n').map((l) => (l ? ' '.repeat(n) + l : l)).join('\n');

const chevron = '<svg class="edu-item__chevron" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const downloadIcon = '<svg class="button__icon" width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v8m0 0L5 7m3 3l3-3M3 13h10" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---------- education ----------
function sortEducation(items) {
    const degrees = items.filter((i) => i.type === 'degree');
    const others = items
        .filter((i) => i.type !== 'degree')
        .map((i) => (i.type === 'specialization'
            ? { ...i, courses: [...i.courses].sort((a, b) => monthYear(b.date) - monthYear(a.date)) }
            : i))
        .sort((a, b) => monthYear(b.date) - monthYear(a.date));
    return [...degrees, ...others];
}

function renderCourse(course, edu, lang, opts = {}) {
    const { nested = false, fallbackIssuer = '' } = opts;
    const hasSkills = Array.isArray(course.skills) && course.skills.length > 0;
    const tag = nested ? 'h4' : 'h3';
    const skillsId = `skills-${course.id}`;
    const toggle = hasSkills
        ? `<button type="button" class="edu-item__toggle edu-item__toggle--skills" aria-expanded="false" aria-controls="${skillsId}" aria-label="${esc(edu.toggleSkillsAria[0])}" data-label-collapsed="${esc(edu.toggleSkillsAria[0])}" data-label-expanded="${esc(edu.toggleSkillsAria[1])}"><span>${esc(edu.skillsToggle)}</span>${chevron}</button>`
        : '';
    const drawer = hasSkills
        ? `
    <div class="edu-skills" id="${skillsId}" aria-hidden="true">
        <div class="edu-skills__inner">
            <div class="edu-skills__panel">
                <span class="edu-skills__label">${esc(edu.skillsHeading)}</span>
                <ul class="edu-skills__list">
${course.skills.map((s) => `                    <li class="edu-skills__tag">${esc(s)}</li>`).join('\n')}
                </ul>
            </div>
        </div>
    </div>`
        : '';
    const category = nested ? '' : ` data-category="${esc(course.category)}"`;
    return `<article class="edu-item edu-item--course${nested ? ' edu-item--nested' : ''}"${category}>
    <div class="edu-item__body">
        <div class="edu-item__meta">
            <span class="edu-item__type">${esc(edu.types.course)}</span>
            <time class="edu-item__date">${esc(course.date)}</time>
        </div>
        <div class="edu-item__content">
            <${tag} class="edu-item__title">${esc(loc(course.title, lang))}</${tag}>
            <p class="edu-item__issuer">${esc(loc(course.issuer, lang) || fallbackIssuer)}</p>
        </div>
        <div class="edu-item__footer">
            <a href="${esc(course.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="edu-item__link">${esc(edu.verify)}</a>
            ${toggle}
        </div>
    </div>${drawer}
</article>`;
}

function renderSpecialization(spec, edu, lang) {
    const coursesId = `spec-courses-${spec.id}`;
    const issuer = loc(spec.issuer, lang);
    const nested = spec.courses
        .map((c) => pad(renderCourse(c, edu, lang, { nested: true, fallbackIssuer: issuer }), 12))
        .join('\n');
    return `<article class="edu-item edu-item--specialization" data-category="${esc(spec.category)}">
    <div class="edu-spec__header">
        <div class="edu-item__meta">
            <span class="edu-item__type">${esc(edu.types.specialization)}</span>
            <time class="edu-item__date">${esc(spec.date)}</time>
        </div>
        <div class="edu-item__content">
            <h3 class="edu-item__title">${esc(loc(spec.title, lang))}</h3>
            <p class="edu-item__issuer">${esc(issuer)}</p>
        </div>
        <div class="edu-item__footer">
            <a href="${esc(spec.verifyUrl)}" target="_blank" rel="noopener noreferrer" class="edu-item__link">${esc(edu.verify)}</a>
            <button type="button" class="edu-item__toggle edu-spec__toggle" aria-expanded="false" aria-controls="${coursesId}" aria-label="${esc(edu.toggleCoursesAria[0])}" data-label-collapsed="${esc(edu.toggleCoursesAria[0])}" data-label-expanded="${esc(edu.toggleCoursesAria[1])}"><span class="edu-spec__count">${esc(coursesCountLabel(edu, spec.courses.length))}</span>${chevron}</button>
        </div>
    </div>
    <div class="edu-spec__courses" id="${coursesId}" aria-hidden="true">
        <div class="edu-spec__courses-inner">
            <div class="edu-spec__courses-list">
${nested}
            </div>
        </div>
    </div>
</article>`;
}

function renderDegree(item, edu, lang) {
    return `<article class="edu-item edu-item--degree" data-category="degrees">
    <div class="edu-item__meta">
        <span class="edu-item__type">${esc(edu.types.degree)}</span>
        <time class="edu-item__date">${esc(item.date)}</time>
    </div>
    <div class="edu-item__content">
        <h3 class="edu-item__title">${esc(loc(item.title, lang))}</h3>
        ${item.specialty ? `<span class="edu-item__specialty">${esc(loc(item.specialty, lang))}</span>` : ''}
        <p class="edu-item__issuer">${esc(loc(item.issuer, lang))}</p>
    </div>
</article>`;
}

function renderCertificates(L) {
    const edu = L.education;
    const items = sortEducation(data.education.items);
    const counts = {};
    data.education.categories.forEach((c) => {
        counts[c] = c === 'all' ? items.length : items.filter((i) => i.category === c).length;
    });
    const filters = data.education.categories
        .map((c, idx) => `<li><button class="filter-btn${idx === 0 ? ' is-active' : ''}" data-filter="${c}" aria-pressed="${idx === 0}">${esc(edu.filters[c])} <span class="filter-btn__count">(${counts[c]})</span></button></li>`)
        .join('\n                    ');
    const cards = items.map((item) => {
        const html = item.type === 'degree' ? renderDegree(item, edu, L.lang)
            : item.type === 'specialization' ? renderSpecialization(item, edu, L.lang)
                : renderCourse(item, edu, L.lang);
        return pad(html, 20);
    }).join('\n');
    return `<section id="certificates" class="section section--certificates">
            <div class="section__container">
                <h2 class="section-title">${esc(L.ui.headings.certificates)}</h2>
                <ul class="filter-nav">
                    ${filters}
                </ul>
                <noscript>
                    <p class="edu-noscript">${esc(L.ui.noscript)} <a href="${esc(site.linkedin.url)}" target="_blank" rel="noopener noreferrer" class="edu-noscript__link">${esc(L.ui.noscriptLink)}</a></p>
                </noscript>

                <div class="edu-grid" id="edu-grid">
${cards}
                    <p class="edu-empty is-hidden" role="status">${esc(edu.emptyCategory)}</p>
                </div>
            </div>
        </section>`;
}

// ---------- other sections ----------
function renderExperience(L) {
    const items = L.experience.map((job) => `                    <article class="timeline__item">
                        <header class="timeline__header">
                            <h3 class="timeline__title">${esc(job.title)}</h3>
                            <span class="timeline__company">${esc(job.company)}</span>
                            <time class="timeline__date">${esc(job.date)}</time>
                        </header>
                        <ul class="timeline__list">
${job.bullets.map((b) => `                            <li class="timeline__list-item">${esc(b)}</li>`).join('\n')}
                        </ul>
                    </article>`).join('\n');
    return `<section id="experience" class="section section--experience">
            <div class="section__container">
                <h2 class="section-title">${esc(L.ui.headings.experience)}</h2>
                <div class="timeline">
${items}
                </div>
            </div>
        </section>`;
}

function renderSkills(L) {
    const cards = data.skills.map((card) => `                    <article class="skill-card">
                        <h3 class="skill-card__title">${esc(card.title)}</h3>
                        <ul class="skill-card__tags">
${card.tags.map((t) => `                            <li class="skill-card__tag">${esc(t)}</li>`).join('\n')}
                        </ul>
                    </article>`).join('\n');
    return `<section id="skills" class="section section--skills">
            <div class="section__container">
                <h2 class="section-title">${esc(L.ui.headings.skills)}</h2>
                <div class="skills-grid">
${cards}
                </div>
            </div>
        </section>`;
}

function renderPortfolio(L) {
    const cards = data.projectCards.map((p) => {
        const title = p.key === 'site' ? L.projects.site.title : p.title;
        const description = p.key === 'site' ? L.projects.site.description : L.projects[p.key];
        return `                    <article class="project-card">
                        <h3 class="project-card__title">${esc(title)}</h3>
                        <p class="project-card__description">${esc(description)}</p>
                        <ul class="project-card__tags">
${p.tags.map((t) => `                            <li class="project-card__tag">${esc(t)}</li>`).join('\n')}
                        </ul>
                        <div class="project-card__links">
                            <a href="${esc(p.href)}" class="project-card__link">${esc(L.ui.viewDetails)}</a>
                        </div>
                    </article>`;
    }).join('\n');
    return `<section id="portfolio" class="section section--portfolio">
            <div class="section__container">
                <h2 class="section-title">${esc(L.ui.headings.portfolio)}</h2>
                <div class="portfolio-grid">
${cards}
                </div>
            </div>
        </section>`;
}

function renderContact(L) {
    const c = L.contact;
    return `<section id="contact" class="section section--contact">
            <div class="section__container">
                <h2 class="section-title">${esc(L.ui.headings.contact)}</h2>
                <p class="contact-lead">${esc(c.lead)}</p>
                <div class="contact-grid">
                    <article class="contact-card">
                        <span class="contact-card__label">${esc(c.emailLabel)}</span>
                        <a href="mailto:${esc(site.email)}" class="contact-card__value">${esc(site.email)}</a>
                        <div class="contact-card__actions">
                            <a href="mailto:${esc(site.email)}" class="contact-card__link">${esc(c.write)}</a>
                            <button type="button" class="contact-copy-btn" data-copy-email="${esc(site.email)}" data-copy-label="${esc(c.copy)}" data-copied-label="${esc(c.copied)}" aria-label="${esc(c.copyAria)}">${esc(c.copy)}</button>
                        </div>
                        <span class="visually-hidden" role="status" aria-live="polite" data-copy-status></span>
                    </article>
                    <article class="contact-card">
                        <span class="contact-card__label">GitHub</span>
                        <a href="${esc(site.github.url)}" class="contact-card__value" target="_blank" rel="noopener noreferrer">${esc(site.github.label)}</a>
                        <div class="contact-card__actions">
                            <a href="${esc(site.github.url)}" class="contact-card__link" target="_blank" rel="noopener noreferrer">${esc(c.open)}</a>
                        </div>
                    </article>
                    <article class="contact-card">
                        <span class="contact-card__label">LinkedIn</span>
                        <a href="${esc(site.linkedin.url)}" class="contact-card__value" target="_blank" rel="noopener noreferrer">${esc(site.linkedin.label)}</a>
                        <div class="contact-card__actions">
                            <a href="${esc(site.linkedin.url)}" class="contact-card__link" target="_blank" rel="noopener noreferrer">${esc(c.open)}</a>
                        </div>
                    </article>
                </div>
            </div>
        </section>`;
}

function renderHero(L, prefix) {
    const h = L.hero;
    return `<section id="about" class="section section--about">
            <div class="section__container">
                <div class="hero">
                    <h1 class="hero__title">${esc(h.name)}</h1>
                    <h2 class="hero__subtitle">
                        ${h.subtitleLines.map(esc).join('<br>\n                        ')}
                    </h2>
                    <p class="hero__description">${esc(h.description)}</p>
                    <div class="hero__actions">
                        <a href="#portfolio" class="button button--primary">${esc(h.viewPortfolio)}</a>
                        <a href="${prefix}${esc(site.cv.path)}" download="${esc(site.cv.downloadName)}" class="button button--secondary">${downloadIcon}${esc(h.downloadCv)}</a>
                        <a href="mailto:${esc(site.email)}" class="button button--secondary">${esc(h.contactMe)}</a>
                    </div>
                </div>
            </div>
        </section>`;
}

// ---------- page ----------
function renderPage(langKey) {
    const L = data.locales[langKey];
    const isUk = langKey === 'uk';
    const prefix = isUk ? '../' : '';
    const url = site.domain + (isUk ? '/ua/' : '/');
    const urlEn = site.domain + '/';
    const urlUk = site.domain + '/ua/';
    const ogImage = `${site.domain}/${site.ogImage}`;
    const otherLocale = data.locales[isUk ? 'en' : 'uk'].ogLocale;
    const nav = ['about', 'experience', 'skills', 'portfolio', 'certificates', 'contact']
        .map((id) => `                    <li class="nav__item">
                        <a href="#${id}" class="nav__link">${esc(L.ui.nav[id])}</a>
                    </li>`).join('\n');

    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: data.locales.en.hero.name,
        alternateName: data.locales.uk.hero.name,
        url: site.domain + '/',
        image: ogImage,
        email: `mailto:${site.email}`,
        jobTitle: 'Technical Lead & Senior Game Developer',
        worksFor: [
            { '@type': 'Organization', name: 'Spirehold IDM' },
            { '@type': 'Organization', name: 'Avexo Code' }
        ],
        knowsAbout: ['C#', 'Unity', 'Software Architecture', 'Game Development', 'Backend Development'],
        sameAs: [site.github.url, site.linkedin.url],
        inLanguage: ['en', 'uk']
    };
    const jsonLdText = JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c');

    return `<!DOCTYPE html>
<html lang="${L.lang}" class="no-js">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="${esc(L.description)}">
    <meta name="theme-color" content="#0a0a0a">
    <title>${esc(L.title)}</title>
    <link rel="icon" type="image/svg+xml" href="${prefix}${site.favicon}">
    <link rel="canonical" href="${url}">
    <link rel="alternate" hreflang="en" href="${urlEn}">
    <link rel="alternate" hreflang="uk" href="${urlUk}">
    <link rel="alternate" hreflang="x-default" href="${urlEn}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${esc(data.locales.en.hero.name)}">
    <meta property="og:locale" content="${L.ogLocale}">
    <meta property="og:locale:alternate" content="${otherLocale}">
    <meta property="og:url" content="${url}">
    <meta property="og:title" content="${esc(L.title)}">
    <meta property="og:description" content="${esc(L.description)}">
    <meta property="og:image" content="${ogImage}">
    <meta property="og:image:width" content="1200">
    <meta property="og:image:height" content="630">
    <meta property="og:image:alt" content="${esc(L.ogImageAlt)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${esc(L.title)}">
    <meta name="twitter:description" content="${esc(L.description)}">
    <meta name="twitter:image" content="${ogImage}">
    <meta name="twitter:image:alt" content="${esc(L.ogImageAlt)}">
    <script type="application/ld+json">
${jsonLdText}
    </script>
    <script>document.documentElement.className = document.documentElement.className.replace('no-js', 'js');</script>
    <link rel="stylesheet" href="${prefix}assets/css/main.css">
    <link rel="stylesheet" href="${prefix}assets/css/layout.css">
    <script src="${prefix}assets/js/app.js" defer></script>
</head>
<body class="page">
    <a href="#main-content" class="skip-link">${esc(L.ui.skip)}</a>
    <header class="header">
        <div class="header__container">
            <a href="#" class="header__logo" aria-label="${esc(L.ui.home)}">${esc(L.hero.name)}</a>
            <nav class="header__nav nav" id="main-nav" aria-label="${esc(L.ui.navLabel)}">
                <div class="nav__inner">
                    <ul class="nav__list">
${nav}
                    </ul>
                </div>
            </nav>
            <div class="header__actions">
                <div class="header__lang lang-switcher">
                    <a href="/" class="lang-switcher__link${isUk ? '' : ' is-active'}" aria-label="${esc(L.ui.langEn)}" hreflang="en">EN</a>
                    <a href="/ua/" class="lang-switcher__link${isUk ? ' is-active' : ''}" aria-label="${esc(L.ui.langUk)}" hreflang="uk">UA</a>
                </div>
                <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="${esc(L.ui.menuOpen)}" data-label-open="${esc(L.ui.menuOpen)}" data-label-close="${esc(L.ui.menuClose)}">
                    <span class="nav-toggle__bar"></span>
                    <span class="nav-toggle__bar"></span>
                    <span class="nav-toggle__bar"></span>
                </button>
            </div>
        </div>
    </header>

    <main class="main" id="main-content">
        ${renderHero(L, prefix)}

        ${renderExperience(L)}

        ${renderSkills(L)}

        ${renderPortfolio(L)}

        ${renderCertificates(L)}

        ${renderContact(L)}
    </main>

    <footer class="footer">
        <div class="footer__container">
            <ul class="footer__social social">
                <li class="social__item">
                    <a href="mailto:${esc(site.email)}" class="social__link" aria-label="${esc(L.ui.emailAria)}">Email</a>
                </li>
                <li class="social__item">
                    <a href="${esc(site.github.url)}" class="social__link" target="_blank" rel="noopener noreferrer" aria-label="${esc(L.ui.githubAria)}">GitHub</a>
                </li>
                <li class="social__item">
                    <a href="${esc(site.linkedin.url)}" class="social__link" target="_blank" rel="noopener noreferrer" aria-label="${esc(L.ui.linkedinAria)}">LinkedIn</a>
                </li>
            </ul>
            <p class="footer__copyright">© <span data-copyright-year="${site.startYear}">${site.startYear}</span> ${esc(L.hero.name)}. ${esc(L.ui.footerRights)}</p>
        </div>
    </footer>
</body>
</html>
`;
}

function render404() {
    const en = data.locales.en;
    const uk = data.locales.uk;
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="robots" content="noindex">
    <meta name="theme-color" content="#0a0a0a">
    <title>${esc(en.notFound.title)}</title>
    <link rel="icon" type="image/svg+xml" href="/${site.favicon}">
    <link rel="stylesheet" href="/assets/css/main.css">
    <link rel="stylesheet" href="/assets/css/layout.css">
</head>
<body class="page">
    <main class="not-found">
        <p class="not-found__code">404</p>
        <h1 class="not-found__title">${esc(en.notFound.heading)} / ${esc(uk.notFound.heading)}</h1>
        <p class="not-found__text">${esc(en.notFound.text)}</p>
        <p class="not-found__text">${esc(uk.notFound.text)}</p>
        <div class="hero__actions">
            <a href="/" class="button button--primary">${esc(en.notFound.goEn)}</a>
            <a href="/ua/" class="button button--secondary">${esc(en.notFound.goUk)}</a>
        </div>
    </main>
</body>
</html>
`;
}

function renderSitemap() {
    const alt = (href, lang) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`;
    const entry = (loc) => `  <url>
    <loc>${loc}</loc>
    <lastmod>${site.lastmod}</lastmod>
${alt(site.domain + '/', 'en')}
${alt(site.domain + '/ua/', 'uk')}
${alt(site.domain + '/', 'x-default')}
  </url>`;
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entry(site.domain + '/')}
${entry(site.domain + '/ua/')}
</urlset>
`;
}

function write(relPath, content) {
    const full = path.join(root, relPath);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, content, 'utf8');
    console.log('wrote', relPath);
}

write('index.html', renderPage('en'));
write('ua/index.html', renderPage('uk'));
write('404.html', render404());
write('sitemap.xml', renderSitemap());
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);
