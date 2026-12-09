/* =========================================================
   Tony's · Pizza, Pasta & Grill
   Nada de lo que hay aquí esconde contenido: si el JS falla,
   la página se ve completa y se puede usar igual.
   ========================================================= */
(() => {
  'use strict';

  /* ---------- CONFIGURACIÓN (cambiar solo esto) ---------- */
  const WHATSAPP = '50600000000';   // número sin + ni espacios

  // Horario por día de la semana. 0 = domingo … 6 = sábado.
  // Usar null para un día cerrado, por ejemplo: 1: null
  const HORARIO = {
    0: { abre: '12:00', cierra: '21:00' },
    1: { abre: '11:30', cierra: '22:00' },
    2: { abre: '11:30', cierra: '22:00' },
    3: { abre: '11:30', cierra: '22:00' },
    4: { abre: '11:30', cierra: '22:00' },
    5: { abre: '11:30', cierra: '23:00' },
    6: { abre: '11:30', cierra: '23:00' }
  };
  /* ------------------------------------------------------- */

  const menosMovimiento = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Cambio de vista suave (pestañas de la carta) ===== */
  function cambiarVista(actualizar) {
    if (!document.startViewTransition || menosMovimiento()) { actualizar(); return; }
    document.startViewTransition(actualizar);
  }

  /* ===== Pestañas de la carta ===== */
  const pestanas = [...document.querySelectorAll('[data-ver]')];
  const grupos = [...document.querySelectorAll('[data-categoria]')];

  function mostrar(boton) {
    cambiarVista(() => {
      grupos.forEach((g) => { g.hidden = g.dataset.categoria !== boton.dataset.ver; });
      pestanas.forEach((b) => { b.setAttribute('aria-selected', String(b === boton)); });
    });
  }

  pestanas.forEach((boton) => {
    boton.addEventListener('click', () => mostrar(boton));
    // Flechas izquierda/derecha entre pestañas, como espera un lector de pantalla
    boton.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const i = pestanas.indexOf(boton);
      const siguiente = pestanas[(i + (e.key === 'ArrowRight' ? 1 : -1) + pestanas.length) % pestanas.length];
      siguiente.focus();
      mostrar(siguiente);
    });
  });

  /* ===== Menú del celular: cerrar al tocar un enlace ===== */
  const menuMovil = document.getElementById('menu-movil');
  menuMovil?.addEventListener('click', (e) => {
    if (e.target.closest('a')) menuMovil.hidePopover();
  });

  /* ===== ¿Abierto ahora? ===== */
  const aMinutos = (hhmm) => {
    const [h, m] = hhmm.split(':').map(Number);
    return h * 60 + m;
  };

  function estadoActual(ahora = new Date()) {
    const dia = ahora.getDay();
    const minutos = ahora.getHours() * 60 + ahora.getMinutes();
    const hoy = HORARIO[dia];
    if (hoy) {
      const abre = aMinutos(hoy.abre);
      const cierra = aMinutos(hoy.cierra);
      if (minutos >= abre && minutos < cierra) return { abierto: true, cierra: hoy.cierra };
      if (minutos < abre) return { abierto: false, proximo: 'hoy', abre: hoy.abre };
    }
    // Buscar el próximo día con horario
    const nombres = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
    for (let i = 1; i <= 7; i++) {
      const d = (dia + i) % 7;
      if (HORARIO[d]) {
        return { abierto: false, proximo: i === 1 ? 'mañana' : `el ${nombres[d]}`, abre: HORARIO[d].abre };
      }
    }
    return { abierto: false };
  }

  const cajaEstado = document.querySelector('[data-estado]');
  function pintarEstado() {
    if (!cajaEstado) return;
    const e = estadoActual();
    if (e.abierto) {
      cajaEstado.innerHTML =
        '<span class="insignia insignia--abierto">Abierto ahora</span>' +
        '<span>Cerramos a las <strong>' + e.cierra + '</strong></span>';
    } else if (e.abre) {
      cajaEstado.innerHTML =
        '<span class="insignia insignia--cerrado">Cerrado</span>' +
        '<span>Abrimos ' + e.proximo + ' a las <strong>' + e.abre + '</strong></span>';
    }
  }
  pintarEstado();
  setInterval(pintarEstado, 60000);

  /* ===== Marcar el día de hoy en la tabla de horario ===== */
  const filaHoy = document.querySelector('.horario tr[data-dia="' + new Date().getDay() + '"]');
  filaHoy?.setAttribute('data-hoy', '');

  /* ===== Año del pie ===== */
  const anio = document.getElementById('anio');
  if (anio) anio.textContent = String(new Date().getFullYear());

  /* ===== Reserva por WhatsApp ===== */
  const form = document.getElementById('form-reserva');
  const aviso = document.getElementById('reserva-aviso');

  // Fecha mínima: hoy. Valor por defecto: hoy.
  const campoFecha = document.getElementById('r-fecha');
  if (campoFecha) {
    const hoy = new Date();
    const iso = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
    campoFecha.min = iso;
    if (!campoFecha.value) campoFecha.value = iso;
  }

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;

    const d = Object.fromEntries(new FormData(form).entries());
    let fechaTexto = d.fecha;
    try {
      fechaTexto = new Intl.DateTimeFormat('es-CR', {
        weekday: 'long', day: 'numeric', month: 'long'
      }).format(new Date(d.fecha + 'T12:00:00'));
    } catch (_) { /* si la fecha no se puede leer, se manda tal cual */ }

    const lineas = [
      '¡Hola Tony’s! Quiero reservar una mesa.',
      '',
      'Nombre: ' + d.nombre,
      'Personas: ' + d.personas,
      'Día: ' + fechaTexto,
      'Hora: ' + d.hora
    ];
    if (d.nota && d.nota.trim()) lineas.push('Nota: ' + d.nota.trim());

    const url = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(lineas.join('\n'));
    const ventana = window.open(url, '_blank', 'noopener');

    if (aviso) {
      aviso.textContent = ventana
        ? 'Listo: revisá el mensaje en WhatsApp y enviálo para confirmar.'
        : 'Tu navegador bloqueó la ventana. Escribinos al +506 0000-0000 por WhatsApp.';
    }
  });
})();
