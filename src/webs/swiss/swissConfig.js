// Swiss Consulting — configuración de los dos funnels (Portillo / Lukas).
// Todo el copy vive aquí; las páginas (SwissLanding / SwissVsl / SwissThx) son
// genéricas y se renderizan a partir del owner.
//
// ▸ PENDIENTE DE RELLENAR cuando lleguen los enlaces reales:
//   - ghlCalendarUrl : URL de embed del calendario GHL (popup de reserva).
//   - vsl.videoUrl   : embed del vídeo-diagnóstico (Wistia/YouTube/Vimeo).
//   - thx.videoUrl   : embed de la 2ª VSL (cómo preparar la llamada/cita).
//   - landing.testimonials : testimonios reales (hoy placeholders).
// Mientras estén vacíos, el vídeo muestra un poster y el botón de reserva
// avisa de que falta configurar el calendario.

export const SWISS = {
  portillo: {
    owner: 'portillo',
    person: 'Alejandro',
    leadOwner: 'portillo',
    routes: {
      landing: '/swiss-consulting',
      vsl: '/swiss-consulting/diagnostico',
      thx: '/swiss-consulting/reservada',
    },
    // TODO: pegar URL de embed del calendario GHL de Portillo.
    ghlCalendarUrl: '',

    landing: {
      docTitle: 'Test de viabilidad para emigrar a Suiza | Swiss Consulting',
      badge: '+300 personas ya dieron el salto · Test de viabilidad',
      pill: 'Test de viabilidad · 2 minutos',
      heroTitle: 'Descubre si estás listo para emigrar a Suiza (y los errores que comete casi todo el mundo al llegar)',
      heroSubtitle: 'Responde el test de abajo y recibirás un diagnóstico en vídeo de Alejandro — que pasó de un almacén de congelados en Málaga a vivir en Suiza ganando más del doble — con tu punto de partida y los siguientes pasos para dar el salto con un método.',
      heroCta: 'Hacer el test ahora',
      bullets: [
        'Un método paso a paso',
        'Te guía alguien que hizo el mismo camino desde cero',
        '+300 personas ya acompañadas',
      ],
      testimonials: [
        { quote: '[Frase: de dónde salía → dónde está hoy en Suiza]', meta: '[micro-dato verificable]', name: '[Testimonio 1 — por confirmar]' },
        { quote: '[Frase: de dónde salía → dónde está hoy en Suiza]', meta: '[micro-dato verificable]', name: '[Testimonio 2 — por confirmar]' },
        { quote: '[Frase: de dónde salía → dónde está hoy en Suiza]', meta: '[micro-dato verificable]', name: '[Testimonio 3 — por confirmar]' },
      ],
      formTitle: '¿A dónde enviamos tu diagnóstico?',
      formSubtitle: 'Recibirás un vídeo con tu punto de partida y los siguientes pasos, según tus respuestas.',
      fields: [
        {
          key: 'punto',
          label: '¿En qué punto estás con lo de emigrar a Suiza?',
          options: [
            'Es solo una idea',
            'Lo tengo decidido, me voy sí o sí',
            'Ya tengo fecha o estoy a punto de dar el paso',
            'Ya estoy en Suiza y me está costando',
          ],
        },
        {
          key: 'frena',
          label: '¿Qué es lo que más te frena ahora mismo?',
          options: [
            'El idioma',
            'El dinero para arrancar',
            'Encontrar trabajo antes de quemar mis ahorros',
            'No saber por dónde empezar / el papeleo',
            'El miedo a dejarlo todo y que salga mal',
          ],
        },
        {
          key: 'dedica',
          label: '¿A qué te dedicas ahora?',
          options: [
            'Tengo trabajo en España',
            'Estoy sin trabajo buscando salida',
            'Freelance / por mi cuenta',
            'Estudio o acabo de terminar',
          ],
        },
      ],
      submit: 'Ver mi diagnóstico personalizado',
      microcopy: 'Gratis · Sin compromiso · Lo recibes al instante',
      seals: null,
      disclaimer: 'Swiss Consulting es un programa de acompañamiento y formación para emigrar a Suiza, no una agencia de colocación.',
      encajaTitle: 'Este programa encaja si…',
      encaja: [
        'Quieres emigrar pero no sabes por dónde empezar',
        'Estás harto de consejos contradictorios de redes',
        'Quieres dar el paso con un plan, no a la aventura',
      ],
      garantiaTitle: 'No te dejamos a medias',
      garantia: 'Si das el paso y sigues el proceso, te acompañamos hasta que estés instalado en Suiza. Tan en serio nos lo tomamos que el programa incluye una garantía — Alejandro te explica cómo funciona en el plan personalizado.',
    },

    vsl: {
      docTitle: 'Tu diagnóstico · Swiss Consulting',
      progress: 'Paso 2 de 2 — Tu diagnóstico está listo',
      pill: 'Solo para ti · Basado en tus respuestas',
      title: ['Mira este vídeo completo.', 'Tu punto de partida está aquí.'],
      subtitle: 'Alejandro te explica, según lo que respondiste, qué te falta para dar el salto a Suiza con un método — y cómo sería hacerlo acompañado en lugar de a ciegas.',
      // TODO: embed del vídeo-diagnóstico.
      videoUrl: '',
      videoOverlay: 'Pulse aquí para activar el sonido',
      reservaTitle: '¿Quieres que te acompañemos a dar el paso contigo?',
      reservaText: 'Reserva una llamada gratuita con Alejandro. Revisamos tu situación, tu punto de partida y por dónde empezar, y te explicamos cómo funciona el acompañamiento para emigrar a Suiza.',
      reservaCta: 'Reservar mi llamada con Alejandro',
      reservaMicro: 'Llamada gratuita · Sin compromiso · 20 minutos',
      pointsTitle: 'En la llamada vamos a ver',
      points: [
        { t: 'Tu punto de partida', b: 'Tu situación, tus ahorros y tu objetivo para ver si Suiza encaja contigo ahora.' },
        { t: 'Lo que la mayoría hace mal al llegar', b: 'Los errores que se pagan caros — idioma, papeleo, vivienda, trabajo — y cómo evitarlos.' },
        { t: 'Tu plan para emigrar', b: 'Cómo sería tu camino paso a paso adaptado a tu caso, no consejos genéricos.' },
        { t: 'Los próximos pasos', b: 'Qué harías en las próximas semanas para empezar a moverte con claridad.' },
      ],
      garantiaTitle: 'No te dejamos a medias',
      garantia: 'Si das el paso y sigues el proceso, te acompañamos hasta que estés instalado en Suiza. Alejandro te explica las condiciones en la llamada.',
    },

    thx: {
      docTitle: 'Llamada reservada · Swiss Consulting',
      progress: 'Listo — Tu llamada está reservada',
      pill: 'Cita confirmada',
      title: 'Tu llamada con Alejandro está reservada ✅',
      subtitle: 'Te hemos enviado los detalles por email y WhatsApp. Antes de la llamada, mira este vídeo de un minuto — te explica cómo sacarle el máximo partido.',
      // TODO: embed de la 2ª VSL.
      videoUrl: '',
      videoOverlay: 'Pulse aquí para activar el sonido',
      pointsTitle: 'Para que la llamada te sirva de verdad',
      points: [
        { t: 'Apúntala y reserva el hueco', b: 'Bloquea esos 30 minutos en tu calendario. Si surge algo, avísanos con tiempo y la movemos — pero la mayoría de gente que falta es la que no la apunta.' },
        { t: 'Ven con tu situación clara', b: 'Piensa en dónde estás ahora, qué te frena y qué te gustaría conseguir en Suiza. Cuanto más claro lo tengas, más concreta será la llamada.' },
        { t: 'Busca un sitio tranquilo', b: 'Conéctate desde un lugar sin ruido y con buena cobertura. Son 30 minutos en los que vais a hablar de algo importante para ti.' },
        { t: 'Trae tus dudas', b: 'Lo que sea que te preocupe — idioma, dinero, trabajo, papeleo. Es el momento de resolverlo con alguien que ya hizo el camino.' },
      ],
      refuerzo: 'Alejandro pasó de un almacén de congelados en Málaga a vivir en Suiza, y ya ha acompañado a +300 personas a hacer el mismo camino. En esta llamada te va a dar claridad sobre el tuyo.',
    },
  },

  lukas: {
    owner: 'lukas',
    person: 'Lukas',
    leadOwner: 'lukas',
    routes: {
      landing: '/swiss-seguros',
      vsl: '/swiss-seguros/diagnostico',
      thx: '/swiss-seguros/reservada',
    },
    // TODO: pegar URL de embed del calendario GHL de Lukas.
    ghlCalendarUrl: '',

    landing: {
      docTitle: 'Test de cobertura de seguros en Suiza | Swiss Consulting',
      badge: '+250 personas ya lo tienen claro · Test de 2 minutos',
      pill: 'Test de cobertura · 2 minutos',
      heroTitle: 'Descubre si estás bien cubierto en Suiza (o si te falta algo importante)',
      heroSubtitle: 'Responde el test de abajo y recibirás un diagnóstico en vídeo de Lukas — que llegó a Suiza siendo obrero sin entender el sistema y hoy ayuda a hispanohablantes a entenderlo — sobre qué tienes contratado, qué te cubre de verdad y qué deberías revisar.',
      heroCta: 'Hacer el test ahora',
      bullets: [
        'El sistema suizo explicado en tu idioma, sin tecnicismos',
        'Te lo explica alguien que pasó por lo mismo que tú',
        '+250 personas ya saben qué tienen y por qué',
      ],
      testimonials: [
        { quote: '[Frase: de no entender nada → tener su seguro claro]', meta: '[micro-dato verificable]', name: '[Testimonio 1 — por confirmar]' },
        { quote: '[…]', meta: '[micro-dato verificable]', name: '[Testimonio 2 — por confirmar]' },
        { quote: '[…]', meta: '[micro-dato verificable]', name: '[Testimonio 3 — por confirmar]' },
      ],
      formTitle: '¿A dónde enviamos tu diagnóstico?',
      formSubtitle: 'Recibirás un vídeo con qué revisar de tu seguro, según tus respuestas.',
      fields: [
        {
          key: 'situacion',
          label: '¿Cuál es tu situación con el seguro en Suiza?',
          options: [
            'Acabo de llegar (o llego en breve)',
            'Llevo años con el mismo y no lo he revisado',
            'Lo tengo pero no sé si está bien montado',
          ],
        },
        {
          key: 'preocupa',
          label: '¿Qué es lo que más te preocupa?',
          options: [
            'No sé si estoy bien cubierto',
            'No entiendo qué tengo contratado',
            'Trabajo pocas horas y no sé si estoy protegido',
            'Me preocupa un accidente o una baja',
            'No sé por dónde empezar',
          ],
        },
        {
          key: 'trabajas',
          label: '¿Cómo trabajas ahora mismo?',
          options: [
            'Contrato fijo',
            'Por horas o temporal',
            'Freelance / autónomo',
            'Aún no trabajo / buscando',
          ],
        },
      ],
      submit: 'Ver mi diagnóstico personalizado',
      microcopy: 'Gratis · Sin compromiso · Lo recibes al instante',
      seals: ['Acompañamiento', 'Datos protegidos', '2 minutos'],
      disclaimer: 'Swiss Consulting ofrece asesoría sobre seguros para hispanohablantes en Suiza. El seguro básico es obligatorio y su cobertura está definida por ley.',
      encajaTitle: 'Este test es para ti si…',
      encaja: [
        'Llevas años con el mismo seguro y nunca lo revisaste',
        'No tienes claro qué te cubre de verdad lo que pagas',
        'Acabas de llegar y no sabes por dónde empezar',
      ],
      garantiaTitle: 'Quién es Lukas',
      garantia: 'Lukas llegó a Suiza siendo obrero, sin entender nada del sistema. Le tocó aprenderlo a base de golpes. Hoy ayuda a hispanohablantes a entender qué tienen contratado y por qué — sin tecnicismos y en su idioma. Ya lo han hecho con él +250 personas.',
    },

    vsl: {
      docTitle: 'Tu diagnóstico de seguro · Swiss Consulting',
      progress: 'Paso 2 de 2 — Tu diagnóstico está listo',
      pill: 'Solo para ti · Basado en tus respuestas',
      title: ['Mira este vídeo completo.', 'Tu diagnóstico está aquí.'],
      subtitle: 'Lukas te explica, según lo que respondiste, qué deberías revisar de tu seguro en Suiza — y cómo dejar de pagar a ciegas para entender de una vez qué tienes y por qué.',
      videoUrl: '',
      videoOverlay: 'Pulse aquí para activar el sonido',
      reservaTitle: '¿Quieres que lo revisemos juntos?',
      reservaText: 'Reserva una cita gratuita con Lukas. Repasáis qué tienes contratado, qué te cubre de verdad y qué te conviene según tu situación. Si estás en Suiza podéis veros en oficina; si no, por videollamada.',
      reservaCta: 'Reservar mi cita con Lukas',
      reservaMicro: 'Cita gratuita · Sin compromiso · Oficina o videollamada',
      pointsTitle: 'En la cita vamos a ver',
      points: [
        { t: 'Qué tienes contratado', b: 'Repasamos tu seguro actual para que entiendas, sin tecnicismos, qué estás pagando y por qué.' },
        { t: 'Si estás bien cubierto', b: 'Dónde puedes tener un hueco — accidentes, baja, horas trabajadas — y qué te falta para estar tranquilo.' },
        { t: 'Qué te conviene según tu caso', b: 'Cómo dejar tu cobertura montada para tu situación concreta, no la del vecino.' },
        { t: 'Los próximos pasos', b: 'Qué tendrías que hacer y en qué plazos, con todo claro y sin prisas.' },
      ],
      garantiaTitle: 'Quién es Lukas',
      garantia: 'Lukas llegó a Suiza siendo obrero y le tocó entender el sistema a base de golpes. Hoy lo explica en tu idioma y ya lo ha hecho con +250 personas. En esta cita vas a salir sabiendo exactamente qué tienes y qué te falta.',
    },

    thx: {
      docTitle: 'Cita reservada · Swiss Consulting',
      progress: 'Listo — Tu cita está reservada',
      pill: 'Cita confirmada',
      title: 'Tu cita con Lukas está reservada ✅',
      subtitle: 'Te hemos enviado los detalles por email y WhatsApp. Antes de la cita, mira este vídeo de un minuto — te explica cómo aprovecharla al máximo.',
      videoUrl: '',
      videoOverlay: 'Pulse aquí para activar el sonido',
      pointsTitle: 'Para que la cita te sirva de verdad',
      points: [
        { t: 'Apúntala y reserva el hueco', b: 'Bloquea ese rato en tu calendario. Si surge algo, avísanos con tiempo y la movemos — pero la mayoría de gente que falta es la que no la apunta.' },
        { t: 'Ten a mano tu seguro actual', b: 'Si lo tienes, busca tu póliza o lo que estés pagando ahora. Con eso delante, Lukas te dice en minutos qué está bien y qué no.' },
        { t: 'Piensa en tus dudas', b: 'Lo que sea que no entiendas de tu cobertura — qué te cubre, qué pasa si tienes un accidente, si pagas de más. Es el momento de resolverlo.' },
        { t: 'Busca un sitio tranquilo (si es por videollamada)', b: 'Conéctate desde un lugar sin ruido y con buena cobertura para aprovechar el rato.' },
      ],
      refuerzo: 'Lukas llegó a Suiza siendo obrero, sin entender nada del sistema. Hoy lo explica en tu idioma y ya lo ha hecho con +250 personas. Sales de la cita sabiendo exactamente qué tienes y qué te falta.',
    },
  },
}

export function getSwissConfig(owner) {
  return SWISS[owner] || SWISS.portillo
}
