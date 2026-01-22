
import { ExperienceItem, SkillCategory } from './types';

export type Language = 'es' | 'en' | 'zh' | 'pt';

export interface TranslationSchema {
  nav: {
    about: string;
    skills: string;
    experience: string;
    contact: string;
  };
  hero: {
    status: string;
    greeting: string;
    description: string;
    cta: string;
    github: string;
    experience_label: string;
    years: string;
  };
  stats: {
    projects: string;
    automation: string;
    mobile: string;
    satisfaction: string;
  };
  skills: {
    title: string;
    subtitle: string;
  };
  experience: {
    title: string;
    subtitle: string;
  };
  modal: {
    title: string;
    labelName: string;
    labelEmail: string;
    labelMessage: string;
    send: string;
  };
  footer: {
    location: string;
  };
  experiences: ExperienceItem[];
  skillCategories: SkillCategory[];
}

export const TRANSLATIONS: Record<Language, TranslationSchema> = {
  es: {
    nav: { about: "Sobre Mí", skills: "Habilidades", experience: "Experiencia", contact: "Contacto" },
    hero: {
      status: "Disponible para proyectos",
      greeting: "Francisco Mendoza Balza",
      description: "Ingeniero en Informática especializado en desarrollo Web, Mobile y automatización avanzada con n8n y Odoo. Transformo procesos en soluciones escalables.",
      cta: "Hablemos",
      github: "GitHub",
      experience_label: "Experiencia",
      years: "+3 Años"
    },
    stats: { projects: "Proyectos", automation: "Automatizaciones", mobile: "Mobile Apps", satisfaction: "Satisfacción" },
    skills: { title: "Habilidades Técnicas", subtitle: "Especializado en el stack moderno de software." },
    experience: { title: "Experiencia Profesional", subtitle: "Trayectoria profesional y logros alcanzados." },
    modal: { title: "Enviame un correo", labelName: "Nombre", labelEmail: "Tu Email", labelMessage: "Mensaje", send: "Enviar" },
    footer: { location: "Ingeniero en Informática. Maracaibo, Venezuela." },
    skillCategories: [
      { title: "Frontend", skills: ["React", "React Native", "Next.js", "Angular", "Ionic", "Zustand", "Tailwind CSS", "Figma"] },
      { title: "Backend & DB", skills: ["Node.js (Express)", "Python", "PostgreSQL", "MongoDB", "TypeScript"] },
      { title: "Automatización & IA", skills: ["n8n (Avanzado)", "IA Agents", "Web Scraping", "Make", "OpenAI API", "WhatsApp API"] },
      { title: "ERP & Otros", skills: ["Odoo Developer (15/17)", "Arquitectura de Software", "Git", "Vitest", "Microwisp"] }
    ],
    experiences: [
      {
        company: "GSATEK",
        year: "2025 - Presente",
        role: "Arquitecto de Software | Desarrollador IA & Odoo",
        description: [
          "Arquitecto de Software en el proyecto 'Writefy' para la redacción automatizada de memorias técnicas.",
          "Diseño y desarrollo de un sistema web para la estimación de tiempos de producción industrial.",
          "Desarrollo y personalización de módulos en Odoo 17 y 15.",
          "Líder de pasantes en el departamento de IA.",
          "Implementación de automatizaciones avanzadas con IA y Web Scraping."
        ]
      },
      {
        company: "Maracaibonet",
        year: "2025",
        role: "Analista de Soporte Técnico y Desarrollador de Automatizaciones",
        description: [
          "Implementación de sistemas automatizados con Make, Kommo y OpenAI API.",
          "Reducción del 40% en tiempos de atención al cliente.",
          "Integraciones con Microwisp para validación de pagos."
        ]
      }
    ]
  },
  en: {
    nav: { about: "About Me", skills: "Skills", experience: "Experience", contact: "Contact" },
    hero: {
      status: "Available for projects",
      greeting: "Francisco Mendoza Balza",
      description: "Computer Engineer specialized in Web, Mobile development, and advanced automation with n8n and Odoo. Transforming processes into scalable solutions.",
      cta: "Let's Talk",
      github: "GitHub",
      experience_label: "Experience",
      years: "+3 Years"
    },
    stats: { projects: "Projects", automation: "Automations", mobile: "Mobile Apps", satisfaction: "Satisfaction" },
    skills: { title: "Technical Skills", subtitle: "Specialized in modern software stack." },
    experience: { title: "Professional Experience", subtitle: "Career path and achievements." },
    modal: { title: "Send me an email", labelName: "Name", labelEmail: "Your Email", labelMessage: "Message", send: "Send" },
    footer: { location: "Computer Engineer. Maracaibo, Venezuela." },
    skillCategories: [
      { title: "Frontend", skills: ["React", "React Native", "Next.js", "Angular", "Ionic", "Zustand", "Tailwind CSS", "Figma"] },
      { title: "Backend & DB", skills: ["Node.js (Express)", "Python", "PostgreSQL", "MongoDB", "TypeScript"] },
      { title: "Automation & AI", skills: ["n8n (Advanced)", "IA Agents", "Web Scraping", "Make", "OpenAI API", "WhatsApp API"] },
      { title: "ERP & Others", skills: ["Odoo Developer (15/17)", "Software Architecture", "Git", "Vitest", "Microwisp"] }
    ],
    experiences: [
      {
        company: "GSATEK",
        year: "2024 - Present",
        role: "Software Architect | AI & Odoo Developer",
        description: [
          "Software Architect for 'Writefy' project for automated technical memory writing.",
          "Design and development of a web system for industrial production time estimation.",
          "Development and customization of Odoo 17 and 15 modules.",
          "Intern team lead in the AI department.",
          "Implementation of advanced AI and Web Scraping automations."
        ]
      },
      {
        company: "Maracaibonet",
        year: "2025",
        role: "Technical Support Analyst & Automation Developer",
        description: [
          "Implementation of automated systems with Make, Kommo, and OpenAI API.",
          "40% reduction in customer service response times.",
          "Integrations with Microwisp for payment validation."
        ]
      }
    ]
  },
  zh: {
    nav: { about: "关于我", skills: "技能", experience: "经验", contact: "联系方式" },
    hero: {
      status: "可承接项目",
      greeting: "Francisco Mendoza Balza",
      description: "计算机工程师，专注于 Web、移动开发以及 n8n 和 Odoo 的高级自动化。将流程转化为可扩展的解决方案。",
      cta: "联系我",
      github: "GitHub",
      experience_label: "经验",
      years: "+3 年"
    },
    stats: { projects: "项目", automation: "自动化", mobile: "移动应用", satisfaction: "满意度" },
    skills: { title: "技术技能", subtitle: "专注于现代软件技术栈。" },
    experience: { title: "专业经验", subtitle: "职业生涯与成就。" },
    modal: { title: "给我发邮件", labelName: "姓名", labelEmail: "电子邮箱", labelMessage: "留言", send: "发送" },
    footer: { location: "计算机工程师。委内瑞拉，马拉开波。" },
    skillCategories: [
      { title: "前端", skills: ["React", "React Native", "Next.js", "Angular", "Ionic", "Zustand", "Tailwind CSS", "Figma"] },
      { title: "后端与数据库", skills: ["Node.js (Express)", "Python", "PostgreSQL", "MongoDB", "TypeScript"] },
      { title: "自动化与人工智能", skills: ["n8n (高级)", "AI 代理", "网页抓取", "Make", "OpenAI API", "WhatsApp API"] },
      { title: "ERP 与其他", skills: ["Odoo 开发 (15/17)", "软件架构", "Git", "Vitest", "Microwisp"] }
    ],
    experiences: [
      {
        company: "GSATEK",
        year: "2024 - 至今",
        role: "软件架构师 | AI 与 Odoo 开发人员",
        description: [
          "'Writefy' 项目软件架构师，负责自动技术文档编写。",
          "设计并开发工业生产时间估算 Web 系统。",
          "开发并定制 Odoo 17 和 15 模块。",
          "人工智能部门实习生团队负责人。",
          "实施高级人工智能和网页抓取自动化。"
        ]
      },
      {
        company: "Maracaibonet",
        year: "2025",
        role: "技术支持分析师与自动化开发人员",
        description: [
          "使用 Make、Kommo 和 OpenAI API 实施自动化系统。",
          "客户服务时间减少了 40%。",
          "与 Microwisp 集成以进行支付验证。"
        ]
      }
    ]
  },
  pt: {
    nav: { about: "Sobre Mim", skills: "Habilidades", experience: "Experiência", contact: "Contato" },
    hero: {
      status: "Disponível para projetos",
      greeting: "Francisco Mendoza Balza",
      description: "Engenheiro de Computação especializado em desenvolvimento Web, Mobile e automação avançada com n8n e Odoo. Transformando processos em soluções escaláveis.",
      cta: "Vamos conversar",
      github: "GitHub",
      experience_label: "Experiência",
      years: "+3 Anos"
    },
    stats: { projects: "Projetos", automation: "Automações", mobile: "Mobile Apps", satisfaction: "Satisfação" },
    skills: { title: "Habilidades Técnicas", subtitle: "Especializado no stack moderno de software." },
    experience: { title: "Experiência Profissional", subtitle: "Trajetória profissional e conquistas." },
    modal: { title: "Envie-me um e-mail", labelName: "Nome", labelEmail: "Seu E-mail", labelMessage: "Mensagem", send: "Enviar" },
    footer: { location: "Engenheiro de Computação. Maracaibo, Venezuela." },
    skillCategories: [
      { title: "Frontend", skills: ["React", "React Native", "Next.js", "Angular", "Ionic", "Zustand", "Tailwind CSS", "Figma"] },
      { title: "Backend & DB", skills: ["Node.js (Express)", "Python", "PostgreSQL", "MongoDB", "TypeScript"] },
      { title: "Automação & IA", skills: ["n8n (Avançado)", "Agentes IA", "Web Scraping", "Make", "OpenAI API", "WhatsApp API"] },
      { title: "ERP & Outros", skills: ["Odoo Developer (15/17)", "Arquitetura de Software", "Git", "Vitest", "Microwisp"] }
    ],
    experiences: [
      {
        company: "GSATEK",
        year: "2024 - Presente",
        role: "Arquiteto de Software | Desenvolvedor IA & Odoo",
        description: [
          "Arquiteto de Software no projeto 'Writefy' para redação técnica automatizada.",
          "Design e desenvolvimento de um sistema web para estimativa de tempos de produção industrial.",
          "Desenvolvimento e personalização de módulos em Odoo 17 e 15.",
          "Líder de estagiários no departamento de IA.",
          "Implementação de automações avançadas com IA e Web Scraping."
        ]
      },
      {
        company: "Maracaibonet",
        year: "2025",
        role: "Analista de Suporte Técnico e Desenvolvedor de Automações",
        description: [
          "Implementação de sistemas automatizados com Make, Kommo e OpenAI API.",
          "Redução de 40% nos tempos de atendimento ao cliente.",
          "Integrações com Microwisp para validação de pagamentos."
        ]
      }
    ]
  }
};
