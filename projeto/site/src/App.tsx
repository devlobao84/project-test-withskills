import { motion } from 'framer-motion';
import Logo from './assets/logotipo.svg?react';
import profilePhoto from './assets/foto-myself.png';

const sectionFade = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const cardHover = {
  rest: { y: 0, boxShadow: '0 18px 45px rgba(0,0,0,0.06)' },
  hover: { y: -6, boxShadow: '0 22px 60px rgba(0,0,0,0.1)' },
};

function App() {
  return (
    <div className="min-h-screen bg-background text-body font-body">
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-40 -left-32 h-80 w-80 rounded-full bg-primary/40 blur-3xl mix-blend-multiply" />
        <div className="absolute top-40 -right-20 h-72 w-72 rounded-full bg-accent/35 blur-3xl mix-blend-multiply" />
        <div className="absolute bottom-[-8rem] left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl mix-blend-multiply" />
      </div>

      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-5 pb-16 pt-6 sm:px-6 lg:px-8 lg:pt-10">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-6 border-b border-body/10 bg-background/90 pb-4 pt-3 backdrop-blur sm:pb-6">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <button
              type="button"
              onClick={() => {
                document.querySelector('#hero')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center"
              aria-label="Voltar para o início da página"
            >
              <Logo className="h-8 w-auto" />
            </button>
          </motion.div>

          <nav className="hidden gap-7 text-xs font-medium tracking-[0.22em] text-body/60 sm:flex">
            <a href="#sobre" className="nav-link">
              Sobre
            </a>
            <a href="#servicos" className="nav-link">
              Serviços
            </a>
            <a href="#cases" className="nav-link">
              Cases
            </a>
            <a href="#contato" className="nav-link">
              Contato
            </a>
          </nav>
        </header>

        <main className="flex flex-1 flex-col gap-20 sm:gap-24 lg:gap-28">
          <section
            id="hero"
            className="pt-24 grid grid-cols-1 items-center gap-10 border-b border-body/10 pb-14 sm:pb-20 lg:grid-cols-[minmax(0,_1.4fr)_minmax(0,_1fr)] lg:pb-24"
          >
            <div>
              <motion.div
                initial="hidden"
                animate="visible"
                variants={sectionFade}
                custom={0}
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/70 px-4 py-1 text-[11px] font-medium tracking-[0.22em] text-body/70 backdrop-blur"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                DISPONÍVEL PARA NOVOS PROJETOS
              </motion.div>

              <motion.h1
                initial="hidden"
                animate="visible"
                variants={sectionFade}
                custom={0.08}
                className="mt-5 font-display text-[2.35rem] leading-[1.07] text-heading sm:text-[2.9rem] lg:text-[3.4rem]"
              >
                UX/UI Design, Desenvolvimento Web e{' '}
                <span className="relative whitespace-nowrap">
                  <span className="relative z-10 text-primary">Inteligência Artificial</span>
                  <span className="absolute -bottom-1 left-0 h-[10px] w-full rounded-full bg-accent/40 blur-[6px]" />
                </span>
                {' '}para experiências digitais impecáveis.
              </motion.h1>

              <motion.p
                initial="hidden"
                animate="visible"
                variants={sectionFade}
                custom={0.16}
                className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-body/80"
              >
                Eu conecto pesquisa, design e código para transformar problemas complexos em produtos
                digitais claros, elegantes e eficientes — da estratégia à interface final.
              </motion.p>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={sectionFade}
                custom={0.22}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5"
              >
                <a
                  href="#contato"
                  className="inline-flex items-center justify-center rounded-full bg-heading px-7 py-3 text-[0.85rem] font-semibold tracking-[0.16em] text-white shadow-soft-card transition hover:-translate-y-[2px] hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  AGENDAR UMA CONVERSA
                </a>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 text-[0.78rem] font-medium tracking-[0.22em] text-body/70"
                  onClick={() => {
                    document.querySelector('#cases')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  VER CASES
                  <span className="inline-block h-px w-8 bg-body/40" />
                </button>
              </motion.div>

              <motion.div
                initial="hidden"
                animate="visible"
                variants={sectionFade}
                custom={0.3}
                className="mt-8 flex flex-wrap gap-4 text-[0.72rem] uppercase tracking-[0.22em] text-body/55"
              >
                <span className="rounded-full border border-body/15 bg-white/70 px-4 py-1">
                  UX RESEARCH
                </span>
                <span className="rounded-full border border-body/15 bg-white/70 px-4 py-1">
                  DESIGN SYSTEMS
                </span>
                <span className="rounded-full border border-body/15 bg-white/70 px-4 py-1">
                  FRONTEND REACT
                </span>
                <span className="rounded-full border border-body/15 bg-white/70 px-4 py-1">
                  AI-ASSISTED FLOWS
                </span>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.22, 0.61, 0.36, 1] }}
              className="relative hidden h-full min-h-[260px] rounded-3xl border border-white/60 bg-white/80 p-6 shadow-soft-card sm:flex sm:items-stretch"
            >
              <div className="relative flex w-full flex-col justify-between">
                <div>
                  <p className="text-[0.75rem] font-medium uppercase tracking-[0.26em] text-body/55">
                    FOCADO EM PESSOAS
                  </p>
                  <p className="mt-3 font-display text-[1.35rem] leading-tight text-heading">
                    Estruturo produtos digitais com a calma de um designer e a visão de um
                    desenvolvedor.
                  </p>
                </div>

                <div className="mx-auto my-6 max-h-64 w-full max-w-xs overflow-hidden rounded-3xl shadow-[0_18px_35px_rgba(0,0,0,0.16)]">
                  <img
                    src={profilePhoto}
                    alt="Retrato profissional"
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="text-[0.8rem] text-body/80">
                  <p className="text-[0.72rem] font-medium tracking-[0.22em] text-body/55">
                    DIFERENCIAL
                  </p>
                  <p className="mt-1">
                    Unificação de UX, UI e código para garantir que o que é projetado é exatamente o
                    que chega em produção.
                  </p>
                </div>
              </div>

              <div className="pointer-events-none absolute -right-10 bottom-10 h-40 w-40 rounded-full bg-gradient-to-br from-primary/70 via-primary/30 to-accent/60 opacity-70 blur-2xl" />
            </motion.div>
          </section>

          <motion.section
            id="sobre"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={sectionFade}
            className="grid grid-cols-1 gap-10 border-b border-body/10 pb-14 sm:grid-cols-[minmax(0,_1.1fr)_minmax(0,_1.2fr)] sm:pb-20 lg:gap-16 lg:pb-24"
          >
            <div>
              <h2 className="section-label">SOBRE MIM</h2>
              <p className="mt-3 max-w-xl font-display text-[1.55rem] leading-snug text-heading">
                Designer de produtos digitais que pensa de ponta a ponta: da pesquisa à interface, do
                fluxo ao componente React.
              </p>
            </div>
            <div className="space-y-5 text-[0.98rem] leading-relaxed text-body/85">
              <p>
                Com anos de experiência em UX/UI, desenvolvimento frontend e IA aplicada, ajudo
                times a destravar produtos mais claros, bonitos e eficientes. Transito bem entre
                estratégia de produto, prototipação de alta fidelidade e implementação em código.
              </p>
              <p>
                Já atuei em websites institucionais, portais de conteúdo e experiências digitais
                focadas em narrativa de marca e jornadas claras, sempre equilibrando estética,
                performance e viabilidade técnica.
              </p>

              <div className="mt-6 grid gap-4 border-t border-dashed border-body/20 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-[0.72rem] font-medium tracking-[0.22em] text-body/55">
                    HABILIDADES-CHAVE
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.9rem]">
                    <li>Arquitetura de informação</li>
                    <li>Design Systems</li>
                    <li>Design de interação</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[0.72rem] font-medium tracking-[0.22em] text-body/55">
                    TECNOLOGIAS
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.9rem]">
                    <li>React, TypeScript</li>
                    <li>Tailwind CSS</li>
                    <li>Framer Motion</li>
                  </ul>
                </div>
                <div>
                  <p className="text-[0.72rem] font-medium tracking-[0.22em] text-body/55">
                    AI & WORKFLOW
                  </p>
                  <ul className="mt-2 space-y-1 text-[0.9rem]">
                    <li>UX com apoio de IA</li>
                    <li>Prototipação rápida</li>
                    <li>Automação de entregas</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section
            id="servicos"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={sectionFade}
            className="space-y-8 border-b border-body/10 pb-14 sm:pb-20 lg:pb-24"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="section-label">SERVIÇOS</h2>
                <p className="mt-3 max-w-xl font-display text-[1.5rem] leading-snug text-heading">
                  De um fluxo mal definido até um produto escalável — entro onde mais dói hoje.
                </p>
              </div>
              <p className="max-w-sm text-[0.95rem] text-body/80">
                Os formatos se adaptam à sua realidade: projetos fechados, sprints específicos ou
                acompanhamento contínuo com o time.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              {[
                {
                  title: 'UX/UI Design',
                  tag: 'Pesquisa · Fluxos · Interfaces',
                  points: [
                    'Mapeamento de jornadas e definição de arquitetura.',
                    'Protótipos navegáveis de alta fidelidade.',
                    'Design Systems consistentes e escaláveis.',
                  ],
                },
                {
                  title: 'Desenvolvimento Web',
                  tag: 'Front-end com qualidade de produto',
                  points: [
                    'Implementação em React + TypeScript.',
                    'Interfaces responsivas e acessíveis.',
                    'Integração com APIs e design tokens.',
                  ],
                },
                {
                  title: 'AI para Produtos',
                  tag: 'Fluxos inteligentes e copilots',
                  points: [
                    'Mapeamento de oportunidades de IA em produtos.',
                    'Desenho de fluxos assistidos por IA claros e confiáveis.',
                    'Prototipação de experiências com LLMs.',
                  ],
                },
              ].map((service) => (
                <motion.article
                  key={service.title}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  variants={cardHover}
                  className="group flex flex-col rounded-2xl border border-body/10 bg-white/80 p-5 backdrop-blur"
                >
                  <p className="text-[0.78rem] font-medium uppercase tracking-[0.24em] text-body/55">
                    {service.tag}
                  </p>
                  <h3 className="mt-3 font-display text-[1.25rem] text-heading">
                    {service.title}
                  </h3>
                  <ul className="mt-4 space-y-2 text-[0.9rem] text-body/85">
                    {service.points.map((point) => (
                      <li key={point} className="flex gap-2">
                        <span className="mt-[6px] inline-block h-[5px] w-[5px] flex-none rounded-full bg-primary/70" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="cases"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            variants={sectionFade}
            className="space-y-8 border-b border-body/10 pb-14 sm:pb-20 lg:pb-24"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="section-label">CASES</h2>
                <p className="mt-3 max-w-xl font-display text-[1.5rem] leading-snug text-heading">
                  Uma curadoria de projetos reais e conceituais que representam como penso produto.
                </p>
              </div>
              <p className="max-w-sm text-[0.95rem] text-body/80">
                Os detalhes completos de cada case podem ser enviados em PDF ou apresentados em
                uma call — aqui vai um recorte do que melhor representa meu trabalho.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  label: 'Website institucional · Real',
                  title: 'Website para consultoria de produtos digitais',
                  description:
                    'Estruturação de uma presença digital clara e confiável, com foco em narrativa, diferenciais e provas sociais para atrair leads qualificados.',
                  tags: ['UX Research', 'Arquitetura de Informação', 'UI Design'],
                },
                {
                  label: 'Dashboard · Conceitual',
                  title: 'Console de operações para fintech',
                  description:
                    'Exploração visual e de interação para monitoramento em tempo real de risco, fraudes e operações financeiras.',
                  tags: ['UI Design', 'Design de Interação', 'Dark Mode'],
                },
                {
                  label: 'AI · Real',
                  title: 'Assistente inteligente para times de atendimento',
                  description:
                    'Desenho de fluxos assistidos por IA para resposta rápida, com foco em confiabilidade e transparência das sugestões.',
                  tags: ['UX Writing', 'LLM Flows', 'Service Design'],
                },
                {
                  label: 'Produto interno · Real',
                  title: 'Design System unificado para squad multidisciplinar',
                  description:
                    'Criação de linguagem visual única, tokens e componentes reutilizáveis para acelerar entregas e reduzir inconsistências.',
                  tags: ['Design System', 'Componentização', 'Guia de Uso'],
                },
                {
                  label: 'Experiência · Conceitual',
                  title: 'Aplicativo de bem-estar com IA generativa',
                  description:
                    'Exploração de microinterações, tom de voz e personalização guiada por IA para rotinas de autocuidado mais humanas.',
                  tags: ['Product Thinking', 'AI UX', 'Microinteractions'],
                },
                {
                  label: 'Landing · Real',
                  title: 'Landing page para serviço digital',
                  description:
                    'Narrativa clara, blocos de prova social e storytelling visual alinhado à identidade da marca e à proposta de valor do serviço.',
                  tags: ['UX Writing', 'Landing Page', 'Visual Storytelling'],
                },
              ].map((project) => (
                <motion.article
                  key={project.title}
                  initial="rest"
                  whileHover="hover"
                  animate="rest"
                  variants={cardHover}
                  className="group flex flex-col rounded-2xl border border-body/10 bg-white/80 p-5 backdrop-blur"
                >
                  <p className="text-[0.75rem] font-medium uppercase tracking-[0.24em] text-body/55">
                    {project.label}
                  </p>
                  <h3 className="mt-2 font-display text-[1.1rem] text-heading">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-[0.9rem] leading-relaxed text-body/85">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-primary/7 px-3 py-1 text-[0.72rem] font-medium tracking-[0.16em] text-body/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </motion.section>

          <motion.section
            id="contato"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={sectionFade}
            className="grid grid-cols-1 gap-10 pb-10 sm:grid-cols-[minmax(0,_1.1fr)_minmax(0,_1.1fr)] lg:gap-16"
          >
            <div>
              <h2 className="section-label">CONTATO</h2>
              <p className="mt-3 max-w-xl font-display text-[1.6rem] leading-snug text-heading">
                Vamos conversar sobre o próximo capítulo do seu produto?
              </p>
              <p className="mt-4 max-w-md text-[0.98rem] text-body/80">
                Envie um resumo rápido do contexto, objetivo e prazo. Eu respondo com proposta de
                abordagem, formatos e próximos passos.
              </p>

              <div className="mt-7 space-y-3 text-[0.9rem] text-body/85">
                <p className="font-medium text-body">
                  <span className="text-body/60">E-mail</span> · seuemail@exemplo.com
                </p>
                <p className="font-medium text-body">
                  <span className="text-body/60">Base</span> · Remoto · Fuso BR
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-3 text-[0.85rem] font-medium text-body/85">
                <a
                  href="https://www.linkedin.com/in/jonaslobo/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-body/15 bg-white/80 px-4 py-2 transition hover:-translate-y-[1px] hover:border-primary/40"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  LinkedIn
                </a>
                <a
                  href="https://www.behance.net/lobao_uidesign"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-body/15 bg-white/80 px-4 py-2 transition hover:-translate-y-[1px] hover:border-primary/40"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Behance
                </a>
                <a
                  href="https://github.com/devlobao84"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-body/15 bg-white/80 px-4 py-2 transition hover:-translate-y-[1px] hover:border-primary/40"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-heading" />
                  GitHub
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-body/10 bg-white/85 p-5 shadow-soft-card backdrop-blur">




            <form
              className="space-y-4 text-[0.9rem]"
              onSubmit={async (event) => {
                event.preventDefault();
                const form = event.currentTarget;
                const button = form.querySelector('button[type="submit"]') as HTMLButtonElement;
                
                button.disabled = true;
                button.textContent = 'ENVIANDO...';

                const formData = new FormData(form);
                const data = {
                  access_key: "3d34e16c-3a8d-4d57-a073-52f3714c5cc9",
                  nome: formData.get('nome'),
                  email: formData.get('email'),
                  tipo: formData.get('tipo'),
                  mensagem: formData.get('mensagem'),
                };

                try {
                  const response = await fetch('https://api.web3forms.com/submit', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data),
                  });

                  const result = await response.json();

                  if (result.success) {
                    alert('Obrigado pela mensagem! Vou te responder em breve.');
                    form.reset();
                  } else {
                    alert('Erro ao enviar. Tente novamente.');
                  }
                } catch {
                  alert('Erro de conexão. Tente novamente.');
                } finally {
                  button.disabled = false;
                  button.textContent = 'ENVIAR MENSAGEM';
                }
              }}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="nome" className="form-label">
                      Nome
                    </label>
                    <input
                      id="nome"
                      name="nome"
                      type="text"
                      required
                      className="form-input"
                      placeholder="Como posso te chamar?"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="form-label">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      className="form-input"
                      placeholder="seuemail@empresa.com"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="tipo" className="form-label">
                    Tipo de projeto
                  </label>
                  <select id="tipo" name="tipo" className="form-input">
                    <option>Produto digital em andamento</option>
                    <option>Novo produto / MVP</option>
                    <option>Revisão de UX/UI</option>
                    <option>Exploração com IA</option>
                    <option>Outro formato</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="mensagem" className="form-label">
                    Conte um pouco do contexto
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    required
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Qual é o produto, objetivo principal e horizonte de tempo?"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-full bg-heading px-6 py-3 text-[0.85rem] font-semibold tracking-[0.16em] text-white transition hover:-translate-y-[2px] hover:bg-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  ENVIAR MENSAGEM
                </button>

                <p className="pt-1 text-[0.78rem] leading-relaxed text-body/60">
                  Não é um formulário real: sinta-se à vontade para adaptar os campos e conectar a
                  ferramenta de contato que preferir (Formspree, Airtable, HubSpot, etc.).
                </p>
              </form>
            </div>
          </motion.section>
        </main>

        <footer className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-dashed border-body/15 pt-4 text-[0.78rem] text-body/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} · Seu Nome Aqui. Todos os direitos reservados.</p>
          <p>
            Construído em React, Tailwind CSS e Framer Motion.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;

