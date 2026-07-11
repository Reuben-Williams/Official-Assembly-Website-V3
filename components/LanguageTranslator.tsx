"use client";

import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from "react";

type Language = "en" | "es";

const storageKey = "official-assembly-language";
const originalText = new WeakMap<Text, string>();
const originalAttributes = new WeakMap<Element, Map<string, string>>();

const spanishText: Record<string, string> = {
  "Skip to content": "Saltar al contenido",
  "Assembly District Portal": "Portal del Distrito de la Asamblea",
  Home: "Inicio",
  About: "Acerca de",
  News: "Noticias",
  Resources: "Recursos",
  Voting: "Votación",
  Community: "Comunidad",
  Social: "Redes",
  Newsletter: "Boletín",
  Contact: "Contacto",
  "Get Help": "Recibir ayuda",
  Search: "Buscar",
  "Open menu": "Abrir menú",
  "Close menu": "Cerrar menú",
  "Primary navigation": "Navegación principal",
  "Mobile navigation": "Navegación móvil",
  "Footer navigation": "Navegación del pie de página",
  "Carmen Morales home": "Inicio de Carmen Morales",
  "Assemblywoman Carmen Morales portrait": "Retrato de la asambleísta Carmen Morales",
  "Assemblywoman Carmen Morales standing at an official district event backdrop":
    "La asambleísta Carmen Morales frente a un fondo oficial de evento del distrito",
  "Community members gathered for a public district meeting":
    "Miembros de la comunidad reunidos para una reunión pública del distrito",
  "Campaign reception invitation": "Invitación a recepción de campaña",
  "Carmen Morales campaign portrait graphic": "Gráfico de retrato de campaña de Carmen Morales",
  "Voters reviewing election materials": "Votantes revisando materiales electorales",

  "New Jersey Legislative District 34": "Distrito Legislativo 34 de Nueva Jersey",
  "Constituent service with a clear path forward.":
    "Servicio a los constituyentes con un camino claro hacia adelante.",
  "A modern district portal for residents to follow updates, find resources, request help, and stay connected with Assemblywoman Carmen Morales.":
    "Un portal moderno del distrito para que los residentes sigan actualizaciones, encuentren recursos, soliciten ayuda y se mantengan conectados con la asambleísta Carmen Morales.",
  "Get help with an issue": "Recibir ayuda con un asunto",
  "Join the newsletter": "Suscribirse al boletín",
  "Browse resources": "Explorar recursos",
  "Prepared for residents first.": "Preparado primero para los residentes.",
  "Built for clear service, timely updates, and an accessible district office experience.":
    "Creado para un servicio claro, actualizaciones oportunas y una experiencia accesible con la oficina del distrito.",
  "Quick Services": "Servicios rápidos",
  "Start with the help you need.": "Comience con la ayuda que necesita.",
  "Clear entry points keep the website useful for residents, not just informational.":
    "Puntos de entrada claros mantienen el sitio útil para los residentes, no solo informativo.",
  "Constituent Services": "Servicios para constituyentes",
  "Request help with a state agency, casework issue, or public benefit question.":
    "Solicite ayuda con una agencia estatal, un caso de asistencia o una pregunta sobre beneficios públicos.",
  "Voting Information": "Información electoral",
  "Find election deadlines, registration guidance, and polling-place resources.":
    "Encuentre fechas límite electorales, orientación de registro y recursos sobre lugares de votación.",
  "Forms & Requests": "Formularios y solicitudes",
  "Start common requests for certificates, event invitations, and office support.":
    "Inicie solicitudes comunes de certificados, invitaciones a eventos y apoyo de la oficina.",
  "Latest Updates": "Últimas actualizaciones",
  "News and district alerts.": "Noticias y alertas del distrito.",
  "View all": "Ver todo",
  "District outreach focuses on direct constituent support":
    "La participación del distrito se enfoca en el apoyo directo a los constituyentes",
  "The office continues meeting residents where they are, with service tables, local visits, and issue intake across the district.":
    "La oficina continúa reuniéndose con los residentes donde están, con mesas de servicio, visitas locales y recepción de asuntos en todo el distrito.",
  "July 2026": "julio de 2026",
  "June 2026": "junio de 2026",
  "District alerts": "Alertas del distrito",
  "District office updates": "Actualizaciones de la oficina del distrito",
  "Watch this space for official office hours, event changes, and urgent local notices.":
    "Revise este espacio para horarios oficiales de oficina, cambios de eventos y avisos locales urgentes.",
  "Upcoming community events": "Próximos eventos comunitarios",
  "Community meetings, clinics, and mobile office hours will be published here once confirmed.":
    "Las reuniones comunitarias, clínicas y horarios móviles de oficina se publicarán aquí una vez confirmados.",
  "Legislative tracking": "Seguimiento legislativo",
  "Follow bill updates, public issue categories, and legislative priorities.":
    "Siga actualizaciones de proyectos de ley, categorías de asuntos públicos y prioridades legislativas.",
  "Community Office": "Oficina comunitaria",
  "Built around events, services, and direct communication.":
    "Diseñado alrededor de eventos, servicios y comunicación directa.",
  "The site is structured so news, newsletter submissions, contact messages, and social updates can grow into a complete digital office.":
    "El sitio está estructurado para que noticias, suscripciones al boletín, mensajes de contacto y actualizaciones sociales crezcan hasta formar una oficina digital completa.",
  "Static routes": "Rutas estáticas",
  "Local images": "Imágenes locales",
  "Shared content system": "Sistema de contenido compartido",
  "See community spotlight": "Ver destacados de la comunidad",
  "Stay Informed": "Manténgase informado",
  "Newsletter-ready, even before the database is connected.":
    "Listo para el boletín, incluso antes de conectar la base de datos.",
  "Residents can sign up for timely updates on legislative action, public resources, and community events.":
    "Los residentes pueden suscribirse para recibir actualizaciones oportunas sobre acción legislativa, recursos públicos y eventos comunitarios.",

  "About the Assemblywoman": "Acerca de la asambleísta",
  "Leadership rooted in district service.": "Liderazgo arraigado en el servicio al distrito.",
  "This page is structured for confirmed biography, office history, committee work, and official district facts.":
    "Esta página está estructurada para biografía confirmada, historia de la oficina, trabajo en comités y datos oficiales del distrito.",
  "Public Service": "Servicio público",
  "A district portal for people who need answers quickly.":
    "Un portal del distrito para personas que necesitan respuestas rápidamente.",
  "The design emphasizes casework, resource navigation, event visibility, and plain-language updates. Final biography and office credentials should be reviewed with the owner before production launch.":
    "El diseño enfatiza la asistencia de casos, la navegación de recursos, la visibilidad de eventos y actualizaciones en lenguaje claro. La biografía final y las credenciales de la oficina deben revisarse con la propietaria antes de la publicación.",
  "The content model keeps biography, priorities, legislation, and recognitions separate so each section can be maintained clearly as the office grows.":
    "El modelo de contenido mantiene separadas la biografía, prioridades, legislación y reconocimientos para que cada sección pueda mantenerse con claridad a medida que crezca la oficina.",
  "Contact the office": "Contactar a la oficina",
  Affordability: "Asequibilidad",
  Education: "Educación",
  "Community safety": "Seguridad comunitaria",
  "Priority copy is ready for final campaign or official-office review before publication.":
    "El texto de prioridades está listo para la revisión final de campaña u oficina oficial antes de su publicación.",

  "News & District Alerts": "Noticias y alertas del distrito",
  "Updates residents can scan and trust.": "Actualizaciones que los residentes pueden revisar y confiar.",
  "Updates are organized as structured cards for live posts, emergency alerts, and event announcements.":
    "Las actualizaciones están organizadas en tarjetas estructuradas para publicaciones, alertas de emergencia y anuncios de eventos.",
  "Community conversations continue across Legislative District 34":
    "Las conversaciones comunitarias continúan en el Distrito Legislativo 34",
  "Residents, local leaders, and advocates are helping shape priorities around affordability, safety, education, and access.":
    "Residentes, líderes locales y defensores ayudan a definir prioridades sobre asequibilidad, seguridad, educación y acceso.",
  "Budget priorities highlight investment in New Jersey families":
    "Las prioridades presupuestarias destacan la inversión en familias de Nueva Jersey",
  "A responsible state budget should keep families, schools, workers, and neighborhoods at the center of public investment.":
    "Un presupuesto estatal responsable debe mantener a familias, escuelas, trabajadores y vecindarios en el centro de la inversión pública.",
  Budget: "Presupuesto",

  "District Resources": "Recursos del distrito",
  "One place to begin common service requests.": "Un lugar para iniciar solicitudes comunes de servicio.",
  "Resource categories are set up as structured content so the office can maintain links and descriptions clearly.":
    "Las categorías de recursos están organizadas como contenido estructurado para que la oficina mantenga enlaces y descripciones con claridad.",
  "State Services": "Servicios estatales",
  "Unemployment assistance": "Asistencia por desempleo",
  "Motor vehicle services": "Servicios de vehículos motorizados",
  "Benefits navigation": "Orientación sobre beneficios",
  "Taxpayer resources": "Recursos para contribuyentes",
  "Constituent Requests": "Solicitudes de constituyentes",
  "Agency help request": "Solicitud de ayuda con una agencia",
  "Commendation request": "Solicitud de reconocimiento",
  "Invite the Assemblywoman": "Invitar a la asambleísta",
  "Flag or certificate request": "Solicitud de bandera o certificado",
  "Community Resources": "Recursos comunitarios",
  "Local schools": "Escuelas locales",
  "Senior services": "Servicios para personas mayores",
  "Housing support": "Apoyo de vivienda",
  "Small business help": "Ayuda para pequeños negocios",
  "Public Information": "Información pública",
  "Legislative calendar": "Calendario legislativo",
  "District map": "Mapa del distrito",
  "Public records": "Registros públicos",
  "Accessibility policy": "Política de accesibilidad",

  "Clear election information for every resident.": "Información electoral clara para cada residente.",
  "Voting guidance stays high-level until the office confirms exact links, dates, and election-board resources.":
    "La orientación electoral se mantiene general hasta que la oficina confirme enlaces, fechas y recursos electorales exactos.",
  "Election Center": "Centro electoral",
  "Register, prepare, and know where to vote.": "Regístrese, prepárese y sepa dónde votar.",
  "Step 1": "Paso 1",
  "Confirm registration status through the official election authority.":
    "Confirme su estado de registro con la autoridad electoral oficial.",
  "Step 2": "Paso 2",
  "Review early voting, vote-by-mail, and polling-place deadlines.":
    "Revise fechas límite de votación anticipada, voto por correo y lugares de votación.",
  "Step 3": "Paso 3",
  "Save election reminders from the office newsletter once dates are confirmed.":
    "Guarde recordatorios electorales del boletín de la oficina una vez confirmadas las fechas.",
  "Get election reminders": "Recibir recordatorios electorales",

  "Community Spotlight": "Destacados de la comunidad",
  "Show the people and partnerships behind the work.":
    "Mostrar a las personas y alianzas detrás del trabajo.",
  "The original placeholder community portraits have been replaced with local event and service images already in the project folder.":
    "Los retratos comunitarios originales de muestra se reemplazaron con imágenes locales de eventos y servicios ya incluidas en la carpeta del proyecto.",
  "Service Clinics": "Clínicas de servicio",
  "Partner-hosted outreach clinics create a simple, familiar place for residents to ask questions and get support.":
    "Las clínicas de alcance organizadas con aliados crean un lugar sencillo y familiar para que los residentes hagan preguntas y reciban apoyo.",
  "Student Achievement": "Logros estudiantiles",
  "The office celebrates students, educators, and workforce programs that strengthen long-term opportunity.":
    "La oficina celebra a estudiantes, educadores y programas laborales que fortalecen oportunidades a largo plazo.",
  "Neighborhood Partnerships": "Alianzas vecinales",
  "Local partners, volunteers, and municipal leaders help turn district priorities into visible action.":
    "Aliados locales, voluntarios y líderes municipales ayudan a convertir prioridades del distrito en acción visible.",

  "Social Media Hub": "Centro de redes sociales",
  "A curated stream for public updates.": "Una selección de actualizaciones públicas.",
  "Curated social cards keep public updates, events, and office announcements easy to find.":
    "Las tarjetas sociales seleccionadas facilitan encontrar actualizaciones públicas, eventos y anuncios de la oficina.",
  "Behind the scenes at district outreach": "Detrás de escenas en el alcance del distrito",
  "Photos from community events and constituent-service sessions can be highlighted here.":
    "Aquí se pueden destacar fotos de eventos comunitarios y sesiones de servicio a constituyentes.",
  "Election reminders": "Recordatorios electorales",
  "Election reminders, office announcements, and event notices can be highlighted here.":
    "Aquí se pueden destacar recordatorios electorales, anuncios de la oficina y avisos de eventos.",
  "Office announcements": "Anuncios de la oficina",
  "Urgent alerts and short-form updates can be mirrored into the news feed.":
    "Las alertas urgentes y actualizaciones breves pueden reflejarse en el flujo de noticias.",

  "Stay informed without hunting for updates.": "Manténgase informado sin buscar actualizaciones.",
  "The subscription flow helps residents receive office updates, community news, and election reminders.":
    "El proceso de suscripción ayuda a los residentes a recibir actualizaciones de la oficina, noticias comunitarias y recordatorios electorales.",
  "First name": "Nombre",
  "Last name": "Apellido",
  "Email address": "Correo electrónico",
  "ZIP code": "Código postal",
  "Preferred language": "Idioma preferido",
  English: "Inglés",
  Spanish: "Español",
  Submitting: "Enviando",
  "Submitting...": "Enviando...",
  Subscribe: "Suscribirse",
  "Your information has been received.": "Hemos recibido su información.",

  "Contact & Community Survey": "Contacto y encuesta comunitaria",
  "Reach the office and share district priorities.":
    "Comuníquese con la oficina y comparta prioridades del distrito.",
  "Office contact values are intentionally marked pending until the owner confirms final public phone, email, address, and domain details.":
    "Los datos de contacto de la oficina permanecen pendientes hasta que se confirmen el teléfono, correo electrónico, dirección y dominio públicos finales.",
  "Full name": "Nombre completo",
  Topic: "Tema",
  "Constituent services": "Servicios para constituyentes",
  "Legislative feedback": "Comentarios legislativos",
  "Community event invitation": "Invitación a evento comunitario",
  "Press or scheduling": "Prensa o programación",
  "Neighborhood or ZIP code": "Vecindario o código postal",
  Message: "Mensaje",
  Sending: "Enviando",
  "Sending...": "Enviando...",
  "Send message": "Enviar mensaje",
  "District Office": "Oficina del distrito",
  "Address pending confirmation": "Dirección pendiente de confirmación",
  "Bloomfield / Montclair area": "Área de Bloomfield / Montclair",
  "By appointment and public office hours": "Con cita y en horarios públicos de oficina",
  Phone: "Teléfono",
  "Phone number pending confirmation": "Número telefónico pendiente de confirmación",
  "Casework intake and office scheduling": "Recepción de casos y programación de la oficina",
  Email: "Correo electrónico",
  "Email pending confirmation": "Correo electrónico pendiente de confirmación",
  "Use the contact form while final office details are prepared":
    "Use el formulario de contacto mientras se preparan los datos finales de la oficina",
  "Press & Updates": "Prensa y actualizaciones",
  "Newsletter and social channels": "Boletín y canales sociales",
  "Office announcements and press updates": "Anuncios de la oficina y actualizaciones de prensa",

  "Assemblywoman Carmen Morales": "Asambleísta Carmen Morales",
  "A constituent-first digital office for news, resources, voting information, newsletter updates, and community services.":
    "Una oficina digital centrada en los constituyentes para noticias, recursos, información electoral, boletines y servicios comunitarios.",
  "Official district portal prepared for public updates, constituent services, and community information. Office details and domain pending final confirmation.":
    "Portal oficial del distrito preparado para actualizaciones públicas, servicios a constituyentes e información comunitaria. Los datos de la oficina y el dominio están pendientes de confirmación final.",
};

const attributeNames = ["aria-label", "alt", "title"];

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function translateText(value: string, language: Language) {
  if (language === "en") {
    return value;
  }

  const trimmed = normalize(value);
  const translated = spanishText[trimmed];

  if (!translated) {
    return value;
  }

  return value.replace(trimmed, translated);
}

function rememberAttribute(element: Element, attributeName: string) {
  const value = element.getAttribute(attributeName);

  if (!value) {
    return null;
  }

  let attributes = originalAttributes.get(element);

  if (!attributes) {
    attributes = new Map();
    originalAttributes.set(element, attributes);
  }

  if (!attributes.has(attributeName)) {
    attributes.set(attributeName, value);
  }

  return attributes.get(attributeName) ?? value;
}

function translateDocument(language: Language) {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;

      if (
        !parent ||
        parent.closest(".language-toggle") ||
        ["SCRIPT", "STYLE", "NOSCRIPT"].includes(parent.tagName)
      ) {
        return NodeFilter.FILTER_REJECT;
      }

      return normalize(node.nodeValue ?? "") ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
    },
  });

  let node = walker.nextNode() as Text | null;

  while (node) {
    const original = originalText.get(node) ?? node.nodeValue ?? "";

    if (!originalText.has(node)) {
      originalText.set(node, original);
    }

    node.nodeValue = translateText(original, language);
    node = walker.nextNode() as Text | null;
  }

  document.querySelectorAll("*").forEach((element) => {
    if (element.closest(".language-toggle")) {
      return;
    }

    attributeNames.forEach((attributeName) => {
      const original = rememberAttribute(element, attributeName);

      if (original) {
        element.setAttribute(attributeName, translateText(original, language));
      }
    });
  });

  document.documentElement.lang = language;
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("en");

  useEffect(() => {
    const stored = window.localStorage.getItem(storageKey);

    if (stored === "es" || stored === "en") {
      setLanguageState(stored);
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      setLanguage(nextLanguage) {
        setLanguageState(nextLanguage);
        window.localStorage.setItem(storageKey, nextLanguage);
      },
    }),
    [language],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

function useLanguage() {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
}

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();
  const nextLanguage = language === "en" ? "es" : "en";
  const label = language === "en" ? "Español" : "English";

  return (
    <button
      className="language-toggle"
      type="button"
      aria-label={language === "en" ? "Español - Translate site to Spanish" : "English - Translate site to English"}
      onClick={() => setLanguage(nextLanguage)}
    >
      {label}
    </button>
  );
}

export function SiteTranslator() {
  const { language } = useLanguage();

  useEffect(() => {
    translateDocument(language);

    const observer = new MutationObserver(() => translateDocument(language));
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, [language]);

  return null;
}
