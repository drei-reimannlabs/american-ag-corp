export function initSite(signal: AbortSignal) {
  const header = document.querySelector("header")!;
  const menu = header.querySelector("#menu")!;
  const dirs = Array.from(header.querySelectorAll<HTMLElement>(".directory"));
  const search = document.querySelector<HTMLDialogElement>("#find")!;
  const input = search.querySelector("input")!;
  const matches = Array.from(search.querySelectorAll<HTMLElement>("a"));
  function setDirectory(active?: HTMLElement) {
    for (const dir of dirs)
      dir
        .querySelector("button")!
        .setAttribute("aria-expanded", String(dir === active));
  }
  function mobile(open = false) {
    setDirectory();
    menu.setAttribute("aria-expanded", String(open));
    menu.firstElementChild!.className = open
      ? "fa-solid fa-xmark"
      : "fa-solid fa-bars";
    document.body.classList.toggle("open", open);
  }
  function scroll() {
    header.classList.toggle("scrolled", scrollY > 24);
  }
  scroll();
  window.addEventListener("scroll", scroll, { signal, passive: true });
  menu.addEventListener(
    "click",
    () => mobile(!document.body.classList.contains("open")),
    { signal },
  );
  for (const dir of dirs) {
    const button = dir.querySelector("button")!;
    button.addEventListener(
      "click",
      () =>
        setDirectory(
          button.getAttribute("aria-expanded") === "true" ? undefined : dir,
        ),
      { signal },
    );
    dir.addEventListener(
      "focusout",
      (e) => {
        if (!dir.contains(e.relatedTarget as Node)) setDirectory();
      },
      { signal },
    );
  }
  document.addEventListener(
    "click",
    (e) => {
      const el = e.target as Element;
      if (el.closest("a")) {
        mobile();
        if (search.open) search.close();
      } else if (!el.closest(".directory")) setDirectory();
    },
    { signal },
  );
  matchMedia("(max-width: 1000px)").addEventListener("change", () => mobile(), {
    signal,
  });
  document.querySelectorAll(".open-search").forEach((opener) =>
    opener.addEventListener(
      "click",
      () => {
        mobile();
        search.showModal();
        input.focus();
        input.select();
      },
      { signal },
    ),
  );
  search
    .querySelector("button")!
    .addEventListener("click", () => search.close(), { signal });
  search.addEventListener(
    "click",
    (e) => {
      if (e.target === search) search.close();
    },
    { signal },
  );
  input.addEventListener(
    "input",
    () => {
      const query = input.value.trim().toLowerCase().split(/\s+/);
      let count = 0;
      matches.forEach((a, i) => {
        a.hidden = query[0]
          ? !query.every((word) => a.dataset.text!.includes(word))
          : i >= 7;
        if (!a.hidden) count++;
      });
      search.querySelector(".search-count")!.textContent = !query[0]
        ? "Quick links"
        : count
          ? count + " result" + (count === 1 ? "" : "s")
          : "No matches. Try “delivery”, “ownership” or “credit”.";
    },
    { signal },
  );
  input.addEventListener(
    "keydown",
    (e) => {
      if (e.key === "Enter") matches.find((a) => !a.hidden)?.click();
    },
    { signal },
  );
  document.addEventListener(
    "keydown",
    (e) => {
      if (search.open) return;
      if (e.key === "Escape") {
        const trigger = header.querySelector<HTMLButtonElement>(
          ".directory button[aria-expanded=true]",
        );
        if (trigger) {
          setDirectory();
          trigger.focus();
        } else if (document.body.classList.contains("open")) {
          mobile();
          (menu as HTMLElement).focus();
        }
      }
      if (e.key === "Tab" && document.body.classList.contains("open")) {
        const focusables = Array.from(
          header.querySelectorAll<HTMLElement>("a,button"),
        ).filter(
          (el) =>
            el.offsetWidth && getComputedStyle(el).visibility === "visible",
        );
        const first = focusables[0],
          last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    { signal },
  );
  document
    .querySelectorAll<HTMLElement>("[data-print]")
    .forEach((b) =>
      b.addEventListener("click", () => window.print(), { signal }),
    );
  document.querySelectorAll<HTMLElement>("[data-copy]").forEach((b) =>
    b.addEventListener(
      "click",
      async () => {
        const url = location.origin + location.pathname;
        try {
          await navigator.clipboard.writeText(url);
          b.textContent = "Link copied";
        } catch {
          window.prompt("Copy this link", url);
        }
      },
      { signal },
    ),
  );
}
