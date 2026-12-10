import React from 'react';
import HeroRibbon from '@/components/HeroRibbon';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-card">
        <div className="hero-head">
          <p className="eyebrow">Nexa Digital · para pequenos e médios negócios</p>
          <h1 id="hero-title">Ajude seus clientes a encontrar sua empresa e pedir um orçamento.</h1>
        </div>

        <HeroRibbon />

        <div className="hero-foot">
          <p className="hero-lead">Criamos sua página e cuidamos do perfil da sua empresa no Google.</p>
          <div className="hero-actions">
            <WhatsAppButton id="hero-cta" />
            <a className="btn btn-ghost" href="#servicos">
              Ver o que fazemos
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
