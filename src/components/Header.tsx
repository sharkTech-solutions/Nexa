'use client';

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const close = () => setIsOpen(false);

  // ao fechar pelo botão ou por Escape, o foco volta ao botão
  const closeAndRefocus = () => {
    setIsOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAndRefocus();
        return;
      }
      if (e.key !== 'Tab') return;
      // com o painel aberto, o Tab circula entre o botão e os links
      const items = [toggleRef.current!, ...Array.from(menuRef.current!.querySelectorAll<HTMLElement>('a'))];
      const at = items.indexOf(document.activeElement as HTMLElement);
      e.preventDefault();
      items[(at + (e.shiftKey ? -1 : 1) + items.length) % items.length].focus();
    };
    // ao passar para a largura de computador, o painel deixa de existir
    const wide = window.matchMedia('(min-width: 900px)');
    const onWide = () => wide.matches && setIsOpen(false);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
    };
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="wrap header-row">
        <a href="#conteudo" className="brand" onClick={close}>
          <Image src="/logo-nexa.png" alt="Nexa Digital, início" width={900} height={216} priority />
        </a>

        <span className="menu-lines" aria-hidden="true">
          <i />
          <i />
        </span>
        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={isOpen}
          aria-controls="menu"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          onClick={() => (isOpen ? closeAndRefocus() : setIsOpen(true))}
        />

        <nav ref={menuRef} id="menu" className={`menu ${isOpen ? 'open' : ''}`} aria-label="Principal">
          <div className="menu-top" aria-hidden="true">
            <Image src="/logo-nexa.png" alt="" width={900} height={216} />
            <span className="menu-x" />
          </div>
          <a href="#servicos" onClick={close}>
            Serviços
          </a>
          <a href="#projeto" onClick={close}>
            Projeto
          </a>
          <span className="menu-action" onClick={close}>
            <WhatsAppButton className="menu-cta" />
          </span>
        </nav>
      </div>
    </header>
  );
}
