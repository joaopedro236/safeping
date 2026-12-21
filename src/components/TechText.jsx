
'use client';

import { useEffect, useRef } from 'react';
import './TechText.css';

const SPRING = 320;
const DAMPING = 32;

const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

const TechText = ({
  text = 'React Bits',
  fontFamily = '',
  fontWeight = 600,
  fontSize = 150,
  letterSpacing = -0.05,
  color = 'currentColor',
  accentColor = 'currentColor',
  align = 'center',
  reach = 200,
  softness = 0.7,
  dashLength = 4,
  dashGap = 2,
  strokeWidth = 1.5,
  lineStyle = 'dashed',
  reveal = 'letter',
  specks = 5,
  selection = true,
  labels = true,
  draggable = true,
  bounce = 0.4,
  sweep = false,
  speed = 1,
  clickKick = true,
  intro = 'none',
  introDuration = 2,
  guides = false,
  className = '',
  style
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const stateRef = useRef(null);
  const rafRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;

    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', {
      alpha: true
    });

    if (!ctx) return;

    const state = {
      width: 1,
      height: 1,
      dpr: 1,
      pointer: { x: -1000, y: -1000, inside: false },
      glyphs: [],
      dragging: -1,
      grab: { x: 0, y: 0 },
      last: performance.now(),
      visible: true,
      alive: true,
      dirty: true,
      clock: 0,
      introStart: performance.now(),
      introDone: intro === 'none',
      frame: -1,
      resizeObserver: null,
      intersectionObserver: null
    };

    stateRef.current = state;

    const getSettings = () => ({
      text,
      fontFamily,
      fontWeight,
      fontSize,
      letterSpacing,
      color,
      accentColor,
      align,
      reach,
      softness,
      dashLength,
      dashGap,
      strokeWidth,
      lineStyle,
      reveal,
      specks,
      selection,
      labels,
      draggable,
      bounce,
      sweep,
      speed,
      clickKick,
      intro,
      introDuration,
      guides
    });

    const settings = getSettings();

    const getFont = (size) =>
      `${settings.fontWeight} ${size}px ${settings.fontFamily || getComputedStyle(container).fontFamily || 'sans-serif'}`;

    const getColors = () => {
      const current = getComputedStyle(container).color || '#ffffff';

      const resolve = (value) => {
        if (!value || /^(currentcolor|inherit)$/i.test(value)) {
          return current;
        }
        return value;
      };

      return {
        ink: resolve(settings.color),
        accent: resolve(settings.accentColor)
      };
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();

      state.width = Math.max(1, rect.width);
      state.height = Math.max(1, rect.height);

      state.dpr = Math.min(window.devicePixelRatio || 1, 1.5);

      canvas.width = Math.round(state.width * state.dpr);
      canvas.height = Math.round(state.height * state.dpr);

      canvas.style.width = '100%';
      canvas.style.height = '100%';

      state.dirty = true;
      wake();
    };

    const buildLayout = () => {
      const { width, height } = state;

      ctx.font = getFont(settings.fontSize);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';

      if ('letterSpacing' in ctx) {
        ctx.letterSpacing = `${settings.letterSpacing * settings.fontSize}px`;
      }

      const metrics = ctx.measureText(settings.text);

      const measuredWidth =
        metrics.actualBoundingBoxLeft +
        metrics.actualBoundingBoxRight;

      const measuredHeight =
        metrics.actualBoundingBoxAscent +
        metrics.actualBoundingBoxDescent;

      const fit = Math.min(
        1,
        width * 0.9 / Math.max(measuredWidth, 1),
        height * 0.66 / Math.max(measuredHeight, 1)
      );

      const size = settings.fontSize * fit;

      ctx.font = getFont(size);

      if ('letterSpacing' in ctx) {
        ctx.letterSpacing = `${settings.letterSpacing * size}px`;
      }

      const m = ctx.measureText(settings.text);

      const inkWidth =
        m.actualBoundingBoxLeft +
        m.actualBoundingBoxRight;

      const inkHeight =
        m.actualBoundingBoxAscent +
        m.actualBoundingBoxDescent;

      let startX;

      if (settings.align === 'left') {
        startX = width * 0.05;
      } else if (settings.align === 'right') {
        startX = width - width * 0.05 - inkWidth;
      } else {
        startX = (width - inkWidth) / 2;
      }

      const x = startX + m.actualBoundingBoxLeft;

      const baseline =
        (height - inkHeight) / 2 +
        m.actualBoundingBoxAscent;

      const previous = state.glyphs;
      const glyphs = [];

      let prefix = '';

      Array.from(settings.text).forEach((char, index) => {
        prefix += char;

        if (!char.trim()) return;

        const own = ctx.measureText(char);
        const prefixMetrics = ctx.measureText(prefix);

        const gx = x + prefixMetrics.width - own.width;

        const old = previous[glyphs.length];

        glyphs.push({
          char,
          index,
          x: gx,
          width: own.width,
          box: {
            x1: gx - own.actualBoundingBoxLeft,
            y1: baseline - own.actualBoundingBoxAscent,
            x2: gx + own.actualBoundingBoxRight,
            y2: baseline + own.actualBoundingBoxDescent
          },
          offset: old?.char === char
            ? { ...old.offset }
            : { x: 0, y: 0 },
          velocity: old?.char === char
            ? { ...old.velocity }
            : { x: 0, y: 0 }
        });
      });

      state.glyphs = glyphs;
      state.size = size;
      state.baseline = baseline;
      state.left = startX;
      state.right = startX + inkWidth;
      state.top = baseline - m.actualBoundingBoxAscent;
      state.bottom = baseline + m.actualBoundingBoxDescent;

      state.dirty = false;
    };

    const glyphAt = (x, y) => {
      let best = -1;
      let distance = Infinity;

      state.glyphs.forEach((glyph, index) => {
        const box = glyph.box;
        const gx1 = box.x1 + glyph.offset.x;
        const gx2 = box.x2 + glyph.offset.x;

        const gy1 = box.y1 + glyph.offset.y;
        const gy2 = box.y2 + glyph.offset.y;

        if (y < gy1 - 24 || y > gy2 + 24) return;

        const dx = x < gx1 ? gx1 - x : x > gx2 ? x - gx2 : 0;

        if (dx < distance) {
          distance = dx;
          best = index;
        }
      });

      return distance < 28 ? best : -1;
    };

    const drawText = (ink) => {
      const { width, height } = state;

      ctx.clearRect(0, 0, width, height);

      ctx.font = getFont(state.size);
      ctx.textBaseline = 'alphabetic';
      ctx.textAlign = 'left';

      if ('letterSpacing' in ctx) {
        ctx.letterSpacing = `${settings.letterSpacing * state.size}px`;
      }

      ctx.fillStyle = ink;

      state.glyphs.forEach((glyph, index) => {
        const x = glyph.x + glyph.offset.x;
        const y = state.baseline + glyph.offset.y;

        ctx.globalAlpha = 1;
        ctx.fillText(glyph.char, x, y);

        const dx = state.pointer.x - (glyph.box.x1 + glyph.box.x2) / 2 - glyph.offset.x;
        const dy = state.pointer.y - (glyph.box.y1 + glyph.box.y2) / 2 - glyph.offset.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        const radius = Math.max(1, settings.reach);

        const revealAmount = clamp(
          1 - distance / radius,
          0,
          1
        );

        if (revealAmount > 0 && settings.reveal === 'letter') {
          ctx.save();

          ctx.globalAlpha = revealAmount * (1 - settings.softness * 0.35);

          ctx.strokeStyle = settings.accentColor === 'currentColor'
            ? getColors().accent
            : settings.accentColor;

          ctx.lineWidth = settings.strokeWidth;
          ctx.lineCap = 'round';
          ctx.lineJoin = 'round';

          if (settings.lineStyle !== 'solid') {
            ctx.setLineDash([
              Math.max(1, settings.dashLength),
              Math.max(1, settings.dashGap)
            ]);
          }

          ctx.strokeText(glyph.char, x, y);

          ctx.restore();
        }

        if (
          settings.reveal === 'area' &&
          state.pointer.inside &&
          distance < radius
        ) {
          ctx.save();

          const gradient = ctx.createRadialGradient(
            state.pointer.x,
            state.pointer.y,
            0,
            state.pointer.x,
            state.pointer.y,
            radius
          );

          gradient.addColorStop(0, 'rgba(255,255,255,0.55)');
          gradient.addColorStop(1, 'rgba(255,255,255,0)');

          ctx.globalCompositeOperation = 'source-atop';
          ctx.fillStyle = gradient;
          ctx.fillText(glyph.char, x, y);

          ctx.restore();
        }
      });

      const focus = glyphAt(
        state.pointer.x,
        state.pointer.y
      );

      if (settings.selection && focus >= 0) {
        const glyph = state.glyphs[focus];
        const b = glyph.box;

        const x = b.x1 + glyph.offset.x - 6;
        const y = b.y1 + glyph.offset.y - 6;
        const w = b.x2 - b.x1 + 12;
        const h = b.y2 - b.y1 + 12;

        ctx.save();

        ctx.strokeStyle = getColors().accent;
        ctx.fillStyle = getColors().accent;
        ctx.lineWidth = 1;

        ctx.globalAlpha = 0.65;
        ctx.strokeRect(x, y, w, h);

        ctx.globalAlpha = 0.9;

        [
          [x, y],
          [x + w, y],
          [x, y + h],
          [x + w, y + h]
        ].forEach(([px, py]) => {
          ctx.fillRect(px - 2, py - 2, 4, 4);
        });

        if (settings.labels) {
          ctx.globalAlpha = 0.7;
          ctx.font = '10px monospace';
          ctx.textAlign = 'left';
          ctx.fillText(
            `${glyph.char}  ${Math.round(w)} × ${Math.round(h)}`,
            x,
            y - 8
          );
        }

        if (settings.specks > 0) {
          ctx.globalAlpha = 0.65;

          for (let i = 0; i < Math.min(settings.specks, 8); i++) {
            const px = x + Math.random() * w;
            const py = y + Math.random() * h;
            const size = Math.random() * 3 + 1;

            ctx.fillRect(px, py, size, size);
          }
        }

        ctx.restore();
      }
    };

    const animate = (now) => {
      rafRef.current = 0;

      if (!state.alive || !state.visible) return;

      const dt = Math.min(
        0.032,
        Math.max(0.001, (now - state.last) / 1000)
      );

      state.last = now;

      if (state.dirty) {
        buildLayout();
      }

      let moving = false;

      state.glyphs.forEach((glyph, index) => {
        if (index === state.dragging) {
          return;
        }

        const offset = glyph.offset;
        const velocity = glyph.velocity;

        const damping = DAMPING * (1 - clamp(settings.bounce, 0, 1) * 0.7);

        velocity.x += (
          -SPRING * offset.x - damping * velocity.x
        ) * dt;

        velocity.y += (
          -SPRING * offset.y - damping * velocity.y
        ) * dt;

        offset.x += velocity.x * dt;
        offset.y += velocity.y * dt;

        if (
          Math.abs(offset.x) > 0.1 ||
          Math.abs(offset.y) > 0.1 ||
          Math.abs(velocity.x) > 0.5 ||
          Math.abs(velocity.y) > 0.5
        ) {
          moving = true;
        } else {
          offset.x = 0;
          offset.y = 0;
          velocity.x = 0;
          velocity.y = 0;
        }
      });

      if (state.dragging >= 0) {
        const glyph = state.glyphs[state.dragging];

        if (glyph) {
          glyph.offset.x = state.pointer.x - state.grab.x;
          glyph.offset.y = state.pointer.y - state.grab.y;
        }

        moving = true;
      }

      const { ink } = getColors();

      ctx.setTransform(
        state.dpr,
        0,
        0,
        state.dpr,
        0,
        0
      );

      drawText(ink);

      if (moving || state.dirty) {
        wake();
      }
    };

    function wake() {
      if (
        rafRef.current ||
        !state.alive ||
        !state.visible
      ) {
        return;
      }

      state.last = performance.now();

      rafRef.current = requestAnimationFrame(animate);
    }

    const locate = (event) => {
      const rect = container.getBoundingClientRect();

      state.pointer.x = event.clientX - rect.left;
      state.pointer.y = event.clientY - rect.top;
    };

    const onMove = (event) => {
      locate(event);
      state.pointer.inside = true;
      wake();
    };

    const onLeave = () => {
      if (state.dragging >= 0) return;

      state.pointer.inside = false;
      state.pointer.x = -1000;
      state.pointer.y = -1000;

      wake();
    };

    const onDown = (event) => {
      locate(event);

      state.pointer.inside = true;

      const index = glyphAt(
        state.pointer.x,
        state.pointer.y
      );

      if (settings.draggable && index >= 0) {
        state.dragging = index;

        const glyph = state.glyphs[index];

        state.grab.x = state.pointer.x - glyph.offset.x;
        state.grab.y = state.pointer.y - glyph.offset.y;

        container.setPointerCapture?.(event.pointerId);
      }

      state.press = {
        x: state.pointer.x,
        y: state.pointer.y,
        time: performance.now(),
        index
      };

      wake();
    };

    const onUp = (event) => {
      const wasDragging = state.dragging >= 0;

      if (wasDragging) {
        const glyph = state.glyphs[state.dragging];

        if (glyph) {
          glyph.velocity.y = -state.size * 3;
        }

        state.dragging = -1;

        try {
          if (container.hasPointerCapture?.(event.pointerId)) {
            container.releasePointerCapture(event.pointerId);
          }
        } catch {
          // Pointer capture may already have been released.
        }
      }

      const press = state.press;

      if (
        !wasDragging &&
        press &&
        settings.clickKick &&
        performance.now() - press.time < 450 &&
        Math.hypot(
          state.pointer.x - press.x,
          state.pointer.y - press.y
        ) < 6
      ) {
        const glyph = state.glyphs[press.index];

        if (glyph) {
          glyph.velocity.y = -state.size * 3;
        }
      }

      state.press = null;
      wake();
    };

    const onCancel = () => {
      state.dragging = -1;
      state.press = null;
      wake();
    };

    const onFontsReady = () => {
      state.dirty = true;
      wake();
    };

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerenter', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave, { passive: true });
    container.addEventListener('pointerdown', onDown, { passive: true });
    container.addEventListener('pointerup', onUp, { passive: true });
    container.addEventListener('pointercancel', onCancel, { passive: true });

    state.resizeObserver = new ResizeObserver(resize);
    state.resizeObserver.observe(container);

    state.intersectionObserver = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;

      if (state.visible) {
        state.dirty = true;
        wake();
      } else if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    });

    state.intersectionObserver.observe(container);

    document.fonts?.ready?.then(onFontsReady);

    const themeObserver = new MutationObserver(() => {
      state.dirty = true;
      wake();
    });

    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class', 'style', 'data-theme']
    });

    resize();

    return () => {
      state.alive = false;

      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }

      state.resizeObserver?.disconnect();
      state.intersectionObserver?.disconnect();
      themeObserver.disconnect();

      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerenter', onMove);
      container.removeEventListener('pointerleave', onLeave);
      container.removeEventListener('pointerdown', onDown);
      container.removeEventListener('pointerup', onUp);
      container.removeEventListener('pointercancel', onCancel);

      container.style.cursor = '';
      stateRef.current = null;
    };
  }, [
    text,
    fontFamily,
    fontWeight,
    fontSize,
    letterSpacing,
    color,
    accentColor,
    align,
    reach,
    softness,
    dashLength,
    dashGap,
    strokeWidth,
    lineStyle,
    reveal,
    specks,
    selection,
    labels,
    draggable,
    bounce,
    sweep,
    speed,
    clickKick,
    intro,
    introDuration,
    guides
  ]);

  return (
    <div
      ref={containerRef}
      className={`tech-text ${className}`.trim()}
      style={style}
      role="img"
      aria-label={text}
    >
      <canvas
        ref={canvasRef}
        className="tech-text-canvas"
      />
    </div>
  );
};

export default TechText;
