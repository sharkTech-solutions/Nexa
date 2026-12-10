import React from 'react';
import WhatsAppButton from '@/components/WhatsAppButton';
import { WA_CONFIG } from '@/lib/constants';

const TITLE = 'Seu cliente procura, olha e chama.';

export default function ServicesSection() {
  return (
    <section id="servicos" className="section wrap band band-navy" aria-labelledby="services-title">
      <h2 id="services-title" data-words>
        {TITLE.split(' ').map((word, i) => (
          <React.Fragment key={i}>
            {i > 0 && ' '}
            <span className="word">{word}</span>
          </React.Fragment>
        ))}
      </h2>

      <article className="service" data-enter data-motion="0">
        <div className="service-text">
          <h3>Uma página para o seu serviço</h3>
          <p>
            Apresenta o que você faz e facilita o pedido de orçamento. O nome disso é <em>landing page</em>.
            Criamos e fazemos a manutenção.
          </p>
        </div>

        <figure className="service-visual" data-motion="0.6">
          <div
            className="mock-phone"
            role="img"
            aria-label="Página de um ateliê fictício no celular: primeiro o cliente conhece o serviço, depois encontra o botão para pedir orçamento."
          >
            <div className="mock-bar">atelieexemplo</div>
            <div className="mock-screen">
              <div className="mock-page">
                <span className="step">1. Conhece o serviço</span>
                <div className="mock-photo">
                  <i className="chair" />
                </div>
                <b>Ateliê Exemplo</b>
                <p>Reforma de móveis: cadeiras, sofás e poltronas.</p>
                <ul className="mock-list">
                  <li>
                    <strong>Cadeiras</strong>Assento e encosto novos
                  </li>
                  <li>
                    <strong>Sofás</strong>Troca de tecido e espuma
                  </li>
                  <li>
                    <strong>Poltronas</strong>Restauração completa
                  </li>
                </ul>
                <p>Mande uma foto do móvel e conte o que quer mudar.</p>
                <span className="step">2. Encontra o botão</span>
                <span className="mock-button">
                  Pedir orçamento
                  <i className="mock-tap" />
                </span>
              </div>
            </div>
          </div>
          <figcaption>
            <span className="tag">Exemplo ilustrativo</span>
          </figcaption>
        </figure>

        <WhatsAppButton className="service-cta" message={WA_CONFIG.messages.pagina} />
      </article>

      <article className="service reverse">
        <div className="service-text">
          <h3>Sua empresa no Google e no Maps</h3>
          <p>
            Quem procura confere o horário, vê fotos, liga ou pede a rota. Criamos e gerimos o Perfil da
            Empresa no Google, também conhecido como Google Meu Negócio.
          </p>
        </div>

        <figure className="service-visual" data-motion="0.6">
          <div
            className="mock-map"
            role="img"
            aria-label="Mapa com o marcador de um ateliê fictício e a ficha do negócio: aberto até às 18h, fotos, ligar e como chegar."
          >
            <svg viewBox="0 0 320 360" preserveAspectRatio="xMidYMin slice">
              <path className="street" d="M-10 40H330M-10 110H330M-10 200H330M-10 290H330M70-10V370M205-10V370M250 40L330 130" />
              <path className="route" d="M70 140V110H205V84" pathLength={1} />
              <circle className="you" cx="70" cy="140" r="7" />
              <g className="marker">
                <path className="pin" d="M205 86c-9-12-15-19-15-27a15 15 0 1 1 30 0c0 8-6 15-15 27z" />
                <circle cx="205" cy="59" r="5" fill="#fff" />
              </g>
            </svg>
            <div className="mock-listing">
              <b>Ateliê Exemplo</b>
              <small>Reforma de móveis</small>
              <small className="open">Aberto agora · fecha às 18h</small>
              <div className="mock-photos">
                <i />
                <i />
                <i />
              </div>
              <div className="mock-actions">
                <span>Ligar</span>
                <span className="main">Como chegar</span>
              </div>
            </div>
          </div>
          <figcaption>
            <span className="tag">Exemplo ilustrativo</span>
            O cliente confere o horário, vê as fotos, liga ou pede a rota.
          </figcaption>
        </figure>

        <WhatsAppButton className="service-cta" message={WA_CONFIG.messages.google} />
      </article>
    </section>
  );
}
