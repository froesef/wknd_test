/* eslint-disable */
/* global WebImporter */

/**
 * Parser for hero block
 *
 * Source: https://wknd.site/us/en.html
 * Base Block: hero
 *
 * Handles two source patterns (validated from captured DOM):
 *
 * Pattern 1 - Featured teaser (.cmp-teaser--featured):
 *   <div class="cmp-teaser">
 *     <div class="cmp-teaser__content">
 *       <p class="cmp-teaser__pretitle">Featured Article</p>
 *       <h2 class="cmp-teaser__title">Camping in Western Australia</h2>
 *       <div class="cmp-teaser__description">...</div>
 *       <a class="cmp-teaser__action-link" href="...">Full Article</a>
 *     </div>
 *     <div class="cmp-teaser__image"><img .../></div>
 *   </div>
 *
 * Pattern 2 - Hero with image bottom (.cmp-teaser--hero.cmp-teaser--imagebottom):
 *   <div class="cmp-teaser">
 *     <div class="cmp-teaser__content">
 *       <h2 class="cmp-teaser__title">Climbing New Zealand</h2>
 *       <div class="cmp-teaser__description">...</div>
 *       <a class="cmp-teaser__action-link" href="...">See Trip</a>
 *     </div>
 *     <div class="cmp-teaser__image"><img .../></div>
 *   </div>
 *
 * Block Structure (EDS Hero):
 * - Row 1: [image | empty]
 * - Row 2: [pretitle + heading + description + CTA | empty]
 *
 * Generated: 2026-02-06
 */
export default function parse(element, { document }) {
  // Find the teaser component (validated selector from captured DOM)
  const teaser = element.querySelector('.cmp-teaser') || element;

  // Extract image (validated: .cmp-teaser__image img exists in captured DOM)
  const image = teaser.querySelector('.cmp-teaser__image img');

  // Extract content elements (all validated selectors from captured DOM)
  const pretitle = teaser.querySelector('.cmp-teaser__pretitle');
  const title = teaser.querySelector('.cmp-teaser__title');
  const description = teaser.querySelector('.cmp-teaser__description');
  const actionLink = teaser.querySelector('.cmp-teaser__action-link');

  const cells = [];

  // Row 1: Image row [image | empty]
  if (image) {
    const pic = document.createElement('picture');
    const img = document.createElement('img');
    img.src = image.src;
    img.alt = image.alt || '';
    pic.appendChild(img);
    cells.push([[pic], ['']]);
  }

  // Row 2: Content row [text content | empty]
  const contentCell = [];

  if (pretitle) {
    const p = document.createElement('p');
    p.textContent = pretitle.textContent.trim();
    contentCell.push(p);
  }

  if (title) {
    // Preserve original heading level (validated: h2 in captured DOM)
    const heading = document.createElement(title.tagName || 'h2');
    heading.textContent = title.textContent.trim();
    contentCell.push(heading);
  }

  if (description) {
    const p = document.createElement('p');
    p.textContent = description.textContent.trim();
    contentCell.push(p);
  }

  if (actionLink) {
    const p = document.createElement('p');
    const a = document.createElement('a');
    a.href = actionLink.href;
    a.textContent = actionLink.textContent.trim();
    p.appendChild(a);
    contentCell.push(p);
  }

  cells.push([contentCell, ['']]);

  const block = WebImporter.Blocks.createBlock(document, { name: 'Hero', cells });
  element.replaceWith(block);
}
