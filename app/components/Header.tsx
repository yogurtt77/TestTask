 "use client";

import { useState } from "react";
import Image from "next/image";

const navItems = [
  { label: "Smart Contracts", href: "#hero" },
  { label: "Services", href: "#benefits" },
  { label: "Solutions", href: "#testimonials" },
  { label: "Roadmap", href: "#footer" },
  { label: "Whitepaper", href: "#footer" },
];

export function Header() {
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

  const [isOpen, setIsOpen] = useState(false);

  const handleNavClick = (href: string) => {
    smoothScroll(href);
    setIsOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-20 bg-black/40 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between pl-4 pr-4 py-6 md:px-2">
        <div className="text-2xl font-medium tracking-[0.25em] cursor-pointer hover:text-white transition-transform duration-200">
          SERENDALE AI
        </div>

        <nav className="hidden gap-10 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="cursor-pointer transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href="#">
            <Image
              src="/mdi_discord.svg"
              alt="Discord"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/mdi_github.svg"
              alt="GitHub"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/mdi_reddit.svg"
              alt="Reddit"
              width={24}
              height={24}
            />
          </a>
          <a href="#">
            <Image
              src="/mdi_twitter.svg"
              alt="Twitter"
              width={24}
              height={24}
            />
          </a>
        </div>

        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white md:hidden"
          onClick={() => setIsOpen((open) => !open)}
        >
          <div className="space-y-1">
            <span
              className={`block h-[2px] w-4 rounded-full bg-white transition-transform duration-200 ${
                isOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-4 rounded-full bg-white transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[2px] w-4  rounded-full bg-white transition-transform duration-200 ${
                isOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </div>

      {isOpen && (
        <nav className="border-t border-white/10 bg-black/90 px-4 pb-4 pt-3 md:hidden">
          <ul className="flex flex-col gap-3">
            {navItems.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className="w-full text-left text-sm text-zinc-200 hover:text-white"
                  onClick={() => handleNavClick(item.href)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}

