import heroImage from "./assets/hero.png";
import "./App.css";

const navLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Currículo", href: "#curriculo" },
  { label: "Habilidades", href: "#habilidades" },
  { label: "Projetos", href: "#projetos" },
  { label: "Disciplinas", href: "#academicos" },
  { label: "Contato", href: "#contato" },
];

const techSkills = [
  { name: "Desenvolvimento", skills: ["Java", "Spring Boot", "React", "TypeScript", "JavaScript", "APIs REST"],
    example: "No Chronos, trabalhei com modelagem de APIs REST em Java e Spring Boot e integração com a aplicação web." },
  { name: "Arquitetura e dados", skills: ["Microsserviços", "Integração de sistemas", "Bancos relacionais", "NoSQL"],
    example: "Na Vulture, acompanhei as dependências entre a interface, os serviços e o fluxo de medições meteorológicas." },
  { name: "DevOps e ferramentas", skills: ["Docker", "Git", "GitHub", "Jira", "Confluence", "CI/CD", "Monitoramento", "Deploy"],
    example: "Na Vulture, organizei o fluxo de branches e Pull Requests e apoiei integração, QA, monitoramento e deploy." },
  { name: "Metodologias", skills: ["Scrum", "Kanban", "Gestão de backlog", "Planejamento de sprints", "Documentação", "Rastreabilidade"],
    example: "Planejei sprints na Vulture e acompanhei a relação entre User Stories, tarefas no Jira e commits." },
];

const softSkills = [
  { name: "Liderança", evidence: "Conduzi o planejamento e acompanhei as entregas das sprints da Vulture." },
  { name: "Comunicação", evidence: "Facilitei a comunicação sobre dependências e impedimentos entre os integrantes da equipe." },
  { name: "Organização", evidence: "Mantive o backlog no Jira e organizei a documentação no Confluence." },
  { name: "Gestão de prioridades", evidence: "Usei o backlog e as dependências técnicas para orientar decisões de planejamento." },
  { name: "Resolução de problemas", evidence: "Acompanhei impedimentos e apoiei a equipe nas etapas de integração e QA." },
  { name: "Trabalho em equipe", evidence: "Acompanhei o trabalho dos desenvolvedores e organizei o fluxo de revisão de Pull Requests." },
  { name: "Adaptabilidade", evidence: "Conciliei a facilitação do Scrum com o apoio técnico a integração, monitoramento e deploy." },
  { name: "Gestão de conflitos", evidence: "Facilitei conversas sobre prioridades e dependências durante as sprints." },
];

const activities = [
  { subject: "Desenvolvimento Mobile", title: "Gestor Diário", description: "Aplicativo Android para gerenciar tarefas em React Native. Inclui criação de tarefas por voz e leitura de QR Code estruturado, com revisão dos dados antes de salvar.", link: "https://github.com/AlineRaquelC/gestor-diario" },
  { subject: "IoT", title: "Exercícios com Arduino", description: "Montagem e programação de semáforos, incluindo acionamento por botão para pedestres." },
  { subject: "UX/IHC", title: "Pesquisa, prototipação e avaliação", description: "Matriz CSD, arquitetura da informação, User Flow, wireframes, protótipo interativo e avaliação pelas heurísticas de Nielsen." },
  { subject: "Laboratório Web", title: "GraphQL", description: "Estudo e apresentação sobre GraphQL." },
];

const projects = [
  {
    period: "1º semestre",
    name: "DevsAcademy - Scrum",
    description:
      "Projeto do 1º semestre desenvolvido para ensinar metodologia Scrum por meio de um portal com conteúdos, autenticação, questões e emissão de certificado.",
    problem:
      "Criar uma experiência de aprendizagem clara para usuários que precisam entender os conceitos de Scrum de forma guiada.",
    solution:
      "Desenvolvimento de um portal com navegação por tópicos, cadastro, login, questões de verdadeiro ou falso e certificado de conclusão.",
    technologies: ["HTML", "CSS", "JavaScript", "PostgreSQL", "Scrum"],
    challenges:
      "Organizar os requisitos funcionais e não funcionais, estruturar o conteúdo do curso e aplicar metodologia ágil durante o desenvolvimento.",
    results:
      "Produto acadêmico voltado ao aprendizado de Scrum, com fluxo de avaliação e certificação para o usuário aprovado.",
    link: "https://github.com/DevsScrumAcademy/1-DSM---DevsAcademy",
  },
  {
    period: "2º semestre",
    name: "BD Limnológico - ErrorSquad",
    description:
      "Sistema web do 2º semestre para consulta, organização e visualização de dados limnológicos do INPE.",
    problem:
      "Os dados limnológicos estavam desorganizados, poluídos e difíceis de consultar e visualizar graficamente.",
    solution:
      "Criação de uma plataforma para filtrar dados, visualizar tabelas, selecionar parâmetros e gerar gráficos para apoiar a análise.",
    technologies: ["React", "Backend", "Banco de Dados", "ABP", "Visualização de Dados"],
    challenges:
      "Transformar dados complexos em consultas legíveis, criar filtros úteis e integrar interface, backend e banco de dados.",
    results:
      "Projeto concluído em sprints, com foco em organização de informações, usabilidade e disseminação dos dados limnológicos.",
    link: "https://github.com/ErrorSquad-ABP/ABP2-BDLimnologico",
  },
  {
    period: "3º semestre",
    name: "Chronos - Apontamento de Horas",
    description:
      "API do 3º semestre para controle centralizado de apontamento de horas, projetos, clientes, recursos e relatórios.",
    problem:
      "Substituir registros dispersos em planilhas, mensagens e anotações, dando mais visibilidade ao esforço e aos custos dos projetos.",
    solution:
      "Plataforma para registrar horas por projeto, item e atividade, além de apoiar gestores e financeiro com dashboards e relatórios.",
    technologies: ["Java", "Spring Boot", "React", "Docker", "API REST"],
    hardSkillsExperience:
      "Neste projeto apliquei hard skills ligadas a backend e integração de sistemas: modelagem de API REST, organização de entidades, uso de Java e Spring Boot, versionamento com Git/GitHub, entendimento de Docker e leitura de requisitos para transformar regras de negócio em funcionalidades.",
    softSkillsExperience:
      "Também desenvolvi soft skills durante o trabalho em equipe. Precisei me adaptar à dinâmica do grupo, comunicar dúvidas e decisões, organizar o tempo de trabalho e cumprir os combinados do projeto.",
    challenges:
      "Modelar permissões, estruturar tarefas por hierarquia, garantir responsividade e manter rastreabilidade das alterações.",
    results:
      "Sistema em desenvolvimento com foco em produtividade, transparência, relatórios e controle operacional de equipes.",
    link: "https://github.com/Team-Chronos/API-DSM-3SEMESTRE-2026",
  },
];

const certificates = [
  {
    title: "CPSA-F - Certified Professional for Software Architecture Foundation",
    institution: "iSAQB",
    year: "2026",
    note: "Estudos em fundamentos de arquitetura de software, documentação, qualidade e comunicação técnica. Prova originalmente agendada para 22 de junho de 2026.",
  },

];

const events = [
  "Semanas de tecnologia e atividades promovidas pela FATEC",
  "Workshops, palestras e estudos complementares em desenvolvimento web",
  "Projetos acadêmicos em equipe com práticas próximas ao mercado",
];

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
    </header>
  );
}

const vultureDetails = [
  { title: "Contexto e problema", description: "O acompanhamento de lavouras como soja e cana-de-açúcar depende de medições frequentes. O desafio do projeto integrador foi organizar leituras de estações e sensores para que pudessem ser consultadas ao longo do tempo." },
  { title: "Objetivo da solução", description: "Centralizar o cadastro de estações, sensores e usuários, o monitoramento e o histórico das medições, com alertas, relatórios e visualização de dados no portal AgroClima 360." },
  { title: "Arquitetura e tecnologias", description: "O portal React integra-se a uma API REST em Node.js e Fastify, organizada como monólito modular. Na telemetria, processos Python recebem dados via MQTT, usam Redis para o fluxo de leituras e persistem as séries temporais em PostgreSQL. A infraestrutura usa Docker Compose, com pipelines de CI e configuração de deploy em repositórios da equipe." },
  { title: "Minha função na equipe", description: "Como Scrum Master, planejei e acompanhei sprints, organizei o backlog e as User Stories, gerenciei tarefas no Jira e organizei a documentação no Confluence. Acompanhei atividades, impedimentos, dependências e entregas. Em DevOps, organizei o fluxo de branches e Pull Requests e apoiei integração, QA, monitoramento e deploy." },
  { title: "Hard skills aplicadas", description: "Rastreabilidade entre requisitos, tarefas e commits, documentação técnica, Git e GitHub, acompanhamento de testes e leitura da arquitetura para entender a integração entre serviços." },
  { title: "Soft skills desenvolvidas", description: "Liderança no planejamento das sprints, comunicação para alinhar a equipe, organização do trabalho e tomada de decisões sobre prioridades e dependências." },
  { title: "Desafios enfrentados", description: "Acompanhar integrações entre a estação, os serviços e o portal e manter a rastreabilidade das alterações enquanto a equipe trabalhava em diferentes repositórios." },
  { title: "Resultados e aprendizados", description: "A equipe documentou o fluxo de telemetria e o uso do portal para monitoramento, alertas e relatórios. Minha atuação consolidou a prática de conectar requisitos, tarefas e evidências de entrega e de usar o entendimento da arquitetura para apoiar o planejamento." },
];

function VultureProject() {
  return (
    <article className="project-card project-featured" aria-labelledby="vulture-title">
      <div className="project-card-header">
        <div>
          <span className="kicker">4º semestre · 2026</span>
          <h3 id="vulture-title">Vulture — Sistema de Monitoramento Meteorológico</h3>
        </div>
        <a className="secondary-button" href="https://github.com/Vulture-API/API-DSM-4SEMESTRE-2026" target="_blank" rel="noreferrer">
          Repositório oficial
        </a>
      </div>
      <p>Projeto integrador em equipe para acompanhar estações meteorológicas e apoiar o monitoramento de lavouras. Atuei como Scrum Master, com apoio em DevOps e organização técnica.</p>
      <div className="project-tags">
        {["React", "Fastify", "PostgreSQL", "Redis", "MQTT", "Docker Compose"].map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>
      <details className="project-details">
        <summary>Detalhes da Vulture e da minha atuação</summary>
        <dl>
          {vultureDetails.map(({ title, description }) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </details>
    </article>
  );
}

function Portfolio() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <nav className="topbar" aria-label="Navegação principal">
        <a className="brand" href="#inicio">
          Aline Raquel
        </a>
        <div className="nav-links">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </nav>

      <main id="conteudo" tabIndex={-1}>
        <section className="hero-section" id="inicio">
          <div className="hero-copy">
            <span className="kicker">Portfólio acadêmico digital</span>
            <h1>Aline Raquel Camargo de Oliveira</h1>
            <p className="hero-role">
              Estudante do 4º semestre de Desenvolvimento de Software Multiplataforma na FATEC, com foco em desenvolvimento de software e integração de sistemas.
            </p>
            <p>
              Nos projetos integradores, desenvolvi conhecimentos em arquitetura, metodologias ágeis, gestão técnica de projetos e práticas DevOps.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href="#projetos">
                Ver projetos
              </a>
              <a className="secondary-button" href="https://github.com/AlineRaquelC" target="_blank" rel="noreferrer">
                GitHub
              </a>
            </div>
          </div>

          <div className="hero-card" aria-label="Resumo do perfil de Aline">
            <img src={heroImage} alt="" />
            <div>
              <strong>Perfil</strong>
              <span>Desenvolvimento de software</span>
            </div>
            <div>
              <strong>Curso</strong>
              <span>DSM · 4º semestre de 2026</span>
            </div>
            <div>
              <strong>Interesses</strong>
              <span>Arquitetura, integração e DevOps</span>
            </div>
          </div>
        </section>

        <section className="content-section" id="sobre">
          <SectionHeader
            eyebrow="Sobre mim"
            title="Trajetória em construção, com foco em tecnologia aplicada"
          />
          <div className="about-grid">
            <article>
              <h3>Apresentação pessoal</h3>
              <p>
                Sou Aline Raquel Camargo de Oliveira, estudante de Desenvolvimento de Software
                Multiplataforma na FATEC. Tenho interesse em desenvolvimento
                backend, integração de sistemas, segurança de APIs e construção de
                interfaces modernas para apresentar soluções de forma acessível.
              </p>
            </article>
            <article>
              <h3>Objetivo profissional</h3>
              <p>
                Busco atuar como desenvolvedora, consolidando conhecimentos em
                Java, Spring Boot, bancos de dados e tecnologias web. Meu foco é
                criar projetos funcionais, bem documentados e com impacto real no
                aprendizado e na prática profissional.
              </p>
            </article>
          </div>
        </section>

        <section className="content-section split-section" id="curriculo">
          <div>
            <SectionHeader
              eyebrow="Currículo"
              title="Formação, cursos e competências"
            />
          </div>
          <div className="timeline">
            <article>
              <span>Formação atual</span>
              <h3>Desenvolvimento de Software Multiplataforma</h3>
              <p>FATEC · 4º semestre de 2026. Trajetória em quatro projetos integradores, do portal de ensino de Scrum ao monitoramento meteorológico.</p>
            </article>
            <article>
              <span>Experiência acadêmica</span>
              <h3>Scrum Master e apoio DevOps na Vulture</h3>
              <p>Planejamento de sprints, gestão de backlog, documentação, rastreabilidade e apoio à integração e à entrega do sistema.</p>
            </article>
            <article>
              <span>Área de interesse</span>
              <h3>Backend e integração de sistemas</h3>
              <p>APIs REST, autenticação, microsserviços, segurança, bancos de dados e interfaces para consumo de dados.</p>
            </article>
          </div>
        </section>

        <section className="content-section" id="habilidades">
          <SectionHeader
            eyebrow="Habilidades"
            title="Competências técnicas e comportamentais"
          />
          <div className="skills-layout">
            <div className="skill-panel">
              <h3>Hard skills</h3>
              <div className="skill-categories">
                {techSkills.map(({ name, skills, example }) => (
                  <details key={name}>
                    <summary>{name}</summary>
                    <p>{example}</p>
                    <div className="skill-tags">
                      {skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </details>
                ))}
              </div>
            </div>
            <div className="skill-panel">
              <h3>Soft skills</h3>
              <div className="soft-skill-list">
                {softSkills.map((skill) => (
                  <article key={skill.name}>
                    <strong>{skill.name}</strong>
                    <p>{skill.evidence}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="content-section" id="projetos">
          <SectionHeader
            eyebrow="Projetos"
            title="Principais projetos acadêmicos"
          />
          <VultureProject />
          <h3 className="history-title">Semestres anteriores</h3>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <span className="kicker">{project.period}</span>
                <div className="project-card-header">
                  <h3>{project.name}</h3>
                  <a href={project.link} target="_blank" rel="noreferrer" aria-label={`Abrir repositório de ${project.name}`}>
                    Repositório
                  </a>
                </div>
                <p>{project.description}</p>
                <details className="project-details">
                  <summary>Detalhes de {project.name}</summary>
                  <dl>
                    <div>
                      <dt>Problema</dt>
                      <dd>{project.problem}</dd>
                    </div>
                    <div>
                      <dt>Solução</dt>
                      <dd>{project.solution}</dd>
                    </div>
                    <div>
                      <dt>Desafios técnicos</dt>
                      <dd>{project.challenges}</dd>
                    </div>
                    <div>
                      <dt>Resultados</dt>
                      <dd>{project.results}</dd>
                    </div>
                  </dl>
                  <div className="project-tags">
                    {project.technologies.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                  {"hardSkillsExperience" in project && "softSkillsExperience" in project ? (
                    <div className="project-experience">
                      <article>
                        <strong>Hard skills aplicadas</strong>
                        <p>{project.hardSkillsExperience}</p>
                      </article>
                      <article>
                        <strong>Soft skills desenvolvidas</strong>
                        <p>{project.softSkillsExperience}</p>
                      </article>
                    </div>
                  ) : null}
                </details>
              </article>
            ))}
          </div>
        </section>

        <section className="content-section academic-section" id="academicos">
          <SectionHeader eyebrow="4º semestre · 2026" title="Atividades de disciplinas" />
          <div className="about-grid">
            {activities.map(({ subject, title, description, link }) => (
              <article className="activity-card" key={title}>
                <span className="kicker">{subject}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                {link && <a href={link} target="_blank" rel="noreferrer">Repositório do Gestor Diário</a>}
              </article>
            ))}
          </div>
        </section>

        <section className="content-section two-columns">
          <div id="certificados">
            <SectionHeader eyebrow="Certificados" title="Cursos e certificações" />
            <div className="compact-list">
              {certificates.map((certificate) => (
                <article key={certificate.title}>
                  <span>{certificate.year}</span>
                  <h3>{certificate.title}</h3>
                  <p>{certificate.institution}</p>
                  <small>{certificate.note}</small>
                </article>
              ))}
            </div>
          </div>

          <div id="eventos">
            <SectionHeader eyebrow="Eventos" title="Atividades extracurriculares" />
            <ul className="event-list">
              {events.map((event) => (
                <li key={event}>{event}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact-section" id="contato">
          <SectionHeader
            eyebrow="Contato"
            title="Vamos conversar?"
          />
          <div className="contact-links">
            <a href="https://github.com/AlineRaquelC" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/aline-oliveira-60ab6265/" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </div>
        </section>

      </main>
      <footer>
        <span>Portfólio acadêmico digital - Aline Raquel Camargo de Oliveira - FATEC DSM 2026</span>
      </footer>
    </>
  );
}

export default Portfolio;
