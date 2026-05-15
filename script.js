const siteData = window.SiteData || {};
const site = siteData.site || {};
const productFamilies = siteData.productFamilies || [];
const referenceProducts = siteData.referenceProducts || [];
const faqItems = siteData.faqItems || [];
const newsArticles = siteData.newsArticles || [];
const translations = siteData.translations || {};
const supportedLanguages = ["en", "zh"];
const languageStorageKey = "jfhk-language";

function resolveLanguage() {
  const params = new URLSearchParams(window.location.search);
  const requestedLanguage = params.get("lang");
  if (supportedLanguages.includes(requestedLanguage)) {
    try {
      window.localStorage.setItem(languageStorageKey, requestedLanguage);
    } catch (error) {
      // Ignore storage access issues in local preview.
    }
    return requestedLanguage;
  }

  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey);
    if (supportedLanguages.includes(storedLanguage)) {
      return storedLanguage;
    }
  } catch (error) {
    // Ignore storage access issues in local preview.
  }

  return window.navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en";
}

let currentLanguage = resolveLanguage();

function persistLanguage(language) {
  currentLanguage = supportedLanguages.includes(language) ? language : "en";
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";
  try {
    window.localStorage.setItem(languageStorageKey, currentLanguage);
  } catch (error) {
    // Ignore storage access issues in local preview.
  }
}

function getLocalizedValue(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    return value;
  }

  return value[currentLanguage] ?? value.en ?? value.zh ?? "";
}

function getTranslationValue(path) {
  return path.split(".").reduce((result, part) => result && result[part], translations);
}

function t(path, fallback = "") {
  if (currentLanguage !== "zh") {
    return fallback;
  }

  const value = getTranslationValue(path);
  const localizedValue = getLocalizedValue(value);
  if (localizedValue !== undefined && localizedValue !== null && localizedValue !== "") {
    return localizedValue;
  }
  return fallback;
}

function withLanguage(href) {
  if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^[a-z]+:/i.test(href)) {
    return href;
  }

  const url = new URL(href, window.location.href);
  if (!url.pathname.endsWith(".html")) {
    return href;
  }

  url.searchParams.set("lang", currentLanguage);
  const fileName = url.pathname.split("/").pop() || url.pathname;
  return `${fileName}${url.search}${url.hash}`;
}

persistLanguage(currentLanguage);

function getProductUrl(slug) {
  return withLanguage(`product-detail.html?slug=${encodeURIComponent(slug)}`);
}

function getArticleUrl(slug) {
  return withLanguage(`article.html?slug=${encodeURIComponent(slug)}`);
}

function getFamilyBySlug(slug) {
  return productFamilies.find((item) => item.slug === slug);
}

function getArticleBySlug(slug) {
  return newsArticles.find((item) => item.slug === slug);
}

function renderHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header) {
    return;
  }

  const activeNav = document.body.dataset.nav || "home";
  header.innerHTML = `
    <a class="brand" href="${withLanguage("index.html")}" aria-label="${t("common.homeAriaLabel", `${site.name} home`)}">
      <img class="brand-logo" src="${site.logo}" alt="${site.legalName}">
      <span class="brand-copy">
        <strong>${site.name}</strong>
        <span>${t("site.tagline", site.tagline)}</span>
      </span>
    </a>
    <div class="language-switch" data-language-switch aria-label="${t("common.languageSwitcher", "Language switcher")}">
      <button class="language-button${currentLanguage === "zh" ? " is-active" : ""}" type="button" data-language="zh" aria-pressed="${currentLanguage === "zh"}">中</button>
      <button class="language-button${currentLanguage === "en" ? " is-active" : ""}" type="button" data-language="en" aria-pressed="${currentLanguage === "en"}">EN</button>
    </div>
    <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav">${t("common.menu", "Menu")}</button>
    <nav class="site-nav" id="site-nav">
      ${site.nav
        .map(
          (item) => `<a href="${withLanguage(item.href)}"${item.key === activeNav ? ' class="is-active" aria-current="page"' : ""}>${t(`nav.${item.key}`, item.label)}</a>`
        )
        .join("")}
    </nav>
  `;
}

function renderFooter() {
  const footer = document.querySelector("[data-site-footer]");
  if (!footer) {
    return;
  }

  footer.innerHTML = `
    <div class="site-footer-content">
      <div class="site-footer-brand">
        <img class="brand-logo" src="${site.logo}" alt="${site.legalName}">
        <div>
          <strong>${site.name}</strong>
          <p>${t("footer.brandSummary", "Brand systems for bottles, tubes, jars, airless formats, and specialty personal-care packaging.")}</p>
        </div>
      </div>
      <div class="site-footer-links">
        <div>
          <h3>${t("footer.pages", "Pages")}</h3>
          <nav class="site-footer-nav">
            ${site.nav.map((item) => `<a href="${withLanguage(item.href)}">${t(`nav.${item.key}`, item.label)}</a>`).join("")}
          </nav>
        </div>
        <div>
          <h3>${t("footer.contact", "Contact")}</h3>
          <div class="site-footer-meta">
            <a href="tel:${site.phone.replace(/\s+/g, "")}">${site.phone}</a>
            <a href="mailto:${site.email}">${site.email}</a>
            <p>${site.address}</p>
          </div>
        </div>
      </div>
    </div>
    <p class="site-footer-copy">© ${new Date().getFullYear()} ${site.name}. ${t("footer.copyright", "All rights reserved.")}</p>
  `;
}

function getTranslatedItem(group, key) {
  if (currentLanguage !== "zh") {
    return null;
  }

  const collection = translations[group];
  if (!collection) {
    return null;
  }

  return collection[key] || null;
}

function localizeProductFamily(family) {
  return family ? { ...family, ...(getTranslatedItem("productFamilies", family.slug) || {}) } : family;
}

function localizeReferenceProduct(item, index) {
  const translatedItem = getTranslatedItem("referenceProducts", index);
  return translatedItem ? { ...item, ...translatedItem } : item;
}

function localizeFaqItem(item, index) {
  const translatedItem = getTranslatedItem("faqItems", index);
  return translatedItem ? { ...item, ...translatedItem } : item;
}

function localizeArticle(article) {
  return article ? { ...article, ...(getTranslatedItem("newsArticles", article.slug) || {}) } : article;
}

function getReferenceCountLabel(count) {
  if (currentLanguage === "zh") {
    return `${count} 款参考`;
  }

  return `${count} ${count === 1 ? "reference" : "references"}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLanguage === "zh" ? "zh-CN" : "en";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const attributeName = element.dataset.i18nAttr;
    const translationKey = element.dataset.i18n;
    const translatedValue = t(translationKey);

    if (attributeName) {
      if (!element.dataset.i18nEn) {
        element.dataset.i18nEn = element.getAttribute(attributeName) || "";
      }
      element.setAttribute(attributeName, currentLanguage === "zh" && translatedValue ? translatedValue : element.dataset.i18nEn);
      return;
    }

    if (!element.dataset.i18nEn) {
      element.dataset.i18nEn = element.innerHTML;
    }

    element.innerHTML = currentLanguage === "zh" && translatedValue ? translatedValue : element.dataset.i18nEn;
  });
}

function setupNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  if (!menuToggle || !siteNav) {
    return;
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupLanguageSwitcher() {
  const switcher = document.querySelector("[data-language-switch]");
  if (!switcher) {
    return;
  }

  switcher.querySelectorAll("[data-language]").forEach((button) => {
    button.addEventListener("click", () => {
      const nextLanguage = button.dataset.language;
      if (!supportedLanguages.includes(nextLanguage) || nextLanguage === currentLanguage) {
        return;
      }

      persistLanguage(nextLanguage);
      const url = new URL(window.location.href);
      url.searchParams.set("lang", nextLanguage);
      window.location.href = url.toString();
    });
  });
}

function localizeInternalLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute("href");
    const localizedHref = withLanguage(href);
    if (localizedHref && localizedHref !== href) {
      link.setAttribute("href", localizedHref);
    }
  });
}

function renderFamilyCards(container, families) {
  if (!container) {
    return;
  }

  container.innerHTML = families
    .map(
      (entry) => {
        const item = localizeProductFamily(entry);
        return `
        <a class="card-link reveal" href="${getProductUrl(item.slug)}">
          <article class="product-card">
            <img src="${item.image}" alt="${item.title}">
            <div class="product-card-content">
              <div class="meta-row">
                <span class="tag">${item.note}</span>
                <span class="count-pill">${getReferenceCountLabel(item.count)}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
              <span class="inline-link">${t("common.viewFamily", "View family")}</span>
            </div>
          </article>
        </a>
      `;
      }
    )
    .join("");
}

function renderReferenceCards(container, items) {
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (entry, index) => {
        const item = localizeReferenceProduct(entry, index);
        return `
        <a class="card-link reveal" href="${getProductUrl(item.familySlug)}">
          <article class="reference-card">
            <img src="${item.image}" alt="${item.title}">
            <div class="reference-card-content">
              <div class="meta-row">
                <span class="tag">${item.category}</span>
              </div>
              <h3>${item.title}</h3>
              <p>${item.description}</p>
              <span class="inline-link">${t("common.openFamily", "Open family")}</span>
            </div>
          </article>
        </a>
      `;
      }
    )
    .join("");
}

function renderNewsCards(container, items) {
  if (!container) {
    return;
  }

  container.innerHTML = items
    .map(
      (entry) => {
        const item = localizeArticle(entry);
        return `
        <a class="news-card reveal" href="${getArticleUrl(item.slug)}">
          <img src="${item.image}" alt="${item.title}">
          <div class="news-card-content">
            <div class="news-card-meta">
              <span>${item.category}</span>
              <span>${item.date}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.excerpt}</p>
            <span class="inline-link">${t("common.readArticle", "Read article")}</span>
          </div>
        </a>
      `;
      }
    )
    .join("");
}

function renderFaqs() {
  const faqList = document.querySelector("#faq-list");
  if (!faqList) {
    return;
  }

  const limit = Number(faqList.dataset.limit || faqItems.length);
  faqList.innerHTML = faqItems
    .slice(0, limit)
    .map(
      (entry, index) => {
        const item = localizeFaqItem(entry, index);
        return `
        <details class="faq-item reveal" ${index === 0 ? "open" : ""}>
          <summary>${item.question}</summary>
          <p>${item.answer}</p>
        </details>
      `;
      }
    )
    .join("");
}

function renderFeaturedFamilies() {
  const container = document.querySelector("#featured-family-grid");
  if (!container) {
    return;
  }

  const items = productFamilies.filter((item) => site.featuredFamilySlugs.includes(item.slug));
  renderFamilyCards(container, items);
}

function renderFamilyCatalog(filter) {
  const container = document.querySelector("#family-grid");
  if (!container) {
    return;
  }

  const items = filter && filter !== "all"
    ? productFamilies.filter((item) => item.group === filter)
    : productFamilies;

  renderFamilyCards(container, items);
}

function setupFamilyFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  if (!buttons.length) {
    return;
  }

  renderFamilyCatalog("all");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");
      renderFamilyCatalog(button.dataset.filter);
      setupReveal();
    });
  });
}

function renderProductReferences() {
  renderReferenceCards(document.querySelector("#reference-grid"), referenceProducts);
}

function renderHomeNewsPreview() {
  renderNewsCards(document.querySelector("#news-preview-grid"), newsArticles.slice(0, 3));
}

function renderNewsListing() {
  renderNewsCards(document.querySelector("#news-grid"), newsArticles);
}

function renderProductDetail() {
  const container = document.querySelector("#product-detail");
  if (!container) {
    return;
  }

  const slug = new URLSearchParams(window.location.search).get("slug");
  const family = localizeProductFamily(getFamilyBySlug(slug) || productFamilies[0]);
  document.title = `${family.title} | ${site.name}`;

  container.innerHTML = `
    <section class="page-hero section detail-hero">
      <div class="detail-hero-grid">
        <div class="detail-copy reveal is-visible">
          <p class="eyebrow">${t("common.productFamily", "Product family")}</p>
          <h1>${family.title}</h1>
          <p class="page-intro">${family.intro}</p>
          <div class="meta-row">
            <span class="tag">${family.note}</span>
            <span class="count-pill">${getReferenceCountLabel(family.count)}</span>
          </div>
        </div>
        <div class="detail-media reveal is-visible">
          <img src="${family.image}" alt="${family.title}">
        </div>
      </div>
    </section>
    <section class="section detail-columns">
      <article class="detail-panel reveal is-visible">
        <h2>${t("common.typicalApplications", "Typical applications")}</h2>
        <ul class="detail-list">
          ${family.applications.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
      <article class="detail-panel reveal is-visible">
        <h2>${t("common.customizationOptions", "Customization options")}</h2>
        <ul class="detail-list">
          ${family.options.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
      <article class="detail-panel reveal is-visible">
        <h2>${t("common.projectNotes", "Project notes")}</h2>
        <div class="detail-copy-block">
          <p><strong>${t("common.leadTime", "Lead time")}:</strong> ${family.leadTime}</p>
          <p><strong>${t("common.moq", "MOQ")}:</strong> ${family.moq}</p>
          <p><strong>${t("common.support", "Support")}:</strong> ${family.support}</p>
        </div>
      </article>
    </section>
  `;

  const relatedFamilies = productFamilies
    .filter((item) => item.group === family.group && item.slug !== family.slug)
    .slice(0, 3);
  renderFamilyCards(document.querySelector("#related-family-grid"), relatedFamilies);
}

function renderArticleDetail() {
  const container = document.querySelector("#article-detail");
  if (!container) {
    return;
  }

  const slug = new URLSearchParams(window.location.search).get("slug");
  const article = localizeArticle(getArticleBySlug(slug) || newsArticles[0]);
  document.title = `${article.title} | ${site.name}`;

  container.innerHTML = `
    <section class="page-hero section article-hero">
      <div class="article-hero-grid">
        <div class="article-copy reveal is-visible">
          <p class="eyebrow">${article.category}</p>
          <h1>${article.title}</h1>
          <div class="meta-row">
            <span class="tag">${article.date}</span>
            <span class="count-pill">${article.readTime}</span>
          </div>
          <p class="page-intro">${article.intro}</p>
        </div>
        <div class="detail-media reveal is-visible">
          <img src="${article.image}" alt="${article.title}">
        </div>
      </div>
    </section>
    <section class="section article-layout">
      <article class="article-body reveal is-visible">
        ${article.sections
          .map(
            (section) => `
              <section class="article-section">
                <h2>${section.heading}</h2>
                ${(section.paragraphs || []).map((paragraph) => `<p>${paragraph}</p>`).join("")}
                ${section.bullets ? `<ul class="detail-list">${section.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>` : ""}
              </section>
            `
          )
          .join("")}
      </article>
      <aside class="detail-panel reveal is-visible">
        <h2>${t("common.whyThisMatters", "Why this matters")}</h2>
        <p>${article.excerpt}</p>
        <p>${t("common.articleSidebarNote", "Good packaging decisions usually happen when design, operations, and launch timing are discussed together instead of in isolation.")}</p>
      </aside>
    </section>
  `;

  const relatedArticles = newsArticles.filter((item) => item.slug !== article.slug).slice(0, 3);
  renderNewsCards(document.querySelector("#related-news-grid"), relatedArticles);
}

function setupHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) {
    return;
  }

  const slides = Array.from(slider.querySelectorAll("[data-hero-slide]"));
  const dots = Array.from(slider.querySelectorAll("[data-hero-dot]"));
  if (!slides.length || slides.length !== dots.length) {
    return;
  }

  let activeIndex = 0;
  let timerId;

  function setActive(index) {
    activeIndex = index;
    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("is-active", slideIndex === index);
    });
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("is-active", dotIndex === index);
      dot.setAttribute("aria-current", dotIndex === index ? "true" : "false");
    });
  }

  function queueNextSlide() {
    window.clearInterval(timerId);
    timerId = window.setInterval(() => {
      setActive((activeIndex + 1) % slides.length);
    }, 4200);
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      setActive(index);
      queueNextSlide();
    });
  });

  slider.addEventListener("mouseenter", () => window.clearInterval(timerId));
  slider.addEventListener("mouseleave", queueNextSlide);

  setActive(0);
  queueNextSlide();
}

function animateMetrics() {
  const numbers = document.querySelectorAll(".metric-number");
  if (!numbers.length) {
    return;
  }

  numbers.forEach((element) => {
    const target = Number(element.dataset.count || 0);
    const suffix = element.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.max(0, Math.min((now - startTime) / duration, 1));
      const value = Math.round(progress * target);
      element.textContent = `${value}${progress === 1 ? suffix : ""}`;
      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal:not(.is-visible)");
  if (!revealItems.length) {
    return;
  }

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

renderHeader();
renderFooter();
applyStaticTranslations();
localizeInternalLinks();
setupNavigation();
setupLanguageSwitcher();
renderFeaturedFamilies();
setupFamilyFilters();
renderProductReferences();
renderHomeNewsPreview();
renderNewsListing();
renderFaqs();
renderProductDetail();
renderArticleDetail();
setupHeroSlider();
animateMetrics();
setupReveal();