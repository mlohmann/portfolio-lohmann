import animation from "../../style/animation";

let observer: IntersectionObserver | undefined;

/** Stagger newly visible fade-ups in visual order, even across separate grid columns. */
function reveal(entries: IntersectionObserverEntry[]) {
  const entering = entries.filter((entry) => entry.isIntersecting).sort((a, b) =>
    a.boundingClientRect.top - b.boundingClientRect.top ||
    a.boundingClientRect.left - b.boundingClientRect.left,
  );
  const count = entering.filter(({ target }) => target.getAttribute("data-entrance") === "fadeInUpMedium").length;
  const step = Math.min(animation.stagger, 0.6 / Math.max(1, count - 1));
  let index = 0;
  for (const { target } of entering) {
    const element = target as HTMLElement;
    const effect = element.dataset.entrance!;
    if (effect === "fadeInUpMedium") {
      element.style.setProperty("--stagger-delay", `${index++ * step}s`);
    }
    element.classList.add("is-visible", effect);
    observer?.unobserve(element);
  }
}

export function observeEntrance(element: HTMLElement) {
  const effect = element.dataset.entrance!;
  if (typeof IntersectionObserver === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    element.classList.add("entrance-immediate");
  } else {
    observer ??= new IntersectionObserver(reveal, { threshold: 0.1 });
    observer.observe(element);
  }
  return () => {
    observer?.unobserve(element);
    element.classList.remove("is-visible", "entrance-immediate", effect);
    element.style.removeProperty("--stagger-delay");
  };
}
