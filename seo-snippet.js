// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.thebakerschool.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.thebakerschool.com/","title_tag":"Historical Office Space Austin | The Baker School","meta_description":"Explore Baker School, a restored historic landmark offering unique office space, creative community space and event rentals in Austin’s Hyde Park."},{"page_url":"https://www.thebakerschool.com/properties","title_tag":"Office Leasing Austin & Creative Office Space | The Baker School","meta_description":"Browse available creative office leasing options at Baker School in Austin. Discover unique offices in a restored historic building in Hyde Park."},{"page_url":"https://www.thebakerschool.com/event-rentals","title_tag":"Private Rentals Austin & Creative Places | The Baker School","meta_description":"Host events, workshops and performances at Baker School’s unique Austin venues: The Cafetorium, Press Room and Rosette theater for private rentals."},{"page_url":"https://www.thebakerschool.com/about-5","title_tag":"Private Rentals Austin Access Info | The Baker School","meta_description":"Find access details and hours for Baker School venues and private rentals in Austin, including the Cafetorium, Rosette Theater and Press Room."},{"page_url":"https://www.thebakerschool.com/about","title_tag":"Historical Office Space Austin History | The Baker School","meta_description":"Discover the history of Baker School in Austin’s Hyde Park, a restored 1911 landmark reborn as historical office space for creative businesses."},{"page_url":"https://www.thebakerschool.com/our-story","title_tag":"Creative Community Space Austin Story | The Baker School","meta_description":"Learn how Baker School was reimagined as a creative community space in Austin, bringing artists, nonprofits and neighbors together in a historic building."},{"page_url":"https://www.thebakerschool.com/the-baker-gardens","title_tag":"Creative Places Austin Gardens | The Baker School","meta_description":"Explore The Baker Gardens in Austin, native Texas landscapes and a community garden that create a unique outdoor gathering space at Baker School."},{"page_url":"https://www.thebakerschool.com/our-community","title_tag":"Creative Community Space & Engagement Austin | The Baker School","meta_description":"Meet the creative businesses, nonprofits and neighbors that make up the Baker School community, a hub for collaboration and community engagement in Austin."},{"page_url":"https://www.thebakerschool.com/gallery","title_tag":"Historical Office Space Austin Gallery | The Baker School","meta_description":"View the Baker School gallery showcasing its transformation from historic school to restored historical office space and creative hub in Austin."}],"keywords":["Baker School","Creative Office Space","Office Leasing Austin","Historical Office Space Austin","Private Rentals Austin","Unique Office Space Austin","Creative Community Space Austin","Cool Community Center Austin","Creative Places Austin","Community Engagement Austin"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://www.thebakerschool.com/#localbusiness",
  "name": "The Baker School",
  "url": "https://www.thebakerschool.com/",
  "description": "The Baker School is a historic 1911 Neo-classical building in Austin's Hyde Park Historic District, restored and repurposed as a hub for creative events, office leasing, and community-focused businesses.",
  "image": [
    "https://static.wixstatic.com/media/b3f052_58107a42c12140b9a300f25eeef42a7c~mv2.jpg/v1/fill/w_147,h_94,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/b3f052_58107a42c12140b9a300f25eeef42a7c~mv2.jpg",
    "https://static.wixstatic.com/media/b3f052_af734c9b76c44e57b03df7bdffc297e7~mv2.jpg/v1/fill/w_325,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/BakerSchoolHall.jpg",
    "https://static.wixstatic.com/media/b3f052_0813a976d2da4e9db3c1d52a8431437c~mv2.jpg/v1/fill/w_325,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/BakerSchoolCafetorium.jpg",
    "https://static.wixstatic.com/media/b3f052_11032e6da7a94d08ba19dca1414253b8~mv2.jpg/v1/fill/w_325,h_370,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/BakerSchoolSecondFloor.jpg"
  ],
  "email": "mailto:bakerschoolcontact@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "3908 Avenue B",
    "addressLocality": "Austin",
    "addressRegion": "TX",
    "postalCode": "78751",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 30.307,
    "longitude": -97.739
  },
  "areaServed": {
    "@type": "City",
    "name": "Austin"
  },
  "sameAs": [
    "https://www.instagram.com/thebakerschool"
  ],
  "telephone": "",
  "foundingDate": "1911",
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Office Space Leasing",
      "url": "https://www.thebakerschool.com/properties",
      "description": "Office leasing opportunities in the historic Baker School building, offering a variety of creative office spaces for businesses and nonprofits."
    },
    {
      "@type": "Offer",
      "name": "Event Rentals",
      "url": "https://www.thebakerschool.com/event-rentals",
      "description": "Event rental spaces within The Baker School, including distinctive venues such as The Cafetorium, The Press Room, and The Rosette for private events, workshops, performances, and community gatherings."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
