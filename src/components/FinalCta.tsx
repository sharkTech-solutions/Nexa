import React from 'react';
import WhatsAppButton from '@/components/WhatsAppButton';

export default function FinalCta() {
  return (
    <section id="contato" className="section wrap band band-navy" aria-labelledby="final-title">
      <div className="final-card" data-enter data-motion="0">
        <h2 id="final-title">Vamos falar do seu negócio?</h2>
        <p>Conte o que você faz e do que precisa: uma página, o perfil no Google ou os dois.</p>
        <div className="final-go" data-motion="0.9">
          <span className="final-guide" aria-hidden="true" />
          <span className="final-action">
            <WhatsAppButton />
          </span>
        </div>
      </div>
    </section>
  );
}
