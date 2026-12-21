'use client';

import { useEffect, useRef } from 'react';

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

export function StatsCounter({ items }: { items: StatItem[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const nums = Array.from(container.querySelectorAll<HTMLElement>('b[data-n]'));
    if (!nums.length) return;

    const run = (el: HTMLElement) => {
      const target = parseFloat(el.getAttribute('data-n') || '0') || 0;
      const suffix = el.getAttribute('data-s') || '';
      const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      if (reduce) {
        el.textContent = `${target}${suffix}`;
        return;
      }
      let start: number | null = null;
      const dur = 1600;
      const step = (t: number) => {
        if (start === null) start = t;
        const p = Math.min((t - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      nums.forEach(run);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            run(en.target as HTMLElement);
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.3 }
    );
    nums.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  return (
    <div className="wrap stats" ref={ref}>
      {items.map((item) => (
        <div key={item.label}>
          <b data-n={item.value} data-s={item.suffix}>
            0
          </b>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  );
}
