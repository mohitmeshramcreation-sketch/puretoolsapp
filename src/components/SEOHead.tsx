import { useEffect } from "react";
import { PageId } from "../types";
import {
  PAGE_SEO,
  SITE_NAME,
  buildCanonicalUrl,
  buildSchemasForPage,
} from "../data/seoData";

interface SEOHeadProps {
  pageId: PageId;
}

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export default function SEOHead({ pageId }: SEOHeadProps) {
  useEffect(() => {
    const cfg = PAGE_SEO[pageId] || PAGE_SEO.home;
    const canonicalUrl = buildCanonicalUrl(cfg.id);
    const schemas = buildSchemasForPage(cfg.id);

    document.title = cfg.title;

    setMetaTag('meta[name="description"]', "name", "description", cfg.description);
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", SITE_NAME);
    setMetaTag('meta[property="og:locale"]', "property", "og:locale", "en_US");
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[property="og:title"]', "property", "og:title", cfg.title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", cfg.description);
    setMetaTag('meta[name="twitter:url"]', "name", "twitter:url", canonicalUrl);
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", cfg.title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", cfg.description);

    let linkCanonical = document.querySelector('link[rel="canonical"]');
    if (!linkCanonical) {
      linkCanonical = document.createElement("link");
      linkCanonical.setAttribute("rel", "canonical");
      document.head.appendChild(linkCanonical);
    }
    linkCanonical.setAttribute("href", canonicalUrl);

    const existingKeywords = document.querySelector('meta[name="keywords"]');
    if (existingKeywords) {
      existingKeywords.remove();
    }

    const existingSchemaScript = document.getElementById("puretool-ld-schema");
    if (existingSchemaScript) {
      existingSchemaScript.remove();
    }

    if (schemas.length > 0) {
      const script = document.createElement("script");
      script.id = "puretool-ld-schema";
      script.type = "application/ld+json";
      script.text = JSON.stringify(schemas.length === 1 ? schemas[0] : schemas);
      document.head.appendChild(script);
    }
  }, [pageId]);

  return null;
}
