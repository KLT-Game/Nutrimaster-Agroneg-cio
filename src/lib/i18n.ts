import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const LANG_KEY = "nm-lang";

const FALLBACK_LANGUAGE = "pt";

const resources = {
  pt: {
    translation: {
      gate: {
        tagline: "Suinocultura técnica de alto nível",
        choose: "Escolha seu idioma",
        pt: "Português",
        en: "English",
        es: "Español",
      },
      nav: {
        about: "Sobre",
        partners: "Sócios",
        services: "Serviços",
        results: "Resultados",
        contact: "Contato",
      },
      hero: {
        eyebrow: "Mato Grosso · Brasil",
        title: "Suinocultura de alta performance,\ndo projeto ao resultado.",
        sub: "Assistência técnica especializada em projetos de suinocultura. Nutrição, manejo, sanidade e indicadores que se traduzem em conversão alimentar e margem.",
        cta: "Fale com a gente",
        scroll: "Role para conhecer",
      },
      about: {
        eyebrow: "Quem somos",
        imageAlt: "Suínos em granja tecnificada acompanhada pela equipe técnica",
        title: "Nutri Master é a sua equipe técnica de campo.",
        body: "Sediada em Mato Grosso, atua exclusivamente em suinocultura, com foco na assistência técnica a projetos de granja. Entregamos diagnóstico, plano de ação e acompanhamento de indicadores — com o rigor de quem sabe que cada ponto percentual de conversão muda o resultado da granja.",
        pillars: {
          one: { t: "Foco único", d: "100% em suinocultura. Sem dispersão." },
          two: { t: "Dado vira margem", d: "Cada decisão ancorada em KPIs reais." },
          three: { t: "Campo de verdade", d: "Presença na granja, não relatório à distância." },
        },
      },
      partners: {
        eyebrow: "Os sócios",
        title: "Dois ofícios, uma mesma exigência técnica.",
        anselmo: {
          name: "Anselmo [Sobrenome]",
          role: "Médico Veterinário · CRMV [nº]",
          spec: "Nutrição animal e formulação de dietas",
          bio: "Mais de [15] anos de campo em suinocultura no Centro-Oeste. Especialista em formulação por fase e custo-benefício. Transforma dado em ganho de conversão alimentar.",
        },
        jonas: {
          name: "Jonas [Sobrenome]",
          role: "Zootecnista",
          spec: "Manejo, biosseguridade e performance",
          bio: "Mais de [12] anos implantando protocolos que reduzem mortalidade e elevam GPD. Reconhecido por deixar a granja rodando como relógio.",
        },
      },
      services: {
        eyebrow: "O que entregamos",
        title: "Diagnóstico, ação e acompanhamento.",
        sub: "Seis frentes técnicas que cobrem o ciclo completo da granja.",
        phases: { diag: "Diagnóstico", action: "Ação", follow: "Acompanhamento" },
        items: {
          audit: { t: "Auditoria e diagnóstico de granja", d: "Visita técnica, levantamento de gargalos e plano de ação." },
          nutrition: { t: "Nutrição e formulação de dietas", d: "Dietas por fase, custo-benefício e performance." },
          handling: { t: "Manejo e performance zootécnica", d: "Conversão alimentar, GPD, taxa de desmame." },
          bio: { t: "Biosseguridade e sanidade", d: "Protocolos, prevenção, redução de mortalidade." },
          kpi: { t: "Acompanhamento de indicadores", d: "Monitoramento contínuo dos KPIs zootécnicos." },
          training: { t: "Treinamento de equipe de campo", d: "Capacitação prática dos colaboradores da granja." },
        },
      },
      stats: {
        eyebrow: "O que isso significa",
        title: "Números de quem está na granja.",
        items: {
          years: "anos de campo",
          farms: "granjas atendidas",
          sows: "mil matrizes acompanhadas",
          fcr: "melhoria média em conversão",
        },
      },
      contact: {
        eyebrow: "Conversar",
        title: "A próxima granja pode ser a sua.",
        sub: "Mande uma mensagem. Respondemos rápido.",
        whatsapp: "WhatsApp",
        email: "E-mail",
        instagram: "Instagram",
      },
      footer: {
        rights: "Todos os direitos reservados.",
        based: "Sediada em Mato Grosso · Brasil",
      },
    },
  },
  en: {
    translation: {
      gate: {
        tagline: "High-level swine production consulting",
        choose: "Choose your language",
        pt: "Português",
        en: "English",
        es: "Español",
      },
      nav: {
        about: "About",
        partners: "Partners",
        services: "Services",
        results: "Results",
        contact: "Contact",
      },
      hero: {
        eyebrow: "Mato Grosso · Brazil",
        title: "High-performance swine production,\nfrom project to result.",
        sub: "Specialized technical assistance for swine farming projects. Nutrition, handling, biosecurity and indicators that translate into feed conversion and margin.",
        cta: "Get in touch",
        scroll: "Scroll to explore",
      },
      about: {
        eyebrow: "Who we are",
        imageAlt: "Pigs in a modern swine farm supported by the technical team",
        title: "Nutri Master is your in-field technical team.",
        body: "Based in Mato Grosso, exclusively focused on swine production, specialized in technical assistance for farm projects. We deliver diagnosis, action plan and indicator follow-up — with the rigor of people who know every point of feed conversion changes the farm's result.",
        pillars: {
          one: { t: "Single focus", d: "100% swine production. No distractions." },
          two: { t: "Data into margin", d: "Every decision anchored in real KPIs." },
          three: { t: "Real field work", d: "On-farm presence, not remote reporting." },
        },
      },
      partners: {
        eyebrow: "The partners",
        title: "Two crafts, one technical standard.",
        anselmo: {
          name: "Anselmo [Last name]",
          role: "Veterinarian · CRMV [no.]",
          spec: "Animal nutrition and diet formulation",
          bio: "Over [15] years of field work in swine production across central Brazil. Specialist in phase-based formulation and cost-benefit. Turns data into feed conversion gains.",
        },
        jonas: {
          name: "Jonas [Last name]",
          role: "Animal Scientist",
          spec: "Handling, biosecurity and performance",
          bio: "Over [12] years deploying protocols that cut mortality and lift ADG. Known for keeping the farm running like clockwork.",
        },
      },
      services: {
        eyebrow: "What we deliver",
        title: "Diagnose, act, follow through.",
        sub: "Six technical fronts covering the full farm cycle.",
        phases: { diag: "Diagnose", action: "Act", follow: "Follow up" },
        items: {
          audit: { t: "Farm audit and diagnosis", d: "On-site visit, bottleneck mapping, action plan." },
          nutrition: { t: "Nutrition and diet formulation", d: "Phase-based diets, cost-benefit, performance." },
          handling: { t: "Handling and zootechnical performance", d: "Feed conversion, ADG, weaning rate." },
          bio: { t: "Biosecurity and animal health", d: "Protocols, prevention, mortality reduction." },
          kpi: { t: "KPI monitoring", d: "Continuous tracking of zootechnical indicators." },
          training: { t: "Field team training", d: "Hands-on capacitation of farm staff." },
        },
      },
      stats: {
        eyebrow: "What it means",
        title: "Numbers from people on the farm.",
        items: {
          years: "years in the field",
          farms: "farms served",
          sows: "thousand sows monitored",
          fcr: "average feed conversion uplift",
        },
      },
      contact: {
        eyebrow: "Talk to us",
        title: "The next farm could be yours.",
        sub: "Send a message. We reply fast.",
        whatsapp: "WhatsApp",
        email: "Email",
        instagram: "Instagram",
      },
      footer: {
        rights: "All rights reserved.",
        based: "Based in Mato Grosso · Brazil",
      },
    },
  },
  es: {
    translation: {
      gate: {
        tagline: "Porcicultura técnica de alto nivel",
        choose: "Elija su idioma",
        pt: "Português",
        en: "English",
        es: "Español",
      },
      nav: {
        about: "Nosotros",
        partners: "Socios",
        services: "Servicios",
        results: "Resultados",
        contact: "Contacto",
      },
      hero: {
        eyebrow: "Mato Grosso · Brasil",
        title: "Porcicultura de alto rendimiento,\ndel proyecto al resultado.",
        sub: "Asistencia técnica especializada en proyectos de porcicultura. Nutrición, manejo, sanidad e indicadores que se traducen en conversión alimenticia y margen.",
        cta: "Hablar con nosotros",
        scroll: "Desliza para conocer",
      },
      about: {
        eyebrow: "Quiénes somos",
        imageAlt: "Cerdos en una granja tecnificada acompañada por el equipo técnico",
        title: "Nutri Master es tu equipo técnico de campo.",
        body: "Con sede en Mato Grosso, actúa exclusivamente en porcicultura, con foco en la asistencia técnica a proyectos de granja. Entregamos diagnóstico, plan de acción y seguimiento de indicadores — con el rigor de quien sabe que cada punto de conversión cambia el resultado de la granja.",
        pillars: {
          one: { t: "Foco único", d: "100% en porcicultura. Sin dispersión." },
          two: { t: "El dato se vuelve margen", d: "Cada decisión anclada en KPIs reales." },
          three: { t: "Campo de verdad", d: "Presencia en la granja, no informes a distancia." },
        },
      },
      partners: {
        eyebrow: "Los socios",
        title: "Dos oficios, un mismo estándar técnico.",
        anselmo: {
          name: "Anselmo [Apellido]",
          role: "Médico Veterinario · CRMV [nº]",
          spec: "Nutrición animal y formulación de dietas",
          bio: "Más de [15] años de campo en porcicultura en el Centro-Oeste de Brasil. Especialista en formulación por fase y costo-beneficio. Convierte dato en ganancia de conversión alimenticia.",
        },
        jonas: {
          name: "Jonas [Apellido]",
          role: "Zootecnista",
          spec: "Manejo, bioseguridad y desempeño",
          bio: "Más de [12] años implantando protocolos que reducen mortalidad y elevan GDP. Reconocido por hacer que la granja funcione como un reloj.",
        },
      },
      services: {
        eyebrow: "Lo que entregamos",
        title: "Diagnóstico, acción y seguimiento.",
        sub: "Seis frentes técnicos que cubren el ciclo completo de la granja.",
        phases: { diag: "Diagnóstico", action: "Acción", follow: "Seguimiento" },
        items: {
          audit: { t: "Auditoría y diagnóstico de granja", d: "Visita técnica, mapeo de cuellos de botella, plan de acción." },
          nutrition: { t: "Nutrición y formulación de dietas", d: "Dietas por fase, costo-beneficio, desempeño." },
          handling: { t: "Manejo y desempeño zootécnico", d: "Conversión alimenticia, GDP, tasa de destete." },
          bio: { t: "Bioseguridad y sanidad", d: "Protocolos, prevención, reducción de mortalidad." },
          kpi: { t: "Seguimiento de indicadores", d: "Monitoreo continuo de KPIs zootécnicos." },
          training: { t: "Capacitación del equipo de campo", d: "Formación práctica del personal de la granja." },
        },
      },
      stats: {
        eyebrow: "Lo que significa",
        title: "Números de quien está en la granja.",
        items: {
          years: "años de campo",
          farms: "granjas atendidas",
          sows: "mil madres acompañadas",
          fcr: "mejora media en conversión",
        },
      },
      contact: {
        eyebrow: "Hablemos",
        title: "La próxima granja puede ser la suya.",
        sub: "Envíe un mensaje. Respondemos rápido.",
        whatsapp: "WhatsApp",
        email: "Correo",
        instagram: "Instagram",
      },
      footer: {
        rights: "Todos los derechos reservados.",
        based: "Con sede en Mato Grosso · Brasil",
      },
    },
  },
} as const;

function fallbackTextFor(key: string) {
  const value = key
    .split(".")
    .reduce<unknown>((node, part) => {
      if (node && typeof node === "object" && part in node) {
        return (node as Record<string, unknown>)[part];
      }

      return undefined;
    }, resources.pt.translation);

  return typeof value === "string" ? value : "";
}

function getInitialLang(): "pt" | "en" | "es" {
  if (typeof window === "undefined") return FALLBACK_LANGUAGE as "pt";
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "pt" || saved === "en" || saved === "es") return saved;
  } catch {}
  return FALLBACK_LANGUAGE as "pt";
}

if (!i18n.isInitialized) {
  i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: getInitialLang(),
      fallbackLng: FALLBACK_LANGUAGE,
      supportedLngs: ["pt", "en", "es"],
      ns: ["translation"],
      defaultNS: "translation",
      // Synchronous init so the SSR render (same tick) already has the
      // translation store ready. `initImmediate` is the real i18next option;
      // the previous `initAsync` was a no-op and left init deferred.
      initImmediate: false,
      returnNull: false,
      returnEmptyString: false,
      parseMissingKeyHandler: fallbackTextFor,
      interpolation: { escapeValue: false },
      react: { useSuspense: false },
    });
}

export default i18n;
