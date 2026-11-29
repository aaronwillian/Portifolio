import type { Project } from "@/types";

const projectsPt: Project[] = [
  {
    slug: "dermatonora-data-warehouse",
    title: "DermatoNora — Data Warehouse Dermatológico",
    shortDescription:
      "Data Warehouse com OLAP e Star Schema para cruzamento de informações dermatológicas, com pipeline ETL, API REST e agente de IA.",
    fullDescription:
      "Sistema completo de Data Warehouse para cruzar informações sobre doenças de pele, sintomas, tratamentos e descrições. Utiliza modelagem Star Schema com PostgreSQL, pipeline ETL em Python, API REST com FastAPI e interface web para pesquisa informativa. Inclui agente de IA para geração de explicações acessíveis a partir dos dados do banco.",
    problem:
      "Ausência de uma ferramenta informativa integrada que permitisse cruzar sintomas dermatológicos com possíveis doenças, tratamentos e regiões do corpo afetadas, de forma estruturada e analítica.",
    participation:
      "Desenvolvedor principal e autor do TCC. Responsável pela arquitetura do Data Warehouse, modelagem Star Schema, implementação do pipeline ETL, desenvolvimento da API REST, integração com agente de IA e construção da interface web.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pandas",
      "Alembic",
      "OpenAI API",
      "Jinja2",
      "Pydantic",
    ],
    technicalDecisions: [
      "Modelagem Star Schema para otimizar consultas OLAP e análises multidimensionais.",
      "FastAPI como framework web pela performance, tipagem automática e documentação Swagger integrada.",
      "SQLAlchemy como ORM para abstração do banco e prevenção de SQL Injection.",
      "Pipeline ETL modular (extract → transform → load) para facilitar manutenção e extensão dos dados.",
      "Validação de entrada via Pydantic para garantir integridade dos dados na API.",
      "Agente de IA configurado para trabalhar exclusivamente com dados do PostgreSQL, sem inventar informações.",
    ],
    challenges: [
      "Garantir que o agente de IA não invente doenças, sintomas ou tratamentos — restringindo-o aos dados do DW.",
      "Modelar o Star Schema de forma que permitisse consultas OLAP eficientes para cruzamentos complexos.",
      "Construir um pipeline ETL robusto para processar e carregar dados de múltiplas fontes (CSV/JSON).",
      "Balancear a acessibilidade da interface com a responsabilidade ética de não fornecer diagnósticos médicos.",
    ],
    results: [
      "Sistema funcional com API REST documentada automaticamente via Swagger.",
      "Consultas OLAP para análises como sintomas mais frequentes por doença e tratamentos por gravidade.",
      "Interface web responsiva com pesquisa por sintomas, filtro por região do corpo e score de relevância.",
      "Aprovação como Trabalho de Conclusão de Curso.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Arquitetura",
        description: "Star Schema + ETL + OLAP",
      },
      {
        label: "API",
        description: "REST com documentação Swagger automática",
      },
      {
        label: "Segurança",
        description: "ORM anti-injection + validação Pydantic",
      },
    ],
    featured: true,
  },
  {
    slug: "sistema-automacao-web-scraping",
    title: "Sistema de Automação de Coleta de Dados Web",
    shortDescription:
      "Solução em Python para web scraping automatizado de múltiplas fontes.",
    fullDescription:
      "Desenvolvimento de scripts e sistemas em Python focados em web scraping para extrair, manipular e estruturar dados web de forma eficiente, reduzindo esforço manual.",
    problem:
      "Processo manual de coleta e cadastro de dados que demandava muito tempo e estava suscetível a erros humanos.",
    participation:
      "Desenvolvedor principal responsável pela criação e manutenção dos scripts de extração e estruturação.",
    technologies: [
      "Python",
      "Web Scraping",
      "Automação de Rotinas",
    ],
    technicalDecisions: [
      "Uso de bibliotecas consolidadas no ecossistema Python para extração de dados.",
      "Implementação de rotinas escaláveis e otimizadas.",
    ],
    challenges: [
      "Lidar com estruturas dinâmicas de diferentes páginas web.",
      "Garantir a integridade dos dados durante a estruturação.",
    ],
    results: [
      "Redução significativa do esforço manual de coleta.",
      "Aumento na produtividade e confiabilidade dos dados obtidos.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Automação",
        description: "Redução de esforço manual",
      },
      {
        label: "Desempenho",
        description: "Extração ágil e estruturada",
      },
    ],
    featured: true,
  },
  {
    slug: "aplicacoes-embarcadas-arduino",
    title: "Aplicações Embarcadas com Arduino",
    shortDescription:
      "Projetos educacionais de hardware integrados a software.",
    fullDescription:
      "Desenvolvimento e mentoria técnica na criação de sistemas embarcados utilizando Arduino, focados no ambiente acadêmico e no ensino de lógica de programação.",
    problem:
      "Dificuldade de engajamento prático de alunos nos conceitos de integração entre hardware e software.",
    participation:
      "Líder técnico no design, implementação e ensino dos projetos para alunos.",
    technologies: [
      "Arduino",
      "C/C++",
      "Eletrônica Básica",
    ],
    technicalDecisions: [
      "Uso da plataforma Arduino pela sua curva de aprendizado e vasto ecossistema educacional.",
    ],
    challenges: [
      "Traduzir conceitos complexos para níveis adequados de aprendizado.",
      "Garantir o funcionamento seguro e didático dos componentes eletrônicos.",
    ],
    results: [
      "Engajamento contínuo dos alunos no desenvolvimento prático.",
      "Prototipação de hardware integrada com sucesso.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Hardware",
        description: "Prototipação ágil",
      },
      {
        label: "Ensino",
        description: "Adequação pedagógica",
      },
    ],
    featured: true,
  },
  {
    slug: "automacao-processos-operacionais",
    title: "Scripts de Automação de Processos",
    shortDescription:
      "Automação de fluxos de preenchimento, cadastro e comunicação.",
    fullDescription:
      "Desenvolvimento de soluções sistêmicas para automatizar o preenchimento de cadastros e o envio em escala de comunicação com clientes, através de integrações e scripts estruturados.",
    problem:
      "Gargalos em fluxos operacionais internos devido à repetição exaustiva de tarefas de cadastro e comunicação manual.",
    participation:
      "Responsável pela arquitetura e desenvolvimento das rotinas de comunicação e cadastro.",
    technologies: [
      "Python",
      "Integração de Sistemas",
      "SQLite",
    ],
    technicalDecisions: [
      "Abordagem programática para estruturar o envio em escala.",
      "Criação de bases de dados locais e leves para gerenciar o estado da comunicação.",
    ],
    challenges: [
      "Manter o controle e a rastreabilidade das interações automatizadas.",
    ],
    results: [
      "Otimização extrema do tempo da equipe operacional.",
      "Padronização da comunicação com clientes.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Eficiência",
        description: "Aumento da produtividade operacional",
      },
      {
        label: "Escalabilidade",
        description: "Comunicação em massa estruturada",
      },
    ],
    featured: false,
  },
  {
    slug: "plataforma-protocolos-saude",
    title: "Plataforma de Protocolos de Saúde",
    shortDescription:
      "Sistema completo de avaliação metabólica e geração de protocolos de suplementação personalizados.",
    fullDescription:
      "Sistema de avaliação metabólica com formulário multi-etapas para coleta de dados de saúde. Gera protocolos de suplementação personalizados baseados em algoritmos e permite o download em PDF. Conta também com um painel administrativo em Kanban para gestão de leads, orçamentos e acompanhamento de compras.",
    problem:
      "Necessidade de automatizar a avaliação metabólica e a geração de protocolos de suplementação, além de gerenciar o fluxo de atendimento e conversão de leads.",
    participation:
      "Projeto de cliente, em equipe. Desenvolvi o módulo de gerenciamento de produtos e o sistema de grupos de produtos.",
    technologies: [
      "PHP",
      "SQLite",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    technicalDecisions: [
      "Arquitetura baseada em PHP puro para deploy simplificado em servidores de hospedagem compartilhada.",
      "Painel administrativo em formato Kanban para visualização clara do funil de vendas e acompanhamento de clientes.",
      "Formulário multi-etapas para reduzir a carga cognitiva do usuário durante a extensa coleta de dados de saúde.",
    ],
    challenges: [
      "Implementar um algoritmo capaz de cruzar dados de sintomas, dores e condições de saúde para gerar um protocolo de suplementação seguro e personalizado.",
      "Criar uma interface de administração fluida (Kanban) sem o uso de frameworks complexos.",
    ],
    results: [
      "Sistema funcional com geração automática de PDFs profissionais.",
      "Dashboard administrativo eficiente para gestão de leads e conversões.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Gestão",
        description: "Dashboard Kanban",
      },
      {
        label: "Automação",
        description: "Geração de PDF",
      },
    ],
    featured: true,
  },
  {
    slug: "hopecann",
    title: "HopeCann - Plataforma de Cannabis Medicinal",
    shortDescription:
      "Plataforma completa para gestão de cannabis medicinal, conectando pacientes e médicos com integração de pagamentos Pagar.me V5.",
    fullDescription:
      "Plataforma para gestão de cannabis medicinal desenvolvida para conectar pacientes a médicos, facilitando o processo de prescrição e acompanhamento. O sistema conta com painel de controle, autenticação segura com Supabase e RLS, e gateway de pagamento totalmente integrado.",
    problem:
      "Necessidade de uma plataforma segura e confiável para intermediar consultas e tratamentos com cannabis medicinal, garantindo conformidade e segurança transacional.",
    participation:
      "Fiquei 100% responsável pelo desenvolvimento e integração da API de pagamento utilizando Pagar.me V5.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "Pagar.me V5",
    ],
    technicalDecisions: [
      "Uso do Supabase (PostgreSQL + Auth + Storage) como Backend-as-a-Service, agilizando o desenvolvimento com segurança (RLS).",
      "Integração completa com a API V5 do Pagar.me para um processamento de pagamentos seguro e eficiente.",
      "Adoção de Zustand e TanStack Query para gerenciamento de estado e cache de requisições no Frontend.",
    ],
    challenges: [
      "Implementar o fluxo de transações financeiras de forma resiliente e em conformidade com as regras de negócio da plataforma.",
      "Garantir a segurança dos dados sensíveis durante todo o processo de checkout.",
    ],
    results: [
      "Integração de pagamentos concluída e funcional na plataforma.",
      "Sistema protegido com validações rigorosas (reCAPTCHA v3 e políticas RLS).",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Pagamentos",
        description: "Integração Pagar.me V5",
      },
      {
        label: "Backend",
        description: "Supabase + RLS",
      },
    ],
    featured: true,
  },
];

const projectsEn: Project[] = [
  {
    slug: "dermatonora-data-warehouse",
    title: "DermatoNora — Dermatological Data Warehouse",
    shortDescription:
      "Data Warehouse with OLAP and Star Schema for crossing dermatological information, with ETL pipeline, REST API, and an AI agent.",
    fullDescription:
      "Complete Data Warehouse system to cross information about skin diseases, symptoms, treatments, and descriptions. Uses Star Schema modeling with PostgreSQL, ETL pipeline in Python, REST API with FastAPI, and web interface for informative search. Includes an AI agent to generate accessible explanations from the database.",
    problem:
      "Absence of an integrated informative tool that allowed crossing dermatological symptoms with possible diseases, treatments, and affected body regions in a structured and analytical way.",
    participation:
      "Lead developer and author of the final thesis. Responsible for Data Warehouse architecture, Star Schema modeling, ETL pipeline implementation, REST API development, AI agent integration, and web interface construction.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Pandas",
      "Alembic",
      "OpenAI API",
      "Jinja2",
      "Pydantic",
    ],
    technicalDecisions: [
      "Star Schema modeling to optimize OLAP queries and multidimensional analysis.",
      "FastAPI as the web framework for performance, automatic typing, and built-in Swagger documentation.",
      "SQLAlchemy as ORM for database abstraction and SQL Injection prevention.",
      "Modular ETL pipeline (extract → transform → load) to facilitate maintenance and data extension.",
      "Input validation via Pydantic to ensure data integrity in the API.",
      "AI agent configured to work exclusively with PostgreSQL data, without hallucinating information.",
    ],
    challenges: [
      "Ensure the AI agent does not hallucinate diseases, symptoms, or treatments — restricting it to DW data.",
      "Model the Star Schema to allow efficient OLAP queries for complex crossings.",
      "Build a robust ETL pipeline to process and load data from multiple sources (CSV/JSON).",
      "Balance the accessibility of the interface with the ethical responsibility of not providing medical diagnoses.",
    ],
    results: [
      "Functional system with REST API automatically documented via Swagger.",
      "OLAP queries for analysis such as most frequent symptoms by disease and treatments by severity.",
      "Responsive web interface with search by symptoms, filter by body region, and relevance score.",
      "Approval as the Final Graduation Thesis.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Architecture",
        description: "Star Schema + ETL + OLAP",
      },
      {
        label: "API",
        description: "REST with automatic Swagger docs",
      },
      {
        label: "Security",
        description: "Anti-injection ORM + Pydantic validation",
      },
    ],
    featured: true,
  },
  {
    slug: "sistema-automacao-web-scraping",
    title: "Web Data Collection Automation System",
    shortDescription:
      "Python solution for automated web scraping from multiple sources.",
    fullDescription:
      "Development of Python scripts and systems focused on web scraping to extract, manipulate, and structure web data efficiently, reducing manual effort.",
    problem:
      "Manual data collection and registration process that was time-consuming and prone to human errors.",
    participation:
      "Lead developer responsible for creating and maintaining extraction and structuring scripts.",
    technologies: [
      "Python",
      "Web Scraping",
      "Routine Automation",
    ],
    technicalDecisions: [
      "Use of established libraries in the Python ecosystem for data extraction.",
      "Implementation of scalable and optimized routines.",
    ],
    challenges: [
      "Deal with dynamic structures of different web pages.",
      "Ensure data integrity during structuring.",
    ],
    results: [
      "Significant reduction in manual collection effort.",
      "Increase in productivity and reliability of the data obtained.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Automation",
        description: "Reduction of manual effort",
      },
      {
        label: "Performance",
        description: "Agile and structured extraction",
      },
    ],
    featured: true,
  },
  {
    slug: "aplicacoes-embarcadas-arduino",
    title: "Embedded Applications with Arduino",
    shortDescription:
      "Educational hardware projects integrated with software.",
    fullDescription:
      "Development and technical mentoring in the creation of embedded systems using Arduino, focused on the academic environment and teaching programming logic.",
    problem:
      "Difficulty in students' practical engagement with concepts of hardware and software integration.",
    participation:
      "Technical leader in the design, implementation, and teaching of projects for students.",
    technologies: [
      "Arduino",
      "C/C++",
      "Basic Electronics",
    ],
    technicalDecisions: [
      "Use of the Arduino platform due to its learning curve and vast educational ecosystem.",
    ],
    challenges: [
      "Translate complex concepts to appropriate learning levels.",
      "Ensure the safe and didactic operation of electronic components.",
    ],
    results: [
      "Continuous student engagement in practical development.",
      "Successfully integrated hardware prototyping.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Hardware",
        description: "Agile prototyping",
      },
      {
        label: "Teaching",
        description: "Pedagogical adequacy",
      },
    ],
    featured: true,
  },
  {
    slug: "automacao-processos-operacionais",
    title: "Operational Process Automation Scripts",
    shortDescription:
      "Automation of filling, registration, and communication workflows.",
    fullDescription:
      "Development of systemic solutions to automate the filling of registrations and the mass sending of communication with clients, through integrations and structured scripts.",
    problem:
      "Bottlenecks in internal operational workflows due to the exhausting repetition of manual registration and communication tasks.",
    participation:
      "Responsible for the architecture and development of communication and registration routines.",
    technologies: [
      "Python",
      "Systems Integration",
      "SQLite",
    ],
    technicalDecisions: [
      "Programmatic approach to structure mass sending.",
      "Creation of local and lightweight databases to manage communication state.",
    ],
    challenges: [
      "Maintain control and traceability of automated interactions.",
    ],
    results: [
      "Extreme optimization of the operational team's time.",
      "Standardization of communication with clients.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Efficiency",
        description: "Increase in operational productivity",
      },
      {
        label: "Scalability",
        description: "Structured mass communication",
      },
    ],
    featured: false,
  },
  {
    slug: "plataforma-protocolos-saude",
    title: "Health Protocol Platform",
    shortDescription:
      "Complete metabolic assessment system and generation of personalized supplementation protocols.",
    fullDescription:
      "Metabolic assessment system with a multi-step form for collecting health data. Generates personalized supplementation protocols based on algorithms and allows PDF downloading. Also features a Kanban administrative panel for lead management, quoting, and purchase tracking.",
    problem:
      "Need to automate metabolic assessment and supplementation protocol generation, in addition to managing the service flow and lead conversion.",
    participation:
      "Client project, built as a team. I developed the product management module and the product groups system.",
    technologies: [
      "PHP",
      "SQLite",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    technicalDecisions: [
      "Pure PHP-based architecture for simplified deployment on shared hosting servers.",
      "Administrative panel in Kanban format for clear visualization of the sales funnel and client tracking.",
      "Multi-step form to reduce user cognitive load during extensive health data collection.",
    ],
    challenges: [
      "Implement an algorithm capable of crossing symptom, pain, and health condition data to generate a safe and personalized supplementation protocol.",
      "Create a fluid administration interface (Kanban) without using complex frameworks.",
    ],
    results: [
      "Functional system with automatic professional PDF generation.",
      "Efficient administrative dashboard for lead and conversion management.",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Management",
        description: "Kanban Dashboard",
      },
      {
        label: "Automation",
        description: "PDF Generation",
      },
    ],
    featured: true,
  },
  {
    slug: "hopecann",
    title: "HopeCann - Medical Cannabis Platform",
    shortDescription:
      "Complete platform for medical cannabis management, connecting patients and doctors with Pagar.me V5 payments integration.",
    fullDescription:
      "Platform for medical cannabis management developed to connect patients to doctors, facilitating the prescription and follow-up process. The system has a dashboard, secure authentication with Supabase and RLS, and a fully integrated payment gateway.",
    problem:
      "Need for a safe and reliable platform to intermediate consultations and treatments with medical cannabis, ensuring compliance and transactional security.",
    participation:
      "100% responsible for the development and integration of the payment API using Pagar.me V5.",
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zustand",
      "Supabase",
      "Pagar.me V5",
    ],
    technicalDecisions: [
      "Use of Supabase (PostgreSQL + Auth + Storage) as Backend-as-a-Service, speeding up development with security (RLS).",
      "Complete integration with Pagar.me V5 API for safe and efficient payment processing.",
      "Adoption of Zustand and TanStack Query for state management and request caching in the Frontend.",
    ],
    challenges: [
      "Implement the financial transaction flow resiliently and in compliance with the platform's business rules.",
      "Ensure the security of sensitive data throughout the checkout process.",
    ],
    results: [
      "Payment integration completed and functional on the platform.",
      "System protected with rigorous validations (reCAPTCHA v3 and RLS policies).",
    ],
    repositoryUrl: null,
    demoUrl: null,
    status: "concluido",
    highlights: [
      {
        label: "Payments",
        description: "Pagar.me V5 Integration",
      },
      {
        label: "Backend",
        description: "Supabase + RLS",
      },
    ],
    featured: true,
  },
];

export const projects = {
  pt: projectsPt,
  en: projectsEn,
};
