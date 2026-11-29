import type { PersonalInfo, AboutInfo } from "@/types";

const personalInfoPt: PersonalInfo = {
  name: "Aaron Willian",
  title: "Analista Junior TI / Desenvolvedor Python",
  subtitle: "Especialista em automação de processos, web scraping e integração de sistemas",
  bio: "Estudante de Ciência da Computação no último semestre com experiência prática em desenvolvimento de soluções de automação utilizando Python, com foco em otimização de processos e ganho de eficiência operacional. Perfil analítico, autodidata e orientado à resolução de problemas.",
  email: "aaronwillian@outlook.com.br",
  location: "Brasília, Brasil",
  availableForWork: true,
  resumeUrl: "/curriculo.pdf",
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/aaronwillian",
      icon: "Github",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/aaron-willian",
      icon: "Linkedin",
    },
    {
      name: "E-mail",
      url: "mailto:aaronwillian@outlook.com.br",
      icon: "Mail",
    },
  ],
};

const personalInfoEn: PersonalInfo = {
  name: "Aaron Willian",
  title: "Junior IT Analyst / Python Developer",
  subtitle: "Specialist in process automation, web scraping, and system integration",
  bio: "Computer Science student in the final semester with practical experience in developing automation solutions using Python, focusing on process optimization and operational efficiency. Analytical profile, self-taught, and problem-solving oriented.",
  email: "aaronwillian@outlook.com.br",
  location: "Brasilia, Brazil",
  availableForWork: true,
  resumeUrl: "/curriculo.pdf", // Should ideally have an english resume too
  socialLinks: [
    {
      name: "GitHub",
      url: "https://github.com/aaronwillian",
      icon: "Github",
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/aaron-willian",
      icon: "Linkedin",
    },
    {
      name: "E-mail",
      url: "mailto:aaronwillian@outlook.com.br",
      icon: "Mail",
    },
  ],
};

export const personalInfo = {
  pt: personalInfoPt,
  en: personalInfoEn,
};

const aboutInfoPt: AboutInfo = {
  summary: [
    "Atuo no desenvolvimento de soluções de automação utilizando Python, com foco em otimização de processos e ganho de eficiência operacional.",
    "Tenho experiência em projetos reais envolvendo coleta e tratamento de dados (web scraping), automação de fluxos operacionais e desenvolvimento de aplicações internas. Também possuo experiência com C++ e Arduino em projetos embarcados e ensino de programação.",
    "Possuo perfil analítico, autodidata e orientado à resolução de problemas, com profundo interesse em desenvolvimento backend, automação de sistemas e integração de processos."
  ],
  yearsOfExperience: 2,
  specializations: [
    "Automação de Processos",
    "Desenvolvimento Backend em Python",
    "Web Scraping e Coleta de Dados",
    "Manipulação e Estruturação de Dados",
    "Prototipação com Arduino",
    "Integração de Sistemas"
  ],
  workStyle: [
    "Orientação à resolução de problemas",
    "Perfil analítico e autodidata",
    "Comunicação clara e domínio de conceitos",
    "Facilidade em traduzir necessidades operacionais em soluções técnicas",
    "Aprendizado contínuo"
  ],
  interests: [
    "Desenvolvimento Backend",
    "Automação de Sistemas",
    "Integração de Processos",
    "Sistemas Embarcados",
    "Modelagem 3D"
  ],
};

const aboutInfoEn: AboutInfo = {
  summary: [
    "I work in the development of automation solutions using Python, focusing on process optimization and gaining operational efficiency.",
    "I have experience in real projects involving data collection and processing (web scraping), automation of operational flows, and development of internal applications. I also have experience with C++ and Arduino in embedded projects and programming teaching.",
    "I have an analytical profile, self-taught, and problem-solving oriented, with a deep interest in backend development, systems automation, and process integration."
  ],
  yearsOfExperience: 2,
  specializations: [
    "Process Automation",
    "Python Backend Development",
    "Web Scraping and Data Collection",
    "Data Manipulation and Structuring",
    "Prototyping with Arduino",
    "Systems Integration"
  ],
  workStyle: [
    "Problem-solving oriented",
    "Analytical and self-taught profile",
    "Clear communication and domain of concepts",
    "Ability to translate operational needs into technical solutions",
    "Continuous learning"
  ],
  interests: [
    "Backend Development",
    "Systems Automation",
    "Process Integration",
    "Embedded Systems",
    "3D Modeling"
  ],
};

export const aboutInfo = {
  pt: aboutInfoPt,
  en: aboutInfoEn,
};
