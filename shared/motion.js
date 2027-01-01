/**
 * Shared progressive motion controller for Rama Digital Studio.
 * - Uses GSAP + ScrollTrigger when available on window, with a zero-dependency IntersectionObserver fallback.
 * - Strictly respects prefers-reduced-motion: reduce.
 * - Never leaves content hidden if JS or CDN fails.
 */

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Trigger a brief tactile scale pop when a dynamic price/KPI changes.
 */
export function pulseValue(el) {
  if (!el || prefersReducedMotion()) return;
  el.classList.remove("pop-update");
  void el.offsetWidth;
  el.classList.add("pop-update");
}

/**
 * Initialize scroll progress bar, hero choreography, scroll reveals, and subtle card tilt/accordions.
 */
let initialized = false;

export function initStudioMotion() {
  if (initialized || typeof window === "undefined" || typeof document === "undefined") return;
  initialized = true;

  const reduced = prefersReducedMotion();

  // 1. Compositor-only scroll progress bar
  const progressBar = document.querySelector(".scroll-progress");
  if (progressBar && !reduced) {
    let ticking = false;
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
      ticking = false;
    };
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateProgress);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateProgress();
  }

  // 2. Accordions (accessible keyboard & ARIA)
  document.querySelectorAll(".accordion-item").forEach((item) => {
    const btn = item.querySelector(".accordion-trigger");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.getAttribute("data-open") === "true";
      item.setAttribute("data-open", String(!isOpen));
      btn.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  if (reduced) return;

  // 3. Motion choreography: GSAP if loaded, else IntersectionObserver CSS reveal
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);

    const heroEls = document.querySelectorAll("[data-hero-stagger]");
    if (heroEls.length > 0) {
      gsap.from(heroEls, {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    }

    document.querySelectorAll("[data-reveal-group]").forEach((group) => {
      const children = group.querySelectorAll("[data-reveal-item]");
      if (children.length === 0) return;
      gsap.from(children, {
        opacity: 0,
        y: 22,
        duration: 0.5,
        stagger: 0.08,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: group,
          start: "top 86%",
          once: true,
        },
      });
    });

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 16,
        duration: 0.45,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });
  } else {
    document.documentElement.classList.add("motion-ready");
    const targets = document.querySelectorAll("[data-reveal], [data-reveal-item]");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      targets.forEach((t, idx) => {
        t.setAttribute("data-reveal", "");
        t.style.transitionDelay = `${Math.min(idx % 4, 3) * 60}ms`;
        io.observe(t);
      });
    } else {
      targets.forEach((t) => t.classList.add("is-visible"));
    }
  }
}
