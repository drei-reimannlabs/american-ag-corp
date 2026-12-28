const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export function initMotion(signal: AbortSignal) {
  // Retain native summary semantics and keep closing content visible until it folds away.
  document.querySelectorAll("details").forEach((panel) => {
    const summary = panel.querySelector("summary")!;
    let animation: Animation | undefined;
    let expanded = panel.open;
    summary.addEventListener(
      "click",
      (event) => {
        event.preventDefault();
        expanded = !expanded;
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
  if (reduced.matches) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (entry.boundingClientRect.top > 60)
        entry.target.animate(
          [
            { opacity: 0, transform: "translateY(22px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: 600, easing: "cubic-bezier(.16,1,.3,1)" },
        );
    }
  });
  document
    .querySelectorAll(
      ".tile, .step, .feature img, .benefit, .related a, .chapter h2, .inputs",
    )
    .forEach((el) => observer.observe(el));
  signal.addEventListener("abort", () => observer.disconnect());
}
