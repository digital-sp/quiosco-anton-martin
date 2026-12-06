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
      nav_story: 'Mi quiosco',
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
      hero_cta_about: 'Sobre el quiosco',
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
      card1_link: 'Ver prensa y revistas',

      card2_title: 'Tours y Excursiones',
      card2_text:
        'Billetes para bus turístico Hop-On Hop-Off, acceso preferente al <strong>Tour Bernabéu</strong> y excursiones de día completo desde <strong>Madrid</strong> a <strong>Toledo</strong>, <strong>Segovia</strong>, <strong>Ávila</strong>, <strong>El Escorial</strong>, <strong>Aranjuez</strong> y <strong>Chinchón</strong>.',
      card2_link: 'Ver tours y excursiones',

      card3_title: 'Souvenirs y Bebidas Frías',
      card3_text:
        'Imanes y recuerdos típicos de Madrid, además de agua fría y refrescos para llevar mientras paseas por el centro.',
      card3_link: 'Ver recuerdos y bebidas',

      card4_title: 'Recargas, Pagos y Trámites',
      card4_text:
        '<strong>Recarga el Abono Transporte y consigue billetes de Metro y Cercanías Madrid.</strong> También puedes usar el terminal para telefonía, tarjetas prepago y otros trámites digitales.',
      card4_link: 'Ver recargas y trámites',

      banner_eyebrow: 'Servicio de reserva personalizada',
      banner_text:
        '¿Buscas una revista concreta o quieres asegurar tu periódico? Llámanos al <a href="tel:+34918684752" class="banner-phone-link">91 868 4752</a> o déjanos tu encargo y te lo guardamos.',
      banner_call: 'Llamar: 91 868 4752',
      banner_online: 'Dejar encargo online',

      kiosk_story_eyebrow: 'Mi quiosco',
      kiosk_story_title: '¿Quién lleva este quiosco?',
      kiosk_story_p1: 'Soy Severina y cada día abro este quiosco en la Plaza de Antón Martín. Hay clientes que ya son familia. Me encanta saludar a los vecinos de toda la vida y atenderlos con la cercanía de siempre.',
      kiosk_story_p2: 'También disfruto ayudando a quienes visitan Madrid: les echo una mano para orientarse, encontrar lo que necesitan o descubrir la ciudad.',
      kiosk_story_cta: 'Conoce mi historia',
      kiosk_photo_caption: 'Mi quiosco en la Plaza de Antón Martín, cada día junto a los vecinos y quienes visitan Madrid.',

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
      map_title: 'Cómo llegar',
      directions_title: 'Metro Antón Martín · Línea 1',
      directions_text: 'Estamos en la Plaza de Antón Martín, a pie de calle junto a la salida del Metro.',

      detail_close: 'Cerrar',
      detail_back: 'Volver a la página',
      detail_contact: 'Consultar este servicio',
      detail_services_heading: 'Servicios y productos',
      detail_gallery_heading: 'Galería de fotos · Toca para ampliar',
      detail_english_heading: 'English summary',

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
      opt_lottery: 'Lotería',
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
        '¡Consulta enviada! En Quiosco Plaza Antón Martín te responderemos lo antes posible.',
      form_error:
        'No se pudo enviar automáticamente. Hemos intentado abrir tu correo con el mensaje preparado; pulsa «Enviar» para completar el envío. Si no se abre, escribe a seve54dasilva@gmail.com o llámanos al 91 868 4752.',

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
      nav_story: 'My kiosk',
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
      hero_cta_about: 'About the kiosk',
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
      card1_link: 'View press & magazines',

      card2_title: 'Tours & Day Trips',
      card2_text:
        'Tickets for Hop-On Hop-Off sightseeing buses, priority entry to the <strong>Bernabéu Tour</strong>, and full-day trips from <strong>Madrid</strong> to <strong>Toledo</strong>, <strong>Segovia</strong>, <strong>Ávila</strong>, <strong>El Escorial</strong>, <strong>Aranjuez</strong>, and <strong>Chinchón</strong>.',
      card2_link: 'View tours & day trips',

      card3_title: 'Souvenirs & Cold Drinks',
      card3_text:
        'Madrid magnets and keepsakes, plus chilled water and soft drinks to take with you as you explore the city centre.',
      card3_link: 'View souvenirs & drinks',

      card4_title: 'Top-ups, Payments & Services',
      card4_text:
        '<strong>Top up your Madrid Transport Pass and get Metro and Cercanías tickets here.</strong> The terminal also handles phone top-ups, prepaid cards and other digital services.',
      card4_link: 'View top-ups & services',

      banner_eyebrow: 'Personalised reservation service',
      banner_text:
        'Looking for a specific magazine or want to secure your morning paper? Call us on <a href="tel:+34918684752" class="banner-phone-link">91 868 4752</a> or leave your request and we will hold it for you.',
      banner_call: 'Call: 91 868 4752',
      banner_online: 'Leave an online request',

      kiosk_story_eyebrow: 'My kiosk',
      kiosk_story_title: 'Who runs this kiosk?',
      kiosk_story_p1: 'I’m Severina, and I open this kiosk in Plaza de Antón Martín every day. Some customers are already like family. I love greeting longtime neighbours and serving them with the same friendly care.',
      kiosk_story_p2: 'I also enjoy helping people visiting Madrid: I can help you find your way, find what you need, or discover the city.',
      kiosk_story_cta: 'Read my story',
      kiosk_photo_caption: 'My kiosk in Plaza de Antón Martín, here each day for our neighbours and Madrid visitors.',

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
      map_title: 'How to get here',
      directions_title: 'Antón Martín Metro · Line 1',
      directions_text: 'We are in Plaza de Antón Martín, at street level next to the Metro exit.',

      detail_close: 'Close',
      detail_back: 'Back to the page',
      detail_contact: 'Ask about this service',
      detail_services_heading: 'Services & products',
      detail_gallery_heading: 'Photo gallery · Tap to enlarge',
      detail_english_heading: 'English summary',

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
      opt_lottery: 'Lottery',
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
        'Your message has been sent. Quiosco Plaza Antón Martín will reply as soon as possible.',
      form_error:
        'The form could not send automatically. Your email app should open with the message ready; press “Send” to complete it. If it does not open, email seve54dasilva@gmail.com or call 91 868 4752.',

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

  const SERVICE_DETAILS = {
    tours: {
      title: 'Tours y Excursiones',
      titleEn: 'Tours & Day Trips',
      description: 'En el propio quiosco puedes comprar billetes para descubrir Madrid y sus alrededores. Hay opciones de bus turístico Hop-On Hop-Off de 24 y 48 horas —Turibus, City Sightseeing desde 33 € y Madrid City Tour—, entradas con acceso preferente y sin colas al Tour Bernabéu, y excursiones organizadas de día completo con BigBus a Toledo, Segovia, Ávila, El Escorial, Aranjuez y Chinchón.',
      descriptionEn: 'Buy tickets at the kiosk to discover Madrid and its surroundings: 24- and 48-hour Hop-On Hop-Off buses, priority entry to the Bernabéu Tour, and BigBus full-day trips to Toledo, Segovia, Ávila, El Escorial, Aranjuez and Chinchón.',
      english: 'Buy sightseeing bus tickets, priority entry to the Bernabéu Tour and BigBus full-day trips from Madrid to Toledo, Segovia, Ávila, El Escorial, Aranjuez and Chinchón directly at the kiosk.',
      emphasisTerms: ['Tour Bernabéu', 'Bernabéu Tour', 'Madrid', 'Toledo', 'Segovia', 'Ávila', 'El Escorial', 'Aranjuez', 'Chinchón'],
      services: [
        'Billetes Hop-On Hop-Off de 24 h y 48 h: Turibus, City Sightseeing desde 33 € y Madrid City Tour.',
        'Entradas con acceso preferente y sin colas al Tour Bernabéu.',
        'Excursiones de día completo con BigBus a Toledo, Segovia, Ávila, El Escorial, Aranjuez y Chinchón.',
        'Venta y atención directa en el quiosco.'
      ],
      servicesEn: [
        '24- and 48-hour Hop-On Hop-Off tickets: Turibus, City Sightseeing from €33 and Madrid City Tour.',
        'Priority, skip-the-line entry to the Bernabéu Tour.',
        'Full-day BigBus trips to Toledo, Segovia, Ávila, El Escorial, Aranjuez and Chinchón.',
        'Tickets and personal assistance at the kiosk.'
      ],
      images: [
        { src: 'img/tours-tickets.jpg', alt: 'Billetes y propuestas de tours y excursiones disponibles en el quiosco' },
        { src: 'img/madrid-city-tour.jpg', alt: 'Información de Madrid City Tour y actividades por Madrid' },
        { src: 'img/bigbus-excursiones.jpg', alt: 'Excursiones de BigBus desde Madrid' }
      ]
    },
    payments: {
      title: 'Recargas, Pagos y Trámites',
      highlight: 'Recarga aquí el Abono Transporte de Madrid y consigue billetes de Metro y Cercanías.',
      highlightEn: 'Top up your Madrid Transport Pass and get Metro and Cercanías tickets here.',
      description: 'Además, el terminal multiservicio permite hacer operaciones al instante: recargar teléfonos nacionales e internacionales, comprar tarjetas prepago y dinero electrónico, obtener pines digitales y acceder a otros servicios y trámites.',
      descriptionEn: 'The instant service terminal also handles domestic and international phone top-ups, prepaid cards, digital PINs and other services.',
      english: 'The instant service terminal also offers domestic and international phone top-ups, prepaid and e-money products, digital PINs and other services.',
      services: [
        'Recarga del Abono Transporte de Madrid y billetes de Metro y Cercanías.',
        'Recargas de telefonía nacional e internacional.',
        'Tarjetas prepago y dinero electrónico: Paysafecard, Aircash Abon, MoneyToPay y Neosurf.',
        'Pines digitales.',
        'Servicios Topii y Taquilla Mediaset.',
        'Obtención de la etiqueta medioambiental de la DGT.'
      ],
      servicesEn: [
        'Top up your Madrid Transport Pass and buy Metro and Cercanías tickets.',
        'Domestic and international mobile top-ups.',
        'Prepaid cards and e-money: Paysafecard, Aircash Abon, MoneyToPay and Neosurf.',
        'Digital PINs.',
        'Topii and Taquilla Mediaset services.',
        'Get the DGT environmental badge.'
      ],
      images: [
        { src: 'img/abono-transporte-madrid.png', alt: 'Tarjeta Transporte Público de Madrid y recarga de abono para Metro y Cercanías' },
        { src: 'img/terminal-servicios.jpg', alt: 'Terminal multiservicio disponible en el quiosco' },
        { src: 'img/terminal-prepago.jpg', alt: 'Opciones de tarjetas prepago y dinero electrónico' },
        { src: 'img/terminal-recargas.jpg', alt: 'Servicios de recargas disponibles en el terminal' },
        { src: 'img/terminal-tarjetas.jpg', alt: 'Servicios y tarjetas disponibles en el terminal' }
      ]
    },
    press: {
      title: 'Prensa y Revistas',
      description: 'El quiosco ofrece prensa diaria para vecinos y visitantes, con títulos nacionales e internacionales. También encontrarás revistas de actualidad y publicaciones especializadas, pasatiempos, cómics, coleccionables infantiles y sobres o álbumes de cromos. Si buscas un ejemplar concreto, puedes pedir que te lo reservemos.',
      english: 'Find daily Spanish and international newspapers, current-affairs and specialist magazines, puzzles, comics, children’s collections and sticker albums.',
      services: [
        'Prensa diaria nacional e internacional.',
        'Revistas de actualidad y revistas especializadas.',
        'Pasatiempos, cómics y coleccionables infantiles.',
        'Sobres y álbumes de cromos.',
        'Reserva de periódicos y revistas por teléfono o mediante el formulario.'
      ],
      images: [
        { src: 'img/revistas-1.jpg', alt: 'Selección de revistas disponibles en el quiosco' },
        { src: 'img/revistas-2.jpg', alt: 'Revistas y publicaciones de actualidad' },
        { src: 'img/prensa-imanes.jpg', alt: 'Prensa, publicaciones y pequeños recuerdos de Madrid' }
      ]
    },
    souvenirs: {
      title: 'Souvenirs y Bebidas Frías',
      description: 'Llévate un recuerdo de Madrid o haz una pausa refrescante mientras recorres el centro. La selección reúne imanes de Madrid, postales, pulseras, llaveros, abanicos y recuerdos típicos; también hay una nevera con agua fría y refrescos para llevar.',
      english: 'Pick up Madrid magnets, postcards, bracelets, keyrings, fans and local keepsakes, plus chilled bottled water and soft drinks to go.',
      services: [
        'Imanes de Madrid y postales.',
        'Pulseras, llaveros, abanicos y recuerdos típicos.',
        'Agua fría en botella y refrescos para llevar.'
      ],
      images: [
        { src: 'img/bebidas-souvenirs.jpg', alt: 'Bebidas frías y recuerdos de Madrid' },
        { src: 'img/prensa-imanes.jpg', alt: 'Imanes y pequeños recuerdos de Madrid' },
        { src: 'img/quiosco-principal.jpg', alt: 'Quiosco Plaza Antón Martín con sus productos y bebidas' }
      ]
    },
    kiosk: {
      title: 'Portada / Sobre el Quiosco',
      description: 'En plena Plaza de Antón Martín, junto a la salida del Metro de la Línea 1, este quiosco de barrio atiende a vecinos y viajeros en el corazón de Madrid. Durante siete años al frente, Severina ha mantenido vivo el trato cercano: conoce a sus clientes habituales y ayuda cada día a quienes llegan buscando prensa, servicios para el viaje o un recuerdo de la ciudad.',
      english: 'A friendly neighbourhood newsstand in Plaza de Antón Martín, beside the Line 1 Metro exit, serving locals and visitors in central Madrid.',
      services: [
        'Atención cercana para vecinos y visitantes.',
        'Prensa, revistas, productos y servicios para el día a día.',
        'Información y billetes para conocer Madrid y sus alrededores.',
        'Recuerdos y bebidas frías junto a la salida del Metro.',
        'Lotería y sorteos de temporada en el quiosco.'
      ],
      images: [
        { src: 'img/quiosco-plaza.jpg', alt: 'Quiosco Plaza Antón Martín en su plaza' },
        { src: 'img/quiosco-principal.jpg', alt: 'Vista principal del Quiosco Plaza Antón Martín' },
        { src: 'img/quiosco-plaza-2.jpg', alt: 'Otra vista del quiosco y la plaza madrileña' }
      ]
    },
    owner: {
      title: '¿Quién lleva este quiosco?',
      titleEn: 'Who runs this kiosk?',
      paragraphs: [
        'Soy Severina y cada día abro este quiosco en la Plaza de Antón Martín. Hay clientes que ya son familia. Me encanta saludar a los vecinos de toda la vida y atenderlos con la cercanía de siempre.',
        'También disfruto ayudando a quienes visitan Madrid: les echo una mano para orientarse, encontrar lo que necesitan o descubrir la ciudad.'
      ],
      paragraphsEn: [
        'I’m Severina, and I open this kiosk in Plaza de Antón Martín every day. Some customers are already like family. I love greeting longtime neighbours and serving them with the same friendly care.',
        'I also enjoy helping people visiting Madrid: I can help you find your way, find what you need, or discover the city.'
      ],
      english: 'I’m Severina. I open the kiosk each day, welcome our longtime neighbours—some of whom feel like family—and help Madrid visitors find their way and what they need.',
      services: ['Prensa y revistas, recarga de abono transporte, billetes turísticos, recuerdos y bebidas frías.'],
      servicesEn: ['Newspapers and magazines, transport-pass top-ups, sightseeing tickets, souvenirs and cold drinks.'],
      interview: {
        href: 'https://www.articulo14.es/economia/severina-alves-quiosquera-hay-clientes-que-ya-son-familia-20260601.html',
        label: 'Leer la entrevista completa en Artículo 14',
        labelEn: 'Read the full interview in Artículo 14'
      },
      images: [
        { src: 'img/quiosco-principal.jpg', alt: 'Vista frontal del quiosco de Severina, sin personas en primer plano' }
      ]
    }
  };

  const HTML_I18N_KEYS = new Set([
    'card1_text',
    'card2_text',
    'card4_text',
    'banner_text',
    'info_address',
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
    initDetailViews();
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

    nav.querySelectorAll('a, button').forEach((link) => {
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
   * Abre vistas de detalle accesibles y galería ampliable para las fotos.
   */
  function initDetailViews() {
    const detailDialog = document.getElementById('detail-dialog');
    const detailTitle = document.getElementById('detail-title');
    const detailContent = document.getElementById('detail-content');
    const detailShell = detailDialog?.querySelector('.detail-shell');
    const closeDetailBtn = document.getElementById('detail-close');
    const backBtn = document.getElementById('detail-back');
    const detailContact = document.getElementById('detail-contact');
    const imageDialog = document.getElementById('image-dialog');
    const imageCloseBtn = document.getElementById('image-close');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxCaption = document.getElementById('lightbox-caption');

    if (!detailDialog || !detailTitle || !detailContent || !imageDialog || !lightboxImage) return;

    let activeTrigger = null;

    const appendEmphasizedText = (element, text, terms = []) => {
      if (!terms.length) {
        element.textContent = text;
        return;
      }

      const sortedTerms = terms.slice().sort((a, b) => b.length - a.length);
      const pattern = new RegExp(`(${sortedTerms.join('|')})`, 'gi');
      let cursor = 0;

      for (const match of text.matchAll(pattern)) {
        element.append(document.createTextNode(text.slice(cursor, match.index)));
        const strong = document.createElement('strong');
        strong.textContent = match[0];
        element.append(strong);
        cursor = match.index + match[0].length;
      }

      element.append(document.createTextNode(text.slice(cursor)));
    };

    const syncScrollLock = () => {
      document.body.classList.toggle('has-open-dialog', detailDialog.open || imageDialog.open);
    };

    const openImage = (src, alt) => {
      lightboxImage.src = src;
      lightboxImage.alt = alt;
      if (lightboxCaption) lightboxCaption.textContent = alt;
      imageDialog.showModal();
      syncScrollLock();
    };

    const renderDetail = (detail) => {
      const t = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
      detailContent.replaceChildren();

      const columns = document.createElement('div');
      columns.className = 'detail-columns';

      const story = document.createElement('div');
      story.className = 'detail-story';
      if (detail.highlight) {
        const highlight = document.createElement('p');
        highlight.className = 'detail-highlight';
        appendEmphasizedText(
          highlight,
          currentLang === 'en' && detail.highlightEn ? detail.highlightEn : detail.highlight,
          detail.emphasisTerms
        );
        story.append(highlight);
      }
      let paragraphs = detail.paragraphs || [detail.description];
      if (currentLang === 'en') {
        if (detail.paragraphsEn) paragraphs = detail.paragraphsEn;
        else if (detail.descriptionEn) paragraphs = [detail.descriptionEn];
      }
      paragraphs.forEach((paragraph) => {
        const description = document.createElement('p');
        description.className = 'detail-description';
        appendEmphasizedText(description, paragraph, detail.emphasisTerms);
        story.append(description);
      });
      if (detail.interview) {
        const interviewLink = document.createElement('a');
        interviewLink.className = 'btn btn-primary detail-interview-link';
        interviewLink.href = detail.interview.href;
        interviewLink.target = '_blank';
        interviewLink.rel = 'noopener noreferrer';
        interviewLink.textContent = currentLang === 'en' ? detail.interview.labelEn : detail.interview.label;
        story.append(interviewLink);
      }
      columns.append(story);

      const englishSummary = document.createElement('aside');
      englishSummary.className = 'english-summary';
      const englishHeading = document.createElement('h3');
      englishHeading.textContent = t.detail_english_heading;
      const englishText = document.createElement('p');
      englishText.lang = 'en';
      appendEmphasizedText(englishText, detail.english, detail.emphasisTerms);
      englishSummary.append(englishHeading, englishText);
      if (!(currentLang === 'en' && (detail.paragraphsEn || detail.descriptionEn))) {
        columns.append(englishSummary);
      }
      detailContent.append(columns);

      const services = document.createElement('section');
      services.className = 'detail-services';
      const servicesHeading = document.createElement('h3');
      servicesHeading.textContent = t.detail_services_heading;
      const serviceList = document.createElement('ul');
      serviceList.className = 'detail-service-list';
      const servicesList = currentLang === 'en' && detail.servicesEn ? detail.servicesEn : detail.services;
      servicesList.forEach((service) => {
        const item = document.createElement('li');
        appendEmphasizedText(item, service, detail.emphasisTerms);
        serviceList.append(item);
      });
      services.append(servicesHeading, serviceList);
      detailContent.append(services);

      const gallery = document.createElement('section');
      gallery.className = 'detail-gallery';
      const galleryHeading = document.createElement('h3');
      galleryHeading.textContent = t.detail_gallery_heading;
      const galleryGrid = document.createElement('div');
      galleryGrid.className = 'gallery-grid';
      const titleText = currentLang === 'en' && detail.titleEn ? detail.titleEn : detail.title;
      galleryGrid.setAttribute('aria-label', `${t.detail_gallery_heading}: ${titleText}`);

      detail.images.forEach(({ src, alt }) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'gallery-item';
        item.setAttribute('aria-label', currentLang === 'en' ? `Enlarge photo: ${alt}` : `Ampliar foto: ${alt}`);

        const image = document.createElement('img');
        image.src = src;
        image.alt = alt;
        image.loading = 'lazy';
        item.append(image);
        item.addEventListener('click', () => openImage(src, alt));
        galleryGrid.append(item);
      });

      gallery.append(galleryHeading, galleryGrid);
      detailContent.append(gallery);
    };

    document.querySelectorAll('[data-detail-open]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        const detail = SERVICE_DETAILS[trigger.getAttribute('data-detail-open')];
        if (!detail) return;
        activeTrigger = trigger;
        if (detailContact) detailContact.hidden = trigger.getAttribute('data-detail-open') === 'owner';
        detailTitle.textContent = currentLang === 'en' && detail.titleEn ? detail.titleEn : detail.title;
        renderDetail(detail);
        if (detailShell) detailShell.scrollTop = 0;
        detailDialog.showModal();
        syncScrollLock();
      });
    });

    document.querySelectorAll('.hero-frame img, .press-photo-frame img').forEach((image) => {
      image.tabIndex = 0;
      image.setAttribute('role', 'button');
      image.setAttribute('aria-label', currentLang === 'en' ? `Enlarge photo: ${image.alt}` : `Ampliar foto: ${image.alt}`);
      image.addEventListener('click', () => openImage(image.currentSrc || image.src, image.alt));
      image.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openImage(image.currentSrc || image.src, image.alt);
        }
      });
    });

    [closeDetailBtn, backBtn].forEach((button) => {
      if (button) button.addEventListener('click', () => detailDialog.close());
    });

    if (detailContact) {
      detailContact.addEventListener('click', () => detailDialog.close());
    }

    if (imageCloseBtn) imageCloseBtn.addEventListener('click', () => imageDialog.close());

    detailDialog.addEventListener('click', (event) => {
      if (event.target === detailDialog) detailDialog.close();
    });

    imageDialog.addEventListener('click', (event) => {
      if (event.target === imageDialog) imageDialog.close();
    });

    detailDialog.addEventListener('close', () => {
      syncScrollLock();
      if (activeTrigger && activeTrigger.isConnected) activeTrigger.focus({ preventScroll: true });
    });

    imageDialog.addEventListener('close', () => {
      lightboxImage.removeAttribute('src');
      if (lightboxCaption) lightboxCaption.textContent = '';
      syncScrollLock();
    });
  }

  /**
   * Validación accesible y envío AJAX a FormSubmit sin salir de la web.
   */
  function initReservationForm() {
    const form = document.getElementById('reservation-form');
    if (!form) return;

    const nombreInput = document.getElementById('nombre');
    const contactoInput = document.getElementById('contacto');
    const motivoInput = document.getElementById('motivo');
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

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t.form_sending;
      }

      const mailtoSubject = 'Nueva reserva o consulta - Quiosco Plaza Antón Martín';
      const serviceLabel = motivoInput.options[motivoInput.selectedIndex]?.textContent.trim() || motivoInput.value;
      const mailtoBody = [
        `${t.form_name_label}: ${nombreInput.value.trim()}`,
        `${t.form_contact_label}: ${contactoInput.value.trim()}`,
        `${t.form_reason_label}: ${serviceLabel}`,
        `${t.form_message_label}:`,
        mensajeInput.value.trim()
      ].join('\n\n');
      const mailtoUrl = `mailto:seve54dasilva@gmail.com?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`;

      const formData = new FormData(form);
      formData.set('nombre', nombreInput.value.trim());
      formData.set('contacto', contactoInput.value.trim());
      formData.set('mensaje', mensajeInput.value.trim());
      formData.set('_subject', mailtoSubject);
      formData.set('_template', 'table');

      try {
        const response = await fetch('https://formsubmit.co/ajax/seve54dasilva@gmail.com', {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) {
          throw new Error('FormSubmit submission error');
        }

        showFeedback('success', 'form_success_prod');
        form.reset();
      } catch (_err) {
        showFeedback('error', 'form_error');
        try {
          window.location.href = mailtoUrl;
        } catch (_mailtoErr) {
          // El aviso conserva el correo y el teléfono como alternativas manuales.
        }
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
