// Lead magnet — listado de empresas en Suiza con email de contacto.
// Fuente: clients/detras-de-camara/contact-lists/Trabajos En Suiza.pdf
// (Documento creado por Lukas Acedo y Alejandro Portillo).
//
// Cada bucket tiene un "perfil" con el que matchea contra las respuestas
// del form de /suizatrabajo para ordenar la lista personalizada.

export const SECCIONES = [
  {
    key: 'rrhh',
    label: 'Nivel 1 · RRHH directos (prioridad alta)',
    descripcion: 'Contactos directos a RRHH y gerencia. Aplica primero aquí.',
    color: '#EF4444',
    perfiles: ['cualificado', 'estable'],
    empresas: [
      { empresa: 'k kiosk (Grupo Valora)',  email: 'jobs@valora.com',          tipo: 'RRHH directo' },
      { empresa: 'Runway 34 (Restauración)', email: 'hr@runway34.ch',           tipo: 'RRHH directo' },
      { empresa: 'Central Plaza Hotel',      email: 'personal@central.ch',      tipo: 'RRHH directo' },
      { empresa: 'Fred Hotels (Cadena)',     email: 'jobs@fred.ch',             tipo: 'RRHH directo' },
      { empresa: 'Villa Florhof (Hotel)',    email: 'career@villaflorhof.com',  tipo: 'RRHH directo' },
      { empresa: 'Bauerschaenke (Gastro)',   email: 'hr@bauerschaenke.ch',      tipo: 'RRHH directo' },
      { empresa: 'Zum Koenigstuhl',          email: 'bewerbung@koenigstuhl.ch', tipo: 'RRHH directo' },
      { empresa: 'TINYFISH Sushi',           email: 'hr@tinyfish.ch',           tipo: 'RRHH directo' },
      { empresa: 'Hotel Schweizerhof',       email: 'nzaremba@hotelschweizerhof.com', tipo: 'Contacto personal' },
      { empresa: 'AMERON Bellerive au Lac',  email: 'flora@ameronhotels.com',   tipo: 'Contacto personal' },
    ],
  },
  {
    key: 'hoteleria',
    label: 'Hotelería y alojamiento',
    descripcion: 'Enfoca el CV hacia servicio al cliente y excelencia operativa.',
    color: '#3B82F6',
    perfiles: ['estable', 'cualificado'],
    empresas: [
      { empresa: 'The Dolder Grand',       email: 'front.office@thedoldergrand.com' },
      { empresa: 'Ruby Mimi Hotel & Bar',  email: 'info@ruby-hotels.com' },
      { empresa: 'Hotel Montana Zurich',   email: 'reservation@hotelmontana.ch' },
      { empresa: 'Hotel St. Gotthard',     email: 'reservation@hotelstgotthard.ch' },
      { empresa: 'Hotel Swiss Night',      email: 'sn@byf.ch' },
      { empresa: 'DORMERO Hotel',          email: 'zuerich@dormero.de' },
      { empresa: 'B&B HOTEL Zurich East',  email: 'bb_7602@hotelbb.com' },
      { empresa: 'Sorell Hotel Sonnental', email: 'sonnental@sorellhotels.com' },
      { empresa: 'Novotel Zurich Messe',   email: 'h0884@accor.com' },
      { empresa: 'City Stay Apartments',   email: 'jobs@citystay.com' },
    ],
  },
  {
    key: 'gastronomia',
    label: 'Gastronomía y restauración',
    descripcion: 'Refuerzo, cocina y servicio rápido.',
    color: '#10B981',
    perfiles: ['estable', 'urgente_simple'],
    empresas: [
      { empresa: 'Bindella (Grupo líder)',     email: 'info@bindella.ch' },
      { empresa: 'Beetnut (Healthy Food)',     email: 'hello@beetnut.com' },
      { empresa: 'La Taqueria',                email: 'info@lataqueria.ch' },
      { empresa: 'Rice Up!',                   email: 'eth@riceup.ch' },
      { empresa: 'Stars and Stripes',          email: 'oerlikon@starsandstripes.ch' },
      { empresa: 'Moevenpick Le Chalet',       email: 'hotel.zurich.airport@movenpick.com' },
      { empresa: 'Restaurant Damas',           email: 'info@restaurantdamas.ch' },
      { empresa: 'Las Muns',                   email: 'switzerland@lasmuns.com' },
    ],
  },
  {
    key: 'logistica',
    label: 'Logística y mantenimiento',
    descripcion: 'Alta rotación y demanda constante de personal operativo.',
    color: '#F97316',
    perfiles: ['urgente_simple', 'estable'],
    empresas: [
      { empresa: 'Planzer Paket',          email: 'personal@planzer.ch' },
      { empresa: 'Kuehne + Nagel',         email: 'knzrh.jobs@kuehne-nagel.com' },
      { empresa: 'ISS Switzerland (FM)',   email: 'info@ch.issworld.com' },
      { empresa: 'Honegger AG',            email: 'jobs@honegger.com' },
      { empresa: 'Apleona Schweiz AG',     email: 'ch.jobs@apleona.com' },
      { empresa: 'Zuri Kurier (Reparto)',  email: 'info@zuri-kurier.ch' },
      { empresa: 'Smile Umzug (Mudanzas)', email: 'info@smileumzug.ch' },
      { empresa: 'Haelg Facility Mgmt.',   email: 'jobs@haelg.ch' },
    ],
  },
  {
    key: 'limpieza',
    label: 'Limpieza y servicios domésticos',
    descripcion: 'Perfecto para empezar con nivel de alemán básico.',
    color: '#8B5CF6',
    perfiles: ['urgente_simple'],
    empresas: [
      { empresa: 'Batmaid Zurich',     email: 'recruit@batmaid.com' },
      { empresa: 'Mamiexpress.ch',     email: 'info@mamiexpress.ch' },
      { empresa: 'Putzfrauenagentur',  email: 'info@putzfrau.ch' },
      { empresa: 'Zuericlean',         email: 'info@zuericlean.com' },
      { empresa: 'Atlas Clean GmbH',   email: 'info@atlasclean.ch' },
    ],
  },
  {
    key: 'agencias',
    label: 'Agencias de empleo · puente estratégico',
    descripcion: 'Entra en sus bases de datos de trabajo temporal y fijo.',
    color: '#0EA5E9',
    perfiles: ['urgente_simple', 'estable', 'cualificado'],
    empresas: [
      { empresa: 'Bellini Personal (Construc/Oficios)', email: 'info@bellini.ch' },
      { empresa: 'dasteam ag (Log/Construcción)',        email: 'zuerich@team.jobs' },
      { empresa: 'Tempro Personal (Construcción)',       email: 'zuerich-oerlikon@tempropersonal.ch' },
      { empresa: 'Randstad Oerlikon (Log/Limpieza)',     email: 'oerlikon@randstad.ch' },
      { empresa: 'Adecco Airport (Aero/Log)',            email: 'airport@adecco.ch' },
      { empresa: 'Manpower Zurich',                      email: 'zuerich@manpower.ch' },
      { empresa: 'Joker Personal',                       email: 'zuerich@jokerpersonal.ch' },
      { empresa: 'Coople (App flexible)',                email: 'info.ch@coople.com' },
    ],
  },
]

// Reglas de matching → de las respuestas del form deducimos el perfil dominante.
//
//   urgente_simple: entrada rápida sin alemán perfecto, alta rotación.
//   estable: trabajos permanentes, mejor pagados, más selectivos.
//   cualificado: contactos directos a RRHH, mercado mejor.
//
// Usado para REORDENAR (no filtrar) — siempre se ven las 6 secciones,
// las que matchean al perfil suben arriba.
export function inferirPerfil(answers = {}) {
  if (!answers || typeof answers !== 'object') return 'estable'

  // ── Rama Suiza ─────────────────────────────────────────────────────
  if (answers.ubicacion === 'switzerland') {
    const problemas = Array.isArray(answers.problemas) ? answers.problemas : []
    if (problemas.includes('idioma') || problemas.includes('papeles') || answers.urgencia === 'urgente') {
      return 'urgente_simple'
    }
    return 'estable'
  }

  // ── Rama España ────────────────────────────────────────────────────
  if (answers.incorporacion === 'menos_2s') return 'urgente_simple'
  if (answers.intencion === 'decidido' && answers.intentos_previos === 'experiencia') return 'cualificado'
  if (answers.responsabilidades === 'si') return 'estable'
  if (answers.incorporacion === '1_mes') return 'estable'
  return 'estable'
}

// Devuelve las 6 secciones reordenadas para el perfil dado.
// Las que tienen `perfil` en su array `perfiles` van primero (en orden de
// declaración). Las que no, después.
export function seccionesParaPerfil(perfil) {
  const match  = SECCIONES.filter(s => s.perfiles.includes(perfil))
  const resto  = SECCIONES.filter(s => !s.perfiles.includes(perfil))
  return [...match, ...resto]
}

export function copyPerfil(perfil) {
  if (perfil === 'urgente_simple') {
    return 'Te encajan trabajos de entrada rápida — empiezas a generar ingresos en semanas.'
  }
  if (perfil === 'cualificado') {
    return 'Tu perfil tira a contactos directos de RRHH — apunta alto desde el principio.'
  }
  return 'Te encajan posiciones estables en hotelería, gastronomía y logística.'
}
