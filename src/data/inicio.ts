// Fonte: design-system/portfolio-maria-alice/conteudo.md (1. Sobre > Apresentação)

import perfil from '../assets/fotos/perfil.jpg';

export interface Foto {
  src: string;
  alt: string;
}

export interface AcaoInicio {
  texto: string;
  href: string;
  variante: 'primaria' | 'secundaria';
}

export interface ConteudoInicio {
  nome: string;
  cargo: string;
  resumo: string;
  // Sem foto, o componente mostra um espaço reservado.
  // Para usar a foto: coloque o arquivo em src/assets/fotos/, importe aqui e preencha { src, alt }.
  foto?: Foto;
  acoes: AcaoInicio[];
}

export const inicio: ConteudoInicio = {
  nome: 'Maria Alice Barbosa',
  cargo: 'Desenvolvedora full stack',
  resumo:
    'Formada em Desenvolvimento Web Full Stack e IA Aplicada pelo Programadores do Amanhã, e estudante de Análise e Desenvolvimento de Sistemas. Experiência em aplicações web, IA, Automação de Dados com IA, APIs REST e ServiceNow.',
  foto: {
    src: perfil,
    alt: 'Foto de Maria Alice Barbosa, de cabelo cacheado e óculos.',
  },
  acoes: [
    { texto: 'Ver projetos', href: '#projetos', variante: 'primaria' },
    { texto: 'Fale comigo', href: '#contato', variante: 'secundaria' },
  ],
};
