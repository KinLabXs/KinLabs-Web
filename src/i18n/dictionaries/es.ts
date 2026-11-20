import type { MockKind } from "@/features/mockups/Mockup";

type Service = { id: string; t: string; d: string; points: string[]; mock: MockKind };
type Project = {
  slug: string;
  name: string;
  client: string;
  status: string;
  summary: string;
  points: string[];
  mock: MockKind;
  image?: string;
  gallery?: { src: string; alt: string }[];
  repo?: string;
};

export const es = {
  meta: {
    title: "Kin Labs — Datos en entendimiento",
    description: "Consultora de ingeniería y desarrollo de software desde León, Guanajuato: plataformas, modelos LLM, visión artificial y datos.",
  },
  nav: {
    services: "Servicios",
    projects: "Proyectos",
    aant: "Aant",
    about: "Nosotros",
    contact: "Contacto",
    tryAant: "Probar Aant",
    menu: "Abrir menú",
    close: "Cerrar menú",
    allServices: "Todos los servicios",
    allProjects: "Todos los proyectos",
  },
  common: {
    scroll: "SCROLL ↓",
    viewProject: "Ver proyecto",
    viewCode: "Ver código",
    next: "Siguiente proyecto",
    back: "Proyectos",
  },
  mock: {
    active: "Activo",
    building: "En construcción",
    thinking: "Pensando",
    modules: "Módulos",
    records: "Registros",
    merged: "unificados",
    duplicate: "duplicado",
    detected: "campos detectados",
    validation: "Validación",
    winner: "mejor",
  },
  home: {
    heroLead: "Datos en",
    heroWords: ["entendimiento", "decisiones", "plataformas", "modelos"],
    heroSub: "Plataformas, modelos LLM, visión artificial y datos para problemas reales.",
    partnersTitle: "Trabajan con nosotros",
    statement:
      "Somos un equipo de ingeniería en León, Guanajuato, que construye plataformas, pone modelos en producción y comparte su trabajo de forma abierta.",
    buildEyebrow: "Qué construimos",
    buildTitle: "Software que opera, modelos que responden.",
    buildSub: "Cinco áreas de trabajo, un mismo método: probar con datos reales antes de construir todo.",
    featureEyebrow: "Proyecto destacado",
    featureTitle: "200 sillas para 200 campeones",
    featureSub: "Captura digital en campo para un programa de Rotary con Ecosistema VIDA UG y la Universidad de Guanajuato.",
    projectsTitle: "Proyectos",
    productLabel: "Producto",
    more: "Conocer Aant",
    methodTitle: "Cómo avanzamos en cada proyecto",
    teamTitle: "Un equipo que diseña, programa, prueba en campo y documenta.",
    ctaTitle: "¿Tienes en puerta un proyecto de software, datos, modelos LLM o visión artificial?",
    ctaSub: "Cuéntanos qué necesitas resolver y te respondemos con una propuesta clara de trabajo por etapas.",
  },
  services: [
    {
      id: "platforms",
      t: "Desarrollo de Plataformas",
      d: "Sistemas web y aplicaciones completas para la operación diaria.",
      points: ["Módulos por área de trabajo", "Acceso por perfil de usuario", "Historial de cambios y pruebas antes de salir"],
      mock: "platform",
    },
    {
      id: "llm",
      t: "Inferencia de modelos LLM",
      d: "Modelos de lenguaje respondiendo dentro de tus sistemas, con costo y velocidad bajo control.",
      points: ["Asistentes sobre documentos internos", "Extracción, clasificación y resumen de texto", "Modelos abiertos en tu propia infraestructura"],
      mock: "chat",
    },
    {
      id: "vision",
      t: "Visión Artificial",
      d: "Lectura de documentos, análisis visual y revisión de imágenes.",
      points: ["Digitalización de expedientes fotografiados", "Segmentación y medición en imágenes médicas o técnicas", "Comparación de modelos con los mismos datos de prueba"],
      mock: "vision",
    },
    {
      id: "ml",
      t: "Machine Learning",
      d: "Modelos entrenados y probados sobre datos reales.",
      points: ["Opciones simples primero, redes neuronales después", "Métricas claras sobre datos de validación", "Resultados reproducibles"],
      mock: "metrics",
    },
    {
      id: "data",
      t: "Análisis de Datos",
      d: "Ordenar registros dispersos para poder consultarlos y entenderlos.",
      points: ["Unificar hojas de cálculo y papel", "Historiales por persona o por sitio", "Eliminación de duplicados"],
      mock: "data",
    },
  ] as Service[],
  projects: [
    {
      slug: "sillas-rotary",
      name: "Sillas Rotary",
      client: "Rotary · Ecosistema VIDA UG · Universidad de Guanajuato",
      status: "Documentado",
      summary:
        "Aplicación web mobile-first para el programa «200 sillas para 200 campeones». Sustituye los formatos en papel por captura digital en campo.",
      points: ["Captura socioeconómica", "Solicitud técnica", "Fotografías vinculadas", "Control por roles y regiones"],
      mock: "platform",
      image: "/images/rotary/presentacion-proyecto.jpg",
      gallery: [
        { src: "/images/rotary/presentacion-proyecto.jpg", alt: "Presentación del proyecto Sillas Rotary en el escenario" },
        { src: "/images/rotary/presentacion-solucion.jpg", alt: "Explicación de la solución digital" },
        { src: "/images/rotary/presentacion-servicios.jpg", alt: "Presentación de las líneas de trabajo" },
        { src: "/images/rotary/equipo-neuxora.jpg", alt: "El equipo con el reconocimiento" },
      ],
      repo: "https://github.com/NeuxoraAI/Sillas-Rotary/tree/branch-beta03",
    },
    {
      slug: "idiomas-ug",
      name: "Web-App Idiomas UG",
      client: "Departamento de Idiomas · UG Campus León",
      status: "En construcción",
      summary: "Plataforma web para realizar exámenes de regularización de nivel en distintos idiomas.",
      points: [
        "Registro de sustentantes",
        "Administración de niveles",
        "Aplicación de exámenes",
        "Control de intentos",
        "Cuentas y permisos",
        "Historial y auditoría",
        "Seguridad de acceso",
        "Validación operativa",
      ],
      mock: "modules",
    },
    {
      slug: "medscan",
      name: "medscan CLI",
      client: "Código abierto",
      status: "Herramienta",
      summary:
        "Herramienta que prepara fotografías de expedientes, ordena la información de forma automática y la guarda localmente lista para consultar.",
      points: ["Limpieza de fotografías", "Extracción automática de datos", "Almacenamiento local"],
      mock: "terminal",
      repo: "https://github.com/NeuxoraAI/medscan-CLI",
    },
    {
      slug: "webdiabetes",
      name: "WebDiabetes DM",
      client: "Prototipo",
      status: "Prototipo",
      summary: "Prototipo web para seguimiento de registros, cuestionarios clínicos y mensajes entre perfiles de paciente y médico.",
      points: ["Registros de seguimiento", "Cuestionarios clínicos", "Mensajes paciente–médico"],
      mock: "health",
      repo: "https://github.com/NeuxoraAI/WebDiabetes-DM-2026-06/tree/develop",
    },
    {
      slug: "mamba-unet",
      name: "U-Net vs Mamba-UNet",
      client: "Investigación",
      status: "Experimento",
      summary:
        "Comparación de segmentación sobre 670 pares imagen/máscara del dataset público BBBC038. U-Net obtuvo mayor Dice e IoU; Mamba-UNet, menor pérdida de validación y mejor precisión y especificidad. No es una validación clínica.",
      points: ["Dice e IoU", "Precisión, recall y especificidad", "Pérdida y tiempo"],
      mock: "metrics",
      repo: "https://github.com/AndreRaz/Mamba",
    },
  ] as Project[],
  method: [
    { t: "Entender el problema", d: "Revisamos cómo opera tu equipo hoy y qué necesitas resolver primero." },
    { t: "Probar alternativas", d: "Corremos pruebas pequeñas con datos reales antes de construir todo." },
    { t: "Construir por módulos", d: "Con permisos bien definidos y pruebas automáticas." },
    { t: "Entregar con claridad", d: "Código documentado, accesos ordenados y alcances claros." },
  ],
  aant: {
    line: "Un agente que consulta, razona y responde con los datos de tu empresa.",
    hero: {
      meet: "Conoce",
      cta: "Solicitar acceso",
      demo: "Ver demo",
    },
    app: {
      search: "Buscar…",
      main: "Principal",
      addBot: "Agregar bot",
      specialist: "Especialista",
      bots: "Bots",
      routines: "Rutinas",
      accounts: "Cuentas",
      profiles: "Perfiles",
      connectors: "Conectores",
      settings: "Ajustes",
      newChat: "Nueva conversación",
      history: [
        { t: "Buscar en expedientes", d: "¡Listo! Creé la nota con los resultados…" },
        { t: "Resumen de solicitudes", d: "Agrupé las solicitudes por región…" },
        { t: "Plan de la semana", d: "Estamos en modo Luna, te propongo…" },
      ],
      greeting: "¡Hola! ¿Qué puedo hacer por ti?",
      greetingSub: "Pregunta lo que sea, trabaja con archivos o retoma donde lo dejamos.",
      prompts: [
        { q: "¿En qué me puedes ayudar?", a: "Puedo consultar tus fuentes conectadas, trabajar con archivos, preparar reportes y correr rutinas programadas. ¿Por dónde empezamos?" },
        { q: "Ayúdame a planear mi día", a: "Con tu calendario conectado te propondría: trabajo profundo por la mañana, revisiones después de comer y un resumen al cierre. ¿Lo agendo?" },
        { q: "Redacta un mensaje claro", a: "Claro. Dime para quién es y qué necesitas lograr; te devuelvo un borrador corto, con el pedido al inicio y los detalles después." },
      ],
      fallback: "Entendido. Reviso tus fuentes conectadas y te respondo con lo que encuentre.",
      placeholder: "Escríbele a Aant…",
      send: "Enviar",
      thinking: "Pensando",
      luna: "Luna",
      sol: "Sol",
    },
    team: {
      title: "Trabaja con Aant como con un compañero",
      p1: "Aant vive en una app de escritorio: le preguntas, le pasas archivos o retomas una conversación donde la dejaste.",
      p2: "Un bot principal coordina y los bots especialistas se encargan de trabajos concretos.",
    },
    video: {
      play: "Ver demo", label: "Demo de la app de escritorio de Aant",
      pause: "Pausar", replay: "Volver a ver", fullscreen: "Pantalla completa", seek: "Posición del video",
    },
    features: {
      title: "Todo lo que esperas de un compañero",
      sub: "Dale a cada bot su trabajo, conéctalo a tus fuentes y deja que las rutinas corran solas.",
      items: [
        { t: "Bots especialistas", d: "Agrega bots para trabajos concretos junto al bot principal.", mock: "bots" },
        { t: "Rutinas", d: "Programa tareas que se repiten y recibe el resultado sin pedirlo.", mock: "routines" },
        { t: "Conectores", d: "Conecta bases de datos, documentos y herramientas para que Aant trabaje con tu información.", mock: "connectors" },
        { t: "Modo Luna y modo Sol", d: "Cambia de modo desde el mismo cuadro de mensaje.", mock: "modes" },
      ] as { t: string; d: string; mock: "bots" | "routines" | "connectors" | "modes" }[],
      mock: {
        routines: [
          { t: "Resumen diario", w: "Todos los días · 8:00" },
          { t: "Revisión de expedientes", w: "Lunes · 9:30" },
          { t: "Reporte semanal", w: "Viernes · 17:00" },
        ],
        connectors: ["Base de datos", "Documentos", "Correo", "Calendario", "Hojas de cálculo", "API"],
        connected: "Conectado",
        assigned: "asignó la tarea a",
      },
    },
    jobs: {
      title: "Dale a cada bot un trabajo",
      note: "Conversaciones de ejemplo.",
      items: [
        {
          t: "Consultas de datos",
          lead: "Pregunta en lenguaje natural.",
          d: "Recibe la respuesta junto con la consulta que la respalda.",
          user: "¿Cuántos registros nuevos hubo esta semana por región?",
          bot: "Agrupé los registros de esta semana por región y te dejé la tabla con la consulta usada. ¿La exporto?",
          actions: ["Exportar", "Ver consulta"],
        },
        {
          t: "Expedientes",
          lead: "De fotos a registros.",
          d: "Ordena fotografías y documentos en registros que puedes consultar.",
          user: "Organiza las fotos de expedientes que subí hoy",
          bot: "Las separé por persona, extraje los campos principales y marqué las que necesitan revisión manual.",
          actions: ["Revisar", "Guardar"],
        },
        {
          t: "Rutinas",
          lead: "Lo que se repite, en automático.",
          d: "Programa una tarea una vez y Aant la corre en su horario.",
          user: "Cada lunes a las 8, mándame el resumen de solicitudes",
          bot: "Listo, creé la rutina «Resumen de solicitudes» para los lunes a las 8:00.",
          actions: ["Ver rutina"],
        },
        {
          t: "Plan del día",
          lead: "Empieza con un plan.",
          d: "Ordena pendientes y reuniones en bloques claros.",
          user: "Ayúdame a planear mi día",
          bot: "Te propongo tres bloques: trabajo profundo, revisiones y un resumen al cierre. ¿Lo agendo?",
          actions: ["Agendar", "Ajustar"],
        },
        {
          t: "Mensajes claros",
          lead: "Borradores listos para enviar.",
          d: "Escribe correos y mensajes directos, en tu tono.",
          user: "Redacta un correo para avisar que la entrega se mueve al viernes",
          bot: "Hola equipo: la entrega se mueve al viernes para cerrar las pruebas finales. El resto del plan sigue igual. Cualquier duda, aquí estoy.",
          actions: ["Enviar", "Descartar"],
        },
      ],
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        { q: "¿Qué es Aant?", a: "Un agente de IA de Kin Labs que consulta, razona y responde con los datos de tu empresa. Funciona como app de escritorio con un bot principal y bots especialistas." },
        { q: "¿Puedo tener más de un bot?", a: "Sí. Además del bot principal puedes agregar bots especialistas para trabajos concretos." },
        { q: "¿Con qué información trabaja?", a: "Con las fuentes que conectes: bases de datos, documentos y otras herramientas, a través de sus conectores." },
        { q: "¿Cómo lo pruebo?", a: "Escríbenos y te mostramos Aant con un caso de tu operación." },
      ],
    },
    final: { title: "Conoce a tu primer bot", sub: "Un compañero de IA que trabaja con tus datos." },
  },
  servicesPage: {
    title: "Cinco áreas de trabajo.",
    sub: "Trabajamos como consultora de ingeniería y desarrollamos productos propios.",
  },
  projectsPage: {
    title: "Proyectos en campo.",
    sub: "Nuestro código, experimentos y proyectos están abiertos para que puedas revisarlos.",
  },
  about: {
    title: "Un equipo de ingeniería que construye software y productos propios.",
    sub: "Antes Neuxora. Desde León, Guanajuato.",
    linesTitle: "Dos líneas de trabajo",
    lines: [
      { t: "Consultoría", d: "Plataformas, modelos y datos a la medida de cada organización." },
      { t: "Productos e I+D", d: "Herramientas propias y experimentos abiertos, como Aant y medscan." },
    ],
    principlesTitle: "Principios",
    principles: ["Entender primero el proceso", "Código ordenado por módulos", "Hablar claro sobre lo que prueba cada cosa", "Decir qué falta"],
  },
};

export type Dictionary = typeof es;
