(() => {
  const doc = document;
  const root = doc.documentElement;
  const prefersNoMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  // 1. Header Scroll State & Scroll Progress Fallback
  const header = doc.getElementById('siteHeader');
  const progressBar = doc.getElementById('scrollProgress');
  const supportsScrollTimeline = window.CSS?.supports?.('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 24);
    if (!supportsScrollTimeline && prefersNoMotion && progressBar) {
      const max = root.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, y / max) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Active Navigation Scroll-Spy
  const navLinks = [...doc.querySelectorAll('.nav-links a')];
  if ('IntersectionObserver' in window && navLinks.length) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-42% 0px -52% 0px' });
    navLinks.forEach((a) => {
      const target = doc.querySelector(a.getAttribute('href'));
      if (target) spy.observe(target);
    });
  }

  // Aparición sutil al recorrer la página; el contenido sigue visible si falta JS o se reduce el movimiento.
  if ('IntersectionObserver' in window && prefersNoMotion) {
    const revealTargets = [...doc.querySelectorAll('.hero-copy > *, .duly-chat-panel.is-hero, .section-head, .story-grid > *, .process-step, .no-upcoming-jornadas, .conditions-ledger .cond-cell, .cashea-row, .jornadas-controls, .jornadas-table-wrap, .service-card, .pathology-box, .gallery-btn, .orgs-strip > *, .testi-grid, .testi-quote, .team-band, .team-card, .faq-layout > *, .faq-item, #regForm, .info-card, .site-footer .footer-inner > *')];
    revealTargets.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--reveal-delay', `${(index % 3) * 65}ms`);
    });
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  // 3. Count-up Counters (one subtle hero stat reveal)
  const easeOut = (t) => 1 - Math.pow(1 - t, 4);
  const fmtCount = (n) => (n >= 1000 ? String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.') : String(Math.round(n)));
  const runCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = '1';
    const target = +el.dataset.count;
    if (!target || !prefersNoMotion) {
      if (target) el.textContent = `${fmtCount(target)}+`;
      return;
    }
    const t0 = performance.now();
    const dur = 1100;
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / dur);
      el.textContent = `${fmtCount(target * easeOut(p))}+`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && prefersNoMotion) {
    const countIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        runCounter(entry.target);
        countIO.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    doc.querySelectorAll('[data-count]').forEach((el) => countIO.observe(el));
  }

  // 4. Lazy / Autoplay Story Video
  if ('IntersectionObserver' in window) {
    const vidIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && (entry.target.dataset.src || entry.target.dataset.autoplay)) {
          if (entry.target.dataset.src) {
            entry.target.src = entry.target.dataset.src;
            entry.target.removeAttribute('data-src');
          }
          entry.target.removeAttribute('data-autoplay');
          entry.target.play?.().catch(() => {});
          vidIO.unobserve(entry.target);
        }
      });
    }, { rootMargin: '200px' });
    doc.querySelectorAll('video[data-src], video[data-autoplay]').forEach((v) => vidIO.observe(v));
  }

  // 5. Jornadas 2026 Explorer
  const jornadas2026 = [
    { fecha: '30/11 – 01/12', lugar: 'El Vigía, Mérida — Escuela Grupo Tovar', estadoVen: 'Mérida', status: 'Activa' },
    { fecha: '27/11 – 28/11', lugar: 'Boconó, Trujillo — Trapiche de los Clavos', estadoVen: 'Trujillo', status: 'Activa' },
    { fecha: '22/11', lugar: 'Punto Fijo, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '19/11', lugar: 'Tinaquillo, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '18/11', lugar: 'ESSERCA, San Carlos, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '16/11', lugar: 'Mirimire, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '13/11 – 14/11', lugar: 'Sabana de Mendoza, Trujillo', estadoVen: 'Trujillo', status: 'Realizada' },
    { fecha: '30/10 – 31/10', lugar: 'Trapiche Los Clavos, Boconó, Trujillo', estadoVen: 'Trujillo', status: 'Realizada' },
    { fecha: '20/10 – 21/10', lugar: 'Ministerio de Ambiente, San Carlos, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '19/10', lugar: 'UNELLEZ San Carlos, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '16/10', lugar: 'Punto Fijo, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '15/10', lugar: 'Vela de Coro, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '29/09 – 30/09', lugar: 'Trujillo capital', estadoVen: 'Trujillo', status: 'Realizada' },
    { fecha: '18/09', lugar: 'Tinaquillo, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '17/09', lugar: 'San Carlos, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '15/09', lugar: 'Coro, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '10/09 – 11/09', lugar: 'Boconó, Trujillo', estadoVen: 'Trujillo', status: 'Realizada' },
    { fecha: '30/07', lugar: 'Coro, Falcón', estadoVen: 'Falcón', status: 'Realizada' },
    { fecha: '28/07', lugar: 'Turboven, Maracay, Aragua', estadoVen: 'Aragua', status: 'Realizada' },
    { fecha: '16/07 – 17/07', lugar: 'Villa de Cura, Aragua', estadoVen: 'Aragua', status: 'Realizada' },
    { fecha: '16/05', lugar: 'Casa del PSUV, Mcpio. Anzoátegui, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '18/04', lugar: 'Tinaquillo, Cojedes (SINAFUM)', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '16/04 – 17/04', lugar: 'Zona Educativa, Mcpio. Tinaco, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '16/03 – 17/03', lugar: 'Zona Educativa, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '15/03 – 15/04', lugar: 'Zona Educativa sede San Carlos, Cojedes', estadoVen: 'Cojedes', status: 'Realizada' },
    { fecha: '27/02 – 28/02', lugar: 'Sabana de Mendoza, Trujillo', estadoVen: 'Trujillo', status: 'Realizada' },
    { fecha: '26/01 – 28/01', lugar: 'Valera, Trujillo (Sede C.C. Caravaggio)', estadoVen: 'Trujillo', status: 'Realizada' }
  ];

  const getJourneyEndDate = (journey) => {
    const range = journey.fecha.match(/(\d{1,2})\/(\d{1,2})\s*[–—-]\s*(\d{1,2})\/(\d{1,2})/);
    const single = journey.fecha.match(/(\d{1,2})\/(\d{1,2})/);
    if (!range && !single) return null;
    const day = Number(range ? range[3] : single[1]);
    const month = Number(range ? range[4] : single[2]);
    const year = Number(journey.year || 2026);
    return new Date(year, month - 1, day, 23, 59, 59, 999);
  };

  const getEffectiveJourneyStatus = (journey, now = new Date()) => {
    if (journey.status !== 'Activa') return journey.status;
    const endDate = getJourneyEndDate(journey);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return endDate && endDate < today ? 'Realizada' : journey.status;
  };

  const renderUpcomingJornadas = () => {
    const container = doc.getElementById('activeJornadasGrid');
    const notice = doc.getElementById('upcomingJornadasNotice');
    if (!container || !notice) return;
    const upcoming = jornadas2026.filter((journey) => getEffectiveJourneyStatus(journey) === 'Activa');
    container.innerHTML = upcoming.map((journey) => `
      <article class="jornada-spotlight is-cobalt">
        <div><span class="jornada-badge-live">Fecha publicada · ${journey.fecha}</span>
          <h3>${journey.lugar}</h3>
          <p>Consulta disponibilidad y detalles de atención por WhatsApp antes de reservar.</p>
        </div>
        <a class="btn btn-green" href="https://wa.me/584121266365?text=${encodeURIComponent(`Hola, quiero información de la jornada ${journey.lugar} (${journey.fecha}).`)}" target="_blank" rel="noopener">Consultar disponibilidad</a>
      </article>`).join('');
    container.hidden = upcoming.length === 0;
    notice.hidden = upcoming.length > 0;
  };

  let activeStatusFilter = 'all';
  let activeStateFilter = 'all';
  let showAllRows = false;

  window.setStatusFilter = (status, btn) => {
    activeStatusFilter = status;
    doc.querySelectorAll('.filter-tab').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
    window.renderJornadasTable();
  };

  window.setStateFilter = (stateName, btn) => {
    activeStateFilter = stateName;
    doc.querySelectorAll('.state-chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
    window.renderJornadasTable();
  };

  window.toggleShowAllJornadas = () => {
    showAllRows = !showAllRows;
    window.renderJornadasTable();
  };

  window.renderJornadasTable = () => {
    const tbody = doc.getElementById('jornadasTbody');
    if (!tbody) return;
    const q = (doc.getElementById('jornadaSearchInput')?.value || '').toLowerCase().trim();
    const filtered = jornadas2026.filter((j) => {
      const status = getEffectiveJourneyStatus(j);
      const okStatus = activeStatusFilter === 'all' || status === activeStatusFilter;
      const okState = activeStateFilter === 'all' || j.estadoVen === activeStateFilter;
      const okQ = !q || j.lugar.toLowerCase().includes(q) || j.fecha.toLowerCase().includes(q) || j.estadoVen.toLowerCase().includes(q);
      return okStatus && okState && okQ;
    });

    const limit = showAllRows || q || activeStatusFilter !== 'all' || activeStateFilter !== 'all' ? filtered.length : 8;
    const visible = filtered.slice(0, limit);

    if (!visible.length) {
      tbody.innerHTML = '<tr><td data-label="Resultado" colspan="5" style="color:var(--muted);">No encontramos jornadas con ese filtro. Prueba con otro estado o escríbenos por WhatsApp.</td></tr>';
    } else {
      tbody.innerHTML = visible.map((j) => {
        const status = getEffectiveJourneyStatus(j);
        const action = status === 'Activa'
          ? `<button type="button" class="btn btn-primary" onclick="selectJornadaAndScroll('${j.lugar.replace(/'/g, "\\'")}')">Consultar cupo</button>`
          : `<a class="btn btn-outline" href="https://wa.me/584121266365?text=${encodeURIComponent(`Hola, quiero consultar próximas fechas para ${j.estadoVen}.`)}" target="_blank" rel="noopener">Consultar próxima fecha</a>`;
        return `
          <tr>
            <td class="tabular" data-label="Fecha"><strong>${j.fecha} de ${j.year || 2026}</strong></td>
            <td data-label="Jornada / sede">${j.lugar}</td>
            <td data-label="Estado">${j.estadoVen}</td>
            <td data-label="Estatus"><span class="${status === 'Activa' ? 'badge-activa' : 'badge-realizada'}">${status}</span></td>
            <td data-label="Acción">${action}</td>
          </tr>`;
      }).join('');
    }

    const moreBtn = doc.getElementById('toggleMoreJornadasBtn');
    if (moreBtn) {
      if (filtered.length <= 8 || q || activeStatusFilter !== 'all' || activeStateFilter !== 'all') {
        moreBtn.hidden = true;
      } else {
        moreBtn.hidden = false;
        moreBtn.textContent = showAllRows ? 'Mostrar menos jornadas' : `Ver el historial completo de ${filtered.length} jornadas`;
      }
    }

    const activeCount = jornadas2026.filter((journey) => getEffectiveJourneyStatus(journey) === 'Activa').length;
    const completedCount = jornadas2026.length - activeCount;
    const activeFilter = doc.querySelector('.filter-tab[data-filter="Activa"]');
    const completedFilter = doc.querySelector('.filter-tab[data-filter="Realizada"]');
    if (activeFilter) activeFilter.textContent = `Con fecha futura (${activeCount})`;
    if (completedFilter) completedFilter.textContent = `Históricas (${completedCount})`;
  };

  window.selectJornadaAndScroll = (nombre) => {
    const sel = doc.getElementById('regJornada');
    if (sel) {
      let opt = Array.from(sel.options).find((o) => o.value === nombre);
      if (!opt) {
        opt = new Option(nombre, nombre);
        sel.add(opt);
      }
      sel.value = nombre;
    }
    doc.getElementById('inscripcion')?.scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto' });
    setTimeout(() => doc.getElementById('regNombre')?.focus(), 250);
  };

  // 8. Pathology 1:1 Draggable Lens Comparator (clip-path + Pointer Capture)
  const pathologiesData = {
    miopia: {
      title: 'Miopía',
      tag: 'Defecto refractivo · Visión lejana (− SPH)',
      summary: 'Dificultad para ver objetos lejanos',
      desc: 'Una de las patologías más comunes. Ofrecemos lentes correctivos y tratamientos personalizados para mejorar tu visión a distancia con nitidez.',
      img: 'assets/web/path-myopia.webp',
      blurClass: 'mode-miopia'
    },
    hipermetropia: {
      title: 'Hipermetropía',
      tag: 'Defecto refractivo · Enfoque cercano (+ SPH)',
      summary: 'Dificultad para enfocar objetos cercanos',
      desc: 'Genera fatiga visual y dolores de cabeza. Se corrige con lentes y estudios especializados de refracción objetiva y subjetiva.',
      img: 'assets/web/path-hypermetropia.webp',
      blurClass: 'mode-hipermetropia'
    },
    astigmatismo: {
      title: 'Astigmatismo',
      tag: 'Curvatura corneal · Todas las distancias (CYL)',
      summary: 'Visión borrosa o distorsionada a todas las distancias',
      desc: 'Curvatura irregular de la córnea. Realizamos exámenes computarizados completos para detectarlo y adaptar soluciones ópticas precisas.',
      img: 'assets/web/path-astigmatism.webp',
      blurClass: 'mode-astigmatismo'
    },
    presbicia: {
      title: 'Presbicia',
      tag: 'Enfoque de lectura · Multifocal (+ ADD)',
      summary: 'Pérdida gradual de la visión de cerca',
      desc: 'Condición natural de la edad. Disponemos de cristales progresivos y multifocales para leer y usar pantallas sin esfuerzo.',
      img: 'assets/web/path-presbyopia.webp',
      blurClass: 'mode-presbicia'
    },
    otras: {
      title: 'Otras condiciones oculares',
      tag: 'Descarte preventivo · Optometría y oftalmología',
      summary: 'Detección temprana y orientación profesional',
      desc: 'Descarte preventivo de estrabismo, ambliopía, ojo seco, cataratas y más, con atención cálida para niños y adultos mayores.',
      img: 'assets/web/path-others.webp',
      blurClass: 'mode-otras'
    }
  };

  const comparator = doc.getElementById('lensComparator');
  const lensRange = doc.getElementById('lensRange');
  const visionSimBtn = doc.getElementById('visionSimBtn');
  let splitPct = 52;

  const setComparatorSplit = (pct) => {
    splitPct = Math.max(0, Math.min(100, pct));
    if (comparator) comparator.style.setProperty('--split', splitPct.toFixed(1));
    if (lensRange) lensRange.value = String(Math.round(splitPct));
    if (visionSimBtn) {
      visionSimBtn.textContent = splitPct >= 95 ? 'Ver comparación 50/50' : 'Ver sin lentes (100%)';
    }
  };

  if (lensRange) {
    lensRange.addEventListener('input', (e) => {
      setComparatorSplit(parseFloat(e.target.value));
    });
  }

  let pathFocusTimer;
  window.selectPathology = (key, btn) => {
    const p = pathologiesData[key];
    if (!p) return;
    const tag = doc.getElementById('pathRxTag');
    const title = doc.getElementById('pathTitle');
    const summary = doc.getElementById('pathSummary');
    const desc = doc.getElementById('pathDesc');
    const imgBlur = doc.getElementById('pathImgBlur');
    const imgSharp = doc.getElementById('pathImgSharp');

    if (tag) tag.textContent = p.tag;
    if (title) title.textContent = p.title;
    if (summary) summary.textContent = p.summary;
    if (desc) desc.textContent = p.desc;

    const applyImages = () => {
      if (imgBlur) {
        imgBlur.src = p.img;
        imgBlur.alt = `Simulación de ${p.title.toLowerCase()} sin corrección`;
        imgBlur.className = `lens-img-blur ${p.blurClass}`;
      }
      if (imgSharp) {
        imgSharp.src = p.img;
        imgSharp.alt = `${p.title} corregida con lentes Doctor Visión`;
      }
    };

    if (comparator && prefersNoMotion) {
      clearTimeout(pathFocusTimer);
      comparator.classList.add('is-focusing');
      pathFocusTimer = setTimeout(() => {
        applyImages();
        comparator.classList.remove('is-focusing');
      }, 90);
    } else {
      applyImages();
    }

    doc.querySelectorAll('.path-tab').forEach((b) => b.setAttribute('aria-selected', 'false'));
    if (btn) btn.setAttribute('aria-selected', 'true');
  };

  window.toggleVisionSim = () => {
    setComparatorSplit(splitPct >= 95 ? 52 : 100);
  };

  // 9. Gallery Lightbox (with Prev/Next + Keyboard Navigation)
  const galleryItems = [
    { src: 'assets/web/gallery-1.webp', caption: 'Atención optométrica en jornada comunitaria' },
    { src: 'assets/web/gallery-2.webp', caption: 'Evaluación visual personalizada' },
    { src: 'assets/web/gallery-3.webp', caption: 'Selección de monturas con asesoría' },
    { src: 'assets/web/gallery-4.webp', caption: 'Equipo de Doctor Visión en jornada' },
    { src: 'assets/web/gallery-5.webp', caption: 'Atención integral a pacientes' },
    { src: 'assets/web/gallery-6.webp', caption: 'Examen computarizado en campo' },
    { src: 'assets/web/gallery-7.webp', caption: 'Variedad de más de 700 monturas' },
    { src: 'assets/web/jornada-valera.webp', caption: 'Sede Principal Valera — C.C. Caravaggio' },
    { src: 'assets/web/hero-bg.webp', caption: 'Precisión en cristales y monturas oftálmicas' }
  ];
  let currentGalleryIdx = 0;

  const renderGalleryModal = () => {
    const item = galleryItems[currentGalleryIdx];
    const img = doc.getElementById('galleryDialogImg');
    const cap = doc.getElementById('galleryDialogCap');
    const count = doc.getElementById('galleryDialogCount');
    if (img && item) {
      img.src = item.src;
      img.alt = item.caption;
    }
    if (cap && item) cap.textContent = item.caption;
    if (count) count.textContent = `${currentGalleryIdx + 1} / ${galleryItems.length}`;
  };

  window.openGalleryModal = (index) => {
    currentGalleryIdx = typeof index === 'number' ? index : 0;
    renderGalleryModal();
    doc.getElementById('galleryDialog')?.showModal();
  };

  window.stepGalleryModal = (delta) => {
    currentGalleryIdx = (currentGalleryIdx + delta + galleryItems.length) % galleryItems.length;
    renderGalleryModal();
  };

  // 10. Top-Layer Dialog Helpers
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !doc.body) return false;
    const probe = doc.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    doc.body.appendChild(probe);
    getComputedStyle(probe).display;
    probe.style.display = 'none';
    supportsDisplayTransition = getComputedStyle(probe).display === 'block';
    probe.remove();
    return supportsDisplayTransition;
  }

  function supportsTopLayerExit() {
    return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
  }

  window.closeTopLayer = async (dialog) => {
    if (!dialog || !dialog.open) return;
    if (!supportsTopLayerExit()) {
      dialog.setAttribute('data-closing', '');
      const anims = dialog.getAnimations({ subtree: true });
      if (anims.length) {
        await Promise.race([
          Promise.allSettled(anims.map((a) => a.finished)),
          new Promise((r) => setTimeout(r, 320))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  };

  doc.querySelectorAll('dialog').forEach((dlg) => {
    dlg.addEventListener('cancel', (e) => {
      e.preventDefault();
      window.closeTopLayer(dlg);
    });
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      dlg.addEventListener('click', (e) => {
        if (e.target !== dlg) return;
        const r = dlg.getBoundingClientRect();
        const inside = r.top <= e.clientY && e.clientY <= r.top + r.height && r.left <= e.clientX && e.clientX <= r.left + r.width;
        if (!inside) window.closeTopLayer(dlg);
      });
    }
  });

  const galleryDialog = doc.getElementById('galleryDialog');
  if (galleryDialog) {
    galleryDialog.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') window.stepGalleryModal(1);
      if (e.key === 'ArrowLeft') window.stepGalleryModal(-1);
    });
  }

  window.openLegalModal = (type) => {
    const dlg = doc.getElementById('legalDialog');
    const title = doc.getElementById('legalTitle');
    const body = doc.getElementById('legalBody');
    if (type === 'privacy') {
      if (title) title.textContent = 'Políticas de Privacidad';
      if (body) body.textContent = 'Esta página no guarda ni envía automáticamente los datos que escribas en el formulario. Al continuar se prepara un mensaje en WhatsApp, que puedes revisar antes de enviarlo. Si decides enviarlo, los datos serán tratados por los canales de atención de Doctor Visión. La política publicada indica retención de citas por 1 año y de soporte por 6 meses. El servicio de bot automatizado está dirigido a mayores de 18 años.';
    } else {
      if (title) title.textContent = 'Condiciones de Servicio';
      if (body) body.textContent = 'La inscripción a las jornadas visuales es gratuita. Los precios de lentes completos (examen computarizado, montura, cristales, estuche y paño) parten desde $40 USD en jornadas itinerantes (según fórmula y diseño de cristales), anclados a la tasa oficial BCV del día. Ley aplicable: República Bolivariana de Venezuela.';
    }
    dlg?.showModal();
  };

  // 11. Validación accesible de la solicitud breve de contacto
  const announcer = doc.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  doc.body.append(announcer);
  let announceTimer;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const syncAria = (el, announce = false) => {
    if (!el.matches?.('input, select, textarea')) return;
    const supportsUserInvalid = window.CSS?.supports?.('selector(:user-invalid)');
    const invalid = supportsUserInvalid ? el.matches(':user-invalid') : el.classList.contains('user-invalid-fallback');
    if (invalid) {
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      if (announce) {
        const err = doc.getElementById(el.dataset.error);
        if (err) {
          clearTimeout(announceTimer);
          announceTimer = setTimeout(() => { announcer.textContent = err.textContent.trim(); }, 350);
        }
      }
    } else {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
    }
  };

  const regForm = doc.getElementById('regForm');
  if (regForm) {
    if (!window.CSS?.supports?.('selector(:user-invalid)')) {
      const dirty = new WeakMap();
      const handleFallback = (e) => {
        const input = e.target;
        if (!input.checkValidity) return;
        if (e.type === 'invalid') dirty.set(input, true);
        if (e.type === 'blur' || dirty.get(input)) {
          const ok = input.validity.valid;
          input.classList.toggle('user-invalid-fallback', !ok);
          input.classList.toggle('user-valid-fallback', ok);
        }
      };
      regForm.addEventListener('blur', handleFallback, true);
      regForm.addEventListener('input', handleFallback);
      regForm.addEventListener('invalid', handleFallback, true);
    }

    regForm.querySelectorAll('input, select, textarea').forEach((el) => el.setAttribute('aria-invalid', 'false'));
    regForm.addEventListener('blur', (e) => syncAria(e.target, true), true);
    regForm.addEventListener('input', (e) => syncAria(e.target, false));
    regForm.addEventListener('change', (e) => syncAria(e.target, true), true);
    regForm.addEventListener('invalid', (e) => syncAria(e.target, false), true);

    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = doc.getElementById('regNombre').value.trim();
      const telefono = doc.getElementById('regTelefono').value.trim();
      const solicitud = doc.getElementById('regJornada').value;
      const ciudad = doc.getElementById('regDomicilio').value.trim();
      const correo = doc.getElementById('regCorreo').value.trim();
      const comentario = doc.getElementById('regMotivo').value.trim();
      const details = [
        `• Nombre: ${nombre}`,
        `• Teléfono / WhatsApp: ${telefono}`,
        `• Solicitud: ${solicitud}`,
        ciudad && `• Ciudad: ${ciudad}`,
        correo && `• Correo: ${correo}`,
        comentario && `• Comentario: ${comentario}`
      ].filter(Boolean).join('\n');
      const msg = encodeURIComponent(`Hola, quiero consultar con Doctor Visión:\n${details}`);

      const successBox = doc.getElementById('regSuccess');
      const waLink = doc.getElementById('waConfirmLink');
      if (waLink) waLink.href = `https://wa.me/584121266365?text=${msg}`;
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto', block: 'nearest' });
      }
    });
  }

  // 12. Chat de Duly: consulta información que ya se muestra en esta página.
  const dulyChatPanel = doc.getElementById('dulyChatPanel');
  const dulyChatLauncher = doc.getElementById('dulyChatLauncher');
  const dulyChatWidget = doc.getElementById('dulyChatWidget');
  const dulyChatForm = doc.getElementById('dulyChatForm');
  const dulyChatInput = doc.getElementById('dulyChatInput');
  const dulyChatMessages = doc.getElementById('dulyChatMessages');
  const dulyChatAvatarStage = doc.getElementById('dulyChatAvatarStage');
  const dulyChatAvatar = doc.getElementById('dulyChatAvatar');
  const dulyChatVideo = doc.getElementById('dulyChatVideo');
  const dulyChatStatus = doc.getElementById('dulyChatStatus');
  const dulyQuestionsToggle = doc.getElementById('dulyQuestionsToggle');
  const dulyQuestionBank = doc.getElementById('dulyQuestionBank');

  const dulyText = (element) => (element?.innerText || element?.textContent || '').replace(/\s+/g, ' ').trim();
  const normalizeDulyText = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const dulyStopWords = new Set(['como', 'cual', 'cuales', 'cuando', 'cuanto', 'cuantos', 'donde', 'hay', 'hola', 'la', 'las', 'lo', 'los', 'me', 'mi', 'mis', 'para', 'por', 'que', 'quiero', 'saber', 'se', 'sobre', 'tiene', 'tienen', 'un', 'una', 'unas', 'unos', 'de', 'del', 'el', 'en', 'es', 'son', 'con', 'y', 'a', 'al', 'su', 'sus']);

  const readDulyPageKnowledge = () => {
    const docs = [];
    const add = (title, content, kind = 'info') => {
      if (title && content) docs.push({ title: title.trim(), content: content.trim(), kind });
    };
    const textOf = (selector) => dulyText(doc.querySelector(selector));

    doc.querySelectorAll('.faq-item').forEach((item) => {
      const question = dulyText(item.querySelector('summary'));
      const answer = dulyText(item.querySelector('p'));
      add(question, answer, 'faq');
    });
    doc.querySelectorAll('.service-card').forEach((item) => {
      add(dulyText(item.querySelector('h3')), dulyText(item.querySelector('p')));
    });
    doc.querySelectorAll('.process-step').forEach((item) => {
      add(dulyText(item.querySelector('h3')), `${dulyText(item.querySelector('.step-meta'))}. ${dulyText(item.querySelector('p'))}`);
    });
    doc.querySelectorAll('.conditions-ledger .cond-cell').forEach((item) => {
      add(dulyText(item.querySelector('dt')), dulyText(item.querySelector('dd')));
    });
    doc.querySelectorAll('.info-card').forEach((item) => {
      add(dulyText(item.querySelector('h3')), dulyText(item));
    });
    doc.querySelectorAll('.jornada-spotlight').forEach((item) => {
      add(dulyText(item.querySelector('h3')), `${dulyText(item.querySelector('.jornada-badge-live'))}. ${dulyText(item.querySelector('p'))}`, 'jornada');
    });
    doc.querySelectorAll('.cond-cell, .payment-pills').forEach((item) => {
      if (item.classList.contains('cond-cell')) return;
      add('Formas de pago', dulyText(item), 'pago');
    });
    add('Cuotas con Cashea y plan de apartado', textOf('.cashea-row'), 'pago');
    add('Información general de Doctor Visión', `${textOf('.hero-title')} ${textOf('.hero-lead')} ${textOf('.location-line')}`);
    add('Nuestra esencia y atención visual', textOf('.story-copy'));
    doc.querySelectorAll('.testi-quote').forEach((item) => {
      add(`Experiencia de paciente: ${dulyText(item.querySelector('figcaption'))}`, dulyText(item.querySelector('blockquote')));
    });
    doc.querySelectorAll('.team-card').forEach((item) => {
      add(`Equipo: ${dulyText(item.querySelector('h4'))}`, dulyText(item.querySelector('p')));
    });
    add('La jornada visual paso a paso', [...doc.querySelectorAll('.process-step')].map(dulyText).join(' '));
    add('Solicitud de atención o información', `${textOf('.form-card h2')} ${textOf('.form-intro')} ${textOf('#regJornada')} ${textOf('.form-privacy-note')}`);
    Object.values(pathologiesData).forEach((pathology) => {
      add(pathology.title, `${pathology.summary}. ${pathology.desc}`, 'salud');
    });
    jornadas2026.forEach((jornada) => {
      const status = getEffectiveJourneyStatus(jornada);
      add(`${status}: ${jornada.lugar}`, `${jornada.fecha} de ${jornada.year || 2026}. ${jornada.lugar}. Estado: ${jornada.estadoVen}. Estatus: ${status}.`, 'jornada');
    });
    return docs;
  };

  const answerDulyQuestion = (question) => {
    const normalized = normalizeDulyText(question);
    if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches)\b/.test(normalized)) {
      return '¡Hola! Soy Duly, el asistente virtual de Doctor Visión. Puedo orientarte sobre fechas de jornadas, cómo inscribirte, qué incluye el examen, monturas y precios, formas de pago, horarios, ubicación y entrega de lentes. ¿Por dónde quieres empezar?';
    }
    const eventQuestion = /\b(jornada|jornadas|fecha|fechas|calendario|evento|eventos)\b/.test(normalized);
    if (eventQuestion) {
      const requestedState = jornadas2026.map((item) => item.estadoVen).find((state) => new RegExp(`\\b${normalizeDulyText(state)}\\b`).test(normalized));
      const activeOnly = /\b(activa|activas|proxima|proximas|siguiente|siguientes|futur[oa]s?|proximo mes|proxima semana|proximas semanas|semana que viene|mes que viene)\b/.test(normalized);
      const completedOnly = /\b(realizada|realizadas|pasada|pasadas|anterior|anteriores)\b/.test(normalized);
      const allRequested = /\b(todas|todos|completo|completas|listado|historico|historicas)\b/.test(normalized);
      if (/\b(estados|cobertura)\b/.test(normalized) && !requestedState) {
        const states = [...new Set(jornadas2026.map((item) => item.estadoVen))];
        return `El calendario de 2026 publicado en esta página muestra jornadas en ${states.join(', ')}. El sitio también indica que Doctor Visión realiza jornadas en más de 10 estados de Venezuela.`;
      }
      let matches = jornadas2026;
      if (requestedState) matches = matches.filter((item) => item.estadoVen === requestedState);
      if (activeOnly) matches = matches.filter((item) => getEffectiveJourneyStatus(item) === 'Activa');
      if (completedOnly) matches = matches.filter((item) => getEffectiveJourneyStatus(item) === 'Realizada');
      if (!requestedState && !activeOnly && !completedOnly && !allRequested) matches = matches.filter((item) => getEffectiveJourneyStatus(item) === 'Activa');
      if (matches.length) {
        const locations = matches.slice(0, 6).map((item) => `• ${item.fecha} de ${item.year || 2026}: ${item.lugar} (${getEffectiveJourneyStatus(item).toLowerCase()})`);
        const scope = requestedState ? ` en ${requestedState}` : '';
        const qualifier = activeOnly || (!requestedState && !completedOnly && !allRequested) ? 'activas según el estatus indicado en la página' : completedOnly ? 'realizadas' : 'publicadas';
        const more = matches.length > 6 ? `\nY ${matches.length - 6} jornadas más. Consulta el calendario de la página para verlas todas.` : '';
        return `Según el calendario publicado en esta página, estas son las jornadas ${qualifier}${scope}:\n${locations.join('\n')}${more}`;
      }
      return activeOnly
        ? 'Por ahora no hay próximas fechas de jornadas publicadas en este calendario. Puedes consultarlas por WhatsApp al +58 412 126 6365 o solicitar atención en la sede de Valera.'
        : 'No encuentro jornadas con esos filtros en el historial publicado aquí. Puedes revisar el calendario completo o escribirnos por WhatsApp al +58 412 126 6365.';
    }

    const words = normalizeDulyText(question).match(/[a-z0-9]+/g) || [];
    const terms = [...new Set(words.filter((word) => word.length > 2 && !dulyStopWords.has(word)))];
    if (!terms.length) return 'Pregúntame por las jornadas, precios, servicios, patologías, métodos de pago, horarios o ubicación de Doctor Visión.';

    const ranked = readDulyPageKnowledge().map((item) => {
      const title = normalizeDulyText(item.title);
      const body = normalizeDulyText(item.content);
      let score = 0;
      let matched = 0;
      terms.forEach((term) => {
        if (title.includes(term)) { score += 4; matched += 1; }
        else if (body.includes(term)) { score += 1.5; matched += 1; }
        else if (term.length >= 5 && (title.split(/\W+/).some((word) => word.startsWith(term)) || body.split(/\W+/).some((word) => word.startsWith(term)))) {
          score += .65;
          matched += 1;
        }
      });
      if (item.kind === 'faq') score += .3;
      return { ...item, score, coverage: matched / terms.length };
    }).filter((item) => item.score > 0).sort((a, b) => b.score - a.score || b.coverage - a.coverage);

    const minimumCoverage = terms.length >= 4 ? .4 : terms.length === 3 ? .34 : .25;
    if (!ranked.length || ranked[0].coverage < minimumCoverage) {
      return 'No encuentro ese dato en la información publicada y prefiero no inventarlo. Sí puedo orientarte sobre jornadas e inscripción, examen visual, precios, pagos, entrega, horarios, sede de Valera y condiciones visuales. Para confirmar algo más, escribe al WhatsApp de citas y jornadas: +58 412 126 6365.';
    }

    const best = ranked[0];
    const related = ranked.slice(1).find((item) => item.score >= Math.max(2.2, best.score * .72) && item.title !== best.title);
    let response = `${best.title}: ${best.content}`;
    if (related) response += `\n\n${related.title}: ${related.content}`;
    if (best.kind === 'salud') response += '\n\nEsta información es general y no sustituye una evaluación visual profesional.';
    return response;
  };

  let dulyGreetingTimer;
  let dulyAvatarState = 'ready';
  let dulyPlaybackGeneration = 0;

  const showDulyPhoto = (state) => {
    if (!dulyChatAvatarStage || !dulyChatAvatar || !dulyChatStatus) return;
    dulyPlaybackGeneration += 1;
    if (dulyGreetingTimer) window.clearTimeout(dulyGreetingTimer);
    dulyGreetingTimer = null;
    if (dulyChatVideo) {
      dulyChatVideo.pause();
      dulyChatVideo.hidden = true;
      dulyChatVideo.onended = null;
      dulyChatVideo.onerror = null;
    }
    const visuals = {
      greeting: { src: 'assets/web/duly-pose-2.webp', alt: 'Duly saluda con la mano', status: 'Duly te da la bienvenida' },
      thinking: { src: 'assets/web/duly-expr-2.webp', alt: 'Duly piensa antes de responder', status: 'Estoy revisando tu pregunta…' },
      ready: { src: 'assets/web/duly-pose-3.webp', alt: 'Duly sonríe y está listo para ayudar', status: 'Lista para tu próxima pregunta' }
    };
    const visual = visuals[state] || visuals.ready;
    dulyAvatarState = state;
    dulyChatAvatarStage.dataset.state = state;
    dulyChatAvatarStage.classList.toggle('is-greeting', state === 'greeting');
    dulyChatAvatarStage.classList.toggle('is-thinking', state === 'thinking');
    dulyChatAvatarStage.classList.remove('is-speaking');
    dulyChatAvatar.hidden = false;
    dulyChatAvatar.src = visual.src;
    dulyChatAvatar.alt = visual.alt;
    dulyChatStatus.textContent = visual.status;
  };

  const playDulyResponseVideo = (status = 'Duly está respondiendo…') => {
    if (!dulyChatVideo || !dulyChatAvatarStage || !dulyChatAvatar || !dulyChatStatus) {
      showDulyPhoto('ready');
      return;
    }
    if (!prefersNoMotion) {
      showDulyPhoto('ready');
      return;
    }
    if (dulyGreetingTimer) window.clearTimeout(dulyGreetingTimer);
    dulyGreetingTimer = null;
    const playbackGeneration = ++dulyPlaybackGeneration;
    dulyAvatarState = 'speaking';
    dulyChatAvatarStage.dataset.state = 'speaking';
    dulyChatAvatarStage.classList.remove('is-greeting', 'is-thinking');
    dulyChatAvatarStage.classList.add('is-speaking');
    dulyChatAvatar.hidden = true;
    dulyChatVideo.hidden = false;
    dulyChatStatus.textContent = status;
    const restore = () => {
      if (playbackGeneration === dulyPlaybackGeneration && dulyAvatarState === 'speaking') showDulyPhoto('ready');
    };
    dulyChatVideo.onended = restore;
    dulyChatVideo.onerror = restore;
    const playClip = () => {
      if (playbackGeneration !== dulyPlaybackGeneration || dulyAvatarState !== 'speaking') return;
      dulyChatVideo.onloadedmetadata = null;
      const playback = dulyChatVideo.play();
      if (playback?.catch) playback.catch(restore);
    };
    dulyChatVideo.onloadedmetadata = playClip;
    dulyChatVideo.load();
  };

  const startDulyGreeting = () => {
    showDulyPhoto('greeting');
    dulyGreetingTimer = window.setTimeout(() => {
      if (dulyAvatarState === 'greeting') playDulyResponseVideo('Duly te saluda…');
    }, 650);
  };

  const appendDulyMessage = (text, type) => {
    if (!dulyChatMessages) return;
    const bubble = doc.createElement('div');
    bubble.className = `duly-chat-bubble ${type === 'user' ? 'is-user' : 'is-bot'}`;
    bubble.classList.add('is-new');
    bubble.textContent = text;
    dulyChatMessages.append(bubble);
    dulyChatMessages.scrollTop = dulyChatMessages.scrollHeight;
  };

  const sendDulyQuestion = (question) => {
    const value = question.trim().slice(0, 500);
    if (!value) return;
    showDulyPhoto('thinking');
    appendDulyMessage(value, 'user');
    if (dulyChatInput) dulyChatInput.value = '';
    const typing = doc.createElement('div');
    typing.className = 'duly-chat-bubble is-bot is-typing';
    typing.textContent = 'Duly está pensando y revisando la información publicada…';
    dulyChatMessages.append(typing);
    dulyChatMessages.scrollTop = dulyChatMessages.scrollHeight;
    window.setTimeout(() => {
      typing.remove();
      appendDulyMessage(answerDulyQuestion(value), 'bot');
      playDulyResponseVideo();
    }, 650);
  };

  if (dulyChatPanel && dulyChatLauncher && dulyChatMessages && dulyChatInput) {
    if (dulyChatWidget && 'IntersectionObserver' in window) {
      const launcherVisibilityObserver = new IntersectionObserver(([entry]) => {
        dulyChatWidget.classList.toggle('is-chat-visible', entry.isIntersecting);
      }, { threshold: 0.16 });
      launcherVisibilityObserver.observe(dulyChatPanel);
    }
    window.focusDulyChat = () => {
      dulyChatPanel.scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto', block: 'center' });
      dulyChatPanel.classList.remove('is-chat-opening');
      void dulyChatPanel.offsetWidth;
      dulyChatPanel.classList.add('is-chat-opening');
      window.setTimeout(() => dulyChatPanel.classList.remove('is-chat-opening'), 1100);
      startDulyGreeting();
      window.setTimeout(() => dulyChatInput.focus(), 420);
    };
    if ('IntersectionObserver' in window) {
      const dulyChatIntroObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startDulyGreeting();
          dulyChatIntroObserver.disconnect();
        }
      }, { threshold: 0.3 });
      dulyChatIntroObserver.observe(dulyChatPanel);
    } else {
      startDulyGreeting();
    }
    dulyChatLauncher.addEventListener('click', window.focusDulyChat);
    dulyQuestionsToggle?.addEventListener('click', () => {
      const expanded = dulyQuestionsToggle.getAttribute('aria-expanded') !== 'true';
      dulyQuestionsToggle.setAttribute('aria-expanded', String(expanded));
      dulyQuestionsToggle.textContent = expanded ? 'Ocultar preguntas −' : 'Más preguntas +';
      if (dulyQuestionBank) dulyQuestionBank.hidden = !expanded;
    });
    dulyChatForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      sendDulyQuestion(dulyChatInput.value);
      dulyChatInput.focus();
    });
    dulyChatPanel.addEventListener('click', (event) => {
      const button = event.target.closest('[data-duly-question]');
      if (button) sendDulyQuestion(button.dataset.dulyQuestion || '');
    });
  }

  renderUpcomingJornadas();
  window.renderJornadasTable();
})();
