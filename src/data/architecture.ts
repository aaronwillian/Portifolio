import type { ArchitectureItem } from "@/types";

const architectureItemsPt: ArchitectureItem[] = [
  {
    title: "APIs REST",
    description:
      "Design e implementação de APIs RESTful seguindo boas práticas, com versionamento, paginação, filtragem e documentação OpenAPI.",
    icon: "Globe",
    category: "api",
    details: [
      "Padrões de design RESTful",
      "Versionamento de API",
      "Paginação e filtragem",
      "Documentação com Swagger/OpenAPI",
    ],
  },
  {
    title: "Bancos de Dados",
    description:
      "Modelagem de dados eficiente, otimização de queries, migrações versionadas e escolha adequada entre SQL e NoSQL.",
    icon: "Database",
    category: "data",
    details: [
      "Modelagem relacional (SQLite, PostgreSQL)",
      "Otimização de queries e índices",
      "Migrações versionadas",
      "Connection pooling",
    ],
  },
  {
    title: "Automação de Processos",
    description:
      "Construção de pipelines de automação robustos para coleta, transformação e integração de dados entre sistemas.",
    icon: "ArrowRightLeft",
    category: "data",
    details: [
      "Web scraping escalável",
      "ETL e transformação de dados",
      "Integração entre sistemas",
      "Agendamento de tarefas",
    ],
  },
  {
    title: "Autenticação e Segurança",
    description:
      "Implementação de boas práticas de segurança com controle de acesso, validação de dados e proteção contra vulnerabilidades comuns.",
    icon: "Shield",
    category: "security",
    details: [
      "Controle de acesso (RBAC)",
      "Validação e sanitização de dados",
      "Proteção contra injection",
      "Boas práticas OWASP",
    ],
  },
  {
    title: "Testes e Qualidade",
    description:
      "Estratégia de testes para garantir confiabilidade do código, com foco em testes unitários e de integração.",
    icon: "FlaskConical",
    category: "quality",
    details: [
      "Testes unitários",
      "Testes de integração",
      "Cobertura de código",
      "Code review",
    ],
  },
  {
    title: "Arquitetura de Software",
    description:
      "Aplicação de padrões de projeto e princípios SOLID para construir aplicações modulares, escaláveis e de fácil manutenção.",
    icon: "Boxes",
    category: "architecture",
    details: [
      "Separação de responsabilidades",
      "Padrões de projeto (MVC, Repository)",
      "Princípios SOLID",
      "Modularização de código",
    ],
  },
];

const architectureItemsEn: ArchitectureItem[] = [
  {
    title: "REST APIs",
    description:
      "Design and implementation of RESTful APIs following best practices, with versioning, pagination, filtering, and OpenAPI documentation.",
    icon: "Globe",
    category: "api",
    details: [
      "RESTful design patterns",
      "API Versioning",
      "Pagination and filtering",
      "Documentation with Swagger/OpenAPI",
    ],
  },
  {
    title: "Databases",
    description:
      "Efficient data modeling, query optimization, versioned migrations, and proper choice between SQL and NoSQL.",
    icon: "Database",
    category: "data",
    details: [
      "Relational modeling (SQLite, PostgreSQL)",
      "Query and index optimization",
      "Versioned migrations",
      "Connection pooling",
    ],
  },
  {
    title: "Process Automation",
    description:
      "Building robust automation pipelines for data collection, transformation, and integration between systems.",
    icon: "ArrowRightLeft",
    category: "data",
    details: [
      "Scalable web scraping",
      "ETL and data transformation",
      "Systems integration",
      "Task scheduling",
    ],
  },
  {
    title: "Authentication and Security",
    description:
      "Implementation of security best practices with access control, data validation, and protection against common vulnerabilities.",
    icon: "Shield",
    category: "security",
    details: [
      "Access control (RBAC)",
      "Data validation and sanitization",
      "Protection against injection",
      "OWASP best practices",
    ],
  },
  {
    title: "Testing and Quality",
    description:
      "Testing strategy to ensure code reliability, focusing on unit and integration tests.",
    icon: "FlaskConical",
    category: "quality",
    details: [
      "Unit testing",
      "Integration testing",
      "Code coverage",
      "Code review",
    ],
  },
  {
    title: "Software Architecture",
    description:
      "Application of design patterns and SOLID principles to build modular, scalable, and maintainable applications.",
    icon: "Boxes",
    category: "architecture",
    details: [
      "Separation of concerns",
      "Design patterns (MVC, Repository)",
      "SOLID principles",
      "Code modularization",
    ],
  },
];

export const architectureItems = {
  pt: architectureItemsPt,
  en: architectureItemsEn,
};
