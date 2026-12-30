import personagem from '../assets/personagem-sobre.png';
import { redesSociais } from '../data/redes';

export default function Sobre() {
  return (
    <section id="sobre" className="sobre">
      <div className="interface">
        <div className="flex">
          <div className="img-sobre">
            <img src={personagem} alt="personagem de outro angulo" />
          </div>
          {/* img-sobre */}

          <div className="txt-sobre">
            <h2>
              MUITO PRAZER, <span>SOU MARIA ALICE BARBOSA MIRANDA!</span>
            </h2>
            <p>Concluí a formação em Desenvolvimento Web Full Stack e a especialização em IA Aplicada no Programadores do Amanhã, e hoje curso Análise e Desenvolvimento de Sistemas na UNINTER.</p>
            <p>Trabalho com JavaScript, TypeScript, React, Next.js e Tailwind CSS no front-end; Node.js, Express, Prisma e bancos de dados SQL no back-end; e Python e IA generativa em projetos de inteligência artificial e automação. Também tenho certificação ServiceNow (CSA).</p>
            <p>Gosto de resolver problemas: no finflow-lite, o modelo de IA local errava as contas sobre transações financeiras, então fiz o pandas calcular antes da chamada ao modelo e criei um validador para conferir a resposta final.</p>
            <div className="btn-social">
              {redesSociais.map((rede) => (
                <a key={rede.link} href={rede.link}>
                  <button>
                    <i className={rede.icone}></i>
                  </button>
                </a>
              ))}
            </div>
          </div>
          {/* txt-sobre */}
        </div>
      </div>
    </section>
  );
}
