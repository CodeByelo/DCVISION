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

  // 5. Duly Studio Instrument (Poses with Optical Blur Crossfade + Snellen Diopter Dial + Video)
  const dulyPoses = {
    saludo: {
      src: 'assets/web/duly-pose-2.webp',
      alt: 'Duly saludando con una sonrisa y sus lentes azules',
      quote: '“¡Hola! Soy Duly. ¿Hace cuánto no te revisas la vista?”'
    },
    montura: {
      src: 'assets/web/duly-opto-2.webp',
      alt: 'Duly sosteniendo la montura de prueba para el examen',
      quote: '“Tranquilo, revisarte la vista dura entre 15 y 25 minutos y no duele.”'
    },
    oftalmo: {
      src: 'assets/web/duly-opto-3.webp',
      alt: 'Duly revisando con el oftalmoscopio',
      quote: '“Revisamos cada detalle de tu globo ocular con equipos computarizados.”'
    },
    linterna: {
      src: 'assets/web/duly-opto-4.webp',
      alt: 'Duly iluminando con linterna clínica de bolsillo',
      quote: '“Evaluamos tus reflejos y salud ocular con calma y sin apuros.”'
    },
    limpieza: {
      src: 'assets/web/duly-opto-1.webp',
      alt: 'Duly limpiando unos lentes con su paño de microfibra',
      quote: '“Limpia tus lentes con cariño. Cada compra incluye estuche y paño.”'
    }
  };

  let poseFocusTimer;
  window.setDulyPose = (key, btn) => {
    const pose = dulyPoses[key];
    if (!pose) return;
    window.setStudioMode('duly', doc.getElementById('tabStudioDuly'));
    const img = doc.getElementById('dulyHeroImg');
    if (img) {
      if (prefersNoMotion) {
        clearTimeout(poseFocusTimer);
        img.classList.add('is-focusing');
        poseFocusTimer = setTimeout(() => {
          img.src = pose.src;
          img.alt = pose.alt;
          img.classList.remove('is-focusing');
        }, 90);
      } else {
        img.src = pose.src;
        img.alt = pose.alt;
      }
    }
    const cap = doc.getElementById('dulyHeroCaption');
    if (cap) cap.textContent = pose.quote;
    doc.querySelectorAll('.pose-chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  window.setStudioMode = (mode, btn) => {
    doc.querySelectorAll('.stage-tab').forEach((b) => b.setAttribute('aria-selected', 'false'));
    if (btn) btn.setAttribute('aria-selected', 'true');
    const img = doc.getElementById('dulyHeroImg');
    const vid = doc.getElementById('dulyHeroVideo');
    const snellen = doc.getElementById('snellenPanel');
    const caption = doc.getElementById('dulyHeroCaption');

    if (img) img.hidden = mode !== 'duly';
    if (vid) vid.hidden = mode !== 'video';
    if (snellen) snellen.hidden = mode !== 'snellen';

    if (mode === 'video' && vid) {
      vid.play().catch(() => {});
      if (caption) caption.textContent = '“Así te acompaño paso a paso durante tu examen visual.”';
    } else if (vid) {
      vid.pause();
    }

    if (mode === 'snellen' && caption) {
      caption.textContent = '“¿Leíste esto entrecerrando los ojos? Creo que tenemos que hablar.”';
    }
  };

  const snellenModes = {
    normal: { blur: 0, ghost: 0, badge: '0.00 D · 20/20', text: 'Visión 20/20: enfoque nítido a distancia y de cerca.' },
    miopia: { blur: 3.1, ghost: 0, badge: '−2.75 D · Miopía', text: 'Miopía: los objetos lejanos se ven borrosos.' },
    astigmatismo: { blur: 1.6, ghost: 4.5, badge: '−1.50 CYL · 90°', text: 'Astigmatismo: líneas y letras con doble contorno.' },
    presbicia: { blur: 2.4, ghost: 0, badge: '+2.25 ADD · Cerca', text: 'Presbicia: dificultad para enfocar lectura cercana.' }
  };

  const applySnellenFilter = (blurPx, ghostPx) => {
    const chart = doc.getElementById('snellenChart');
    if (!chart) return;
    chart.style.setProperty('--snellen-blur', `${blurPx}px`);
    chart.style.setProperty('--snellen-ghost', `${ghostPx}px`);
  };

  window.setSnellenBlur = (rawVal) => {
    const val = Math.max(0, Math.min(4, parseFloat(rawVal) || 0));
    applySnellenFilter(val, 0);
    const diopter = (val * -0.875).toFixed(2);
    const badge = doc.getElementById('snellenDiopterBadge');
    const note = doc.getElementById('snellenNote');
    if (badge) badge.textContent = val === 0 ? '0.00 D · 20/20' : `${diopter} D · Simulado`;
    if (note) {
      note.textContent = val >= 1.6
        ? 'Si así ves los carteles o pantallas, agenda tu examen computarizado gratuito.'
        : 'Desliza para simular pérdida progresiva de nitidez.';
    }
    doc.querySelectorAll('.snellen-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
  };

  window.setSnellen = (mode, btn) => {
    const cfg = snellenModes[mode];
    if (!cfg) return;
    applySnellenFilter(cfg.blur, cfg.ghost);
    const dial = doc.getElementById('snellenDialInput');
    if (dial) dial.value = String(cfg.blur);
    const badge = doc.getElementById('snellenDiopterBadge');
    if (badge) badge.textContent = cfg.badge;
    const note = doc.getElementById('snellenNote');
    if (note) note.textContent = cfg.text;
    doc.querySelectorAll('.snellen-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  // 6. Story Video Switcher
  window.switchStoryVideo = (src, label, btn) => {
    const v = doc.getElementById('storyVideo');
    if (v) {
      v.src = src;
      v.play().catch(() => {});
    }
    const cap = doc.getElementById('storyVideoCaption');
    if (cap) cap.textContent = label;
    doc.querySelectorAll('.video-switch-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  // 7. Jornadas 2026 Explorer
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
      const okStatus = activeStatusFilter === 'all' || j.status === activeStatusFilter;
      const okState = activeStateFilter === 'all' || j.estadoVen === activeStateFilter;
      const okQ = !q || j.lugar.toLowerCase().includes(q) || j.fecha.toLowerCase().includes(q) || j.estadoVen.toLowerCase().includes(q);
      return okStatus && okState && okQ;
    });

    const limit = showAllRows || q || activeStatusFilter !== 'all' || activeStateFilter !== 'all' ? filtered.length : 8;
    const visible = filtered.slice(0, limit);

    if (!visible.length) {
      tbody.innerHTML = '<tr><td colspan="5" style="color:var(--muted);">No encontramos jornadas con ese filtro. Prueba con otro estado o escríbenos por WhatsApp.</td></tr>';
    } else {
      tbody.innerHTML = visible.map((j) => `
        <tr>
          <td class="tabular"><strong>${j.fecha}</strong></td>
          <td>${j.lugar}</td>
          <td>${j.estadoVen}</td>
          <td><span class="${j.status === 'Activa' ? 'badge-activa' : 'badge-realizada'}">${j.status}</span></td>
          <td>
            <button type="button" class="btn ${j.status === 'Activa' ? 'btn-primary' : 'btn-outline'}" style="padding:7px 14px;min-height:38px;font-size:0.82rem;" onclick="selectJornadaAndScroll('${j.lugar.replace(/'/g, "\\'")}')">
              ${j.status === 'Activa' ? 'Inscribirme' : 'Solicitar nueva fecha'}
            </button>
          </td>
        </tr>
      `).join('');
    }

    const moreBtn = doc.getElementById('toggleMoreJornadasBtn');
    if (moreBtn) {
      if (filtered.length <= 8 || q || activeStatusFilter !== 'all' || activeStateFilter !== 'all') {
        moreBtn.hidden = true;
      } else {
        moreBtn.hidden = false;
        moreBtn.textContent = showAllRows ? 'Mostrar menos jornadas' : `Ver las ${filtered.length} jornadas de 2026`;
      }
    }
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
      if (body) body.textContent = 'Especialidades Ópticas Doctor Visión C.A. (RIF J-50268657-6) resguarda los datos ingresados para citas, inscripción a jornadas y soporte vía WhatsApp Business (Make.com / Meta). Retención: citas 1 año, soporte 6 meses. Servicio de bot dirigido a mayores de 18 años.';
    } else {
      if (title) title.textContent = 'Condiciones de Servicio';
      if (body) body.textContent = 'La inscripción a las jornadas visuales es gratuita. Los precios de lentes completos (examen computarizado, montura, cristales, estuche y paño) parten desde $40 USD en jornadas itinerantes (según fórmula y diseño de cristales), anclados a la tasa oficial BCV del día. Ley aplicable: República Bolivariana de Venezuela.';
    }
    dlg?.showModal();
  };

  // 11. Conditional Contact Lens Warning + Form Validation
  const usaLentesSelect = doc.getElementById('regUsaLentes');
  const contactLensNotice = doc.getElementById('contactLensNotice');
  if (usaLentesSelect && contactLensNotice) {
    usaLentesSelect.addEventListener('change', () => {
      contactLensNotice.hidden = usaLentesSelect.value !== 'Sí';
    });
  }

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

    regForm.querySelectorAll('input, select').forEach((el) => el.setAttribute('aria-invalid', 'false'));
    regForm.addEventListener('blur', (e) => syncAria(e.target, true), true);
    regForm.addEventListener('input', (e) => syncAria(e.target, false));
    regForm.addEventListener('change', (e) => syncAria(e.target, true), true);
    regForm.addEventListener('invalid', (e) => syncAria(e.target, false), true);

    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nombre = doc.getElementById('regNombre').value.trim();
      const apellido = doc.getElementById('regApellido').value.trim();
      const cedula = doc.getElementById('regCedula').value.trim();
      const tel = doc.getElementById('regTelefono').value.trim();
      const jornada = doc.getElementById('regJornada').value;
      const borrosa = doc.getElementById('regBorrosa').value;
      const asistencia = doc.getElementById('regAsistencia').value;

      const msg = encodeURIComponent(
        `¡Hola Duly! Quiero confirmar mi inscripción gratuita en Doctor Visión:\n` +
        `• Paciente: ${nombre} ${apellido} (C.I. ${cedula})\n` +
        `• Teléfono: ${tel}\n` +
        `• Jornada / Sede: ${jornada}\n` +
        `• Asistencia: ${asistencia}\n` +
        `• Visión borrosa/doble: ${borrosa}`
      );

      const successBox = doc.getElementById('regSuccess');
      const waLink = doc.getElementById('waConfirmLink');
      if (waLink) waLink.href = `https://wa.me/584121266365?text=${msg}`;
      if (successBox) {
        successBox.hidden = false;
        successBox.scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto', block: 'nearest' });
      }
    });
  }

  window.renderJornadasTable();
})();
