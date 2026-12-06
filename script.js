/**
 * Quiosco Plaza Antón Martín — Interactividad, i18n (ES | EN) y envío Netlify AJAX
 */

(function () {
  'use strict';

  const DESKTOP_BREAKPOINT = 900;
  let currentLang = 'es';

  const TRANSLATIONS = {
    es: {
      page_title: 'Quiosco Plaza Antón Martín | Prensa, Revistas, City Tour y Recuerdos en Madrid',
      skip_link: 'Saltar al contenido principal',
      brand_sub: 'Centro · 28012 Madrid',
      nav_services: 'Qué ofrecemos',
      nav_story: 'En prensa',
      nav_reservations: 'Reservas',
      nav_location: 'Ubicación',
      nav_call: 'Llamar: 91 868 4752',
      nav_open_label: 'Abrir menú de navegación',
      nav_close_label: 'Cerrar menú de navegación',

      hero_metro: 'Metro Antón Martín (Línea 1)',
      hero_title: 'Tu quiosco de siempre en el corazón de Antón Martín',
      hero_subtitle:
        'Prensa nacional e internacional, revistas, recarga de abonos, Madrid City Tour, excursiones a Toledo y Segovia y recuerdos de Madrid justo a la salida del Metro.',
      hero_cta_primary: 'Reservar prensa o revista',
      hero_cta_secondary: 'Cómo llegar',
      hero_hours_label: 'Horario amplio',
      hero_hours_value: 'L–S 08:00–19:00 · D 08:00–15:00',
      hero_phone_label: 'Encargos directos',
      hero_caption_badge: 'Desde siempre en el barrio',

      services_eyebrow: 'Servicios y productos del barrio',
      services_title: 'Qué encontrarás en el quiosco',
      services_lead:
        'Desde la prensa de primera hora hasta billetes oficiales de Madrid City Tour, excursiones a Toledo y Segovia, recarga de abonos o ese recuerdo especial de Madrid.',

      card1_title: 'Prensa y Revistas',
      card1_text:
        'Periódicos nacionales, prensa internacional y revistas especializadas. <strong>Los ejemplares vuelan</strong>: llámanos o escríbenos para reservar el tuyo y te lo guardamos sin compromiso.',
      card1_link: 'Reservar ejemplar',

      card2_title: 'Transporte, City Tour y Excursiones',
      card2_text:
        'Recarga de abonos transporte y tarjeta Multi junto al Metro, además de <strong>venta oficial de billetes para Madrid City Tour y excursiones organizadas a Toledo, Segovia y alrededores</strong>.',
      card2_link: 'Consultar billetes y rutas',

      card3_title: 'Recuerdos de Madrid',
      card3_text:
        'Selección cuidada de postales bonitas e imanes de Madrid con el encanto de los barrios clásicos, ideales para llevarte un recuerdo especial o enviar a casa.',
      card3_link: 'Visítanos en la plaza',

      card4_title: 'Bebidas y Lotería',
      card4_text:
        'Agua bien fría y refrescos para el camino mientras paseas por el centro, junto a venta de <strong>Lotería de Navidad</strong> y tus sorteos favoritos.',
      card4_link: 'Consultar Lotería',

      banner_eyebrow: 'Servicio de reserva personalizada',
      banner_text:
        '¿Buscas una revista concreta o quieres asegurar tu periódico? Llámanos al <a href="tel:+34918684752" class="banner-phone-link">91 868 4752</a> o déjanos tu encargo y te lo guardamos.',
      banner_call: 'Llamar: 91 868 4752',
      banner_online: 'Dejar encargo online',

      press_eyebrow: 'En prensa · Nuestra historia',
      press_title: 'Severina y el espíritu del quiosco de barrio',
      press_quote_text:
        '“Hay algunos clientes que ya son familia. Nos queremos mucho. Hay un trato maravilloso y eso hace muy amena la tarea. Intentaré que el papel siga.”',
      press_quote_author:
        '— Severina Alves Da Silva, quiosquera en Plaza de Antón Martín (Artículo 14, junio de 2026).',
      press_story:
        'Durante siete años al frente del quiosco, Severina ha mantenido viva la tradición del trato cercano en el corazón de Madrid: atendiendo con nombre propio a los vecinos de toda la vida y guiando cada día a viajeros de todo el mundo con su periódico, su abono transporte, un recuerdo o su excursión por la ciudad.',
      press_art14_title: "Severina Alves, quiosquera: 'Hay clientes que ya son familia'",
      press_20m_title: 'Los quioscos de prensa se reinventan para no cerrar',
      press_read_more: 'Leer reportaje completo <span aria-hidden="true">↗</span>',
      press_photo_caption: 'El quiosco en plena Plaza de Antón Martín, punto de encuentro diario del barrio.',

      contact_eyebrow: 'Encuéntranos y reserva',
      contact_title: 'Horario, Ubicación y Contacto',
      contact_lead:
        'Te atendemos cada mañana en la Plaza de Antón Martín, a pie de calle junto a la salida del Metro.',
      info_where_title: 'Dónde estamos',
      info_address:
        '<strong>Quiosco Plaza Antón Martín</strong><br>Plaza de Antón Martín, s/n<br>(junto a la boca de Metro Antón Martín, Línea 1)<br>Centro, 28012 Madrid',
      info_hours_heading: 'Horario de apertura',
      schedule_mon_sat: 'Lunes a sábado',
      schedule_sun: 'Domingos',
      info_direct_heading: 'Contacto directo',
      info_phone_label: 'Teléfono fijo:',
      info_email_label: 'Correo electrónico:',
      map_title: 'Mapa de ubicación',
      map_external: 'Abrir en Google Maps <span aria-hidden="true">↗</span>',

      form_title: 'Reserva tu ejemplar o escríbenos',
      form_intro:
        'Dinos qué periódico, revista, billete o consulta necesitas. Te responderemos lo antes posible para confirmarte que lo tenemos apartado.',
      form_name_label: 'Nombre',
      form_name_placeholder: 'Tu nombre',
      form_contact_label: 'Teléfono o Email',
      form_contact_placeholder: 'Ej: 600 123 456 o tu@email.com',
      form_reason_label: 'Motivo',
      opt_press: 'Reservar periódico / revista',
      opt_tours: 'Madrid City Tour y excursiones (Toledo, Segovia...)',
      opt_lottery: 'Lotería de Navidad',
      opt_general: 'Consulta general',
      form_message_label: 'Mensaje',
      form_message_placeholder: 'Ej: Guárdame el periódico de mañana o la revista...',
      form_submit: 'Enviar reserva o consulta',
      form_sending: 'Enviando...',
      form_note:
        'Si necesitas respuesta inmediata para el mismo día, llámanos directamente al <a href="tel:+34918684752">91 868 4752</a>.',

      err_name: 'Por favor, indícanos tu nombre.',
      err_contact: 'Introduce un teléfono o email para poder confirmarte.',
      err_message: 'Cuéntanos qué periódico, revista o consulta necesitas.',
      form_success_prod:
        '¡Encargo recibido! En Quiosco Plaza Antón Martín revisaremos tu mensaje y te confirmaremos lo antes posible.',
      form_success_local:
        '¡Mensaje preparado! En la vista previa local la validación funciona correctamente; una vez publicado en Netlify enviará tu reserva al instante sin salir de esta página.',
      form_error:
        'No se pudo enviar el formulario en este momento. Por favor, llámanos directamente al 91 868 4752.',

      status_open: 'Abierto ahora · Hoy de',
      status_closed: 'Cerrado ahora · Hoy de',
      status_fallback: 'Abierto L–S 08:00–19:00 · D 08:00–15:00',

      footer_summary:
        'Prensa, revistas, abonos transporte, Madrid City Tour y excursiones, recuerdos de Madrid y Lotería en el corazón del barrio.',
      footer_contact_heading: 'Contacto y Dirección',
      footer_address: 'Plaza de Antón Martín, s/n (junto al Metro)<br>Centro, 28012 Madrid',
      footer_tel_prefix: 'Tel:',
      footer_hours_heading: 'Horario',
      footer_hours_text: 'Lunes a sábado: 08:00 – 19:00<br>Domingos: 08:00 – 15:00',
      legal_summary: 'Aviso legal y privacidad',
      legal_text:
        'Página informativa oficial de Quiosco Plaza Antón Martín (Plaza de Antón Martín, s/n, Centro, 28012 Madrid; contacto: seve54dasilva@gmail.com / 91 868 4752). Los datos enviados mediante el formulario de reservas se utilizan únicamente para responder a tu encargo o consulta y no se ceden a terceros.'
    },

    en: {
      page_title: 'Quiosco Plaza Antón Martín | Press, Magazines, City Tour & Souvenirs in Madrid',
      skip_link: 'Skip to main content',
      brand_sub: 'City Centre · 28012 Madrid',
      nav_services: 'What we offer',
      nav_story: 'In the press',
      nav_reservations: 'Reservations',
      nav_location: 'Location',
      nav_call: 'Call: 91 868 4752',
      nav_open_label: 'Open navigation menu',
      nav_close_label: 'Close navigation menu',

      hero_metro: 'Antón Martín Metro (Line 1)',
      hero_title: 'Your trusted neighbourhood newsstand in the heart of Antón Martín',
      hero_subtitle:
        'Spanish and international press, magazines, transit card top-ups, Madrid City Tour, day trips to Toledo and Segovia, and Madrid souvenirs right outside the Metro exit.',
      hero_cta_primary: 'Reserve a newspaper or magazine',
      hero_cta_secondary: 'How to get here',
      hero_hours_label: 'Opening hours',
      hero_hours_value: 'Mon–Sat 08:00–19:00 · Sun 08:00–15:00',
      hero_phone_label: 'Direct orders',
      hero_caption_badge: 'A fixture in the square',

      services_eyebrow: 'Local services & essentials',
      services_title: 'What you will find at the kiosk',
      services_lead:
        'From early-morning newspapers to official Madrid City Tour tickets, organised day trips to Toledo and Segovia, transit pass top-ups, and thoughtful Madrid keepsakes.',

      card1_title: 'Press & Magazines',
      card1_text:
        'National newspapers, international press, and specialist magazines. <strong>Copies sell out fast</strong>: call or message us in advance and we will gladly set yours aside.',
      card1_link: 'Reserve a copy',

      card2_title: 'Transit, City Tour & Day Trips',
      card2_text:
        'Madrid Metro transit pass & Multi card top-ups right next to the station, plus <strong>official tickets for Madrid City Tour and guided excursions to Toledo, Segovia, and surroundings</strong>.',
      card2_link: 'Ask about tickets & tours',

      card3_title: 'Madrid Souvenirs',
      card3_text:
        'A curated selection of Madrid postcards and magnets celebrating the charm of its historic streets—ideal for a special keepsake or sending home.',
      card3_link: 'Visit us on the square',

      card4_title: 'Cold Drinks & Lottery',
      card4_text:
        'Chilled water and cold drinks for your walk through central Madrid, alongside official <strong>Christmas Lottery</strong> tickets and regular draws.',
      card4_link: 'Ask about Lottery',

      banner_eyebrow: 'Personalised reservation service',
      banner_text:
        'Looking for a specific magazine or want to secure your morning paper? Call us on <a href="tel:+34918684752" class="banner-phone-link">91 868 4752</a> or leave your request and we will hold it for you.',
      banner_call: 'Call: 91 868 4752',
      banner_online: 'Leave an online request',

      press_eyebrow: 'In the press · Our story',
      press_title: 'Severina and the spirit of the neighbourhood newsstand',
      press_quote_text:
        '“Some customers already feel like family. We care deeply for one another. There is such warmth in how we treat each other, and that makes the work a joy. I will try to keep print alive.”',
      press_quote_author:
        '— Severina Alves Da Silva, newsstand keeper at Plaza de Antón Martín (Artículo 14, June 2026).',
      press_story:
        'Over seven years running the kiosk, Severina has kept the warmth of a traditional Madrid corner alive—greeting lifelong neighbours by name and welcoming travellers from all over the world with their daily paper, transit card, a keepsake, or tickets to explore the city.',
      press_art14_title: "Severina Alves, newsstand keeper: 'Some customers are family'",
      press_20m_title: 'Press kiosks reinvent themselves to stay open',
      press_read_more: 'Read full article <span aria-hidden="true">↗</span>',
      press_photo_caption: 'The kiosk in Plaza de Antón Martín, a daily meeting point for locals and visitors.',

      contact_eyebrow: 'Find us & reserve',
      contact_title: 'Hours, Location & Contact',
      contact_lead:
        'We welcome you every morning in Plaza de Antón Martín, right at street level beside the Metro exit.',
      info_where_title: 'Where to find us',
      info_address:
        '<strong>Quiosco Plaza Antón Martín</strong><br>Plaza de Antón Martín, s/n<br>(next to Antón Martín Metro exit, Line 1)<br>Centro, 28012 Madrid',
      info_hours_heading: 'Opening hours',
      schedule_mon_sat: 'Monday to Saturday',
      schedule_sun: 'Sundays',
      info_direct_heading: 'Direct contact',
      info_phone_label: 'Landline:',
      info_email_label: 'Email:',
      map_title: 'Location map',
      map_external: 'Open in Google Maps <span aria-hidden="true">↗</span>',

      form_title: 'Reserve your copy or write to us',
      form_intro:
        'Let us know which newspaper, magazine, tour ticket, or enquiry you need. We will reply as soon as possible to confirm we have it set aside.',
      form_name_label: 'Name',
      form_name_placeholder: 'Your name',
      form_contact_label: 'Phone or Email',
      form_contact_placeholder: 'e.g. +34 600 123 456 or you@email.com',
      form_reason_label: 'Subject',
      opt_press: 'Reserve a newspaper / magazine',
      opt_tours: 'Madrid City Tour & day trips (Toledo, Segovia...)',
      opt_lottery: 'Christmas Lottery',
      opt_general: 'General enquiry',
      form_message_label: 'Message',
      form_message_placeholder: 'e.g. Please hold tomorrow’s paper or this magazine...',
      form_submit: 'Send request or message',
      form_sending: 'Sending...',
      form_note:
        'If you need an immediate response for today, please call us directly on <a href="tel:+34918684752">91 868 4752</a>.',

      err_name: 'Please enter your name.',
      err_contact: 'Please provide a phone number or email so we can confirm.',
      err_message: 'Tell us which newspaper, magazine, ticket, or question you have.',
      form_success_prod:
        'Request received! At Quiosco Plaza Antón Martín we will check your message and confirm as soon as possible.',
      form_success_local:
        'Request ready! Form validation works in local preview; once published on Netlify, it submits directly right here on this page.',
      form_error:
        'Could not send the form right now. Please call us directly on 91 868 4752.',

      status_open: 'Open now · Today',
      status_closed: 'Closed now · Today',
      status_fallback: 'Open Mon–Sat 08:00–19:00 · Sun 08:00–15:00',

      footer_summary:
        'Press, magazines, transit pass top-ups, Madrid City Tour & day trips, Madrid souvenirs, and Lottery in the heart of the neighbourhood.',
      footer_contact_heading: 'Contact & Address',
      footer_address: 'Plaza de Antón Martín, s/n (next to the Metro)<br>Centro, 28012 Madrid',
      footer_tel_prefix: 'Tel:',
      footer_hours_heading: 'Hours',
      footer_hours_text: 'Monday to Saturday: 08:00 – 19:00<br>Sundays: 08:00 – 15:00',
      legal_summary: 'Legal notice & privacy',
      legal_text:
        'Official informational website of Quiosco Plaza Antón Martín (Plaza de Antón Martín, s/n, Centro, 28012 Madrid; contact: seve54dasilva@gmail.com / 91 868 4752). Information submitted through the reservation form is used solely to answer your request and is never shared with third parties.'
    }
  };

  const HTML_I18N_KEYS = new Set([
    'card1_text',
    'card2_text',
    'card4_text',
    'banner_text',
    'press_read_more',
    'info_address',
    'map_external',
    'form_note',
    'footer_address',
    'footer_hours_text'
  ]);

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScroll();
    initMobileMenu();
    initLanguageSwitcher();
    initKioskStatus();
    initCardPreselect();
    initReservationForm();
    initCurrentYear();
  });

  /**
   * Añade una sombra sutil al header fijo al hacer scroll.
   */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    const updateScrollState = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    };

    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }

  /**
   * Controla el menú hamburguesa en dispositivos móviles.
   */
  function initMobileMenu() {
    const toggleBtn = document.getElementById('nav-toggle');
    const nav = document.getElementById('site-nav');
    if (!toggleBtn || !nav) return;

    const setMenuState = (isOpen) => {
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute('aria-label', isOpen ? t.nav_close_label : t.nav_open_label);
      nav.classList.toggle('is-open', isOpen);
    };

    toggleBtn.addEventListener('click', () => {
      const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
      setMenuState(!isExpanded);
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < DESKTOP_BREAKPOINT) {
          setMenuState(false);
        }
      });
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenuState(false);
        toggleBtn.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (
        nav.classList.contains('is-open') &&
        !nav.contains(event.target) &&
        !toggleBtn.contains(event.target)
      ) {
        setMenuState(false);
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth >= DESKTOP_BREAKPOINT && nav.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  }

  /**
   * Selector instantáneo de idioma ES | EN sin recargar la página.
   */
  function initLanguageSwitcher() {
    const buttons = document.querySelectorAll('.lang-btn[data-lang]');
    if (!buttons.length) return;

    let savedLang = 'es';
    try {
      const stored = localStorage.getItem('quiosco_lang');
      if (stored === 'en' || stored === 'es') {
        savedLang = stored;
      }
    } catch (_err) {
      savedLang = 'es';
    }

    applyLanguage(savedLang);

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextLang = btn.getAttribute('data-lang');
        if (nextLang && TRANSLATIONS[nextLang] && nextLang !== currentLang) {
          applyLanguage(nextLang);
          try {
            localStorage.setItem('quiosco_lang', nextLang);
          } catch (_err) {
            // Sin persistencia si el navegador bloquea storage
          }
        }
      });
    });
  }

  function applyLanguage(lang) {
    const t = TRANSLATIONS[lang] || TRANSLATIONS.es;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.title = t.page_title;

    document.querySelectorAll('.lang-btn[data-lang]').forEach((btn) => {
      const active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (!key || !(key in t)) return;
      if (HTML_I18N_KEYS.has(key)) {
        el.innerHTML = t[key];
      } else {
        el.textContent = t[key];
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key && key in t) {
        el.setAttribute('placeholder', t[key]);
      }
    });

    const toggleBtn = document.getElementById('nav-toggle');
    if (toggleBtn) {
      const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
      toggleBtn.setAttribute('aria-label', isOpen ? t.nav_close_label : t.nav_open_label);
    }

    initKioskStatus();

    // Limpiar errores visibles y actualizar feedback si está visible al cambiar idioma
    document.querySelectorAll('.field-error').forEach((el) => {
      el.textContent = '';
    });
    document.querySelectorAll('.is-invalid').forEach((el) => {
      el.classList.remove('is-invalid');
    });

    const feedbackBox = document.getElementById('form-feedback');
    if (feedbackBox && !feedbackBox.hidden) {
      const feedbackKey = feedbackBox.getAttribute('data-feedback-key');
      if (feedbackKey && feedbackKey in t) {
        feedbackBox.textContent = t[feedbackKey];
      }
    }
  }

  /**
   * Calcula el estado actual del quiosco según el huso horario de Madrid.
   * Lunes a sábado: 08:00 - 19:00 | Domingos: 08:00 - 15:00
   */
  function initKioskStatus() {
    const statusPill = document.getElementById('kiosk-status');
    if (!statusPill) return;

    const statusText = statusPill.querySelector('.status-text');
    if (!statusText) return;

    const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

    try {
      const now = new Date();
      const madridParts = new Intl.DateTimeFormat('es-ES', {
        timeZone: 'Europe/Madrid',
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).formatToParts(now);

      const getPart = (type) => madridParts.find((p) => p.type === type)?.value || '';
      const weekday = getPart('weekday').toLowerCase();
      const hour = parseInt(getPart('hour'), 10);
      const minute = parseInt(getPart('minute'), 10);

      const isSunday = weekday.startsWith('dom');
      const openHour = 8;
      const closeHour = isSunday ? 15 : 19;
      const currentMinutes = hour * 60 + minute;
      const isOpen = currentMinutes >= openHour * 60 && currentMinutes < closeHour * 60;

      const scheduleToday = isSunday
        ? currentLang === 'en'
          ? '08:00–15:00'
          : '08:00 a 15:00'
        : currentLang === 'en'
          ? '08:00–19:00'
          : '08:00 a 19:00';

      statusPill.classList.toggle('is-closed', !isOpen);
      statusText.textContent = isOpen
        ? `${t.status_open} ${scheduleToday}`
        : `${t.status_closed} ${scheduleToday}`;
    } catch (_error) {
      statusText.textContent = t.status_fallback;
    }
  }

  /**
   * Preselecciona el motivo del formulario al pulsar los enlaces de las tarjetas.
   */
  function initCardPreselect() {
    const selectMotivo = document.getElementById('motivo');
    const links = document.querySelectorAll('[data-preselect]');
    if (!selectMotivo || !links.length) return;

    links.forEach((link) => {
      link.addEventListener('click', () => {
        const value = link.getAttribute('data-preselect');
        if (value) {
          selectMotivo.value = value;
        }
      });
    });
  }

  /**
   * Validación accesible y envío AJAX (fetch) compatible con Netlify Forms sin salir de la web.
   */
  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    if (!form) return;

    const nombreInput = document.getElementById('nombre');
    const contactoInput = document.getElementById('contacto');
    const mensajeInput = document.getElementById('mensaje');
    const submitBtn = document.getElementById('submit-btn');
    const feedbackBox = document.getElementById('form-feedback');

    const fields = [
      {
        input: nombreInput,
        errorEl: document.getElementById('error-nombre'),
        validate: (val) =>
          val.trim().length >= 2 ? '' : (TRANSLATIONS[currentLang] || TRANSLATIONS.es).err_name
      },
      {
        input: contactoInput,
        errorEl: document.getElementById('error-contacto'),
        validate: (val) =>
          val.trim().length >= 5 ? '' : (TRANSLATIONS[currentLang] || TRANSLATIONS.es).err_contact
      },
      {
        input: mensajeInput,
        errorEl: document.getElementById('error-mensaje'),
        validate: (val) =>
          val.trim().length >= 5 ? '' : (TRANSLATIONS[currentLang] || TRANSLATIONS.es).err_message
      }
    ];

    fields.forEach(({ input, errorEl, validate }) => {
      if (!input || !errorEl) return;
      input.addEventListener('input', () => {
        if (input.classList.contains('is-invalid')) {
          const msg = validate(input.value);
          input.classList.toggle('is-invalid', Boolean(msg));
          errorEl.textContent = msg;
        }
      });
    });

    const showFeedback = (type, key) => {
      if (!feedbackBox) return;
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      feedbackBox.hidden = false;
      feedbackBox.setAttribute('data-feedback-key', key);
      feedbackBox.className = `form-feedback ${type === 'success' ? 'is-success' : 'is-error'}`;
      feedbackBox.textContent = t[key] || '';
    };

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;

      if (feedbackBox) {
        feedbackBox.hidden = true;
      }

      let firstInvalidInput = null;
      fields.forEach(({ input, errorEl, validate }) => {
        if (!input || !errorEl) return;
        const errorMsg = validate(input.value);
        input.classList.toggle('is-invalid', Boolean(errorMsg));
        errorEl.textContent = errorMsg;
        if (errorMsg && !firstInvalidInput) {
          firstInvalidInput = input;
        }
      });

      if (firstInvalidInput) {
        firstInvalidInput.focus();
        return;
      }

      const formData = new FormData(form);
      const isLocalPreview =
        window.location.protocol === 'file:' ||
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t.form_sending;
      }

      if (isLocalPreview) {
        setTimeout(() => {
          showFeedback('success', 'form_success_local');
          form.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).form_submit;
          }
        }, 250);
        return;
      }

      try {
        const response = await fetch('/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams(formData).toString()
        });

        if (!response.ok) {
          throw new Error('Netlify form submission error');
        }

        showFeedback('success', 'form_success_prod');
        form.reset();
      } catch (_err) {
        showFeedback('error', 'form_error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = (TRANSLATIONS[currentLang] || TRANSLATIONS.es).form_submit;
        }
      }
    });
  }

  /**
   * Actualiza automáticamente el año en el pie de página.
   */
  function initCurrentYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }
})();
