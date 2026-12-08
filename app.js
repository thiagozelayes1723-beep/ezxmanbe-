/**
 * Plataforma Municipal de Zonas y Reservas
 * Conectada a index.html y styles.css
 */

const MUNICIPAL_ZONES = [
  {
    id: 'zona-alameda',
    name: 'Alameda Los Laureles y Pista Nocturna',
    category: 'deporte',
    categoryLabel: 'Deporte y Bienestar',
    x: 135,
    y: 90,
    distance: '450 m · 6 min a pie',
    schedule: '05:30 - 22:30',
    capacity: '78% disponible',
    quickSummary: 'Circuito iluminado ideal tras la jornada laboral, fuentes de hidratación y bancas de descanso.',
    afterWorkDetail: 'Iluminación LED reforzada desde las 18:00 h, casilleros seguros con código QR, estación de estiramiento y menor afluencia después de las 20:00 h.',
    amenities: ['Iluminación nocturna', 'Hidratación', 'Bancas de descanso', 'Rampa accesible'],
    familyRequirements: [
      'Menores de 12 años deben permanecer acompañados por un adulto responsable en todo momento.',
      'Uso obligatorio de zapatillas deportivas cerradas en la pista de trote.',
      'Mantener hidratación constante y evitar exposición solar directa sin protector entre 11:00 y 15:00.',
      'Respetar el carril de caminata tranquila separado del carril de trote rápido.'
    ]
  },
  {
    id: 'zona-bosque',
    name: 'Parque Bosque Sereno y Sendero Suave',
    category: 'parque',
    categoryLabel: 'Parques y Áreas Verdes',
    x: 565,
    y: 88,
    distance: '820 m · 11 min a pie',
    schedule: '06:00 - 20:00',
    capacity: '64% disponible',
    quickSummary: 'Senderos planos con abundante sombra natural, zonas tranquilas y acceso para movilidad reducida.',
    afterWorkDetail: 'Ideal para desconexión mental al salir del trabajo; cuenta con sendero pavimentado sin desniveles pronunciados, sombra arbórea y puntos de auxilio vecinal.',
    amenities: ['Sendero plano', 'Sombra abundante', 'Baños accesibles', 'Bus vecinal cercano'],
    familyRequirements: [
      'Supervisión directa de niños y niñas cerca de estanques ornamentales y áreas arboladas.',
      'No trepar ramas ni recolectar plantas o flores del jardín municipal.',
      'Llevar agua propia y sombrilla o gorro en días soleados.',
      'Depositar residuos únicamente en los puntos ecológicos señalizados.'
    ]
  },
  {
    id: 'zona-biblioteca',
    name: 'Plaza Cultural y Sala Abierta Vecinal',
    category: 'cultura',
    categoryLabel: 'Cultura y Encuentro',
    x: 130,
    y: 230,
    distance: '520 m · 7 min a pie',
    schedule: '08:00 - 21:30',
    capacity: '85% disponible',
    quickSummary: 'Wi-Fi municipal gratuito, mesas de trabajo silenciosas y programación cultural vespertina.',
    afterWorkDetail: 'Perfecta para revisar pendientes laborales o leer tras el horario de oficina; dispone de enchufes en mesas laterales, patio techado y cafetería comunitaria.',
    amenities: ['Wi-Fi gratuito', 'Mesas de lectura', 'Enchufes', 'Patio techado'],
    familyRequirements: [
      'En la Sala Silenciosa los menores deben usar audífonos o participar en el rincón infantil asignado.',
      'Prohibido el ingreso de bebidas abiertas cerca de equipos de lectura o libros.',
      'Acompañar a los menores al baño antes de iniciar talleres de narración o arte.',
      'Cuidar el mobiliario y devolver materiales prestados en el módulo vecinal.'
    ]
  },
  {
    id: 'zona-juegos',
    name: 'Complejo Infantil y Familiar El Mirador',
    category: 'parque',
    categoryLabel: 'Parques y Áreas Verdes',
    x: 565,
    y: 235,
    distance: '690 m · 9 min a pie',
    schedule: '07:00 - 19:30',
    capacity: '52% disponible',
    quickSummary: 'Juegos modulares por edad, piso amortiguado y zona de sombra para padres o cuidadores.',
    afterWorkDetail: 'Incluye zona de descanso con sombra y banca continua para padres que llegan al caer la tarde; pisos de caucho absorbente en áreas de juego.',
    amenities: ['Piso amortiguado', 'Juegos por edad', 'Zona de sombra', 'Estación de cambio'],
    familyRequirements: [
      'Regla principal: máximo 3 niños por adulto o apoderado responsable dentro del área de juegos.',
      'Respetar la separación por edades (0-4 años en zona suave; 5-12 años en módulos activos).',
      'Uso obligatorio de calzado seguro; no ingresar descalzo ni con patines a los juegos modulares.',
      'Llevar protector solar, agua y ropa cómoda acorde al clima del día.'
    ]
  },
  {
    id: 'zona-polideportivo',
    name: 'Polideportivo y Canchas Comunitarias',
    category: 'deporte',
    categoryLabel: 'Deporte y Bienestar',
    x: 185,
    y: 365,
    distance: '950 m · 12 min a pie',
    schedule: '06:00 - 22:00',
    capacity: '70% disponible',
    quickSummary: 'Canchas multiuso, pista de caminata perimetral y vestuarios con asistencia municipal.',
    afterWorkDetail: 'Turnos habilitados de 18:30 a 22:00 para vecinos trabajadores; iluminación perimetral completa, agua potable y enfermería básica en horario operativo.',
    amenities: ['Turnos nocturnos', 'Vestuarios', 'Agua potable', 'Seguridad municipal'],
    familyRequirements: [
      'Niños y adolescentes deben ingresar acompañados de un adulto o apoderado acreditado.',
      'Calentamiento previo obligatorio antes de ingresar a canchas o pistas de actividad física.',
      'No introducir envases de vidrio ni objetos cortopunzantes al recinto deportivo.',
      'Respetar el turno asignado y ceder el espacio puntualmente al siguiente grupo.'
    ]
  }
];

const EXTRA_ACTIVITIES = [
  {
    id: 'act-caminata',
    zoneId: 'zona-bosque',
    title: 'Caminata Suave Guiada entre Árboles',
    category: 'Bienestar y Movimiento',
    schedule: 'Martes y Jueves · 08:30 - 09:30',
    spots: '12 cupos libres',
    shortDesc: 'Recorrido de baja intensidad por sendero plano con pausas de respiración.',
    fullDetails: 'Guiada por un promotor de salud municipal. Incluye 10 minutos de movilidad articular inicial, caminata a paso cómodo de 40 minutos en sombra y elongación final. Ideal para adultos mayores o quienes buscan comenzar sin exigencia física extrema.'
  },
  {
    id: 'act-memoria',
    zoneId: 'zona-biblioteca',
    title: 'Taller de Memoria Activa y Relatos del Barrio',
    category: 'Encuentro y Cognición',
    schedule: 'Miércoles · 10:00 - 11:30',
    spots: '8 cupos libres',
    shortDesc: 'Dinámicas lúdicas de memoria, lectura compartida e intercambio de historias locales.',
    fullDetails: 'Se realiza en mesas amplias con buena iluminación y acceso directo sin escalones. Fomenta la memoria verbal, la atención y la amistad entre vecinos con materiales impresos en letra clara.'
  },
  {
    id: 'act-running',
    zoneId: 'zona-alameda',
    title: 'Grupo de Trote y Descarga Post-Trabajo',
    category: 'Deporte Vespertino',
    schedule: 'Lunes a Viernes · 19:00 - 20:00',
    spots: '15 cupos libres',
    shortDesc: 'Sesión dinámica para liberar el estrés laboral con grupos por ritmo.',
    fullDetails: 'Organizado en tres ritmos (caminata rápida, trote suave y trote continuo) bajo iluminación nocturna segura. Incluye guía de postura y estiramiento al finalizar.'
  },
  {
    id: 'act-cuentos',
    zoneId: 'zona-juegos',
    title: 'Cuentacuentos y Juego Cooperativo en Familia',
    category: 'Infancia y Familia',
    schedule: 'Sábados · 10:30 - 11:45',
    spots: '18 cupos libres',
    shortDesc: 'Actividad lúdica para niñas, niños y padres o apoderados en zona sombreada.',
    fullDetails: 'Promueve el vínculo familiar mediante narración participativa, juegos cooperativos sin competencia brusca y hábitos de cuidado del entorno. Requiere acompañamiento permanente del adulto responsable.'
  },
  {
    id: 'act-yoga',
    zoneId: 'zona-polideportivo',
    title: 'Estiramiento, Yoga Suave y Respiración',
    category: 'Salud Integral',
    schedule: 'Viernes · 08:00 - 09:00 y 18:30 - 19:30',
    spots: '10 cupos libres',
    shortDesc: 'Posturas accesibles y respiración consciente para aliviar tensiones musculares.',
    fullDetails: 'Se practican posturas adaptadas (con opción en silla o colchoneta) enfocadas en espalda, cuello y respiración profunda. Se recomienda llevar ropa cómoda y botella de agua.'
  }
];

const FONT_OPTIONS = [
  {
    id: 'inter',
    name: 'Inter (Moderna y Limpia)',
    family: "'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
    note: 'Equilibrada y clara para pantallas de todo tamaño.'
  },
  {
    id: 'atkinson',
    name: 'Atkinson Hyperlegible (Alta Legibilidad)',
    family: "'Atkinson Hyperlegible', sans-serif",
    note: 'Diseñada para distinguir con facilidad caracteres similares; ideal para lectura prolongada.'
  },
  {
    id: 'lora',
    name: 'Lora Serif (Editorial Clásica)',
    family: "'Lora', Georgia, serif",
    note: 'Estilo editorial con remates suaves para una lectura pausada.'
  },
  {
    id: 'mono',
    name: 'JetBrains Mono (Técnica / Espaciada)',
    family: "'JetBrains Mono', monospace",
    note: 'Ancho fijo claro para contrastar estructura y datos.'
  }
];

const appState = {
  segment: 'worker',
  zoneFilter: 'all',
  selectedZoneId: 'zona-alameda',
  expandedPlaceId: 'zona-alameda',
  expandedActivityId: 'act-caminata',
  fontId: 'inter',
  fontSize: 16,
  highContrast: false,
  notifications: [
    {
      id: 'n1',
      title: 'Estado del Sistema: Operativo y en Línea',
      message: 'Todos los puntos de reserva, iluminación nocturna y rutas accesibles del distrito están funcionando con normalidad.',
      time: 'Hace 5 min',
      unread: true
    },
    {
      id: 'n2',
      title: 'Aviso de Servicio: Transporte Vecinal y Zonas',
      message: 'El circuito de movilidad asistida opera de 07:00 a 20:00 h conectando Parque Bosque Sereno y Plaza Cultural.',
      time: 'Hace 22 min',
      unread: true
    }
  ],
  reservations: [
    {
      id: 'RES-1042',
      zoneId: 'zona-bosque',
      zoneName: 'Parque Bosque Sereno y Sendero Suave',
      date: '2026-12-09',
      slot: '09:30 - 11:30 (Mañana suave)',
      people: 2,
      support: 'Acceso sin escalones / rampa cercana',
      status: 'Confirmada'
    },
    {
      id: 'RES-1048',
      zoneId: 'zona-alameda',
      zoneName: 'Alameda Los Laureles y Pista Nocturna',
      date: '2026-12-10',
      slot: '18:30 - 20:30 (Después de jornada laboral)',
      people: 1,
      support: 'Sin requerimientos especiales',
      status: 'Confirmada'
    }
  ],
  enrolledActivities: [],
  checkedFamilyRequirements: {}
};

window.addEventListener('DOMContentLoaded', () => {
  const todayStr = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('resDateInput');
  if (dateInput) {
    dateInput.value = todayStr;
    dateInput.min = todayStr;
  }

  populateZoneSelectors();
  applyTypographySettings();
  renderFontOptions();
  renderSegmentUI();
  renderNotifications();
  renderMapMarkers();
  renderSelectedZoneMapCard();
  renderPlacesSearchList();
  handleReservationZoneChange();
  renderReservationsDashboard();
  renderExtraActivities();
});

function selectSegment(segmentKey) {
  appState.segment = segmentKey;

  if (segmentKey === 'family') {
    ensureFamilyRequirementsInitialized(appState.selectedZoneId);
    const resZoneId = document.getElementById('resZoneSelect').value;
    ensureFamilyRequirementsInitialized(resZoneId);
  }

  renderSegmentUI();
  renderNotifications();
  renderMapMarkers();
  renderSelectedZoneMapCard();
  renderPlacesSearchList();
  renderFamilyChecklistInReservations();
  updateReservationStepIndicator();
  renderExtraActivities();

  const names = {
    worker: 'Ocupación Laboral de Tiempo Completo',
    senior: 'Edad Avanzada',
    family: 'Padres o Apoderados de Familia'
  };
  showToast(`Perfil cambiado a: ${names[segmentKey]}`, 'info');
}

function renderSegmentUI() {
  const tabButtons = document.querySelectorAll('.segment-btn');
  tabButtons.forEach((btn) => {
    const isCurrent = btn.dataset.segment === appState.segment;
    btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
    btn.className = isCurrent
      ? 'segment-btn px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left sm:text-center border border-mgreen-600 bg-mgreen-500 text-beige-50 shadow-sm transition cursor-pointer flex items-center justify-center gap-2'
      : 'segment-btn px-3.5 py-2.5 rounded-xl text-sm font-semibold text-left sm:text-center border border-cbrown-400/60 bg-beige-100 text-cbrown-600 hover:bg-beige-50 transition cursor-pointer flex items-center justify-center gap-2';
  });

  const badge = document.getElementById('activeSegmentBadge');
  const title = document.getElementById('activeSegmentTitle');
  const desc = document.getElementById('activeSegmentDesc');
  const helperNote = document.getElementById('searchHelperNote');

  if (appState.segment === 'worker') {
    badge.textContent = '💼 Segmento 1 · Ocupación Laboral de Tiempo Completo';
    title.textContent = 'Vecinos de Ocupación Laboral de Tiempo Completo';
    desc.textContent =
      'Haz clic en las zonas del mapa para señalarlas con el ícono de búsqueda, revisa el resumen breve y expande cada lugar para ver detalles tras tu jornada laboral.';
    helperNote.textContent =
      'Haz clic en un lugar de la búsqueda para expandir información detallada (horarios post-jornada, iluminación, conectividad y reserva).';
  } else if (appState.segment === 'senior') {
    badge.textContent = '🌿 Segmento 2 · Edad Avanzada';
    title.textContent = 'Vecinos de Edad Avanzada';
    desc.textContent =
      'Consulta avisos del sistema, sigue la barra de pasos al reservar tu zona, revisa tus reservas realizadas y explora actividades extras dentro de cada espacio.';
    helperNote.textContent =
      'Zonas con rutas accesibles, sombra y descanso. Haz clic en cualquier lugar para ver más detalles.';
  } else {
    badge.textContent = '👨‍👩‍👧‍👦 Segmento 3 · Padres o Apoderados de Familia';
    title.textContent = 'Padres o Apoderados de Familia';
    desc.textContent =
      'Al elegir un lugar en la búsqueda o iniciar una reserva, verás primero el checklist de requisitos que deben cumplirse en esa zona para proteger a tu familia.';
    helperNote.textContent =
      'Al hacer clic en un lugar, se muestra primero el checklist de requisitos a cumplir en esa zona.';
  }
}

function renderNotifications() {
  const bannerContainer = document.getElementById('pushNotificationBanner');
  const drawerList = document.getElementById('notifDrawerList');
  const badge = document.getElementById('notifBadge');

  const unreadCount = appState.notifications.filter((n) => n.unread).length;
  badge.textContent = unreadCount;
  badge.classList.toggle('hidden', unreadCount === 0);

  drawerList.innerHTML = appState.notifications
    .map(
      (n) => `
      <div class="p-4 rounded-2xl border ${n.unread ? 'border-mgreen-500/40 bg-mgreen-50' : 'border-cbrown-200 bg-beige-100/60'} space-y-1.5">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold uppercase tracking-wider text-mgreen-500">${n.title}</span>
          <span class="text-[11px] text-cbrown-500">${n.time}</span>
        </div>
        <p class="text-sm text-cbrown-600">${n.message}</p>
      </div>
    `
    )
    .join('');

  const latestUnread = appState.notifications.find((n) => n.unread);
  if (!latestUnread && appState.segment !== 'senior') {
    bannerContainer.innerHTML = '';
    return;
  }

  const activeNotif = latestUnread || appState.notifications[0];

  bannerContainer.innerHTML = `
    <div
      role="status"
      aria-live="polite"
      class="rounded-2xl border-2 border-mgreen-500 bg-mgreen-50 p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div class="flex items-start gap-3">
        <div class="w-10 h-10 rounded-xl bg-mgreen-500 text-beige-50 flex items-center justify-center shrink-0 text-lg" aria-hidden="true">
          🔔
        </div>
        <div class="space-y-0.5">
          <div class="flex flex-wrap items-center gap-2">
            <span class="text-xs font-bold uppercase tracking-wider text-mgreen-500">
              Notificación Push del Sistema · Estado Actual
            </span>
            <span class="text-xs text-cbrown-500">(${activeNotif.time})</span>
          </div>
          <p class="text-sm sm:text-base font-bold text-cbrown-600">${activeNotif.title}</p>
          <p class="text-sm text-cbrown-600">${activeNotif.message}</p>
        </div>
      </div>

      <div class="flex items-center gap-2 shrink-0 self-end sm:self-center">
        <button
          type="button"
          onclick="toggleNotifDrawer()"
          class="px-3.5 py-2 rounded-xl text-xs font-bold bg-beige-50 hover:bg-beige-100 text-cbrown-600 border border-cbrown-300 cursor-pointer"
        >
          Ver todos (${appState.notifications.length})
        </button>
        <button
          type="button"
          onclick="dismissNotification('${activeNotif.id}')"
          class="px-3 py-2 rounded-xl text-xs font-semibold text-cbrown-500 hover:bg-beige-100 cursor-pointer"
          aria-label="Cerrar notificación"
        >
          Ocultar
        </button>
      </div>
    </div>
  `;
}

function dismissNotification(id) {
  appState.notifications = appState.notifications.map((n) => (n.id === id ? { ...n, unread: false } : n));
  renderNotifications();
}

function markAllNotificationsRead() {
  appState.notifications = appState.notifications.map((n) => ({ ...n, unread: false }));
  renderNotifications();
  showToast('Todas las notificaciones marcadas como leídas.', 'success');
}

function toggleNotifDrawer() {
  document.getElementById('notifDrawer').classList.toggle('hidden');
}

function setZoneFilter(filterKey) {
  appState.zoneFilter = filterKey;
  document.querySelectorAll('.filter-chip').forEach((btn) => {
    const active = btn.dataset.filter === filterKey;
    btn.className = active
      ? 'filter-chip px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-mgreen-500 text-beige-50 transition cursor-pointer'
      : 'filter-chip px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-cbrown-200 text-cbrown-600 hover:bg-cbrown-300 transition cursor-pointer';
  });
  renderMapMarkers();
  renderPlacesSearchList();
}

function getFilteredZones() {
  const query = (document.getElementById('placeSearchInput')?.value || '').trim().toLowerCase();
  return MUNICIPAL_ZONES.filter((z) => {
    const matchesCat = appState.zoneFilter === 'all' || z.category === appState.zoneFilter;
    const matchesText =
      !query ||
      z.name.toLowerCase().includes(query) ||
      z.categoryLabel.toLowerCase().includes(query) ||
      z.quickSummary.toLowerCase().includes(query) ||
      z.afterWorkDetail.toLowerCase().includes(query) ||
      z.amenities.some((a) => a.toLowerCase().includes(query));
    return matchesCat && matchesText;
  });
}

function renderMapMarkers() {
  const container = document.getElementById('mapZoneMarkers');
  const visibleZones = MUNICIPAL_ZONES.filter(
    (z) => appState.zoneFilter === 'all' || z.category === appState.zoneFilter
  );

  container.innerHTML = visibleZones
    .map((z) => {
      const isSelected = z.id === appState.selectedZoneId;
      const fillMain = isSelected ? '#2F6F4E' : '#B89675';
      const shortTitle = z.name.split(' y ')[0].split(' ').slice(0, 3).join(' ');

      const searchBadgeSvg = isSelected
        ? `
          <g transform="translate(14, -36)">
            <circle cx="0" cy="0" r="14" fill="#2F6F4E" stroke="#F6EFE4" stroke-width="2.5" />
            <circle cx="-1.5" cy="-1.5" r="5" fill="none" stroke="#F6EFE4" stroke-width="2" />
            <line x1="2.2" y1="2.2" x2="6" y2="6" stroke="#F6EFE4" stroke-width="2" stroke-linecap="round" />
          </g>
        `
        : '';

      return `
        <g
          transform="translate(${z.x}, ${z.y})"
          onclick="onMapZoneClick('${z.id}')"
          class="cursor-pointer"
          role="button"
          tabindex="0"
          aria-label="${z.name}. Clic para señalar con ícono de búsqueda"
          onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();onMapZoneClick('${z.id}');}"
        >
          ${isSelected ? '<circle cx="0" cy="0" r="22" fill="#2F6F4E" opacity="0.22" />' : ''}
          <circle cx="0" cy="0" r="13" fill="${fillMain}" stroke="#F6EFE4" stroke-width="3" />
          <text x="0" y="4" text-anchor="middle" fill="#F6EFE4" font-size="11" font-weight="700">
            ${z.category === 'deporte' ? '⚡' : z.category === 'cultura' ? '📖' : '🌿'}
          </text>
          ${searchBadgeSvg}
          <g transform="translate(-62, 17)">
            <rect x="0" y="0" width="124" height="22" rx="7" fill="#FBF8F3" stroke="${isSelected ? '#2F6F4E' : '#C7A98B'}" stroke-width="1.5" />
            <text x="62" y="14" text-anchor="middle" fill="#7D5F42" font-size="10" font-weight="700">${shortTitle}</text>
          </g>
        </g>
      `;
    })
    .join('');
}

function onMapZoneClick(zoneId) {
  appState.selectedZoneId = zoneId;
  appState.expandedPlaceId = zoneId;

  if (appState.segment === 'family') {
    ensureFamilyRequirementsInitialized(zoneId);
  }

  renderMapMarkers();
  renderSelectedZoneMapCard();
  renderPlacesSearchList();
  syncReservationZone(zoneId);
}

function renderSelectedZoneMapCard() {
  const card = document.getElementById('selectedZoneMapCard');
  const zone = MUNICIPAL_ZONES.find((z) => z.id === appState.selectedZoneId) || MUNICIPAL_ZONES[0];

  card.innerHTML = `
    <div class="space-y-1">
      <div class="flex flex-wrap items-center gap-2">
        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-mgreen-500 text-beige-50">
          🔍 Señalada en mapa
        </span>
        <span class="text-xs font-semibold text-cbrown-600">${zone.distance}</span>
      </div>
      <h4 class="text-base font-bold text-cbrown-600">${zone.name}</h4>
      <p class="text-xs sm:text-sm text-cbrown-500">${zone.quickSummary}</p>
    </div>

    <div class="flex flex-wrap sm:flex-nowrap items-center gap-2 shrink-0">
      <button
        type="button"
        onclick="focusSearchOnZone('${zone.id}')"
        class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-mgreen-500 hover:bg-mgreen-600 text-beige-50 shadow-sm transition cursor-pointer"
      >
        <span>🔎</span>
        <span>Buscar en lugares</span>
      </button>
      <button
        type="button"
        onclick="prepareReservationForZone('${zone.id}')"
        class="px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-beige-50 hover:bg-beige-100 text-cbrown-600 border border-cbrown-400 transition cursor-pointer"
      >
        Reservar
      </button>
    </div>
  `;
}

function focusSearchOnZone(zoneId) {
  const zone = MUNICIPAL_ZONES.find((z) => z.id === zoneId);
  if (!zone) return;
  const input = document.getElementById('placeSearchInput');
  input.value = zone.name.split(' ')[0];
  appState.expandedPlaceId = zoneId;
  if (appState.segment === 'family') {
    ensureFamilyRequirementsInitialized(zoneId);
  }
  renderPlacesSearchList();
  input.focus();
  showToast(`Buscando "${zone.name}" y expandiendo detalles.`, 'info');
}

function resetSearchAndSelection() {
  document.getElementById('placeSearchInput').value = '';
  appState.zoneFilter = 'all';
  document.querySelectorAll('.filter-chip').forEach((btn) => {
    const active = btn.dataset.filter === 'all';
    btn.className = active
      ? 'filter-chip px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-mgreen-500 text-beige-50 transition cursor-pointer'
      : 'filter-chip px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-cbrown-200 text-cbrown-600 hover:bg-cbrown-300 transition cursor-pointer';
  });
  renderMapMarkers();
  renderPlacesSearchList();
}

function renderPlacesSearchList() {
  const container = document.getElementById('placesSearchList');
  const zones = getFilteredZones();

  if (zones.length === 0) {
    container.innerHTML = `
      <div class="rounded-2xl border border-dashed border-cbrown-400 p-6 text-center space-y-2">
        <p class="text-sm font-semibold text-cbrown-600">No se encontraron lugares con ese filtro.</p>
        <button type="button" onclick="resetSearchAndSelection()" class="text-xs font-bold text-mgreen-500 hover:underline cursor-pointer">
          Mostrar todas las zonas
        </button>
      </div>
    `;
    return;
  }

  container.innerHTML = zones
    .map((z) => {
      const isExpanded = appState.expandedPlaceId === z.id;
      const isSelectedOnMap = appState.selectedZoneId === z.id;

      let expandedContentHtml = '';
      if (isExpanded) {
        const checklistFirstHtml =
          appState.segment === 'family'
            ? buildFamilyChecklistHtml(z, 'search', '1. Checklist de Requisitos a Cumplir en Esta Zona (Primero)')
            : '';

        expandedContentHtml = `
          <div class="mt-3 pt-3 border-t border-cbrown-200 space-y-3 smooth-panel">
            ${checklistFirstHtml}

            <div class="rounded-xl bg-beige-100 p-3 space-y-1.5 border border-cbrown-200">
              <div class="text-xs font-bold uppercase tracking-wider text-mgreen-500">
                Información Detallada del Lugar
              </div>
              <p class="text-xs sm:text-sm text-cbrown-600 leading-relaxed">
                ${z.afterWorkDetail}
              </p>
            </div>

            <div class="flex flex-wrap gap-1.5">
              ${z.amenities
                .map(
                  (am) =>
                    `<span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-cbrown-100 text-cbrown-600 border border-cbrown-200">${am}</span>`
                )
                .join('')}
            </div>

            <div class="flex items-center justify-between gap-2 pt-1">
              <span class="text-xs text-cbrown-500 font-medium">Ubicación: ${z.distance}</span>
              <button
                type="button"
                onclick="event.stopPropagation(); prepareReservationForZone('${z.id}');"
                class="px-3.5 py-2 rounded-xl text-xs font-bold bg-mgreen-500 hover:bg-mgreen-600 text-beige-50 transition cursor-pointer"
              >
                Reservar este lugar →
              </button>
            </div>
          </div>
        `;
      }

      return `
        <article
          onclick="togglePlaceExpand('${z.id}')"
          class="rounded-2xl border ${
            isExpanded
              ? 'border-mgreen-500 bg-beige-50 ring-2 ring-mgreen-100'
              : isSelectedOnMap
              ? 'border-cbrown-400 bg-beige-50'
              : 'border-cbrown-200 bg-beige-50 hover:border-cbrown-400'
          } p-4 transition cursor-pointer"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="flex flex-wrap items-center gap-2">
                <span class="text-xs font-bold px-2 py-0.5 rounded-full bg-cbrown-200 text-cbrown-600">
                  ${z.categoryLabel}
                </span>
                <span class="text-xs font-semibold text-mgreen-500">${z.capacity}</span>
              </div>
              <h4 class="text-base font-bold text-cbrown-600">${z.name}</h4>
              <p class="text-xs sm:text-sm text-cbrown-500">
                ${z.quickSummary}
              </p>
              <div class="text-xs font-medium text-cbrown-500 pt-0.5">
                🕒 Horario: ${z.schedule} · ${z.distance}
              </div>
            </div>

            <span class="w-8 h-8 rounded-xl bg-cbrown-200 text-cbrown-600 flex items-center justify-center text-sm font-bold shrink-0">
              ${isExpanded ? '−' : '+'}
            </span>
          </div>

          ${expandedContentHtml}
        </article>
      `;
    })
    .join('');
}

function togglePlaceExpand(zoneId) {
  appState.selectedZoneId = zoneId;
  appState.expandedPlaceId = appState.expandedPlaceId === zoneId ? null : zoneId;

  if (appState.segment === 'family' && appState.expandedPlaceId === zoneId) {
    ensureFamilyRequirementsInitialized(zoneId);
  }

  renderMapMarkers();
  renderSelectedZoneMapCard();
  renderPlacesSearchList();
}

function ensureFamilyRequirementsInitialized(zoneId) {
  if (!appState.checkedFamilyRequirements[zoneId]) {
    appState.checkedFamilyRequirements[zoneId] = {};
  }
}

function buildFamilyChecklistHtml(zone, contextPrefix, headingText) {
  ensureFamilyRequirementsInitialized(zone.id);
  const zoneChecks = appState.checkedFamilyRequirements[zone.id];
  const completedCount = zone.familyRequirements.filter((_, idx) => !!zoneChecks[idx]).length;
  const totalCount = zone.familyRequirements.length;

  return `
    <div class="rounded-2xl border-2 border-cbrown-400 bg-cbrown-100 p-4 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2">
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-mgreen-500 text-beige-50">
            Checklist Obligatorio de Zona
          </span>
          <span class="text-xs font-bold text-cbrown-600">
            ${completedCount}/${totalCount} revisados
          </span>
        </div>
        <button
          type="button"
          onclick="event.stopPropagation(); markAllFamilyRequirements('${zone.id}');"
          class="text-xs font-bold text-mgreen-500 hover:underline cursor-pointer"
        >
          Marcar todos
        </button>
      </div>

      <h5 class="text-sm font-bold text-cbrown-600">${headingText}</h5>

      <ul class="space-y-2">
        ${zone.familyRequirements
          .map((reqText, idx) => {
            const checked = !!zoneChecks[idx];
            const inputId = `chk-${contextPrefix}-${zone.id}-${idx}`;
            return `
              <li>
                <label
                  for="${inputId}"
                  onclick="event.stopPropagation();"
                  class="flex items-start gap-2.5 p-2.5 rounded-xl bg-beige-50 border ${
                    checked ? 'border-mgreen-500 bg-mgreen-50' : 'border-cbrown-300'
                  } text-xs sm:text-sm text-cbrown-600 cursor-pointer"
                >
                  <input
                    id="${inputId}"
                    type="checkbox"
                    ${checked ? 'checked' : ''}
                    onchange="toggleFamilyRequirement('${zone.id}', ${idx}, this.checked)"
                    class="mt-0.5 w-4 h-4 accent-mgreen-500 rounded shrink-0 cursor-pointer"
                  />
                  <span class="${checked ? 'line-through text-cbrown-500' : 'text-cbrown-600'}">${reqText}</span>
                </label>
              </li>
            `;
          })
          .join('')}
      </ul>
    </div>
  `;
}

function toggleFamilyRequirement(zoneId, index, checked) {
  ensureFamilyRequirementsInitialized(zoneId);
  appState.checkedFamilyRequirements[zoneId][index] = checked;
  renderPlacesSearchList();
  renderFamilyChecklistInReservations();
}

function markAllFamilyRequirements(zoneId) {
  const zone = MUNICIPAL_ZONES.find((z) => z.id === zoneId);
  if (!zone) return;
  appState.checkedFamilyRequirements[zoneId] = {};
  zone.familyRequirements.forEach((_, idx) => {
    appState.checkedFamilyRequirements[zoneId][idx] = true;
  });
  renderPlacesSearchList();
  renderFamilyChecklistInReservations();
  showToast('Todos los requisitos de la zona marcados como revisados.', 'success');
}

function renderFamilyChecklistInReservations() {
  const container = document.getElementById('familyReservationChecklistFirst');
  if (appState.segment !== 'family') {
    container.classList.add('hidden');
    container.innerHTML = '';
    return;
  }

  const selectedZoneId = document.getElementById('resZoneSelect').value || MUNICIPAL_ZONES[0].id;
  const zone = MUNICIPAL_ZONES.find((z) => z.id === selectedZoneId) || MUNICIPAL_ZONES[0];
  container.classList.remove('hidden');
  container.innerHTML = buildFamilyChecklistHtml(
    zone,
    'res',
    `Primera Parte · Requisitos a Cumplir en "${zone.name}"`
  );
}

function populateZoneSelectors() {
  const resSelect = document.getElementById('resZoneSelect');
  const actSelect = document.getElementById('activityZoneFilter');

  resSelect.innerHTML = MUNICIPAL_ZONES.map(
    (z) => `<option value="${z.id}">${z.name} (${z.schedule})</option>`
  ).join('');

  actSelect.innerHTML =
    `<option value="all">Todas las zonas habilitadas</option>` +
    MUNICIPAL_ZONES.map((z) => `<option value="${z.id}">${z.name}</option>`).join('');
}

function syncReservationZone(zoneId) {
  const resSelect = document.getElementById('resZoneSelect');
  if (resSelect && MUNICIPAL_ZONES.some((z) => z.id === zoneId)) {
    resSelect.value = zoneId;
    handleReservationZoneChange();
  }
}

function prepareReservationForZone(zoneId) {
  syncReservationZone(zoneId);
  scrollToSection('section-reservas');
  showToast('Zona cargada en el formulario de reserva.', 'info');
}

function handleReservationZoneChange() {
  const zoneId = document.getElementById('resZoneSelect').value;
  const zone = MUNICIPAL_ZONES.find((z) => z.id === zoneId) || MUNICIPAL_ZONES[0];
  document.getElementById('resZoneInfoPreview').innerHTML = `
    <strong>${zone.name}</strong> · ${zone.categoryLabel} · Horario: <strong>${zone.schedule}</strong> · Disponibilidad: <span class="text-mgreen-500 font-semibold">${zone.capacity}</span>.
  `;

  if (appState.segment === 'family') {
    ensureFamilyRequirementsInitialized(zoneId);
    renderFamilyChecklistInReservations();
  }
  updateReservationStepIndicator();
}

function updateReservationStepIndicator() {
  const zoneVal = document.getElementById('resZoneSelect')?.value;
  const dateVal = document.getElementById('resDateInput')?.value;
  const slotVal = document.getElementById('resSlotSelect')?.value;
  const peopleVal = Number(document.getElementById('resPeopleInput')?.value || 0);

  let currentStep = 1;
  if (zoneVal) currentStep = 2;
  if (zoneVal && dateVal && slotVal && peopleVal >= 1) currentStep = 3;

  document.getElementById('stepProgressLabel').textContent = `Paso ${currentStep} de 3 · Listo para confirmar`;

  const steps = [
    { num: 1, title: 'Elegir Zona', desc: zoneVal ? 'Zona seleccionada' : 'Selecciona un espacio' },
    { num: 2, title: 'Fecha y Horario', desc: dateVal && slotVal ? slotVal.split(' (')[0] : 'Define día y turno' },
    { num: 3, title: 'Confirmación', desc: 'Registro inmediato vecinal' }
  ];

  document.getElementById('stepProgressCards').innerHTML = steps
    .map((st) => {
      const doneOrActive = st.num <= currentStep;
      return `
        <div class="rounded-xl p-3 border ${
          doneOrActive ? 'border-mgreen-500 bg-beige-50' : 'border-cbrown-200 bg-beige-100/70'
        } flex items-center gap-3">
          <div class="w-8 h-8 rounded-full ${
            doneOrActive ? 'bg-mgreen-500 text-beige-50' : 'bg-cbrown-300 text-cbrown-600'
          } flex items-center justify-center text-xs font-bold shrink-0">
            ${st.num}
          </div>
          <div class="min-w-0">
            <div class="text-xs sm:text-sm font-bold text-cbrown-600 truncate">${st.title}</div>
            <div class="text-xs text-cbrown-500 truncate">${st.desc}</div>
          </div>
        </div>
      `;
    })
    .join('');
}

function submitReservation(event) {
  event.preventDefault();

  const zoneId = document.getElementById('resZoneSelect').value;
  const zone = MUNICIPAL_ZONES.find((z) => z.id === zoneId) || MUNICIPAL_ZONES[0];
  const date = document.getElementById('resDateInput').value;
  const slot = document.getElementById('resSlotSelect').value;
  const people = Number(document.getElementById('resPeopleInput').value);
  const support = document.getElementById('resSupportSelect').value;

  if (appState.segment === 'family') {
    ensureFamilyRequirementsInitialized(zoneId);
    const checks = appState.checkedFamilyRequirements[zoneId];
    const allChecked = zone.familyRequirements.every((_, idx) => !!checks[idx]);
    if (!allChecked) {
      showToast(
        'Revisa y marca todos los requisitos del checklist de la zona antes de confirmar la reserva familiar.',
        'warning'
      );
      return;
    }
  }

  const newRes = {
    id: `RES-${Math.floor(1050 + Math.random() * 8900)}`,
    zoneId: zone.id,
    zoneName: zone.name,
    date,
    slot,
    people,
    support,
    status: 'Confirmada'
  };

  appState.reservations.unshift(newRes);
  appState.notifications.unshift({
    id: `n-${Date.now()}`,
    title: `Reserva Confirmada (${newRes.id})`,
    message: `Tu visita a ${zone.name} para el ${date} en el turno ${slot} está registrada.`,
    time: 'Justo ahora',
    unread: true
  });

  renderReservationsDashboard();
  renderNotifications();
  showToast(`Reserva ${newRes.id} confirmada en ${zone.name}.`, 'success');
}

function cancelReservation(resId) {
  appState.reservations = appState.reservations.filter((r) => r.id !== resId);
  renderReservationsDashboard();
  showToast(`Reserva ${resId} cancelada.`, 'info');
}

function renderReservationsDashboard() {
  const listEl = document.getElementById('reservationsDashboardList');
  const countBadge = document.getElementById('reservationsCountBadge');
  const confirmedEl = document.getElementById('statConfirmedCount');
  const nextVisitEl = document.getElementById('statNextVisit');

  countBadge.textContent = `${appState.reservations.length} ${appState.reservations.length === 1 ? 'activa' : 'activas'}`;
  confirmedEl.textContent = appState.reservations.length;

  if (appState.reservations.length > 0) {
    const sorted = [...appState.reservations].sort((a, b) => a.date.localeCompare(b.date));
    nextVisitEl.textContent = `${sorted[0].date} · ${sorted[0].zoneName.split(' ')[0]}`;
  } else {
    nextVisitEl.textContent = 'Sin reservas';
  }

  if (appState.reservations.length === 0) {
    listEl.innerHTML = `
      <div class="rounded-xl border border-dashed border-cbrown-400 bg-beige-50 p-5 text-center text-sm text-cbrown-500">
        Aún no tienes reservas realizadas. Usa el formulario para agendar una zona.
      </div>
    `;
    return;
  }

  listEl.innerHTML = appState.reservations
    .map(
      (r) => `
      <div class="rounded-xl border border-cbrown-200 bg-beige-50 p-4 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="text-xs font-bold text-cbrown-600">${r.id}</span>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-mgreen-500 text-beige-50">
            ${r.status}
          </span>
        </div>
        <h5 class="text-sm font-bold text-cbrown-600">${r.zoneName}</h5>
        <div class="text-xs text-cbrown-500 space-y-0.5">
          <div>📅 Fecha: <strong>${r.date}</strong> · 🕒 ${r.slot}</div>
          <div>👥 Asistentes: <strong>${r.people}</strong> · ♿ ${r.support}</div>
        </div>
        <div class="pt-1 flex justify-end">
          <button
            type="button"
            onclick="cancelReservation('${r.id}')"
            class="text-xs font-semibold text-cbrown-600 hover:underline cursor-pointer"
          >
            Cancelar reserva
          </button>
        </div>
      </div>
    `
    )
    .join('');
}

function renderExtraActivities() {
  const grid = document.getElementById('extraActivitiesGrid');
  const filterZone = document.getElementById('activityZoneFilter').value;
  const reservedZoneIds = new Set(appState.reservations.map((r) => r.zoneId));

  const filtered = EXTRA_ACTIVITIES.filter((act) => filterZone === 'all' || act.zoneId === filterZone);

  grid.innerHTML = filtered
    .map((act) => {
      const zone = MUNICIPAL_ZONES.find((z) => z.id === act.zoneId);
      const isExpanded = appState.expandedActivityId === act.id;
      const isReservedZone = reservedZoneIds.has(act.zoneId);
      const isEnrolled = appState.enrolledActivities.includes(act.id);

      return `
        <article
          onclick="toggleActivityExpand('${act.id}')"
          class="rounded-2xl border ${
            isExpanded ? 'border-mgreen-500 ring-2 ring-mgreen-100 bg-beige-50' : 'border-cbrown-200 bg-beige-100/70 hover:bg-beige-50 hover:border-cbrown-400'
          } p-4 flex flex-col justify-between gap-3 transition cursor-pointer"
        >
          <div class="space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold px-2.5 py-0.5 rounded-full bg-cbrown-200 text-cbrown-600">
                ${act.category}
              </span>
              ${
                isReservedZone
                  ? `<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-mgreen-500 text-beige-50">En zona reservada</span>`
                  : `<span class="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-cbrown-300/60 text-cbrown-600">Zona visitable</span>`
              }
            </div>

            <h4 class="text-base font-bold text-cbrown-600">${act.title}</h4>
            <p class="text-xs font-semibold text-mgreen-500">📍 ${zone ? zone.name : 'Zona Municipal'}</p>
            <p class="text-xs sm:text-sm text-cbrown-500">${act.shortDesc}</p>
            <div class="text-xs text-cbrown-500">🗓️ ${act.schedule} · ${act.spots}</div>

            ${
              isExpanded
                ? `
                  <div class="mt-3 pt-3 border-t border-cbrown-200 space-y-3 text-xs sm:text-sm text-cbrown-600">
                    <p class="leading-relaxed bg-beige-100 p-3 rounded-xl border border-cbrown-200">
                      ${act.fullDetails}
                    </p>
                    <button
                      type="button"
                      onclick="event.stopPropagation(); toggleEnrollActivity('${act.id}');"
                      class="w-full py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold ${
                        isEnrolled
                          ? 'bg-mgreen-100 text-mgreen-700 border border-mgreen-500/40'
                          : 'bg-mgreen-500 hover:bg-mgreen-600 text-beige-50'
                      } transition cursor-pointer"
                    >
                      ${isEnrolled ? '✓ Cupo reservado en actividad' : 'Anotarme en esta actividad'}
                    </button>
                  </div>
                `
                : ''
            }
          </div>

          <div class="text-xs font-bold text-mgreen-500 pt-1">
            ${isExpanded ? 'Ocultar detalles ↑' : 'Clic para ver más información ↓'}
          </div>
        </article>
      `;
    })
    .join('');
}

function toggleActivityExpand(actId) {
  appState.expandedActivityId = appState.expandedActivityId === actId ? null : actId;
  renderExtraActivities();
}

function toggleEnrollActivity(actId) {
  const act = EXTRA_ACTIVITIES.find((a) => a.id === actId);
  if (!act) return;
  if (appState.enrolledActivities.includes(actId)) {
    appState.enrolledActivities = appState.enrolledActivities.filter((id) => id !== actId);
    showToast(`Inscripción cancelada en "${act.title}".`, 'info');
  } else {
    appState.enrolledActivities.push(actId);
    showToast(`¡Te anotaste en "${act.title}"!`, 'success');
  }
  renderExtraActivities();
}

function openSettingsModal() {
  document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettingsModal() {
  document.getElementById('settingsModal').classList.add('hidden');
}

function renderFontOptions() {
  const list = document.getElementById('fontOptionsList');
  list.innerHTML = FONT_OPTIONS.map((f) => {
    const selected = appState.fontId === f.id;
    return `
      <button
        type="button"
        onclick="selectFontFamily('${f.id}')"
        style="font-family: ${f.family};"
        class="w-full text-left p-3.5 rounded-xl border ${
          selected ? 'border-mgreen-500 bg-mgreen-50 ring-2 ring-mgreen-100' : 'border-cbrown-300 bg-beige-100/60 hover:bg-beige-100'
        } transition cursor-pointer"
      >
        <div class="flex items-center justify-between">
          <span class="text-sm font-bold text-cbrown-600">${f.name}</span>
          <span class="text-xs font-bold ${selected ? 'text-mgreen-500' : 'text-cbrown-500'}">
            ${selected ? 'Activa' : 'Seleccionar'}
          </span>
        </div>
        <p class="text-xs text-cbrown-500 mt-1">${f.note}</p>
      </button>
    `;
  }).join('');
}

function selectFontFamily(fontId) {
  appState.fontId = fontId;
  applyTypographySettings();
  renderFontOptions();
  const fontObj = FONT_OPTIONS.find((f) => f.id === fontId);
  if (fontObj) {
    showToast(`Tipografía actualizada: ${fontObj.name}`, 'success');
  }
}

function previewFontSize(sizePx) {
  appState.fontSize = Number(sizePx);
  applyTypographySettings();
}

function toggleHighContrast(enabled) {
  appState.highContrast = !!enabled;
  applyTypographySettings();
}

function resetTypographySettings() {
  appState.fontId = 'inter';
  appState.fontSize = 16;
  appState.highContrast = false;
  document.getElementById('fontSizeRange').value = 16;
  document.getElementById('highContrastToggle').checked = false;
  applyTypographySettings();
  renderFontOptions();
  showToast('Tipografía restablecida a valores predeterminados.', 'info');
}

function applyTypographySettings() {
  const fontObj = FONT_OPTIONS.find((f) => f.id === appState.fontId) || FONT_OPTIONS[0];
  document.documentElement.style.setProperty('--muni-font-family', fontObj.family);
  document.documentElement.style.setProperty('--muni-base-size', `${appState.fontSize}px`);

  const pct = Math.round((appState.fontSize / 16) * 100);
  const label = document.getElementById('fontSizeValueLabel');
  if (label) {
    label.textContent = `${pct}% (${appState.fontSize}px)`;
  }

  document.body.classList.toggle('high-contrast', appState.highContrast);
}

function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function showToast(message, variant = 'info') {
  const container = document.getElementById('toastFeedback');
  const colorMap = {
    success: 'bg-mgreen-500 text-beige-50',
    warning: 'bg-cbrown-600 text-beige-50',
    info: 'bg-cbrown-600 text-beige-50'
  };
  const toast = document.createElement('div');
  toast.className = `${colorMap[variant] || colorMap.info} px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-semibold pointer-events-auto transition`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    setTimeout(() => toast.remove(), 220);
  }, 3200);
}