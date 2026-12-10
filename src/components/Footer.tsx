import React from 'react';
import Image from 'next/image';
import { getWhatsAppUrl } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <div>
          <Image className="footer-logo" src="/logo-nexa.png" alt="Nexa Digital" width={900} height={216} />
          <p>Landing pages e Perfil da Empresa no Google para pequenos e médios negócios.</p>
        </div>
        <nav aria-label="Rodapé">
          <a href="#servicos">Serviços</a>
          <a href="#projeto">Projeto</a>
          <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
            Pedir orçamento pelo WhatsApp
          </a>
        </nav>
      </div>

      <div className="giant" aria-hidden="true">
        NEXA
      </div>

      <div className="wrap footer-copy">
        <span>© {new Date().getFullYear()} Nexa Digital</span>
        <a href="#conteudo">Voltar ao topo ↑</a>
      </div>
    </footer>
  );
}
