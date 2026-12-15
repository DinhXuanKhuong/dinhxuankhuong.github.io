const blocks = document.querySelectorAll(".reading-content pre, .reading-content table, .reading-content .katex-display");
const regions = new Map();

function updateScrollRegion(block) {
  const scrollable = block.scrollWidth > block.clientWidth + 1;
  if (!scrollable && !regions.has(block)) return;

  if (!regions.has(block)) {
    const hint = document.createElement("span");
    hint.className = "scroll-hint";
    hint.textContent = "Scroll horizontally to read the full block.";
    hint.setAttribute("aria-hidden", "true");
    block.before(hint);
    const label = block.matches("table") ? "Table"
      : block.matches("pre") ? "Code or text block" : "Equation";
    regions.set(block, { hint, label });
  }

  const { hint, label } = regions.get(block);
  hint.hidden = !scrollable;
  if (scrollable) {
    block.setAttribute("tabindex", "0");
    block.setAttribute("data-scroll-region", "");
    block.setAttribute("aria-label", `${label}. Scroll horizontally to read the full block.`);
  } else {
    block.removeAttribute("tabindex");
    block.removeAttribute("data-scroll-region");
    block.removeAttribute("aria-label");
  }
}

const observer = new ResizeObserver((entries) => {
  for (const { target } of entries) updateScrollRegion(target);
});

for (const block of blocks) observer.observe(block);
document.fonts?.ready.then(() => blocks.forEach(updateScrollRegion));
