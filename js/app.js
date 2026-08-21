// Punto de entrada del comportamiento propio de la página.
(() => {
  const header = document.querySelector('#header-outer');

  if (!header) return;

  const updateHeaderBackground = () => {
    header.classList.toggle('aeroxpert-scroll-active', window.scrollY > 4);
  };

  updateHeaderBackground();
  window.addEventListener('scroll', updateHeaderBackground, { passive: true });

  const solutionButtonLabels = [
    'Ver operaciones UAS',
    'Ver gestión SMS',
    'Ver gestión de aeronaves',
    'Ver analítica'
  ];

  document.querySelectorAll('.product-icons .nectar-cta .text').forEach((button, index) => {
    if (solutionButtonLabels[index]) {
      button.textContent = solutionButtonLabels[index];
    }
  });

  const colombiaHotspot = document.querySelector('#fws_69c678785a372 .nectar_hotspot_wrap:first-of-type');
  if (colombiaHotspot) {
    const link = colombiaHotspot.querySelector('.nttip a');
    const heading = colombiaHotspot.querySelector('.location-heading');
    const details = colombiaHotspot.querySelector('.location-details');

    if (link) link.removeAttribute('href');
    if (heading) heading.textContent = 'Bogotá, Colombia';
    if (details) details.textContent = 'Centro de operaciones AeroXpert';
  }

  const clientCarousel = document.querySelector('.testimonial-carousel .ticker-rotate');
  if (clientCarousel) {
    const clientTypes = [
      ['Operadores UAS', 'Centralice misiones, pilotos, aeronaves, documentación y órdenes de servicio.'],
      ['Empresas e industrias', 'Supervise operaciones con drones en infraestructura, energía, agricultura, seguridad e inspecciones técnicas.'],
      ['Centros de formación', 'Gestione estudiantes, instructores, aeronaves, programación de vuelos y trazabilidad académica.'],
      ['Entidades públicas', 'Controle operaciones institucionales, personal, equipos, reportes y seguridad operacional.']
    ];

    clientCarousel.className = 'aeroxpert-client-grid';
    clientCarousel.innerHTML = clientTypes.map(([title, description], index) => `
      <article class="aeroxpert-client-card">
        <span class="aeroxpert-client-number">0${index + 1}</span>
        <h4>${title}</h4>
        <p>${description}</p>
      </article>
    `).join('');
  }

  const newsGrid = document.querySelector('#fws_69c6787860efb .nectar-post-grid-wrap');
  if (newsGrid) {
    const platformNews = [
      {
        image: 'assets/images/Whatsapp_1.png',
        icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M12 48l3-10a22 22 0 1149-6 22 22 0 01-34 18l-10 3 3-10"/><path d="M25 21c2 10 8 16 18 18l5-5-8-4-3 4c-5-2-8-5-10-10l4-3-4-8-5 5z"/></svg>',
        title: 'WhatsApp conectado con AeroXpert',
        description: 'Reciba alertas, novedades operacionales y comunicaciones importantes directamente desde la plataforma.'
      },
      {
        image: 'assets/images/Inteligencia_1.jpg',
        icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M24 52V12m16 40V12M24 18c-10-6-18 4-12 12-7 8 1 19 10 15m18-27c10-6 18 4 12 12 7 8-1 19-10 15M24 27h-8m24 0h8M24 39h-7m23 0h7"/><path d="M29 22h6m-6 10h6m-6 10h6"/></svg>',
        title: 'Inteligencia artificial para la operación',
        description: 'Analice información, agilice procesos y obtenga apoyo inteligente para tomar decisiones más rápidas y precisas.'
      },
      {
        image: 'assets/images/Transmision_1.png',
        icon: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="8" y="16" width="34" height="32" rx="6"/><path d="M42 27l14-8v26l-14-8z"/><circle cx="25" cy="32" r="7"/><path d="M25 28v8l6-4z"/></svg>',
        title: 'Transmisión de video en vivo',
        description: 'Supervise vuelos y misiones en tiempo real mediante video integrado para fortalecer el control operacional.'
      }
    ];

    newsGrid.className = 'aeroxpert-news-grid';
    newsGrid.innerHTML = platformNews.map(item => `
      <article class="aeroxpert-news-card">
        <img class="aeroxpert-news-image" src="${item.image}" alt="${item.title}" loading="lazy">
        <div class="aeroxpert-news-content">
          <span class="aeroxpert-news-label">Nueva funcionalidad</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
        </div>
      </article>
    `).join('');
  }

  const footer = document.querySelector('#footer-outer');
  if (footer) {
    const footerSections = [
      ['Plataforma', ['Operaciones UAS', 'Seguridad operacional (SMS)', 'Aeronaves y mantenimiento', 'Analítica y reportes']],
      ['Gestión', ['Órdenes de servicio', 'Pilotos y personal', 'Documentación', 'Administración de usuarios']],
      ['Cumplimiento', ['Gestión basada en el RAC 100', 'Control de vencimientos', 'Trazabilidad operacional', 'Matrices de riesgo']],
      ['AeroXpert', ['Más de 10 años de experiencia', 'Plataforma desarrollada en Colombia', 'Acompañamiento especializado', 'Soporte para su operación UAS']]
    ];

    footer.className = 'aeroxpert-footer';
    footer.innerHTML = `
      <div class="aeroxpert-footer-inner">
        <div class="aeroxpert-footer-brand">
          <img src="assets/images/logo-uas.png" alt="AeroXpert">
          <p>Gestión integral para operaciones UAS seguras, eficientes y trazables.</p>
        </div>
        <div class="aeroxpert-footer-sections">
          ${footerSections.map(([title, items]) => `
            <section class="aeroxpert-footer-section">
              <h4>${title}</h4>
              <ul>${items.map(item => `<li><span>${item}</span></li>`).join('')}</ul>
            </section>
          `).join('')}
        </div>
      </div>
      <div class="aeroxpert-footer-bottom">
        <p>© 2026 AeroXpert. Todos los derechos reservados.</p>
      </div>
    `;
  }

  const solutionsMenu = document.querySelector('#menu-item-3270');
  if (solutionsMenu) {
    solutionsMenu.classList.add('aeroxpert-solutions-menu');
    const menuColumns = [
      {
        selector: '#menu-item-1123',
        desktopTitle: 'POR ROL',
        mobileTitle: 'Soluciones por rol',
        items: ['Gerentes responsables', 'Jefes de pilotos', 'Gerentes SMS', 'Pilotos', 'Personal administrativo']
      },
      {
        selector: '#menu-item-1124',
        desktopTitle: 'POR ÁREA DE GESTIÓN',
        mobileTitle: 'Áreas de gestión',
        items: ['Operaciones UAS', 'Órdenes de servicio', 'Aeronaves y mantenimiento', 'Seguridad operacional (SMS)', 'Analítica y reportes', 'Gestión documental', 'Usuarios y roles']
      },
      {
        selector: '#menu-item-4613',
        desktopTitle: 'CAPACIDADES',
        mobileTitle: 'Capacidades',
        items: ['Planeación y programación', 'Trazabilidad en tiempo real', 'Alertas y vencimientos', 'Cumplimiento con el RAC 100']
      }
    ];

    menuColumns.forEach(({ selector, desktopTitle, mobileTitle, items }) => {
      const column = solutionsMenu.querySelector(selector);
      if (!column) return;

      const desktopHeading = column.querySelector(':scope > a .pc-sub-title');
      const mobileHeading = column.querySelector(':scope > a .mob-sub-title');
      if (desktopHeading) desktopHeading.textContent = desktopTitle;
      if (mobileHeading) mobileHeading.textContent = mobileTitle;

      const rows = Array.from(column.querySelectorAll(':scope > ul.sub-menu > li'));
      rows.forEach((row, index) => {
        if (!items[index]) {
          row.remove();
          return;
        }

        const label = row.querySelector('.menu-title-text');
        const link = row.querySelector(':scope > a');
        if (label) label.textContent = items[index];
        if (link) {
          link.removeAttribute('href');
          link.removeAttribute('target');
          link.classList.add('aeroxpert-menu-static');
          link.setAttribute('aria-disabled', 'true');
        }
      });
    });

    const legacyCallToAction = solutionsMenu.querySelector('#menu-item-1275');
    if (legacyCallToAction) {
      const callToActionLink = legacyCallToAction.querySelector(':scope > a');
      const callToActionText = legacyCallToAction.querySelector('.menu-title-text');
      const callToActionIcon = legacyCallToAction.querySelector('img');

      if (callToActionText) {
        callToActionText.innerHTML = 'Control total de su operación UAS <span class="menu-highlighted">Todo en una sola plataforma</span>';
      }
      if (callToActionIcon) {
        callToActionIcon.src = 'assets/images/logo-uas.png';
        callToActionIcon.removeAttribute('data-menu-img-src');
        callToActionIcon.alt = 'AeroXpert';
      }
      if (callToActionLink) {
        callToActionLink.removeAttribute('href');
        callToActionLink.removeAttribute('target');
        callToActionLink.classList.add('aeroxpert-menu-static');
        callToActionLink.setAttribute('aria-disabled', 'true');
      }
    }
  }

  /* Replica en Soluciones la tarjeta completa y el acabado visual de Productos. */
  const productsSubmenu = document.querySelector('#menu-item-1059 > ul.sub-menu');
  const solutionsSubmenu = document.querySelector('#menu-item-3270 > ul.sub-menu');
  if (productsSubmenu && solutionsSubmenu) {
    solutionsSubmenu.className = productsSubmenu.className;
    solutionsSubmenu.innerHTML = productsSubmenu.innerHTML;
    solutionsSubmenu.classList.add('aeroxpert-solutions-card');

    solutionsSubmenu.querySelectorAll('[id]').forEach(element => element.removeAttribute('id'));
    solutionsSubmenu.querySelectorAll('a').forEach(element => {
      element.removeAttribute('href');
      element.removeAttribute('target');
      element.classList.add('aeroxpert-menu-static');
      element.setAttribute('aria-disabled', 'true');
    });

    const columns = Array.from(solutionsSubmenu.querySelectorAll(':scope > li.menu-subhead'));
    const moduleColumn = columns[0];
    const productColumn = columns[1];
    const implementationColumn = columns[2];

    if (moduleColumn) {
      const heading = moduleColumn.querySelector(':scope > a .menu-title-text');
      const labels = moduleColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const moduleLabels = [
        'Operaciones UAS',
        'Órdenes de servicio',
        'Gestión de pilotos',
        'Aeronaves',
        'Mantenimiento',
        'Seguridad operacional (SMS)',
        'Reportes operacionales',
        'Analítica',
        'Gestión documental',
        'Administración y usuarios'
      ];
      if (heading) heading.textContent = 'MÓDULOS';
      labels.forEach((label, index) => {
        if (moduleLabels[index]) label.textContent = moduleLabels[index];
      });
    }

    if (productColumn) {
      const heading = productColumn.querySelector(':scope > a .menu-title-text');
      const products = productColumn.querySelectorAll(':scope > ul.sub-menu > li');
      const productInformation = [
        ['Operaciones UAS', 'Planificación, asignación y seguimiento de misiones'],
        ['Seguridad operacional', 'Riesgos, reportes y acciones correctivas'],
        ['Aeronaves y mantenimiento', 'Disponibilidad, alertas y trazabilidad técnica'],
        ['Analítica y administración', 'Indicadores, roles y control documental']
      ];
      if (heading) heading.textContent = 'SOLUCIONES';
      products.forEach((product, index) => {
        const title = product.querySelector('.menu-title-text');
        const description = product.querySelector('.item_desc');
        const badge = product.querySelector('.nectar-menu-label');
        if (productInformation[index]) {
          if (title) title.textContent = productInformation[index][0];
          if (description) description.textContent = productInformation[index][1];
        }
        if (badge) badge.textContent = 'Integral';
      });
    }

    if (implementationColumn) {
      const heading = implementationColumn.querySelector(':scope > a .menu-title-text');
      const labels = implementationColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const implementationLabels = [
        'Configuración según su operación',
        'Acompañamiento y soporte especializado'
      ];
      if (heading) heading.textContent = 'IMPLEMENTACIÓN';
      labels.forEach((label, index) => {
        if (implementationLabels[index]) label.textContent = implementationLabels[index];
      });
    }

    const lowerBar = solutionsSubmenu.querySelector(':scope > li.megamenu-bottom-bar');
    const lowerBarText = lowerBar?.querySelector('.menu-title-text');
    if (lowerBarText) {
      lowerBarText.innerHTML = 'Control total de su operación UAS <span class="menu-highlighted">Todo en una sola plataforma</span>';
    }
  }

  if (productsSubmenu) {
    productsSubmenu.querySelectorAll('a').forEach(element => {
      element.removeAttribute('href');
      element.removeAttribute('target');
      element.classList.add('aeroxpert-menu-static');
      element.setAttribute('aria-disabled', 'true');
    });

    const columns = Array.from(productsSubmenu.querySelectorAll(':scope > li.menu-subhead'));
    const moduleColumn = columns[0];
    const productColumn = columns[1];
    const implementationColumn = columns[2];

    if (moduleColumn) {
      const heading = moduleColumn.querySelector(':scope > a .menu-title-text');
      const labels = moduleColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const moduleLabels = [
        'Operaciones UAS',
        'Órdenes de servicio',
        'Gestión de pilotos',
        'Aeronaves',
        'Mantenimiento',
        'Seguridad operacional (SMS)',
        'Reportes operacionales',
        'Analítica',
        'Gestión documental',
        'Administración y usuarios'
      ];
      if (heading) heading.textContent = 'MÓDULOS';
      labels.forEach((label, index) => {
        if (moduleLabels[index]) label.textContent = moduleLabels[index];
      });
    }

    if (productColumn) {
      const heading = productColumn.querySelector(':scope > a .menu-title-text');
      const products = productColumn.querySelectorAll(':scope > ul.sub-menu > li');
      const productInformation = [
        ['AeroXpert Web', 'Gestión centralizada de toda la operación UAS'],
        ['Aplicación móvil AeroXpert', 'Bitácoras, novedades y herramientas para pilotos en campo'],
        ['WhatsApp integrado', 'Alertas y comunicaciones operacionales desde la plataforma'],
        ['Analítica UAS', 'Indicadores y reportes para tomar mejores decisiones']
      ];
      if (heading) heading.textContent = 'PRODUCTOS';
      products.forEach((product, index) => {
        const title = product.querySelector('.menu-title-text');
        const description = product.querySelector('.item_desc');
        const badge = product.querySelector('.nectar-menu-label');
        if (productInformation[index]) {
          if (title) title.textContent = productInformation[index][0];
          if (description) description.textContent = productInformation[index][1];
        }
        if (badge) badge.textContent = 'Principal';
      });
    }

    if (implementationColumn) {
      const heading = implementationColumn.querySelector(':scope > a .menu-title-text');
      const labels = implementationColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const implementationLabels = [
        'Configuración y puesta en marcha',
        'Migración y acompañamiento especializado'
      ];
      if (heading) heading.textContent = 'IMPLEMENTACIÓN';
      labels.forEach((label, index) => {
        if (implementationLabels[index]) label.textContent = implementationLabels[index];
      });
    }

    const lowerBarText = productsSubmenu.querySelector(':scope > li.megamenu-bottom-bar .menu-title-text');
    if (lowerBarText) {
      lowerBarText.innerHTML = 'Tecnología para gestionar su operación UAS <span class="menu-highlighted">Todo conectado con AeroXpert</span>';
    }
  }

  const aboutSubmenu = document.querySelector('#menu-item-1057 > ul.sub-menu');
  if (aboutSubmenu) {
    aboutSubmenu.querySelectorAll('a').forEach(element => {
      element.removeAttribute('href');
      element.removeAttribute('target');
      element.classList.add('aeroxpert-menu-static');
      element.setAttribute('aria-disabled', 'true');
    });

    const columns = Array.from(aboutSubmenu.querySelectorAll(':scope > li.menu-subhead'));
    const discoveryColumn = columns[0];
    const contactColumn = columns[1];

    if (discoveryColumn) {
      const heading = discoveryColumn.querySelector(':scope > a .menu-title-text');
      const labels = discoveryColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const discoveryLabels = [
        'Quiénes somos',
        'Nuestra experiencia',
        'Plataforma AeroXpert',
        'Tecnología para operaciones UAS',
        'Cumplimiento con el RAC 100',
        'Seguridad operacional (SMS)',
        'Implementación y acompañamiento'
      ];
      if (heading) heading.textContent = 'DESCUBRE AEROXPERT';
      labels.forEach((label, index) => {
        if (discoveryLabels[index]) label.textContent = discoveryLabels[index];
      });
    }

    if (contactColumn) {
      const heading = contactColumn.querySelector(':scope > a .menu-title-text');
      const labels = contactColumn.querySelectorAll(':scope > ul.sub-menu > li .menu-title-text');
      const contactLabels = [
        'Canales de atención',
        'Agenda una reunión',
        'Solicita una demostración',
        'Soporte especializado',
        'WhatsApp AeroXpert',
        'Atención a clientes',
        'Operación desde Colombia'
      ];
      if (heading) heading.textContent = 'CONTÁCTANOS';
      labels.forEach((label, index) => {
        if (contactLabels[index]) label.textContent = contactLabels[index];
      });
    }

    const lowerBarText = aboutSubmenu.querySelector(':scope > li.megamenu-bottom-bar .menu-title-text');
    if (lowerBarText) {
      lowerBarText.innerHTML = 'Conoce AeroXpert <span class="menu-highlighted">Tecnología colombiana para operaciones UAS</span>';
    }
  }

  [solutionsSubmenu, productsSubmenu, aboutSubmenu].forEach(submenu => {
    const lowerBarIcon = submenu?.querySelector(':scope > li.megamenu-bottom-bar img');
    if (lowerBarIcon) lowerBarIcon.remove();
  });

  /* Los títulos principales abren tarjetas, pero nunca navegan fuera del sitio. */
  ['#menu-item-3270', '#menu-item-1059', '#menu-item-1058', '#menu-item-1057'].forEach(selector => {
    const mainLink = document.querySelector(`${selector} > a`);
    if (!mainLink) return;
    mainLink.removeAttribute('href');
    mainLink.removeAttribute('target');
  });

  document.addEventListener('click', event => {
    const link = event.target.closest('#header-outer a');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    const isInterfaceControl = href.startsWith('#');
    const isWhatsApp = /^https?:\/\/(?:www\.)?(?:wa\.me|api\.whatsapp\.com)\//i.test(href);
    const isAeroXpertLogin = href === 'https://software.aeroxpert.co/login';

    if (!isInterfaceControl && !isWhatsApp && !isAeroXpertLogin) {
      event.preventDefault();
    }
  }, true);

  document.querySelectorAll('#menu-item-1058, .menu-item-1058').forEach(blogItem => blogItem.remove());

  const whatsappNumber = '573024065488';
  const whatsappMessage = encodeURIComponent('Hola, quiero conocer más sobre AeroXpert y solicitar una demostración.');
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
  const actionButtons = document.querySelectorAll([
    '.nectar-cta a',
    'a.nectar-button',
    '#header-outer .header-whatsapp > a'
  ].join(','));

  actionButtons.forEach(button => {
    button.href = whatsappUrl;
    button.target = '_blank';
    button.rel = 'noopener noreferrer';
    button.removeAttribute('aria-disabled');
  });

  document.querySelectorAll('#header-outer .mob-menu-button > a').forEach(loginButton => {
    const label = loginButton.querySelector('.menu-title-text');
    if (label) label.textContent = 'Iniciar sesión';
    loginButton.href = 'https://software.aeroxpert.co/login';
    loginButton.target = '_blank';
    loginButton.rel = 'noopener noreferrer';
    loginButton.removeAttribute('aria-disabled');
  });

  document.addEventListener('contextmenu', event => {
    event.preventDefault();
  });
})();
