import { Children, useRef, useState, type ReactNode } from 'react';
import './Carrossel.css';

interface CarrosselProps {
  rotulo: string;
  children: ReactNode;
}

// Carrossel com rolagem nativa (scroll-snap): funciona com toque, trackpad e teclado.
// Sem troca automática, para quem lê não perder o projeto no meio.
export default function Carrossel({ rotulo, children }: CarrosselProps) {
  const trilho = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);
  const slides = Children.toArray(children);
  const total = slides.length;

  function irPara(indice: number) {
    const slide = trilho.current?.children[indice] as HTMLElement | undefined;
    // A suavidade vem do CSS, que respeita prefers-reduced-motion.
    if (slide) trilho.current?.scrollTo({ left: slide.offsetLeft });
  }

  function aoRolar() {
    const elemento = trilho.current;
    const primeiro = elemento?.children[0] as HTMLElement | undefined;
    const segundo = elemento?.children[1] as HTMLElement | undefined;
    if (!elemento || !primeiro || !segundo) return;
    const passo = segundo.offsetLeft - primeiro.offsetLeft;
    setAtual(Math.round(elemento.scrollLeft / passo));
  }

  return (
    <div className="carrossel" role="region" aria-roledescription="carrossel" aria-label={rotulo}>
      <ul className="carrossel-trilho" ref={trilho} onScroll={aoRolar} tabIndex={0}>
        {slides.map((slide, indice) => (
          <li key={indice} className="carrossel-slide" aria-label={`${indice + 1} de ${total}`}>
            {slide}
          </li>
        ))}
      </ul>

      <div className="carrossel-controles">
        <button
          type="button"
          className="carrossel-botao"
          aria-label="Projeto anterior"
          aria-disabled={atual === 0}
          onClick={() => irPara(atual - 1)}
        >
          <i className="bi bi-arrow-left" aria-hidden="true"></i>
        </button>
        <p className="carrossel-posicao" aria-live="polite">
          {atual + 1} de {total}
        </p>
        <button
          type="button"
          className="carrossel-botao"
          aria-label="Próximo projeto"
          aria-disabled={atual === total - 1}
          onClick={() => irPara(atual + 1)}
        >
          <i className="bi bi-arrow-right" aria-hidden="true"></i>
        </button>
      </div>
    </div>
  );
}
