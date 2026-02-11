/* eslint-disable */
/* global WebImporter */

/**
 * Parser for cards block
 *
 * Source: https://wknd.site/us/en.html
 * Base Block: cards
 *
 * Source HTML Pattern (WKND AEM Classic - .cmp-image-list):
 * <ul class="cmp-image-list">
 *   <li class="cmp-image-list__item">
 *     <article class="cmp-image-list__item-content">
 *       <a class="cmp-image-list__item-image-link" href="...">
 *         <div class="cmp-image-list__item-image">
 *           <img class="cmp-image__image" src="..." alt="..." />
 *         </div>
 *       </a>
 *       <a class="cmp-image-list__item-title-link" href="...">
 *         <span class="cmp-image-list__item-title">Title</span>
 *       </a>
 *       <span class="cmp-image-list__item-description">Description</span>
 *     </article>
 *   </li>
 *   ... (4 items per list)
 * </ul>
 *
 * Block Structure (EDS Cards):
 * - Each row: 2 columns [image | linked title + description]
 *
 * Generated: 2026-02-06
 */
export default function parse(element, { document }) {
  // Find list items (validated selector from captured DOM)
  const items = element.querySelectorAll('.cmp-image-list__item');

  const cells = [];

  items.forEach((item) => {
    // Extract image (validated: .cmp-image-list__item-image img in captured DOM)
    const image = item.querySelector('.cmp-image-list__item-image img') ||
                  item.querySelector('.cmp-image__image') ||
                  item.querySelector('img');

    // Extract title link (validated: .cmp-image-list__item-title-link in captured DOM)
    const titleLink = item.querySelector('.cmp-image-list__item-title-link') ||
                      item.querySelector('.cmp-image-list__item-image-link');
    const titleText = item.querySelector('.cmp-image-list__item-title');

    // Extract description (validated: .cmp-image-list__item-description in captured DOM)
    const description = item.querySelector('.cmp-image-list__item-description');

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

    // Build text cell - linked title (bold) + description
    const textCell = [];

    if (titleText && titleLink) {
      const p = document.createElement('p');
      const strong = document.createElement('strong');
      const a = document.createElement('a');
      a.href = titleLink.href;
      a.textContent = titleText.textContent.trim();
      strong.appendChild(a);
      p.appendChild(strong);
      textCell.push(p);
    }

    if (description) {
      const p = document.createElement('p');
      p.textContent = description.textContent.trim();
      textCell.push(p);
    }

    // Row: [image, text content]
    cells.push([imageCell, textCell]);
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Cards', cells });
  element.replaceWith(block);
}
