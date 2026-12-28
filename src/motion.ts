const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function initMotion(signal: AbortSignal) {
  function revealAnswer() {
    const target = document.getElementById(location.hash.slice(1));
    if (target instanceof HTMLDetailsElement) target.open = true;
  }
  revealAnswer();
  window.addEventListener("hashchange", revealAnswer, { signal });
  // Retain native summary semantics and keep closing content visible until it folds away.
  document.querySelectorAll("details").forEach((panel) => {
    const summary = panel.querySelector("summary")!;
    let animation: Animation | undefined;
    let expanded = panel.open;
    summary.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        expanded = animation?.playState === "running" ? !expanded : !panel.open;
        const from = panel.getBoundingClientRect().height;
        animation?.cancel();
        if (reduced.matches) {
          panel.open = expanded;
          return;
        }
        panel.open = true;
        panel.classList.toggle("closing", !expanded);
        const to = expanded
          ? panel.getBoundingClientRect().height
          : summary.getBoundingClientRect().height + 1;
        animation = panel.animate(
          [{ height: from + "px" }, { height: to + "px" }],
          { duration: 340, easing: "cubic-bezier(.2,.75,.2,1)" },
        );
        animation.onfinish = () => {
          panel.open = expanded;
          panel.classList.remove("closing");
        };
      },
      { signal },
    );
  });
}

// Update the readable value immediately, then settle it into place.
// Repeated slider events retarget the same element without queuing transitions.
const updates = new WeakMap<Element, Animation>();
export function settleValue(node: Element, value: string) {
  if (node.textContent === value) return;
  const previous = node.textContent;
  node.textContent = value;
  updates.get(node)?.cancel();
  if (!previous || reduced.matches || !node.getClientRects().length) return;
  updates.set(
    node,
    node.animate(
      [
        { opacity: 0.54, transform: "translateY(3px)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 210, easing: "cubic-bezier(.2,.72,.3,1)" },
    ),
  );
}
