from blocs import *

CODE = "es"
DIR = "es/"
ROOT = "../"
SLUGS = {"accueil": "index.html", "services": "servicios.html", "methode": "como-trabajamos.html",
         "faq": "faq.html", "candidater": "candidatura.html", "legal": "aviso-legal.html"}
ANCRES = {"privacy": "privacidad", "commission": "comision"}
NAV = {"accueil": "Inicio", "services": "Servicios", "methode": "Cómo trabajamos",
       "faq": "FAQ", "candidater": "Candidatura"}
UI = {
    "skip": "Ir al contenido", "menu": "Menú", "fermer": "Cerrar", "nav": "Menú principal",
    "note_pied": "Respondemos nosotros. Sin bots, sin centralita.",
    "contact": "Contacto", "sur_insta": "en Instagram", "reste": "Lo demás",
    "mentions": "Aviso legal", "confidentialite": "Privacidad",
    "bas": "Solo para mayores de edad",
}

RACCOURCIS = [("services", "Lo que hacemos", "Cuenta, redes, mensajes"), ("methode", "Cómo trabajamos", "Los pasos y la comisión"), ("faq", "Preguntas frecuentes", "Contrato, pagos, anonimato"), ("candidater", "Candidatura", "Unos minutos")]

FIN = '''
<section class="fin">
  <div class="wrap reveal">
    <p class="kicker">¿Y ahora?</p>
    <h2>¿Lo <em>hablamos</em>?</h2>
    <p class="lead">Rellenas el formulario y te contactamos por llamada o por mensaje, como prefieras. Si no encaja, te lo decimos sin rodeos.</p>
    <p><a class="btn" href="@@candidater@@">Enviar candidatura</a></p>
  </div>
</section>
'''

ACCUEIL = hero("Gestión de creadoras", "Tú creas.<br><em>Nosotros</em>, el resto.",
  "Nos ocupamos de tu cuenta de OnlyFans, de tus redes y de tus mensajes. Tú haces el contenido y sigues teniendo el control de todo.",
  '''
    <div class="actions">
      <a class="btn" href="@@candidater@@">Enviar candidatura</a>
      <span class="petit">Unos minutos. Respondemos a todo el mundo.</span>
    </div>''') + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal">
      <p class="kicker">01 / De qué nos encargamos</p>
      <h2>Tres oficios,<br>un solo equipo.</h2>
    </div>''' + rows_list([
  row_simple("A", "La cuenta", "Precios, suscripciones, contenido de pago, calendario de publicación. Lo llevamos cada semana y tú lo ves todo."),
  row_simple("B", "Las redes", "Instagram, TikTok, X, Reddit. Preparamos las ideas, los textos y el calendario. Tú lo validas antes de que salga."),
  row_simple("C", "Los mensajes", "Una persona formada responde a tus fans según tus reglas. Muchas veces es ahí donde está la mayor parte de los ingresos."),
]) + '''
    <p class="reveal" style="margin-top:2rem"><a class="btn btn-ghost" href="@@services@@">El detalle, servicio por servicio</a></p>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">02 / Para quién</p>
      <p class="note">Si te ves en alguno de estos casos, deberíamos hablar.</p>
    </div>
    <div class="prose reveal">
      <h2>Para creadoras que quieren <em>delegar</em>.</h2>
      <p>Ya tienes una cuenta y pasas más tiempo respondiendo mensajes que creando. O quieres empezar, pero sin hacer a la vez de community manager, contable y atención al cliente.</p>
      <p>No buscamos necesariamente las cuentas más grandes. Buscamos creadoras constantes, que saben lo que quieren enseñar y lo que no.</p>
      <p>Tienes que tener 18 años o más. Verificamos tu identidad antes de firmar nada, sin excepción.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap moi">
    <figure class="reveal">
      <img src="@@root@@assets/img/manager.webp" alt="[À REMPLIR : prénom du manager]" width="800" height="1000" loading="lazy" decoding="async">
      <figcaption>[À REMPLIR : ta photo, en WebP, 800 × 1000 px]</figcaption>
    </figure>
    <div class="prose reveal">
      <p class="kicker">03 / Quién te responde</p>
      <p class="pull">«Prefiero llevar pocas cuentas, y bien.»</p>
      <p class="todo" style="display:inline-block;margin-top:.8rem">[À REMPLIR : phrase d'exemple, remplace-la par la tienne]</p>
      <p style="margin-top:1.5rem"><span class="todo">[À REMPLIR]</span> Dos o tres frases sobre ti: tu nombre, desde cuándo haces esto, por qué montaste la agencia. Nada de currículum, solo lo que una creadora quiere saber antes de llamarte.</p>
      <p class="note">Aquí irán las opiniones de creadoras, cuando nos den permiso para publicarlas.</p>
    </div>
  </div>
</section>

<section class="section sombre">
  <div class="wrap cols cols-inv">
    <div class="reveal">
      <p class="kicker">04 / Lo que nunca haremos</p>
      <h2>Tu cuenta sigue siendo <em>tuya</em>.</h2>
    </div>
    <div class="prose reveal">
      <p>La cuenta está a tu nombre y el dinero llega a tu cuenta bancaria, no a la nuestra. Después te facturamos nuestra comisión.</p>
      <p>No publicamos nada que no hayas aprobado, no enseñamos tu cara si no quieres y no nos quedamos tu contenido si te vas.</p>
      <p><a href="@@methode@@">Cómo trabajamos, paso a paso</a></p>
    </div>
  </div>
</section>
''' + FIN

T, N = "Lo que haces tú", "Lo que hacemos nosotros"
SERVICES = hero("02 / Servicios", "Lo que hacemos,<br><em>en concreto</em>.",
  "Sin fórmulas mágicas. Esto es lo que pasa cada semana cuando trabajas con nosotros, y lo que esperamos de ti a cambio.") + '''
<section class="section">
  <div class="wrap">''' + rows_list([
  service("01", "Gestión de la cuenta",
    "Llevamos tu cuenta como una pequeña tienda: qué está en el escaparate, qué es de pago, a qué precio y cuándo.",
    "Produces el contenido según un calendario que fijamos juntas y lo dejas en una carpeta compartida.",
    "Publicamos, ajustamos precios y promociones, preparamos los envíos masivos y miramos cada semana qué funciona y qué no.",
    "Un resumen por escrito cada lunes, se lee en dos minutos.", T, N),
  service("02", "Estrategia en redes sociales",
    "Las redes sirven para atraer gente sin que te baneen. Cada plataforma tiene sus reglas, las conocemos y las respetamos.",
    "Grabas los vídeos y las fotos a partir de una lista de ideas que te mandamos. La última palabra es tuya.",
    "Escribimos los textos, elegimos los horarios, seguimos las tendencias y publicamos si nos das acceso.",
    "Si una idea no va contigo, dices que no. Y punto.", T, N),
  service("03", "Chatting",
    "Una persona del equipo responde a tus fans en tu nombre. Antes de empezar escribimos juntas una guía: tu tono, tus límites, lo que vendes y lo que no.",
    "Rellenas esa guía al principio y la actualizas cuando quieras. Puedes leer las conversaciones en cualquier momento.",
    "Respondemos todos los días, ofrecemos tu contenido en el momento adecuado y te avisamos de cualquier mensaje raro o insistente.",
    "Nadie se sale de tu guía. Si pasa, nos lo dices y lo corregimos el mismo día.", T, N),
]) + '''
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">¿Y las herramientas?</p></div>
    <div class="prose reveal">
      <h2>Todo está <em>a la vista</em> para ti.</h2>
      <p>Conservas tus accesos. Puedes entrar cuando quieras y ver mensajes, ventas y publicaciones. Nunca cambiamos tu contraseña sin avisarte.</p>
      <p>Para hablar en el día a día usamos ''' + todo("[À REMPLIR : Telegram, WhatsApp…]") + '''. Tus archivos están en una carpeta compartida a la que solo acceden las personas que trabajan en tu cuenta.</p>
    </div>
  </div>
</section>
''' + FIN

D = "Duración"
METHODE = hero("03 / Cómo trabajamos", "De la primera charla<br>al <em>primer mes</em>.",
  "En cada paso sabes qué pasa, cuánto te cuesta y cómo parar si no te convence.") + '''
<section class="section">
  <div class="wrap">
    <div class="section-head reveal"><p class="kicker">Los pasos</p></div>''' + rows_list([
  etape("01", "La primera charla", "<p>Una videollamada o llamada de voz, con la cámara apagada si lo prefieres, o simplemente por mensaje: la llamada no es obligatoria. Nos cuentas en qué punto estás y te explicamos cómo trabajamos. Sin compromiso.</p>", "como prefieras", D),
  etape("02", "La auditoría de la cuenta", "<p>Si ya tienes cuenta, miramos tus cifras, tus precios y tus redes. Te devolvemos un documento sencillo: qué funciona, qué cambiaríamos y qué es razonable conseguir.</p><p>Sin promesas con números. También te diremos si creemos que no podemos ayudarte.</p>", todo("[À REMPLIR]"), D),
  etape("03", "El contrato", "<p>Te mandamos el contrato antes de firmar, para que lo leas, se lo enseñes a quien quieras y nos hagas preguntas. La comisión, la duración y la rescisión están por escrito.</p><p>En este paso verificamos tu identidad y tu edad.</p>", "el tiempo que necesites", D),
  etape("04", "El onboarding", "<p>Rellenamos juntas tu guía: lo que enseñas, lo que nunca enseñas, tu tono, tus horarios, los países que bloquear si no quieres que te reconozcan. Configuramos los accesos y la carpeta compartida.</p>", todo("[À REMPLIR]"), D),
  etape("05", "El primer mes", "<p>Empezamos con las publicaciones y los mensajes. Reunión cada semana durante ese mes, porque es cuando más ajustamos. Al final, balance sincero: seguimos, cambiamos cosas o lo dejamos.</p>", "4 semanas", D),
]) + '''
  </div>
</section>

<section class="section sombre" id="@@#commission@@">
  <div class="wrap cols">
    <div class="reveal">
      <p class="kicker">La comisión</p>
      <p class="note">La pregunta que se hace todo el mundo. Mejor responderla claro.</p>
    </div>
    <div class="prose reveal">
      <h2>Ganamos dinero <em>cuando tú ganas</em>.</h2>
      <p>Nos quedamos con un <span class="todo">[À REMPLIR] %</span> de lo que cobras de verdad, es decir, después de la parte que se queda la plataforma (20 % en OnlyFans). Sin cuota de entrada ni suscripción que pagarnos. <span class="todo">[À VALIDER]</span></p>
      <div class="calcul">
        Tus fans gastan .............. 100 €<br>
        La plataforma se queda ........ 20 €<br>
        Tú cobras ..................... 80 €<br>
        Nuestra parte ...... 80 € × <b>[À REMPLIR] %</b>
      </div>
      <p style="margin-top:1.2rem">El dinero llega a tu cuenta bancaria. Te mandamos una factura a principios de cada mes con el cálculo detallado, y puedes comprobar cada línea en tu panel.</p>
      <p>El porcentaje es el mismo para todas con el mismo nivel de servicio. Si te proponemos otra cosa, está en el contrato.</p>
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap cols">
    <div class="reveal"><p class="kicker">La confidencialidad</p></div>
    <div class="prose reveal">
      <h2>Tu nombre real no circula.</h2>
      <p>Solo las personas que trabajan en tu cuenta conocen tu identidad. Firman un compromiso de confidencialidad. Nunca hablamos de ti con otras creadoras y nunca te mostramos en esta web sin tu permiso por escrito.</p>
      <p>Si quieres seguir en el anonimato, te ayudamos: sin cara, sin tatuajes reconocibles, países bloqueados, un nombre de usuario distinto al de tus otras cuentas.</p>
      <p>Si te vas, borramos tu contenido y tus documentos de nuestras carpetas y te lo confirmamos por escrito.</p>
    </div>
  </div>
</section>
''' + FIN

FAQ = hero("04 / FAQ", "Las preguntas<br>que <em>de verdad</em> nos hacen.",
  "Si la tuya no está, escríbenos. Respondemos nosotros.") + '''
<section class="section">
  <div class="wrap faq">
''' + faq([
 ("¿Tengo que firmar un contrato?",
  "Sí, siempre. Es lo que te protege: la comisión, la duración, lo que hacemos y cómo terminar están por escrito. Lo recibes antes de firmar y puedes enseñárselo a quien quieras."),
 ("¿Por cuánto tiempo me comprometo?",
  "El contrato dura " + todo("[À REMPLIR]") + ". El primer mes funciona como periodo de prueba: al final hacemos balance juntas y cualquiera de las dos partes puede decidir parar."),
 ("¿Cómo lo dejo si no me convence?",
  "Nos mandas un mensaje por escrito (por email). El preaviso es de " + todo("[À REMPLIR]") + ". Mientras tanto te devolvemos todos tus accesos, cambiamos las contraseñas contigo y borramos tus archivos de nuestro lado. Sin penalizaciones ocultas."),
 ("¿Puedo seguir siendo anónima?",
  "Sí. Muchas creadoras nunca enseñan la cara. Adaptamos la estrategia: encuadres, nombre de usuario, bloqueo de países o regiones, redes separadas de tu vida personal. Esta web no menciona a ninguna creadora sin su permiso por escrito."),
 ("¿Quién tiene acceso a mi cuenta?",
  "Tú, primero y siempre. Después, solo las personas del equipo que trabajan en ella, y sabes quiénes son. Puedes quitar un acceso en cualquier momento."),
 ("¿Cómo cobro?",
  "Directamente de la plataforma, en tu cuenta bancaria, como ahora. Nunca tocamos tu dinero. Te facturamos nuestra comisión cada mes."),
 ("¿Alguien responde a mis fans por mí?",
  "Si quieres, sí, siguiendo la guía que escribimos contigo. También puedes quedarte con los mensajes y dejarnos el resto. Puedes leer todas las conversaciones."),
 ("¿Tengo que pagar algo antes de empezar?",
  "No. Solo cobramos sobre lo que tú ganas. Si alguien te pide dinero por adelantado, desconfía, con nosotros o con cualquiera. " + todo("[À VALIDER]")),
]) + '''
  </div>
</section>
''' + FIN

CANDIDATER = hero("05 / Candidatura", "Háblanos<br>de <em>ti</em>.",
  "Unas preguntas, unos minutos. Leemos cada respuesta y te contestamos, aunque sea para decir que no.") + '''
<section class="section">
  <div class="wrap cols">
    <div class="reveal">
      <p class="note">Tienes que tener 18 años o más para enviar tu candidatura.</p>
      <p style="margin-top:1.5rem;font-size:.92rem;color:var(--gris)">Tus respuestas solo sirven para estudiar tu candidatura. <a href="@@legal@@#@@#privacy@@">Qué hacemos con ellas</a>.</p>
      <p style="font-size:.92rem;color:var(--gris)">¿Prefieres escribir? <a href="#" data-lien="instagram">Instagram</a> o <a href="#" data-lien="email">email</a>.</p>
    </div>
    <div class="form-zone reveal" id="tally" data-titre="Formulario de candidatura">
      <div class="form-fallback" hidden>
        <p><strong>El formulario llega pronto.</strong></p>
        <p>Mientras tanto, escríbenos a <a href="#" data-lien="email" data-c="email">[EMAIL]</a> o por Instagram (<a href="#" data-lien="instagram" data-c="instagram">[INSTAGRAM]</a>).</p>
      </div>
      <noscript><p class="form-fallback">Activa JavaScript para ver el formulario, o escríbenos por email.</p></noscript>
    </div>
  </div>
</section>
'''

LEGAL = hero("Lo legal", "Aviso legal<br>y <em>privacidad</em>.",
  "La versión corta y legible. Si algo no está claro, escríbenos.") + '''
<section class="section">
  <div class="wrap cols">
    <div><p class="note">Actualizado el <span class="todo">[À REMPLIR : date]</span></p></div>
    <div class="prose legal">
      <h2>Aviso legal</h2>
      <h3>Quién publica esta web</h3>
      <p><span data-c="nom">[NOM_AGENCE]</span>, <span class="todo">[À REMPLIR : forme juridique, ex. SRL ou personne physique]</span><br>
      Número de empresa: <span class="todo">[À REMPLIR]</span><br>
      Número de IVA: <span class="todo">[À REMPLIR]</span><br>
      Dirección: <span class="todo">[À REMPLIR]</span><br>
      Contacto: <a href="#" data-lien="email" data-c="email">[EMAIL]</a><br>
      Responsable de la publicación: <span class="todo">[À REMPLIR]</span></p>
      <h3>Quién aloja esta web</h3>
      <p>GitHub Pages, servicio de GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, Estados Unidos.</p>
      <h3>Contenido</h3>
      <p>Los textos y el diseño de esta web nos pertenecen. Esta web no contiene contenido para adultos. Nuestros servicios son solo para mayores de edad.</p>

      <h2 id="@@#privacy@@">Política de privacidad</h2>
      <p>Aplicamos el RGPD (el reglamento europeo de protección de datos) y la ley aplicable en materia de protección de datos. En pocas palabras:</p>
      <h3>Qué recogemos</h3>
      <p>Solo lo que nos das en el formulario de candidatura o por mensaje: tu nombre o nombre de usuario, cómo contactarte, los enlaces a tus cuentas y tus respuestas. Esta web no usa cookies publicitarias ni herramientas de analítica. Solo recuerda tu idioma en tu navegador, para no volver a preguntártelo. <span class="todo">[À VALIDER si tu ajoutes un outil de stats]</span></p>
      <h3>Para qué</h3>
      <p>Para estudiar tu candidatura y contactarte. Es tu solicitud lo que nos lo permite (medidas precontractuales). No vendemos ni compartimos nada con fines comerciales.</p>
      <h3>Cuánto tiempo</h3>
      <p>Si no trabajamos juntas, borramos tu candidatura al cabo de <span class="todo">[À REMPLIR : ex. 6 mois]</span>. Si trabajamos juntas, tus datos se guardan mientras dure el contrato y después el tiempo que exija la ley contable.</p>
      <h3>Quién más los ve</h3>
      <p>El formulario funciona con Google Forms (Google), que guarda las respuestas por nosotros. Las fuentes de la web se cargan desde Google Fonts, lo que envía tu dirección IP a Google. La web está alojada en GitHub. Cada proveedor tiene su propia política de privacidad.</p>
      <h3>Tus derechos</h3>
      <p>Puedes pedir en cualquier momento ver tus datos, corregirlos, borrarlos, limitar su uso o recibir una copia. Basta con escribir a <a href="#" data-lien="email" data-c="email">[EMAIL]</a>. Respondemos en un mes como máximo.</p>
      <p>Si crees que no respetamos tus derechos, puedes presentar una reclamación ante la autoridad de protección de datos competente.</p>
      <p class="note">Si esta traducción y la versión francesa no coinciden, se aplica la versión francesa.</p>
    </div>
  </div>
</section>
'''

PAGES = {
  "accueil": ("[NOM_AGENCE] · Gestión de cuentas de creadoras", "Gestionamos tu cuenta, tus redes y tus mensajes para que te centres en tu contenido.", ACCUEIL),
  "services": ("Servicios · [NOM_AGENCE]", "Gestión de la cuenta, estrategia en redes y chatting. Lo que hacemos de verdad, semana a semana.", SERVICES),
  "methode": ("Cómo trabajamos · [NOM_AGENCE]", "Los pasos, de la primera charla al primer mes. La comisión explicada sin rodeos y cómo protegemos tu privacidad.", METHODE),
  "faq": ("FAQ · [NOM_AGENCE]", "Contrato, duración, rescisión, anonimato, acceso a la cuenta, pagos: las preguntas reales, respuestas claras.", FAQ),
  "candidater": ("Candidatura · [NOM_AGENCE]", "Rellena el formulario y te contactamos por llamada o por mensaje, sin compromiso.", CANDIDATER),
  "legal": ("Aviso legal y privacidad · [NOM_AGENCE]", "Aviso legal y política de privacidad, en versión sencilla.", LEGAL),
}
