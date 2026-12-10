import React from 'react';
import Image from 'next/image';

const PROJECT_URL = 'https://psicarolnogueira.com.br/';

export default function ProjectSection() {
  return (
    <section id="projeto" className="section wrap band band-deep" aria-labelledby="project-title">
      <h2 id="project-title" data-enter data-motion="0">Um projeto que já está no ar</h2>

      <div className="project">
        <a
          className="preview"
          data-enter
          data-motion="0"
          href={PROJECT_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Ver o site de Carolina Nogueira (abre em nova aba)"
        >
          <span className="preview-browser">
            <span className="preview-bar">
              <i />
              <i />
              <i />
              <small>psicarolnogueira.com.br</small>
            </span>
            <span className="preview-shot">
              <Image
                src="/projetos/carolina-computador.webp"
                alt="Site da psicóloga Carolina Nogueira no computador"
                width={880}
                height={2890}
              />
              <span className="preview-go">Ver o site ↗</span>
            </span>
          </span>
          <span className="preview-phone">
            <Image
              src="/projetos/carolina-celular.webp"
              alt="Site da psicóloga Carolina Nogueira no celular"
              width={600}
              height={1299}
            />
          </span>
        </a>

        <div className="project-text" data-enter data-motion="0">
          <h3>Carolina Nogueira · Psicóloga</h3>
          <p>
            Site profissional com apresentação, abordagem de trabalho, tratamentos e botão para agendar
            consulta pelo WhatsApp.
          </p>
          <a className="btn btn-ghost" href={PROJECT_URL} target="_blank" rel="noopener noreferrer">
            Ver o site ↗
          </a>

          <figure className="testimonial">
            <blockquote>
              “O resultado final ficou simplesmente maravilhoso e superou minhas expectativas.”
            </blockquote>
            <figcaption>Carolina Nogueira, psicóloga</figcaption>
            <details>
              <summary>
                <span className="when-closed">Ler depoimento completo</span>
                <span className="when-open">Fechar depoimento</span>
              </summary>
              <div className="testimonial-full">
                <p>
                  “Quero te agradecer sinceramente por todo o suporte, cuidado e dedicação ao longo do
                  desenvolvimento do meu site profissional. Foi um processo muito tranquilo e acolhedor, e
                  isso fez toda a diferença para mim.
                </p>
                <p>
                  O resultado final ficou simplesmente maravilhoso e superou minhas expectativas. Dá para
                  perceber o carinho, a atenção aos detalhes e o compromisso com cada etapa do trabalho.
                  Além disso, fiquei realmente surpresa com a sua criatividade, que trouxe identidade,
                  sensibilidade e profissionalismo ao site de uma forma única.
                </p>
                <p>
                  Sou muito grata por todo o empenho e pela parceria ao longo desse processo. Com certeza,
                  foi um trabalho feito com excelência.
                </p>
                <p>Muito obrigada!”</p>
              </div>
            </details>
          </figure>
        </div>
      </div>
    </section>
  );
}
