// Fonte: design-system/portfolio-maria-alice/conteudo.md (seção 3. Projetos)

import foca from '../assets/projetos/foca.jpg';
import educultura from '../assets/projetos/educultura.jpg';
import redeSolidaria from '../assets/projetos/rede-solidaria.jpg';
import agendaSalao from '../assets/projetos/agenda-salao.jpg';
import hackathon from '../assets/projetos/hackathon.jpg';
import finai from '../assets/projetos/finai.jpg';

export interface Visualizacao {
  src: string;
  alt: string;
}

export interface Projeto {
  titulo: string;
  problema: string;
  stack: string[];
  contribuicao: string;
  emEquipe: boolean;
  repositorio: string;
  deploy?: string;
  // Captura de tela, só para projetos com interface.
  visualizacao?: Visualizacao;
}

export const projetos: Projeto[] = [
  {
    titulo: 'Foca: plataforma de estudos',
    problema:
      'Quem concilia estudo com trabalho ou estágio perde parte do pouco tempo que tem só para se organizar. O Foca reúne tarefas, timer de foco, materiais e agentes de IA num só lugar.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Express', 'Prisma', 'PostgreSQL', 'Google Gemini'],
    contribuicao:
      'Fiquei com os materiais (texto, PDF e áudio), a busca nos materiais, os resumos e o Agente de Conteúdos.',
    emEquipe: true,
    repositorio: 'https://github.com/MariaAlic3/foca',
    deploy: 'https://foca-plataforma-de-estudo.vercel.app',
    visualizacao: {
      src: foca,
      alt: 'Tela inicial do Foca, com as tarefas do dia, o timer de foco, a semana e o último resumo.',
    },
  },
  {
    titulo: 'EduCultura: front-end',
    problema:
      'Conectar estudantes a instituições culturais e educacionais, promovendo o acesso à cultura e ao conhecimento.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    contribuicao:
      'Desenvolvi o front-end: página inicial, cards de categorias, páginas por categoria com rotas dinâmicas, layout responsivo e integração com a API EduCultura.',
    emEquipe: false,
    repositorio: 'https://github.com/MariaAlic3/educultura_frontend',
    visualizacao: {
      src: educultura,
      alt: 'Página inicial do EduCultura, com quatro cards de categorias culturais.',
    },
    deploy: 'https://educultura-frontend-rj9h.vercel.app/',
  },
  {
    titulo: 'Rede Solidária',
    problema: 'Conectar pessoas que desejam ajudar com aquelas que precisam de apoio.',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'ESLint', 'Prettier', 'Husky'],
    contribuicao: 'Liderei a equipe e desenvolvi a página inicial.',
    emEquipe: true,
    repositorio: 'https://github.com/MariaAlic3/Rede-Solidaria-FrontEnd',
    visualizacao: {
      src: redeSolidaria,
      alt: 'Página inicial da Rede Solidária, com chamada para doação e números de impacto.',
    },
    deploy: 'https://rede-solidaria-front-end-a4w4.vercel.app/',
  },
  {
    titulo: 'Agenda do Salão',
    problema:
      'Salões de bairro anotam horários em caderno, o que gera clientes marcadas no mesmo horário, esquecimentos e dinheiro perdido. O sistema organiza a agenda do dia numa tela simples, que funciona no celular.',
    stack: ['React', 'Vite', 'TypeScript', 'Vercel'],
    contribuicao: 'Desenvolvi o sistema.',
    emEquipe: false,
    repositorio: 'https://github.com/MariaAlic3/meu-projeto-agendamento',
    deploy: 'https://meu-projeto-agendamento-drab.vercel.app',
    visualizacao: {
      src: agendaSalao,
      alt: 'Agenda do Salão, com os agendamentos do dia ao lado do formulário de novo agendamento.',
    },
  },
  {
    titulo: 'Hackathon: A Importância da História Afro-Brasileira',
    problema:
      'Refletir sobre a relevância da história afro-brasileira na sociedade e como ela impacta a cultura, a identidade e as relações sociais.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    contribuicao: 'O CSS da página de reports.',
    emEquipe: true,
    repositorio: 'https://github.com/MariaAlic3/Hackathon',
    visualizacao: {
      src: hackathon,
      alt: 'Página inicial do site do Hackathon sobre história afro-brasileira.',
    },
  },
  {
    titulo: 'FinAI: mentor financeiro com IA',
    problema:
      'Muitas pessoas abandonam o planejamento financeiro por causa de interfaces complexas. O FinAI atua como um mentor financeiro empático, com um modelo de linguagem 100% local para preservar a privacidade dos dados.',
    stack: ['Python', 'Streamlit', 'Pandas', 'Ollama'],
    contribuicao:
      'Construí o agente no desafio de Automação de Dados com IA (DIO + Afya + Programadores do Amanhã).',
    emEquipe: false,
    repositorio: 'https://github.com/MariaAlic3/Agente-FinAI--Dio',
    visualizacao: {
      src: finai,
      alt: 'Chat do FinAI respondendo quanto um cliente fictício gastou com moradia.',
    },
  },
  {
    titulo: 'finflow-lite: finanças com IA local',
    problema:
      'Um modelo de linguagem pequeno, rodando 100% local, errava as contas ao responder perguntas sobre transações financeiras.',
    stack: ['Python', 'pandas', 'Langflow', 'Ollama'],
    contribuicao:
      'Implementei componentes customizados que calculam as agregações com pandas antes da chamada ao modelo e validam a resposta final, corrigindo erros de cálculo identificados em testes.',
    emEquipe: false,
    repositorio: 'https://github.com/MariaAlic3/finflow-lite',
  },
  {
    titulo: 'EduCultura: API',
    problema:
      'Oferecer dados sobre universidades com políticas afirmativas, personalidades negras e indígenas, museus e eventos culturais gratuitos para aplicações de inclusão social e cultural.',
    stack: ['JavaScript', 'Node.js', 'Express', 'Nodemon', 'uuid'],
    contribuicao:
      'Análise de requisitos, desenvolvimento dos endpoints REST e organização da estrutura da aplicação, priorizando a qualidade e a facilidade de uso da API.',
    emEquipe: false,
    repositorio: 'https://github.com/MariaAlic3/EduCultura',
  },
  {
    titulo: 'Plataforma de Doações para ONGs',
    problema:
      'ONGs têm dificuldade de arrecadar recursos de forma transparente e organizada. O sistema permite criar campanhas, receber doações e publicar relatórios de transparência.',
    stack: ['SQL', 'MySQL'],
    contribuicao:
      'Criei e adicionei o diagrama do projeto e o diagrama entidade-relacionamento (ER), além de tabelas e consultas SQL.',
    emEquipe: true,
    repositorio: 'https://github.com/MariaAlic3/plataforma-doacoes-ongs',
  },
  {
    titulo: 'Alere API',
    problema:
      'Fornecer dados para uma aplicação front-end voltada à redução do desperdício de alimentos.',
    stack: ['JavaScript', 'Node.js', 'Express', 'Prisma', 'Docusaurus', 'Swagger'],
    contribuicao: 'Documentação da API com Docusaurus e o arquivo "doacoes" da API.',
    emEquipe: true,
    repositorio: 'https://github.com/MariaAlic3/squad8_alere',
  },
];
