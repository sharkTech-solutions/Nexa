'use client';

import { useEffect } from 'react';

// Dispara uma única vez as entradas marcadas com data-motion="fração visível"
// (0 = assim que encosta na tela) e acende, com a rolagem, os títulos marcados
// com data-words. Sem JavaScript, sem IntersectionObserver ou com movimento
// reduzido, nada é escondido: cada bloco fica no estado final.
export default function MotionOnScroll() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observers: IntersectionObserver[] = [];

    document.querySelectorAll<HTMLElement>('[data-motion]').forEach((el) => {
      // o que já está na tela (ou acima dela) não volta ao começo
      if (el.getBoundingClientRect().top < window.innerHeight) return;

      const threshold = Number(el.dataset.motion);
      el.dataset.state = 'armed';

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting || entry.intersectionRatio < threshold) return;
          el.dataset.state = 'play';
          observer.disconnect();
        },
        // a margem de cima conta como visto o que um salto pelo menu deixou para trás
        { threshold, rootMargin: '100000px 0px -8% 0px' },
      );
      observer.observe(el);
      observers.push(observer);
    });

    // Palavra por palavra: começa com o título a 88% da altura da tela e
    // termina a 30%. Só avança, para não apagar o texto de quem volta.
    const cleanups: (() => void)[] = [];
    document.querySelectorAll<HTMLElement>('[data-words]').forEach((title) => {
      if (title.getBoundingClientRect().top < window.innerHeight) return;
      const words = Array.from(title.querySelectorAll<HTMLElement>('.word'));
      let lit = 0;
      const update = () => {
        const at = title.getBoundingClientRect().top / window.innerHeight;
        const progress = Math.min(1, Math.max(0, (0.88 - at) / 0.58));
        lit = Math.max(lit, Math.round(progress * words.length));
        words.forEach((word, i) => word.classList.toggle('dim', i >= lit));
      };
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      cleanups.push(() => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
        words.forEach((word) => word.classList.remove('dim'));
      });
    });

    return () => {
      cleanups.forEach((clean) => clean());
      observers.forEach((o) => o.disconnect());
      document.querySelectorAll<HTMLElement>('[data-state]').forEach((el) => delete el.dataset.state);
    };
  }, []);

  return null;
}
