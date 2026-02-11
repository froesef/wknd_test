/* eslint-disable */
/* global WebImporter */

/**
 * Parser for carousel block
 *
 * Source: https://wknd.site/us/en.html
 * Base Block: carousel
 *
 * Source HTML Pattern (WKND AEM Classic):
 * <div class="cmp-carousel--hero">
 *   <div class="cmp-carousel">
 *     <div class="cmp-carousel__item">
 *       <div class="cmp-teaser">
 *         <div class="cmp-teaser__content">
 *           <h2 class="cmp-teaser__title">...</h2>
 *           <div class="cmp-teaser__description">...</div>
 *           <div class="cmp-teaser__action-container">
 *             <a class="cmp-teaser__action-link" href="...">...</a>
 *           </div>
 *         </div>
 *         <div class="cmp-teaser__image">
 *           <img src="..." alt="..." />
 *         </div>
 *       </div>
 *     </div>
 *     ... (3 items)
 *   </div>
 * </div>
 *
 * Block Structure (EDS Carousel):
 * - Each row: 2 columns [image | text content (heading + description + CTA)]
 *
 * Generated: 2026-02-06
 */
export default function parse(element, { document }) {
  // Find carousel items - validated selector from captured DOM
  const items = element.querySelectorAll('.cmp-carousel__item');

  const cells = [];

  items.forEach((item) => {
    // Each item contains a .cmp-teaser (validated in captured DOM)
    const teaser = item.querySelector('.cmp-teaser');
    if (!teaser) return;

    // Extract image from .cmp-teaser__image (validated selector)
    const image = teaser.querySelector('.cmp-teaser__image img');

    // Extract content elements (validated selectors from captured DOM)
    const title = teaser.querySelector('.cmp-teaser__title');
    const description = teaser.querySelector('.cmp-teaser__description');
    const actionLink = teaser.querySelector('.cmp-teaser__action-link');

    // Build image cell
    const imageCell = [];
    if (image) {
      const pic = document.createElement('picture');
      const img = document.createElement('img');
      img.src = image.src;
      img.alt = image.alt || '';
      pic.appendChild(img);
      imageCell.push(pic);
    }

    // Build text cell - combine heading, description, CTA
    const textCell = [];
    if (title) textCell.push(title);
    if (description) textCell.push(description);
    if (actionLink) {
      const p = document.createElement('p');
      p.appendChild(actionLink.cloneNode(true));
      textCell.push(p);
    }

    // Row: [image, text content]
    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Carousel', cells });
  element.replaceWith(block);
}
