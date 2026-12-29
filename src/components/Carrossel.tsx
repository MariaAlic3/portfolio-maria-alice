import { Children, useEffect, useState, type ReactNode } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import './Carrossel.css';

interface CarrosselProps {
  rotulo: string;
  children: ReactNode;
}

// Carrossel do shadcn/ui (Embla). Sem troca automática, para quem lê não perder o projeto no meio.
export default function Carrossel({ rotulo, children }: CarrosselProps) {
  const [api, setApi] = useState<CarouselApi>();
  const [atual, setAtual] = useState(0);
  const slides = Children.toArray(children);
  const total = slides.length;

  useEffect(() => {
    if (!api) return;
    const atualizar = () => setAtual(api.selectedScrollSnap());
    api.on('select', atualizar);
    return () => {
      api.off('select', atualizar);
    };
  }, [api]);

  // aria-disabled em vez de disabled: o foco do teclado não se perde no fim da lista.
  const propsBotao = (noLimite: boolean) => ({
    disabled: false,
    'aria-disabled': noLimite,
    variant: 'outline' as const,
    className: 'carrossel-botao static translate-y-0',
  });

  return (
    <Carousel
      className="carrossel"
      aria-label={rotulo}
      tabIndex={0}
      setApi={setApi}
      opts={{ breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } } }}
    >
      <CarouselContent>
        {slides.map((slide, indice) => (
          <CarouselItem key={indice} className="flex" aria-label={`${indice + 1} de ${total}`}>
            {slide}
          </CarouselItem>
        ))}
      </CarouselContent>

      <div className="carrossel-controles">
        <CarouselPrevious {...propsBotao(atual === 0)} />
        <p className="carrossel-posicao" aria-live="polite">
          {atual + 1} de {total}
        </p>
        <CarouselNext {...propsBotao(atual === total - 1)} />
      </div>
    </Carousel>
  );
}
