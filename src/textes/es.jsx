import config from '../config.js'
import { Lien, LienEmail, LienInstagram } from '../composants/Liens.jsx'

// Tous les textes du site : espagnol.
// Un texte simple est entre guillemets. Un texte avec de l'italique ou un lien est entre <> et </>.
export default {
  code: "es",
  chemins: {
    accueil: "/es",
    services: "/es/servicios",
    methode: "/es/como-trabajamos",
    faq: "/es/faq",
    candidater: "/es/candidatura",
    legal: "/es/aviso-legal",
  },
  ancres: {
    confidentialite: "privacidad",
    commission: "comision",
  },
  meta: {
    accueil: {
      titre: `${config.nom} · Gestión de cuentas de creadoras`,
      description: "Gestionamos tu cuenta, tus redes y tus mensajes para que te centres en tu contenido.",
    },
    services: {
      titre: `Servicios · ${config.nom}`,
      description: "Gestión de la cuenta, estrategia en redes y chatting. Lo que hacemos de verdad, semana a semana.",
    },
    methode: {
      titre: `Cómo trabajamos · ${config.nom}`,
      description: "Los pasos, de la primera charla al primer mes. La comisión explicada sin rodeos y cómo protegemos tu privacidad.",
    },
    faq: {
      titre: `FAQ · ${config.nom}`,
      description: "Contrato, duración, rescisión, anonimato, acceso a la cuenta, pagos: las preguntas reales, respuestas claras.",
    },
    candidater: {
      titre: `Candidatura · ${config.nom}`,
      description: "Rellena el formulario y te contactamos por llamada o por mensaje, sin compromiso.",
    },
    legal: {
      titre: `Aviso legal y privacidad · ${config.nom}`,
      description: "Aviso legal y política de privacidad, en versión sencilla.",
    },
  },
  menu: {
    accueil: "Inicio",
    services: "Servicios",
    methode: "Cómo trabajamos",
    faq: "FAQ",
    candidater: "Candidatura",
  },
  // Noms courts, pour la barre du bas sur téléphone
  menuCourt: {
    accueil: "Inicio",
    services: "Servicios",
    methode: "Pasos",
    faq: "FAQ",
    candidater: "Candidatura",
  },
  interface: {
    ensuite: "Siguiente",
    choisirLangue: "Elegir idioma",
    pages: "Páginas del sitio",
    allerAuContenu: "Ir al contenido",
    menuPrincipal: "Menú principal",
    notePied: "Respondemos nosotros. Sin bots, sin centralita.",
    contact: "Contacto",
    surInstagram: "en Instagram",
    leReste: "Lo demás",
    mentions: "Aviso legal",
    confidentialite: "Privacidad",
    bas: "Solo para mayores de edad",
  },
  fin: {
    surtitre: "¿Y ahora?",
    titre: <>¿Lo <em>hablamos</em>?</>,
    texte: "Rellenas el formulario y te contactamos por llamada o por mensaje, como prefieras. Si no encaja, te lo decimos sin rodeos.",
    bouton: "Enviar candidatura",
  },
  simulateur: {
    question: "Tus fans gastan",
    toi: "Te quedas con",
    nous: "Nuestra parte",
    plateforme: "La plataforma",
    precision: "Un ejemplo de cálculo, no una promesa de ingresos.",
  },
  accueil: {
    surtitre: "Gestión de creadoras",
    titre: <>Tú creas.<br /><em>Nosotros</em>, el resto.</>,
    intro: "Nos ocupamos de tu cuenta de OnlyFans, de tus redes y de tus mensajes. Tú haces el contenido y sigues teniendo el control de todo.",
    bouton: "Enviar candidatura",
    petit: "Unos minutos. Respondemos a todo el mundo.",
    partage: {
      titre: "Quién hace qué",
      toi: "Tú",
      nous: "Nosotros",
      taches: [
        { texte: "Hacer tus fotos y vídeos", qui: "toi" },
        { texte: "Escribir los textos", qui: "nous" },
        { texte: "Publicar en el buen momento", qui: "nous" },
        { texte: "Fijar tus límites", qui: "toi" },
        { texte: "Ajustar precios y promociones", qui: "nous" },
        { texte: "Responder a tus fans", qui: "nous" },
        { texte: "Aprobar antes de publicar", qui: "toi" },
        { texte: "Seguir lo que funciona", qui: "nous" },
      ],
    },
    essentiel: {
      titre: "El contrato, en claro",
      faits: [
        { valeur: "40 %", texte: "nuestra parte de lo que cobras tras la plataforma" },
        { valeur: "0 €", texte: "que pagar antes de empezar" },
        { valeur: "3 meses", texte: "renovables, el primero sirve de prueba" },
        { valeur: "1 email", texte: "basta para dejarlo, sin preaviso" },
      ],
    },
    argent: {
      titre: <>Tú ganas, <em>nosotros ganamos</em>.</>,
      texte: "Mueve el cursor para ver cómo se reparte lo que gastan tus fans.",
      lien: "La comisión en detalle",
    },
    metiers: {
      surtitre: "De qué nos encargamos",
      titre: <>Tres oficios,<br />un solo equipo.</>,
      liste: [
        {
          id: "compte",
          titre: "La cuenta",
          texte: "Precios, suscripciones, contenido de pago, calendario de publicación. Lo llevamos cada semana y tú lo ves todo.",
        },
        {
          id: "reseaux",
          titre: "Las redes",
          texte: "Instagram, TikTok, X, Reddit. Preparamos las ideas, los textos y el calendario. Tú lo validas antes de que salga.",
        },
        {
          id: "messages",
          titre: "Los mensajes",
          texte: "Una persona formada responde a tus fans según tus reglas. Muchas veces es ahí donde está la mayor parte de los ingresos.",
        },
      ],
      lien: "El detalle, servicio por servicio",
    },
    pourQui: {
      surtitre: "Para quién",
      note: "Si te ves en alguno de estos casos, deberíamos hablar.",
      titre: <>Para creadoras que quieren <em>delegar</em>.</>,
      paragraphes: [
        "Ya tienes una cuenta y pasas más tiempo respondiendo mensajes que creando. O quieres empezar, pero sin hacer a la vez de community manager, contable y atención al cliente.",
        "No buscamos necesariamente las cuentas más grandes. Buscamos creadoras constantes, que saben lo que quieren enseñar y lo que no.",
        "Tienes que tener 18 años o más. Verificamos tu identidad antes de firmar nada, sin excepción.",
      ],
    },
    compte: {
      surtitre: "Lo que nunca haremos",
      titre: <>Tu cuenta sigue siendo <em>tuya</em>.</>,
      paragraphes: [
        "La cuenta está a tu nombre y el dinero llega a tu cuenta bancaria, no a la nuestra. Después te facturamos nuestra comisión.",
        "No publicamos nada que no hayas aprobado, no enseñamos tu cara si no quieres y no nos quedamos tu contenido si te vas.",
      ],
      lien: "Cómo trabajamos, paso a paso",
    },
  },
  services: {
    surtitre: "Servicios",
    titre: <>Lo que hacemos,<br /><em>en concreto</em>.</>,
    intro: "Sin fórmulas mágicas. Esto es lo que pasa cada semana cuando trabajas con nosotros, y lo que esperamos de ti a cambio.",
    ceQueTuFais: "Lo que haces tú",
    ceQuonFait: "Lo que hacemos nosotros",
    liste: [
      {
        id: "compte",
        numero: "01",
        titre: "Gestión de la cuenta",
        intro: "Llevamos tu cuenta como una pequeña tienda: qué está en el escaparate, qué es de pago, a qué precio y cuándo.",
        toi: "Produces el contenido según un calendario que fijamos juntas y lo dejas en una carpeta compartida.",
        nous: "Publicamos, ajustamos precios y promociones, preparamos los envíos masivos y miramos cada semana qué funciona y qué no.",
        note: "Un resumen por escrito cada lunes, se lee en dos minutos.",
      },
      {
        id: "reseaux",
        numero: "02",
        titre: "Estrategia en redes sociales",
        intro: "Las redes sirven para atraer gente sin que te baneen. Cada plataforma tiene sus reglas, las conocemos y las respetamos.",
        toi: "Grabas los vídeos y las fotos a partir de una lista de ideas que te mandamos. La última palabra es tuya.",
        nous: "Escribimos los textos, elegimos los horarios, seguimos las tendencias y publicamos si nos das acceso.",
        note: "Si una idea no va contigo, dices que no. Y punto.",
      },
      {
        id: "messages",
        numero: "03",
        titre: "Chatting",
        intro: "Una persona del equipo responde a tus fans en tu nombre. Antes de empezar escribimos juntas una guía: tu tono, tus límites, lo que vendes y lo que no.",
        toi: "Rellenas esa guía al principio y la actualizas cuando quieras. Puedes leer las conversaciones en cualquier momento.",
        nous: "Respondemos todos los días, ofrecemos tu contenido en el momento adecuado y te avisamos de cualquier mensaje raro o insistente.",
        note: "Nadie se sale de tu guía. Si pasa, nos lo dices y lo corregimos el mismo día.",
      },
    ],
    outils: {
      surtitre: "¿Y las herramientas?",
      titre: <>Todo está <em>a la vista</em> para ti.</>,
      paragraphes: [
        "Conservas tus accesos. Puedes entrar cuando quieras y ver mensajes, ventas y publicaciones. Nunca cambiamos tu contraseña sin avisarte.",
        "Para hablar en el día a día usamos Instagram o WhatsApp, como prefieras. Tus archivos están en una carpeta compartida a la que solo acceden las personas que trabajan en tu cuenta.",
      ],
    },
  },
  methode: {
    surtitre: "Cómo trabajamos",
    titre: <>De la primera charla<br />al <em>primer mes</em>.</>,
    intro: "En cada paso sabes qué pasa, cuánto te cuesta y cómo parar si no te convence.",
    etapesTitre: "Los pasos",
    duree: "Duración:",
    etapes: [
      {
        numero: "01",
        titre: "La primera charla",
        paragraphes: [
          "Una videollamada o llamada de voz, con la cámara apagada si lo prefieres, o simplemente por mensaje: la llamada no es obligatoria. Nos cuentas en qué punto estás y te explicamos cómo trabajamos. Sin compromiso.",
        ],
        duree: "como prefieras",
      },
      {
        numero: "02",
        titre: "La auditoría de la cuenta",
        paragraphes: [
          "Si ya tienes cuenta, miramos tus cifras, tus precios y tus redes. Te devolvemos un documento sencillo: qué funciona, qué cambiaríamos y qué es razonable conseguir.",
          "Sin promesas con números. También te diremos si creemos que no podemos ayudarte.",
        ],
        duree: "48 horas",
      },
      {
        numero: "03",
        titre: "El contrato",
        paragraphes: [
          "Te mandamos el contrato antes de firmar, para que lo leas, se lo enseñes a quien quieras y nos hagas preguntas. La comisión, la duración y la rescisión están por escrito.",
          "En este paso verificamos tu identidad y tu edad.",
        ],
        duree: "el tiempo que necesites",
      },
      {
        numero: "04",
        titre: "El onboarding",
        paragraphes: [
          "Rellenamos juntas tu guía: lo que enseñas, lo que nunca enseñas, tu tono, tus horarios, los países que bloquear si no quieres que te reconozcan. Configuramos los accesos y la carpeta compartida.",
        ],
        duree: "2 a 3 días",
      },
      {
        numero: "05",
        titre: "El primer mes",
        paragraphes: [
          "Empezamos con las publicaciones y los mensajes. Reunión cada semana durante ese mes, porque es cuando más ajustamos. Al final, balance sincero: seguimos, cambiamos cosas o lo dejamos.",
        ],
        duree: "4 semanas",
      },
    ],
    commission: {
      surtitre: "La comisión",
      note: "La pregunta que se hace todo el mundo. Mejor responderla claro.",
      titre: <>Ganamos dinero <em>cuando tú ganas</em>.</>,
      intro: <>Nos quedamos con un <strong>40 %</strong> de lo que cobras de verdad, es decir, después de la parte que se queda la plataforma (20 % en OnlyFans). Sin cuota de entrada ni suscripción que pagarnos.</>,
      suite: [
        "El dinero llega a tu cuenta bancaria. Te mandamos una factura a principios de cada mes con el cálculo detallado, y puedes comprobar cada línea en tu panel.",
        "El porcentaje es el mismo para todas con el mismo nivel de servicio. Si te proponemos otra cosa, está en el contrato.",
      ],
    },
    confidentialite: {
      surtitre: "La confidencialidad",
      titre: "Tu nombre real no circula.",
      paragraphes: [
        "Solo las personas que trabajan en tu cuenta conocen tu identidad. Firman un compromiso de confidencialidad. Tu nombre real y tus datos personales nunca se comparten. Para promocionar la agencia, podemos usar tu nombre artístico y fotos que hayas aprobado: está escrito tal cual en el contrato.",
        "Si quieres seguir en el anonimato, te ayudamos: sin cara, sin tatuajes reconocibles, países bloqueados, un nombre de usuario distinto al de tus otras cuentas.",
        "Si te vas, borramos tu contenido y tus documentos de nuestras carpetas y te lo confirmamos por escrito.",
      ],
    },
  },
  faq: {
    surtitre: "FAQ",
    titre: <>Las preguntas<br />que <em>de verdad</em> nos hacen.</>,
    intro: "Si la tuya no está, escríbenos. Respondemos nosotros.",
    groupes: [
      { titre: "El contrato", questions: [0, 1, 2] },
      { titre: "El dinero", questions: [5, 7] },
      { titre: "Tu privacidad y tu cuenta", questions: [3, 4, 6] },
    ],
    questions: [
      {
        question: "¿Tengo que firmar un contrato?",
        reponse: "Sí, siempre. Es lo que te protege: la comisión, la duración, lo que hacemos y cómo terminar están por escrito. Lo recibes antes de firmar y puedes enseñárselo a quien quieras.",
      },
      {
        question: "¿Por cuánto tiempo me comprometo?",
        reponse: "El contrato dura 3 meses, renovable. El primer mes funciona como periodo de prueba: al final hacemos balance juntas y cualquiera de las dos partes puede decidir parar.",
      },
      {
        question: "¿Cómo lo dejo si no me convence?",
        reponse: "Nos mandas un mensaje por escrito (por email). No tienes que respetar ningún preaviso: ese mensaje basta. Te devolvemos todos tus accesos, cambiamos las contraseñas contigo y borramos tus archivos de nuestro lado. Sin penalizaciones ocultas. Si somos nosotros quienes lo dejamos, seguimos gestionando tu cuenta durante 30 días para que tengas tiempo de organizarte.",
      },
      {
        question: "¿Puedo seguir siendo anónima?",
        reponse: "Sí. Muchas creadoras nunca enseñan la cara. Adaptamos la estrategia: encuadres, nombre de usuario, bloqueo de países o regiones, redes separadas de tu vida personal. Tu nombre real nunca se usa: para nuestra propia promoción solo usamos tu nombre artístico y fotos que hayas aprobado.",
      },
      {
        question: "¿Quién tiene acceso a mi cuenta?",
        reponse: "Tú, primero y siempre. Después, solo las personas del equipo que trabajan en ella, y sabes quiénes son. Puedes quitar un acceso en cualquier momento.",
      },
      {
        question: "¿Cómo cobro?",
        reponse: "Directamente de la plataforma, en tu cuenta bancaria, como ahora. Nunca tocamos tu dinero. Te facturamos nuestra comisión cada mes.",
      },
      {
        question: "¿Alguien responde a mis fans por mí?",
        reponse: "Si quieres, sí, siguiendo la guía que escribimos contigo. También puedes quedarte con los mensajes y dejarnos el resto. Puedes leer todas las conversaciones.",
      },
      {
        question: "¿Tengo que pagar algo antes de empezar?",
        reponse: "No. Solo cobramos sobre lo que tú ganas. Si alguien te pide dinero por adelantado, desconfía, con nosotros o con cualquiera.",
      },
    ],
  },
  candidater: {
    surtitre: "Candidatura",
    titre: <>Háblanos<br />de <em>ti</em>.</>,
    intro: "Unas preguntas, unos minutos. Leemos cada respuesta y te contestamos, aunque sea para decir que no.",
    age: "Tienes que tener 18 años o más para enviar tu candidatura.",
    donnees: <>Tus respuestas solo sirven para estudiar tu candidatura. <Lien vers="legal" ancre="confidentialite">Qué hacemos con ellas</Lien>.</>,
    ecrire: <>¿Prefieres escribir? <LienInstagram>Instagram</LienInstagram> o <LienEmail>email</LienEmail>.</>,
    suite: {
      titre: "¿Y después?",
      etapes: [
        "Leemos tu candidatura.",
        "Te contactamos por llamada o por mensaje, como prefieras.",
        "Tú decides. No te comprometes a nada antes del contrato.",
      ],
    },
    titreFormulaire: "Formulario de candidatura",
    bientot: <><strong>El formulario llega pronto.</strong></>,
    enAttendant: <>Mientras tanto, escríbenos a <LienEmail /> o por Instagram (<LienInstagram />).</>,
    sansJs: "Activa JavaScript para ver el formulario, o escríbenos por email.",
  },
  legal: {
    surtitre: "Lo legal",
    titre: <>Aviso legal<br />y <em>privacidad</em>.</>,
    intro: "La versión corta y legible. Si algo no está claro, escríbenos.",
    miseAJour: "Actualizado el 1 de diciembre de 2026",
    blocs: [
      {
        titre: "Aviso legal",
        paragraphes: [],
        parties: [
          {
            titre: "Quién publica esta web",
            paragraphes: [
              <>Editor: {config.nom}<br />Contacto: <LienEmail /><br />Responsable de la publicación: {config.nom}</>,
            ],
          },
          {
            titre: "Quién aloja esta web",
            paragraphes: [
              "GitHub Pages, servicio de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos.",
            ],
          },
          {
            titre: "Contenido",
            paragraphes: [
              "Los textos y el diseño de esta web nos pertenecen. Esta web no contiene contenido para adultos. Nuestros servicios son solo para mayores de edad.",
            ],
          },
        ],
      },
      {
        id: "confidentialite",
        titre: "Política de privacidad",
        paragraphes: [
          "Aplicamos el RGPD (el reglamento europeo de protección de datos) y la ley aplicable en materia de protección de datos. En pocas palabras:",
        ],
        parties: [
          {
            titre: "Qué recogemos",
            paragraphes: [
              "Solo lo que nos das en el formulario de candidatura o por mensaje: tu nombre o nombre de usuario, cómo contactarte, los enlaces a tus cuentas y tus respuestas. Esta web no usa cookies publicitarias ni herramientas de analítica. Solo recuerda tu idioma en tu navegador, para no volver a preguntártelo.",
            ],
          },
          {
            titre: "Para qué",
            paragraphes: [
              "Para estudiar tu candidatura y contactarte. Es tu solicitud lo que nos lo permite (medidas precontractuales). No vendemos ni compartimos nada con fines comerciales.",
            ],
          },
          {
            titre: "Cuánto tiempo",
            paragraphes: [
              "Si no trabajamos juntas, borramos tu candidatura al cabo de 3 meses. Si trabajamos juntas, tus datos se guardan mientras dure el contrato y después el tiempo que exija la ley contable.",
            ],
          },
          {
            titre: "Quién más los ve",
            paragraphes: [
              "El formulario funciona con Google Forms (Google), que guarda las respuestas por nosotros. Las fuentes de la web se cargan desde Google Fonts, lo que envía tu dirección IP a Google. La web está alojada en GitHub. Cada proveedor tiene su propia política de privacidad.",
            ],
          },
          {
            titre: "Tus derechos",
            paragraphes: [
              <>Puedes pedir en cualquier momento ver tus datos, corregirlos, borrarlos, limitar su uso o recibir una copia. Basta con escribir a <LienEmail />. Respondemos en un mes como máximo.</>,
              "Si crees que no respetamos tus derechos, puedes presentar una reclamación ante la autoridad de protección de datos competente.",
            ],
          },
        ],
      },
    ],
    note: "Si esta traducción y la versión francesa no coinciden, se aplica la versión francesa.",
  },
}
