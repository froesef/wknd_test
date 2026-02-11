/* eslint-disable */
/* global WebImporter */

/**
 * Parser for columns block (adventure detail properties)
 *
 * Source: https://wknd.site/us/en/adventures/*.html
 * Base Block: columns
 *
 * Source DOM pattern (.cmp-contentfragment__elements):
 *   <div class="cmp-contentfragment__elements">
 *     <div class="cmp-contentfragment__element--activity">
 *       <h4>Activity</h4>
 *       <div class="cmp-contentfragment__element-value">Surfing</div>
 *     </div>
 *     <div class="cmp-contentfragment__element--adventureType">
 *       <h4>Adventure Type</h4>
 *       <div class="cmp-contentfragment__element-value">Overnight Trip</div>
 *     </div>
 *     ... (tripLength, groupSize, difficulty, price)
 *   </div>
 *
 * Block Structure (EDS Columns):
 * - Row per property: [bold label | value]
 *
 * Generated: 2026-02-11
 */
export default function parse(element, { document }) {
  const items = element.querySelectorAll('[class*="cmp-contentfragment__element--"]');
  const cells = [];

  items.forEach((item) => {
    const label = item.querySelector('h4');
    const value = item.querySelector('.cmp-contentfragment__element-value');

    if (label && value) {
      const labelCell = document.createElement('strong');
      labelCell.textContent = label.textContent.trim();
      cells.push([[labelCell], [value.textContent.trim()]]);
    }
  });

  const block = WebImporter.Blocks.createBlock(document, { name: 'Columns', cells });
  element.replaceWith(block);
}
