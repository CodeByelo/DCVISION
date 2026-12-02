(() => {
  const prefersNoMotion = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

  // 1. Shrinking Header & Scroll Progress Fallback
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const supportsScrollTimeline = CSS.supports('(animation-timeline: scroll()) and (animation-range: 0% 100%)');

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 24);
    if (!supportsScrollTimeline && prefersNoMotion && progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, y / max) : 0;
      progressBar.style.transform = `scaleX(${pct})`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // 2. Scroll Reveal Fallback (when CSS view-timeline isn't supported)
  const supportsViewTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsViewTimeline && prefersNoMotion) {
    const els = document.querySelectorAll('.reveal-on-scroll');
    els.forEach((el) => el.classList.add('reveal-fallback'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
  }

  // 3. Hero Interactive Duly Studio (Poses / Snellen / Video)
  const dulyPoses = {
    saludo: {
      src: 'assets/web/duly-pose-2.webp',
      alt: 'Duly saludando con una sonrisa y sus lentes azules',
      quote: '“¡Hola! Soy Duly. ¿Cuándo fue la última vez que te revisaste la vista?”'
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
    limpieza: {
      src: 'assets/web/duly-opto-1.webp',
      alt: 'Duly limpiando unos lentes con su paño de microfibra',
      quote: '“Limpia tus lentes con cariño. Cada compra incluye estuche y paño.”'
    }
  };

  window.setDulyPose = (key, btn) => {
    const pose = dulyPoses[key];
    if (!pose) return;
    setStudioMode('duly', document.getElementById('tabStudioDuly'));
    const img = document.getElementById('dulyHeroImg');
    img.src = pose.src;
    img.alt = pose.alt;
    document.getElementById('dulyHeroCaption').textContent = pose.quote;
    document.querySelectorAll('.pose-chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  window.setStudioMode = (mode, btn) => {
    document.querySelectorAll('.stage-tab').forEach((b) => b.setAttribute('aria-selected', 'false'));
    if (btn) btn.setAttribute('aria-selected', 'true');
    const img = document.getElementById('dulyHeroImg');
    const vid = document.getElementById('dulyHeroVideo');
    const snellen = document.getElementById('snellenPanel');
    const caption = document.getElementById('dulyHeroCaption');

    img.hidden = mode !== 'duly';
    vid.hidden = mode !== 'video';
    snellen.hidden = mode !== 'snellen';

    if (mode === 'video') {
      vid.play().catch(() => {});
      caption.textContent = '“Así te acompaño paso a paso durante tu examen visual.”';
    } else {
      vid.pause();
    }

    if (mode === 'snellen') {
      caption.textContent = '“¿Leíste esto entrecerrando los ojos? Creo que tenemos que hablar.”';
    }
  };

  const snellenModes = {
    normal: { blur: '0px', text: 'Visión 20/20: enfoque nítido a distancia y de cerca.' },
    miopia: { blur: '3.2px', text: 'Miopía: los objetos lejanos se ven borrosos.' },
    astigmatismo: { blur: '1.9px', text: 'Astigmatismo: líneas y letras con doble contorno.' },
    presbicia: { blur: '2.5px', text: 'Presbicia: dificultad para enfocar lectura cercana.' }
  };

  window.setSnellen = (mode, btn) => {
    const cfg = snellenModes[mode];
    if (!cfg) return;
    document.querySelectorAll('.snellen-row').forEach((r) => { r.style.filter = `blur(${cfg.blur})`; });
    document.getElementById('snellenNote').textContent = cfg.text;
    document.querySelectorAll('.snellen-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  // 4. Story Video Switcher
  window.switchStoryVideo = (src, label, btn) => {
    const v = document.getElementById('storyVideo');
    if (v) {
      v.src = src;
      v.play().catch(() => {});
    }
    const cap = document.getElementById('storyVideoCaption');
    if (cap) cap.textContent = label;
    document.querySelectorAll('.video-switch-btn').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
  };

  // 5. All 27 Real 2026 Jornadas from docs/README.txt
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
    document.querySelectorAll('.filter-tab').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
    renderJornadasTable();
  };

  window.setStateFilter = (stateName, btn) => {
    activeStateFilter = stateName;
    document.querySelectorAll('.state-chip').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    if (btn) btn.setAttribute('aria-pressed', 'true');
    renderJornadasTable();
  };

  window.toggleShowAllJornadas = () => {
    showAllRows = !showAllRows;
    renderJornadasTable();
  };

  window.renderJornadasTable = () => {
    const tbody = document.getElementById('jornadasTbody');
    const q = (document.getElementById('jornadaSearchInput')?.value || '').toLowerCase().trim();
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

    const moreBtn = document.getElementById('toggleMoreJornadasBtn');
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
    const sel = document.getElementById('regJornada');
    if (sel) {
      let opt = Array.from(sel.options).find((o) => o.value === nombre);
      if (!opt) {
        opt = new Option(nombre, nombre);
        sel.add(opt);
      }
      sel.value = nombre;
    }
    document.getElementById('inscripcion')?.scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto' });
    setTimeout(() => document.getElementById('regNombre')?.focus(), 250);
  };

  // 6. Pathologies Showcase
  const pathologiesData = {
    miopia: {
      title: 'Miopía',
      summary: 'Dificultad para ver objetos lejanos',
      desc: 'Una de las patologías más comunes. Ofrecemos lentes correctivos y tratamientos personalizados para mejorar tu visión a distancia con nitidez.',
      img: 'assets/web/path-myopia.webp'
    },
    hipermetropia: {
      title: 'Hipermetropía',
      summary: 'Dificultad para enfocar objetos cercanos',
      desc: 'Genera fatiga visual y dolores de cabeza. Se corrige con lentes y estudios especializados de refracción objetiva y subjetiva.',
      img: 'assets/web/path-hypermetropia.webp'
    },
    astigmatismo: {
      title: 'Astigmatismo',
      summary: 'Visión borrosa o distorsionada a todas las distancias',
      desc: 'Curvatura irregular de la córnea. Realizamos exámenes computarizados completos para detectarlo y adaptar soluciones ópticas precisas.',
      img: 'assets/web/path-astigmatism.webp'
    },
    presbicia: {
      title: 'Presbicia',
      summary: 'Pérdida gradual de la visión de cerca',
      desc: 'Condición natural de la edad. Disponemos de cristales progresivos y multifocales para leer y usar pantallas sin esfuerzo.',
      img: 'assets/web/path-presbyopia.webp'
    },
    otras: {
      title: 'Otras condiciones oculares',
      summary: 'Detección temprana y orientación profesional',
      desc: 'Descarte preventivo de estrabismo, ambliopía, ojo seco, cataratas y más, con atención cálida para niños y adultos mayores.',
      img: 'assets/web/path-others.webp'
    }
  };

  let isVisionBlurred = false;
  window.selectPathology = (key, btn) => {
    const p = pathologiesData[key];
    if (!p) return;
    document.getElementById('pathTitle').textContent = p.title;
    document.getElementById('pathSummary').textContent = p.summary;
    document.getElementById('pathDesc').textContent = p.desc;
    const img = document.getElementById('pathImg');
    img.src = p.img;
    img.alt = p.title;
    document.querySelectorAll('.path-tab').forEach((b) => b.setAttribute('aria-selected', 'false'));
    if (btn) btn.setAttribute('aria-selected', 'true');
  };

  window.toggleVisionSim = () => {
    isVisionBlurred = !isVisionBlurred;
    const wrap = document.getElementById('pathPhotoWrap');
    const btn = document.getElementById('visionSimBtn');
    wrap.classList.toggle('is-blurred', isVisionBlurred);
    btn.textContent = isVisionBlurred ? 'Ver con corrección Doctor Visión' : 'Simular visión sin lentes';
  };

  // 7. Top-Layer Dialog Helpers (Modern Web Guidance: closedby="any" + closeTopLayer + fallback)
  let supportsDisplayTransition;
  function canTransitionDisplay() {
    if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
    if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
    const probe = document.createElement('div');
    probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
    document.body.appendChild(probe);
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
          new Promise((r) => setTimeout(r, 400))
        ]);
      }
      if (!dialog.hasAttribute('data-closing')) return;
      dialog.removeAttribute('data-closing');
    }
    dialog.close();
  };

  document.querySelectorAll('dialog').forEach((dlg) => {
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

  window.openGalleryModal = (src, caption) => {
    const dlg = document.getElementById('galleryDialog');
    document.getElementById('galleryDialogImg').src = src;
    document.getElementById('galleryDialogCap').textContent = caption;
    dlg.showModal();
  };

  window.openLegalModal = (type) => {
    const dlg = document.getElementById('legalDialog');
    const title = document.getElementById('legalTitle');
    const body = document.getElementById('legalBody');
    if (type === 'privacy') {
      title.textContent = 'Políticas de Privacidad (/politicas-de-privacidad)';
      body.textContent = 'Especialidades Ópticas Doctor Visión C.A. (RIF J-50268657-6) resguarda los datos ingresados para citas, inscripción a jornadas y soporte vía WhatsApp Business (Make.com / Meta). Retención: citas 1 año, soporte 6 meses. Servicio de bot dirigido a mayores de 18 años.';
    } else {
      title.textContent = 'Condiciones de Servicio (/condiciones-de-servicio)';
      body.textContent = 'La inscripción a las jornadas visuales es gratuita. Los precios de lentes completos (examen computarizado, montura, cristales, estuche y paño) parten desde $40 USD en jornadas itinerantes (o según fórmula y diseño de cristales), anclados a la tasa oficial BCV del día. Ley aplicable: República Bolivariana de Venezuela.';
    }
    dlg.showModal();
  };

  // 8. Conditional Contact Lens Warning + Form Validation (:user-invalid + ARIA Sync)
  const usaLentesSelect = document.getElementById('regUsaLentes');
  const contactLensNotice = document.getElementById('contactLensNotice');
  if (usaLentesSelect && contactLensNotice) {
    usaLentesSelect.addEventListener('change', () => {
      contactLensNotice.hidden = usaLentesSelect.value !== 'Sí';
    });
  }

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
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
    const supportsUserInvalid = CSS.supports('selector(:user-invalid)');
    const invalid = supportsUserInvalid ? el.matches(':user-invalid') : el.classList.contains('user-invalid-fallback');
    if (invalid) {
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      if (announce) {
        const err = document.getElementById(el.dataset.error);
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

  const regForm = document.getElementById('regForm');
  if (regForm) {
    if (!CSS.supports('selector(:user-invalid)')) {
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
      const nombre = document.getElementById('regNombre').value.trim();
      const apellido = document.getElementById('regApellido').value.trim();
      const cedula = document.getElementById('regCedula').value.trim();
      const tel = document.getElementById('regTelefono').value.trim();
      const jornada = document.getElementById('regJornada').value;
      const borrosa = document.getElementById('regBorrosa').value;
      const asistencia = document.getElementById('regAsistencia').value;

      const msg = encodeURIComponent(
        `¡Hola Duly! Quiero confirmar mi inscripción gratuita en Doctor Visión:\n` +
        `• Paciente: ${nombre} ${apellido} (C.I. ${cedula})\n` +
        `• Teléfono: ${tel}\n` +
        `• Jornada / Sede: ${jornada}\n` +
        `• Asistencia: ${asistencia}\n` +
        `• Visión borrosa/doble: ${borrosa}`
      );

      document.getElementById('regSuccess').hidden = false;
      document.getElementById('waConfirmLink').href = `https://wa.me/584121266365?text=${msg}`;
      document.getElementById('regSuccess').scrollIntoView({ behavior: prefersNoMotion ? 'smooth' : 'auto', block: 'nearest' });
    });
  }

  renderJornadasTable();

  // 9. Smooth Spring Pointer Tilt on Duly Studio (desktop fine pointer only)
  const stageCard = document.querySelector('.duly-stage-card');
  if (stageCard && prefersNoMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    let targetX = 0, targetY = 0, curX = 0, curY = 0, rafId = null;
    const tick = () => {
      curX += (targetX - curX) * 0.12;
      curY += (targetY - curY) * 0.12;
      stageCard.style.transform = `perspective(1000px) rotateX(${curY.toFixed(2)}deg) rotateY(${curX.toFixed(2)}deg)`;
      if (Math.abs(targetX - curX) > 0.02 || Math.abs(targetY - curY) > 0.02) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };
    stageCard.addEventListener('pointermove', (e) => {
      const r = stageCard.getBoundingClientRect();
      targetX = ((e.clientX - r.left) / r.width - 0.5) * 5;
      targetY = ((e.clientY - r.top) / r.height - 0.5) * -5;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
    stageCard.addEventListener('pointerleave', () => {
      targetX = 0;
      targetY = 0;
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
  }
})();
