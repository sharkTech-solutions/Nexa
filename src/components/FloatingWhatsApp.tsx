'use client';

import React, { useEffect, useState } from 'react';
import { getWhatsAppUrl } from '@/lib/constants';
import { WhatsAppIcon } from '@/components/WhatsAppButton';

const HEADER = 68; // altura do cabeçalho fixo

export default function FloatingWhatsApp() {
  const [isVisible, setIsVisible] = useState(false);

  // Só aparece quando não há outro botão de orçamento à vista:
  // depois do botão da abertura e antes do convite final.
  useEffect(() => {
    const heroCta = document.getElementById('hero-cta');
    const hero = heroCta?.closest('section');
    const contact = document.getElementById('contato');
    const footer = document.querySelector('footer');
    if (!heroCta || !hero || !contact || !footer) return;

    const onScreen = new Map<Element, boolean>();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((e) => onScreen.set(e.target, e.isIntersecting));
      const passedHero = heroCta.getBoundingClientRect().bottom < HEADER;
      setIsVisible(passedHero && !onScreen.get(contact) && !onScreen.get(footer));
    }, { rootMargin: `-${HEADER}px 0px 0px 0px` });
    // a abertura inteira também é observada: um salto pelo menu pode passar do botão sem exibi-lo
    [heroCta, hero, contact, footer].forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <a
      className={`float-wa ${isVisible ? 'visible' : ''}`}
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir orçamento pelo WhatsApp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
