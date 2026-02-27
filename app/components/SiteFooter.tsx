 "use client";

export function SiteFooter() {
  // Сделал кастомный скроллинг потому что через scroll-behavior: smooth; в некоторых браузерах не chronium она не работает. Пришлось писать кастомный нативный JS.
  const smoothScroll = (selector: string) => {
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;

    const headerOffset = 96;
    const startY = window.scrollY;
    const targetY =
      target.getBoundingClientRect().top + window.scrollY - headerOffset;
    const distance = targetY - startY;
    const duration = 900;
    const startTime = performance.now();

    const easeInOutQuad = (t: number) =>
      t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;

    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutQuad(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  return (
    <footer id="footer" className="mt-32 border-t border-white/10 bg-black/60">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-8 px-4 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-sm font-semibold tracking-[0.25em] text-white">
            SERENDALE AI
          </div>
          <p className="mt-3 max-w-sm text-xs text-zinc-400 md:text-sm">
            Serendale AI is a next‑gen blockchain infrastructure for products
            that demand speed, security and predictability.
          </p>
        </div>

        <nav className="flex flex-wrap gap-4 text-sm text-zinc-300 md:gap-6">
          <a
            href="#benefits"
            onClick={(e) => {
              e.preventDefault();
              smoothScroll("#benefits");
            }}
            className="hover:text-white cursor-pointer"
          >
            Features
          </a>
          <a
            href="#testimonials"
            onClick={(e) => {
              e.preventDefault();
              smoothScroll("#testimonials");
            }}
            className="hover:text-white cursor-pointer"
          >
            Testimonials
          </a>
          <a className="hover:text-white">
            Pricing
          </a>
          <a className="hover:text-white">
            Docs
          </a>
        </nav>

        <div className="text-xs text-zinc-500 md:text-sm">
          <p>contact@serendale.ai</p>
          <p className="mt-1">© {new Date().getFullYear()} Serendale AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

