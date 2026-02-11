/* eslint-disable */
/* global WebImporter */

/**
 * Transformer for WKND website cleanup
 * Purpose: Remove non-content elements and fix DOM issues
 * Applies to: wknd.site (all templates)
 * Tested: /us/en.html
 * Generated: 2026-02-06
 *
 * SELECTORS EXTRACTED FROM:
 * - Captured DOM during migration workflow via Playwright
 * - Page structure analysis from page migration workflow
 */

const TransformHook = {
  beforeTransform: 'beforeTransform',
  afterTransform: 'afterTransform',
};

export default function transform(hookName, element, payload) {
  if (hookName === TransformHook.beforeTransform) {
    // Remove navigation elements (header/footer handled separately)
    // EXTRACTED: Found <nav> elements and mobile nav overlay in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '.cmp-languagenavigation',
      '#mobileNav',
      '[class*="languagenavigation"]',
    ]);

    // Remove carousel controls (not needed for content import)
    // EXTRACTED: Found .cmp-carousel__actions and .cmp-carousel__indicators in captured DOM
    WebImporter.DOMUtils.remove(element, [
      '.cmp-carousel__actions',
      '.cmp-carousel__indicators',
    ]);

    // Remove data-layer attributes that clutter the DOM
    // EXTRACTED: Found data-cmp-data-layer on multiple elements in captured DOM
    const dataLayerElements = element.querySelectorAll('[data-cmp-data-layer]');
    dataLayerElements.forEach((el) => {
      el.removeAttribute('data-cmp-data-layer');
      el.removeAttribute('data-cmp-clickable');
    });
  }

  if (hookName === TransformHook.afterTransform) {
    // Remove remaining non-content elements
    // Standard HTML elements safe to remove after parsing
    WebImporter.DOMUtils.remove(element, [
      'source',
      'noscript',
      'link',
    ]);

    // Clean up data attributes from AEM components
    // EXTRACTED: Found data-cmp-is, data-cmp-widths, data-cmp-src on image elements
    const allElements = element.querySelectorAll('*');
    allElements.forEach((el) => {
      el.removeAttribute('data-cmp-is');
      el.removeAttribute('data-cmp-widths');
      el.removeAttribute('data-cmp-src');
      el.removeAttribute('data-cmp-filereference');
      el.removeAttribute('data-cmp-hook-carousel');
      el.removeAttribute('data-sly-unwrap');
      el.removeAttribute('aria-roledescription');
    });
  }
}
