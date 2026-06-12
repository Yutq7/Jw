const siteData = window.SiteData || {};
const site = siteData.site || {};
const productFamilies = siteData.productFamilies || [];
const referenceProducts = siteData.referenceProducts || [];
const faqItems = siteData.faqItems || [];
const newsArticles = siteData.newsArticles || [];
const supportedLanguages = ["en"];
const languageStorageKey = "jfhk-language";
const productTypeValues = ["all", ...productFamilies.map((item) => item.slug)];
const familyFolderPrefixes = {
  "lipstick-tubes": "唇膏管",
  "dropper-bottles": "滴管瓶",
  "sunscreen-bottles": "防晒瓶子",
  "foundation-tubes": "粉底管",
  "nail-care-tubes": "美甲软管",
  "cotton-pad-boxes": "棉片盒",
  "cream-jars": "面霜罐",
  "cream-tubes": "面霜软管",
  "spray-bottles": "喷雾瓶",
  "lotion-bottles": "乳液瓶",
  "hair-body-bottles": "洗护瓶子",
  "eye-cream-tubes": "眼霜管",
  "airless-bottles": "真空瓶"
};
const productFolderImages = {
  "唇膏管1": "bn.png",
  "唇膏管2": "mu.png",
  "唇膏管3": "er.png",
  "唇膏管4": "sd.png",
  "唇膏管5": "ag.png",
  "唇膏管6": "mn.png",
  "唇膏管7": "ru.png",
  "唇膏管8": "oi-01.png",
  "唇膏管9": "fg.png",
  "唇膏管10": "hi.png",
  "唇膏管11": "tu.png",
  "唇膏管12": "gi.png",
  "唇膏管13": "ty-01.png",
  "唇膏管14": "ri.png",
  "唇膏管15": "cy.png",
  "唇膏管16": "lp.png",
  "唇膏管17": "aaa.png",
  "唇膏管18": "cs.png",
  "唇膏管19": "dsdsf.png",
  "滴管瓶1": "c.png",
  "防晒瓶子1": "dsv.png",
  "防晒瓶子2": "sdf-01.png",
  "防晒瓶子3": "csyg.png",
  "防晒瓶子4": "dsf.png",
  "防晒瓶子5": "dsyfg.png",
  "防晒瓶子6": "cydu.png",
  "防晒瓶子7": "csdc.png",
  "防晒瓶子8": "c.png",
  "防晒瓶子9": "mo.png",
  "防晒瓶子10": "cn.png",
  "防晒瓶子11": "cdsnfd.png",
  "粉底管1": "de.png",
  "美甲软管1": "bsdcb.png",
  "棉片盒1": "cvf.png",
  "棉片盒2": "cb.png",
  "面霜罐1": "cf.png",
  "面霜罐2": "gh.png",
  "面霜罐3": "ee.png",
  "面霜罐4": "fsd.png",
  "面霜罐5": "sxd.png",
  "面霜罐6": "nm.png",
  "面霜罐7": "rt.png",
  "面霜软管1": "iu.png",
  "面霜软管2": "lo.png",
  "面霜软管3": "ad-01.png",
  "面霜软管4": "bn.png",
  "面霜软管5": "cvb-01.png",
  "喷雾瓶1": "a.png",
  "喷雾瓶2": "kj.png",
  "乳液瓶1": "cdjxb.png",
  "乳液瓶2": "cd.png",
  "乳液瓶3": "csdc.png",
  "乳液瓶4": "d.jpeg",
  "乳液瓶5": "1.png",
  "乳液瓶6": "d.png",
  "乳液瓶7": "d.png",
  "乳液瓶8": "ju.png",
  "乳液瓶9": "dr.png",
  "洗护瓶子1": "fdb.png",
  "洗护瓶子2": "df.png",
  "洗护瓶子3": "dhd.png",
  "洗护瓶子4": "dfy.png",
  "洗护瓶子5": "34.png",
  "洗护瓶子6": "1.png",
  "洗护瓶子7": "12.png",
  "洗护瓶子8": "cv.png",
  "眼霜管1": "b.png",
  "眼霜管2": "mu.png",
  "眼霜管3": "cm.png",
  "眼霜管4": "po.png",
  "眼霜管5": "sf.png",
  "眼霜管6": "bi-01.png",
  "眼霜管7": "ae.png",
  "眼霜管8": "fhdiuh.png",
  "眼霜管9": "st.png",
  "眼霜管10": "dshx.png",
  "真空瓶1": "dsygc.png",
  "真空瓶2": "e.png",
  "真空瓶3": "t.png",
  "真空瓶4": "rt.png",
  "真空瓶5": "gh.png",
  "真空瓶6": "kks.png",
  "真空瓶7": "ais.png"
};
const groupMeta = {
  bottle: {
    title: "Bottle Packaging",
    summary: "Pump, dropper, spray, sun-care, and daily-use bottle systems for skincare and body-care ranges."
  },
  tube: {
    title: "Tube Packaging",
    summary: "Slim, portable, and applicator-led tube formats for color, complexion, and treatment programs."
  },
  jar: {
    title: "Jar Packaging",
    summary: "Cream and mask jar structures designed for tactile presentation and premium closure feel."
  },
  specialty: {
    title: "Specialty Packaging",
    summary: "Accessory and niche structures for routines that need differentiated usage and display logic."
  }
};

function resolveLanguage() {
  return "en";
}

let currentLanguage = "en";

function persistLanguage() {
  currentLanguage = "en";
  document.documentElement.lang = "en";
}

function t(_path, fallback = "") {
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

function getProductImagePath(path) {
  if (!path) {
    return "";
  }

  return path.replace("包材分类/", "product/");
}

function getGroupMeta(group) {
  return groupMeta[group] || {
    title: "Packaging",
    summary: "Review packaging families in this category."
  };
}

function getValidProductType(value) {
  return productTypeValues.includes(value) ? value : "all";
}

function getSelectedProductType() {
  const params = new URLSearchParams(window.location.search);
  return getValidProductType(params.get("type") || "all");
}

function singularizeFamilyTitle(title) {
  return title
    .replace(/Boxes$/u, "Box")
    .replace(/Bottles$/u, "Bottle")
    .replace(/Tubes$/u, "Tube")
    .replace(/Jars$/u, "Jar");
}

function buildFamilyMaterialItems(family) {
  const prefix = familyFolderPrefixes[family.slug];
  if (!prefix) {
    return [];
  }

  return Array.from({ length: family.count }, (_, index) => {
    const itemNumber = index + 1;
    const folderName = `${prefix}${itemNumber}`;
    const imageFile = productFolderImages[folderName];

    if (!imageFile) {
      return null;
    }

    return {
      familySlug: family.slug,
      title: `${singularizeFamilyTitle(family.title)} ${String(itemNumber).padStart(2, "0")}`,
      familyTitle: family.title,
      note: family.note,
      group: family.group,
      image: `product/${folderName}/${imageFile}`
    };
  }).filter(Boolean);
}

function syncSelectedProductType(value) {
  const nextValue = getValidProductType(value);
  const url = new URL(window.location.href);

  if (nextValue === "all") {
    url.searchParams.delete("type");
  } else {
    url.searchParams.set("type", nextValue);
  }

  window.history.replaceState({}, "", url.toString());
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

function localizeProductFamily(family) {
  return family;
}

function localizeReferenceProduct(item) {
  return item;
}

function localizeFaqItem(item) {
  return item;
}

function localizeArticle(article) {
  return article;
}

function getReferenceCountLabel(count) {
  return `${count} ${count === 1 ? "reference" : "references"}`;
}

function applyStaticTranslations() {
  document.documentElement.lang = "en";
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
            <img src="${getProductImagePath(item.image)}" alt="${item.title}">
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
            <img src="${getProductImagePath(item.image)}" alt="${item.title}">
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
          <img src="${getProductImagePath(item.image)}" alt="${item.title}">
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

  if (filter && filter !== "all") {
    const selectedFamily = getFamilyBySlug(filter);
    if (selectedFamily) {
      const family = localizeProductFamily(selectedFamily);
      const familyMaterials = buildFamilyMaterialItems(family);

      container.innerHTML = familyMaterials
        .map(
          (item) => `
            <article class="product-card reveal">
              <img src="${item.image}" alt="${item.title}">
              <div class="product-card-content">
                <div class="meta-row">
                  <span class="tag">${family.title}</span>
                </div>
                <h3>${item.title}</h3>
                <p>${family.note}</p>
              </div>
            </article>
          `
        )
        .join("");
      return;
    }
  }

  const items = filter && filter !== "all"
    ? productFamilies.filter((item) => item.slug === filter)
    : productFamilies;

  renderFamilyCards(container, items);
}

function setupFamilyFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  if (!buttons.length) {
    if (!document.querySelector("[data-product-type-select]")) {
      renderFamilyCatalog("all");
    }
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

function renderProductCategoryShowcase(filter = "all") {
  const container = document.querySelector("#product-category-showcase");
  if (!container) {
    return;
  }

  const order = ["bottle", "tube", "jar", "specialty"];
  const groups = filter === "all" ? order : order.filter((group) => group === filter);

  container.innerHTML = groups
    .map((group) => {
      const families = productFamilies
        .filter((item) => item.group === group)
        .map((item) => localizeProductFamily(item));
      const materials = families.flatMap((family) => buildFamilyMaterialItems(family));

      if (!materials.length) {
        return "";
      }

      const meta = getGroupMeta(group);
      return `
        <section class="category-block reveal">
          <div class="category-head">
            <h3>${meta.title}</h3>
            <p>${meta.summary}</p>
          </div>
          <div class="category-tile-grid category-material-grid">
            ${materials
              .map(
                (item) => `
                  <a class="category-tile category-material-tile" href="${getProductUrl(item.familySlug)}">
                    <img src="${item.image}" alt="${item.title}">
                    <strong>${item.title}</strong>
                    <span>${item.familyTitle}</span>
                  </a>
                `
              )
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderCategoryShowcase(container, maxItemsPerGroup, filter = "all") {
  if (!container) {
    return;
  }

  const order = ["bottle", "tube", "jar", "specialty"];
  const groups = filter === "all" ? order : order.filter((group) => group === filter);

  container.innerHTML = groups
    .map((group) => {
      const items = productFamilies.filter((item) => item.group === group);
      if (!items.length) {
        return "";
      }

      const meta = getGroupMeta(group);
      return `
        <section class="category-block reveal">
          <div class="category-head">
            <h3>${meta.title}</h3>
            <p>${meta.summary}</p>
          </div>
          <div class="category-tile-grid">
            ${items
              .slice(0, maxItemsPerGroup)
              .map((entry) => {
                const item = localizeProductFamily(entry);
                return `
                  <a class="category-tile" href="${getProductUrl(item.slug)}">
                    <img src="${getProductImagePath(item.image)}" alt="${item.title}">
                    <strong>${item.title}</strong>
                    <span>${item.note}</span>
                  </a>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    })
    .join("");
}

function renderHomeCategoryShowcase() {
  renderCategoryShowcase(document.querySelector("#home-category-showcase"), 3);
}

function setupProductTypeSelector() {
  const select = document.querySelector("[data-product-type-select]");
  if (!select) {
    return;
  }

  select.innerHTML = [
    '<option value="all">All families</option>',
    ...productFamilies.map((entry) => {
      const item = localizeProductFamily(entry);
      return `<option value="${item.slug}">${item.title}</option>`;
    })
  ].join("");

  const initialType = getSelectedProductType();
  select.value = initialType;
  renderFamilyCatalog(initialType);

  select.addEventListener("change", () => {
    const nextType = getValidProductType(select.value);
    renderFamilyCatalog(nextType);
    syncSelectedProductType(nextType);
    setupReveal();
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
  const familyMaterials = buildFamilyMaterialItems(family);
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
          <img src="${getProductImagePath(family.image)}" alt="${family.title}">
        </div>
      </div>
    </section>
    ${familyMaterials.length ? `
    <section class="section">
      <div class="section-heading reveal is-visible">
        <p class="eyebrow">Family references</p>
        <h2>All ${family.title} references</h2>
        <p class="section-intro">Every concrete product currently available in this family is shown below.</p>
      </div>
      <div class="category-tile-grid category-material-grid reveal is-visible">
        ${familyMaterials
          .map(
            (item) => `
              <article class="category-tile category-material-tile">
                <img src="${item.image}" alt="${item.title}">
                <strong>${item.title}</strong>
                <span>${family.note}</span>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
    ` : ""}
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
          <img src="${getProductImagePath(article.image)}" alt="${article.title}">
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
          const target = entry.target;
          const parent = target.parentElement;
          let delay = 0;

          if (parent) {
            const siblings = Array.from(parent.children).filter((child) =>
              child.classList.contains("reveal")
            );
            const index = siblings.indexOf(target);
            if (index > 0) {
              delay = Math.min(index * 80, 400);
            }
          }

          if (delay > 0) {
            setTimeout(() => {
              target.classList.add("is-visible");
            }, delay);
          } else {
            target.classList.add("is-visible");
          }
          observer.unobserve(target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
}

renderHeader();
renderFooter();
applyStaticTranslations();
localizeInternalLinks();
setupNavigation();
renderFeaturedFamilies();
renderHomeCategoryShowcase();
setupFamilyFilters();
setupProductTypeSelector();
renderProductReferences();
renderHomeNewsPreview();
renderNewsListing();
renderFaqs();
renderProductDetail();
renderArticleDetail();
setupHeroSlider();
animateMetrics();
setupReveal();