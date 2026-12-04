'use client';

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function usePageScrollAnimations(
  containerRef: React.RefObject<HTMLElement | null>,
) {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const root = containerRef.current;
    if (!root) return;

    let refreshTimer: ReturnType<typeof setTimeout> | null = null;
    let rafId = 0;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add(
        {
          reduceMotion: '(prefers-reduced-motion: reduce)',
          desktop: '(min-width: 769px) and (prefers-reduced-motion: no-preference)',
          mobile: '(max-width: 768px) and (prefers-reduced-motion: no-preference)',
        },
        (context) => {
          const conditions = context.conditions || {};

          if (conditions.reduceMotion) {
            const progressBar = root.querySelector<HTMLElement>(
              '[data-gsap="scroll-progress"]',
            );
            if (progressBar) {
              gsap.set(progressBar, { scaleX: 0, clearProps: 'transform' });
            }
            return;
          }

          const isMobile = Boolean(conditions.mobile);

          /* 1. Top 2px Cyan Scroll Progress Indicator pinned to Navbar bottom edge */
          const scrollProgress = root.querySelector<HTMLElement>(
            '[data-gsap="scroll-progress"]',
          );
          if (scrollProgress) {
            gsap.fromTo(
              scrollProgress,
              { scaleX: 0 },
              {
                scaleX: 1,
                ease: 'none',
                scrollTrigger: {
                  trigger: document.documentElement,
                  start: 'top top',
                  end: 'bottom bottom',
                  scrub: 0.3,
                },
              },
            );
          }

          /* 2. Immediate Hero Entrance Timeline on Route Load */
          const heroSection = root.querySelector<HTMLElement>(
            'main > div > section:first-of-type',
          );
          if (heroSection) {
            const heroGrid = heroSection.querySelector<HTMLElement>('.grid');
            const leftCol = heroGrid?.children[0] as HTMLElement | undefined;
            const rightCol = heroGrid?.children[1] as HTMLElement | undefined;

            const heroChildren: HTMLElement[] = [];
            if (leftCol) {
              Array.from(leftCol.children).forEach((child) => {
                if (child instanceof HTMLElement) heroChildren.push(child);
              });
            }
            if (rightCol) {
              heroChildren.push(rightCol);
            }

            if (heroChildren.length > 0) {
              gsap.from(heroChildren, {
                y: isMobile ? 14 : 24,
                opacity: 0,
                duration: 0.7,
                stagger: 0.08,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
              });
            }
          }

          /* 3. Staggered Card, Formula Box & Grid Reveals (ScrollTrigger.batch) */
          const revealCandidates = Array.from(
            root.querySelectorAll<HTMLElement>(
              [
                'main section:not(:first-of-type) .grid > div',
                'main section:not(:first-of-type) .grid > a',
                'main article .grid > div',
                '[data-gsap="formula-box"]',
              ].join(', '),
            ),
          ).filter(
            (el) =>
              !el.closest('[data-gsap="hero-exclude"]') &&
              !el.closest('table.telemetry-table') &&
              !el.hasAttribute('data-gsap-nested-skip'),
          );

          // Deduplicate nested containers if both parent grid item and child match
          const uniqueRevealCards = revealCandidates.filter((el) => {
            const parentMatch = el.parentElement?.closest(
              'main section:not(:first-of-type) .grid > div, main article .grid > div',
            );
            return !parentMatch || el.getAttribute('data-gsap') === 'formula-box';
          });

          if (uniqueRevealCards.length > 0) {
            ScrollTrigger.batch(uniqueRevealCards, {
              start: 'top 88%',
              once: true,
              onEnter: (batch) => {
                gsap.from(batch, {
                  y: isMobile ? 16 : 28,
                  opacity: 0,
                  duration: 0.55,
                  stagger: 0.06,
                  ease: 'power2.out',
                  overwrite: 'auto',
                  clearProps: 'transform,opacity',
                });
              },
            });
          }

          /* 4. Data Table & Mobile Vertical Card Cascade */
          const tableRows = Array.from(
            root.querySelectorAll<HTMLElement>('table.telemetry-table tbody tr'),
          );
          if (tableRows.length > 0) {
            ScrollTrigger.batch(tableRows, {
              start: 'top 90%',
              once: true,
              onEnter: (batch) => {
                gsap.from(batch, {
                  y: isMobile ? 12 : 18,
                  opacity: 0,
                  duration: 0.45,
                  stagger: 0.04,
                  ease: 'power2.out',
                  overwrite: 'auto',
                  clearProps: 'transform,opacity',
                });
              },
            });
          }

          /* 5A. Animated ELO Numeric Counters on Scroll */
          const counters = Array.from(
            root.querySelectorAll<HTMLElement>('[data-gsap="counter"]'),
          );
          counters.forEach((el) => {
            const targetVal = Number(el.dataset.target ?? '0');
            if (!Number.isFinite(targetVal)) return;
            const decimals = Number(el.dataset.decimals ?? '0');
            const prefix = el.dataset.prefix ?? '';
            const suffix = el.dataset.suffix ?? '';
            const finalText = el.dataset.final ?? el.textContent ?? '';
            const proxy = { val: 0 };

            gsap.to(proxy, {
              val: targetVal,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
              onUpdate: () => {
                const formatted =
                  decimals > 0
                    ? proxy.val.toFixed(decimals)
                    : Math.round(proxy.val).toString();
                el.textContent = `${prefix}${formatted}${suffix}`;
              },
              onComplete: () => {
                el.textContent = finalText;
              },
            });
          });

          /* 5B. Animated Horizontal Progress Bars on Scroll */
          const progressBars = Array.from(
            root.querySelectorAll<HTMLElement>('[data-gsap="progress-bar"]'),
          );
          progressBars.forEach((bar) => {
            gsap.from(bar, {
              scaleX: 0,
              transformOrigin: 'left center',
              duration: 0.75,
              ease: 'power2.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: bar,
                start: 'top 90%',
                once: true,
              },
            });
          });

          /* 6. Scroll-Linked Parallax Visual Banners (Desktop Only for 60fps Mobile) */
          if (!isMobile) {
            const parallaxBanners = Array.from(
              root.querySelectorAll<HTMLElement>('[data-gsap="parallax-banner"]'),
            );
            parallaxBanners.forEach((banner) => {
              gsap.fromTo(
                banner,
                { yPercent: -6 },
                {
                  yPercent: 6,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: banner.parentElement || banner,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                  },
                },
              );
            });
          }
        },
      );
    }, containerRef);

    rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 180);

    return () => {
      cancelAnimationFrame(rafId);
      if (refreshTimer) clearTimeout(refreshTimer);
      mm.revert();
      ctx.revert();
    };
  }, [pathname, containerRef]);
}

export function GsapMotionProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  usePageScrollAnimations(containerRef);

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col">
      {children}
    </div>
  );
}
