type Project = {
  category: string
  title: string
  description: string
  github?: string
  demo?: string
  demoLabel?: string
  tags: string[]
  featured?: boolean
}

const projects: Project[] = [
  {
    category: 'GOVERNANÇA 4.0 · QUALIDADE INDUSTRIAL',
    title: 'Governança da Qualidade 4.0',
    description: 'Base técnico-executiva para qualidade preditiva, governança de processos e transformação industrial. Integra controles de integridade, rastreabilidade, análise estática e automação de verificações.',
    github: 'https://github.com/Rafael-TOZATO/governanca-qualidade-4.0',
    tags: ['QA / ISO 9001', 'Governança 4.0', 'Quality Gates', 'Indústria 4.0'],
    featured: true,
  },
  {
    category: 'IA · ENGENHARIA DE SOFTWARE',
    title: 'Tozato AI Core',
    description: 'Hub integrado de engenharia de software, validações técnicas, métricas de qualidade e assistente de IA. Arquitetura híbrida com Next.js, TypeScript, implantação Edge e inferência local via Ollama.',
    github: 'https://github.com/Rafael-TOZATO/tozato-ai-core',
    demo: 'https://tozato-ai-core.vercel.app/',
    tags: ['Next.js', 'TypeScript', 'Ollama', 'Privacy-first'],
    featured: true,
  },
  {
    category: 'INTELIGÊNCIA COMERCIAL · DADOS',
    title: 'Atlas Sales Intelligence',
    description: 'Frente de inteligência comercial orientada a dados, organização de informações e apoio analítico à tomada de decisão. Apresentada como iniciativa do ecossistema profissional Agensi.io.',
    demo: 'https://www.agensi.io/creators/rafael-ornelas-tozato',
    demoLabel: 'Perfil do criador',
    tags: ['Sales Intelligence', 'Dados', 'IA aplicada', 'Agensi.io'],
    featured: true,
  },
  {
    category: 'AUTOMAÇÃO · AGENTES & WORKFLOWS',
    title: 'Skills & Automações Agensi.io',
    description: 'Frente de criação e organização de skills e automações para agentes e fluxos de trabalho, integrada ao perfil profissional no ecossistema Agensi.io.',
    demo: 'https://www.agensi.io/creators/rafael-ornelas-tozato',
    demoLabel: 'Perfil Agensi.io',
    tags: ['Skills', 'Automações', 'Agentes', 'Agensi.io'],
  },
  {
    category: 'BUSINESS INTELLIGENCE · DASHBOARDS',
    title: 'Aurora BI',
    description: 'Projeto de Business Intelligence com foco em exploração analítica e comunicação visual de indicadores. Integra a frente de dashboards web e análise orientada a dados.',
    github: 'https://github.com/Rafael-TOZATO/aurora-bi-dio',
    demo: 'https://aurora-bi-dio.lovable.app',
    tags: ['BI', 'Dashboards', 'Indicadores', 'Analytics'],
    featured: true,
  },
  {
    category: 'ENGENHARIA DE DADOS · STREAMING',
    title: 'Pipeline de Pagamentos',
    description: 'Fluxo de dados em tempo real: PostgreSQL/Neon, captura de mudanças com Debezium, tópicos Avro e processamento com Flink SQL para enriquecimento e análise de fraude. Inclui Quality Gate e controles de segurança do repositório.',
    github: 'https://github.com/Rafael-TOZATO/pipeline-pagamentos',
    tags: ['CDC', 'Debezium', 'Kafka', 'Flink SQL'],
  },
  {
    category: 'AUTOMAÇÃO · PROCESSOS',
    title: 'Cobranças Inteligentes',
    description: 'Workflow n8n que consulta faturas no Google Sheets, aplica regras de elegibilidade, prepara mensagens HTML, envia pelo Gmail e registra o processamento. Documenta controles de idempotência e homologação.',
    github: 'https://github.com/Rafael-TOZATO/n8n-cobrancas-inteligentes',
    tags: ['n8n', 'Google Sheets', 'Gmail', 'Automação'],
  },
  {
    category: 'BUSINESS INTELLIGENCE · FINANÇAS',
    title: 'Dashboard Analítico Financeiro',
    description: 'Painel executivo interativo para leitura de indicadores financeiros e apoio ao acompanhamento gerencial.',
    github: 'https://github.com/Rafael-TOZATO/dashboard-analitico-financeiro-dio',
    tags: ['Power BI', 'Indicadores', 'Finanças'],
  },
  {
    category: 'BUSINESS INTELLIGENCE · VENDAS',
    title: 'Análise de Vendas & Financials',
    description: 'Relatório gerencial com navegação interativa, indicadores financeiros e exploração de desempenho comercial.',
    github: 'https://github.com/Rafael-TOZATO/analise-de-vendas-financials-power-bi',
    tags: ['Power BI', 'DAX', 'Vendas'],
  },
  {
    category: 'MODELAGEM · DADOS',
    title: 'Financial Sample · Star Schema',
    description: 'Modelagem dimensional com Star Schema, transformação de dados em Power Query e calendário analítico com DAX.',
    github: 'https://github.com/Rafael-TOZATO/projeto-financial-sample-powerbi',
    tags: ['Star Schema', 'Power Query', 'DAX'],
  },
  {
    category: 'IA APLICADA · PRODUTIVIDADE',
    title: 'ATS Resume Generator',
    description: 'Aplicação web de análise de currículos e apoio à otimização de conteúdo para sistemas de triagem ATS.',
    github: 'https://github.com/Rafael-TOZATO/ats-resume-generator-dio',
    tags: ['IA', 'ATS', 'Aplicação Web'],
  },
  {
    category: 'ENGENHARIA DE SOFTWARE · JAVA',
    title: 'Design Patterns · Java & Spring',
    description: 'Laboratórios de padrões GoF e aplicação de conceitos de projeto com Java, Spring Framework e Spring Boot.',
    github: 'https://github.com/Rafael-TOZATO/lab-padroes-projeto-java-spring',
    tags: ['Java', 'Spring', 'Padrões GoF'],
  },
  {
    category: 'DADOS · GRAFOS',
    title: 'Recomendação com Neo4j',
    description: 'Sistema de recomendação baseado em modelagem de relacionamentos em grafos e consultas Cypher.',
    github: 'https://github.com/Rafael-TOZATO/recomendacao-musicas-neo4j',
    tags: ['Neo4j', 'Cypher', 'Grafos'],
  },
  {
    category: 'GEODADOS · APLICAÇÕES WEB',
    title: 'Geo Explorer',
    description: 'Aplicação web para exploração geográfica e apresentação de informações espaciais.',
    github: 'https://github.com/Rafael-TOZATO/geo-explorer',
    tags: ['Web', 'Geodados', 'Exploração'],
  },
]

const cybersecurityProjects: Project[] = [
  {
    category: 'AGENTES DE IA · APPSEC · DIO',
    title: 'DIO Agent',
    description: 'Agente de inteligência artificial para apoio aos estudos, com foco em segurança de aplicações, análise de vulnerabilidades e aprendizagem orientada por práticas de segurança defensiva.',
    github: 'https://github.com/Rafael-TOZATO/dio-agent',
    tags: ['Agentes de IA', 'AppSec', 'MITRE ATT&CK', 'Python'],
    featured: true,
  },
  {
    category: 'BLUE TEAM · ANÁLISE DE MALWARE',
    title: 'Laboratório Python · Ransomware e Keylogger',
    description: 'Laboratório educacional em ambiente isolado para estudar o comportamento de ameaças, criptografia e captura de eventos, com ênfase em análise, detecção e medidas de mitigação defensiva.',
    github: 'https://github.com/Rafael-TOZATO/lab-malware-python-ransomware-keylogger-dio',
    tags: ['Python', 'Blue Team', 'Análise de Malware', 'Fernet'],
  },
  {
    category: 'SEGURANÇA DE ACESSO · KALI LINUX',
    title: 'Laboratório Medusa · Kali Linux',
    description: 'Laboratório controlado de avaliação da resistência de autenticação em serviços, com validação de acesso e documentação de controles de mitigação e defesa.',
    github: 'https://github.com/Rafael-TOZATO/lab-brute-force-medusa-kali-dio',
    tags: ['Kali Linux', 'Medusa', 'Autenticação', 'Mitigação'],
  },
]

const quickLinks = [
  { label: 'Currículo executivo', href: 'https://github.com/Rafael-TOZATO/curriculo-profissional/blob/main/Curriculo_Rafael_Ornelas_Tozato_Executivo.pdf', kind: 'primary' },
  { label: 'Tozato AI Core', href: 'https://tozato-ai-core.vercel.app/', kind: 'primary' },
  { label: 'GitHub', href: 'https://github.com/Rafael-TOZATO', kind: 'secondary' },
]

const channels = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/rafaeltozato81' },
  { label: 'Agensi.io', href: 'https://www.agensi.io/creators/rafael-ornelas-tozato' },
  { label: 'Medium', href: 'https://medium.com/@ornelas.tozato' },
  { label: 'DEV Community', href: 'https://dev.to/rafaeltozato' },
  { label: 'Microsoft Learn', href: 'https://learn.microsoft.com/pt-br/users/rafaelornelastozato-2209' },
  { label: 'E-mail', href: 'mailto:ornelas.tozato@gmail.com' },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className={`project-card${project.featured ? ' project-card-featured' : ''}`}>
      <div className="project-banner" aria-hidden="true">
        <span>{project.category}</span>
        <span className="project-mark">RT / 4.0</span>
      </div>
      <div className="project-card-content">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-actions">
          {project.github && <a href={project.github} target="_blank" rel="noreferrer">Repositório <span aria-hidden="true">↗</span></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">{project.demoLabel ?? 'Acessar projeto'} <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </article>
  )
}

export default function Page() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ir para o início">
          <strong>RT</strong><span>RAFAEL TOZATO / HUB PROFISSIONAL</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href="#perfil">Perfil</a>
          <a href="#projetos">Projetos</a>
          <a href="#ciberseguranca">Cibersegurança</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-orbit" aria-hidden="true"><span /><span /><span /></div>
        <p className="eyebrow">HUB DE PROJETOS · QUALIDADE & ENGENHARIA 4.0</p>
        <h1>Da qualidade<br />à <em>inteligência.</em></h1>
        <p className="hero-copy">Rafael Ornelas Tozato. Experiência em Qualidade Industrial e P&amp;D aplicada à evolução para Garantia da Qualidade, Governança 4.0, Engenharia de Software, Dados e Inteligência Artificial.</p>
        <div className="hero-actions" aria-label="Acessos rápidos">
          {quickLinks.map((link) => (
            <a key={link.label} className={`quick-link quick-link-${link.kind}`} href={link.href} target="_blank" rel="noreferrer">
              {link.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
        <p className="availability"><span className="status-dot" /> QUALIDADE INDUSTRIAL · SOFTWARE · DADOS · IA APLICADA</p>
      </section>

      <section id="perfil" className="profile-section">
        <p className="eyebrow">PERFIL PROFISSIONAL</p>
        <h2>Experiência industrial.<br /><em>Visão digital.</em></h2>
        <p>Atuação construída em Controle de Qualidade e Pesquisa &amp; Desenvolvimento, direcionada à estruturação de sistemas de gestão, governança de processos e uso de tecnologia para elevar rastreabilidade, consistência e capacidade analítica.</p>
        <div className="profile-pillars">
          <div><span>01 / QUALIDADE</span><strong>Garantia da Qualidade</strong><small>Processos, conformidade, análise crítica e melhoria contínua.</small></div>
          <div><span>02 / GOVERNANÇA</span><strong>Governança 4.0</strong><small>Rastreabilidade, integridade, controles e gestão baseada em evidências.</small></div>
          <div><span>03 / TECNOLOGIA</span><strong>Engenharia, Dados &amp; IA</strong><small>Automação, aplicações web, BI e inteligência artificial aplicada.</small></div>
        </div>
        <a className="text-link" href="https://github.com/Rafael-TOZATO/curriculo-profissional" target="_blank" rel="noreferrer">Acessar currículo e trajetória profissional ↗</a>
      </section>

      <section id="projetos" className="projects-section">
        <div className="section-heading">
          <div><p className="eyebrow">ECOSSISTEMA DE PROJETOS</p><h2>Projetos em foco</h2></div>
          <span>Curadoria técnica / 2026</span>
        </div>
        <p className="section-intro">Projetos selecionados por relevância técnica e aderência às frentes de qualidade, governança, desenvolvimento, automação, dados e IA.</p>
        <div className="project-grid featured-grid">{projects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </section>

      <section id="ciberseguranca" className="projects-section">
        <div className="section-heading">
          <div><p className="eyebrow">SEGURANÇA · AGENTES · LABORATÓRIOS</p><h2>Cibersegurança e Agentes</h2></div>
          <span>Laboratórios técnicos / 2026</span>
        </div>
        <p className="section-intro">Agentes de IA e laboratórios educacionais de segurança cibernética, com ênfase em análise de vulnerabilidades, práticas controladas e estratégias defensivas.</p>
        <div className="project-grid featured-grid">{cybersecurityProjects.map((project) => <ProjectCard key={project.title} project={project} />)}</div>
      </section>

      <footer id="contato" className="site-footer">
        <div className="footer-intro"><p className="eyebrow">CONTATOS E PERFIS</p><h2>Conexões profissionais</h2></div>
        <nav className="footer-links" aria-label="Canais oficiais">
          {channels.map((channel) => <a key={channel.label} href={channel.href} target={channel.href.startsWith('mailto:') ? undefined : '_blank'} rel={channel.href.startsWith('mailto:') ? undefined : 'noreferrer'}>{channel.label}<span aria-hidden="true">↗</span></a>)}
        </nav>
        <p className="copyright">© 2026 Rafael Ornelas Tozato · Qualidade Industrial, Governança 4.0, Engenharia de Software, Dados e IA.</p>
      </footer>
    </main>
  )
}
