'use client';

import React, { useEffect, useRef, useState } from 'react';

type RGB = [number, number, number];
type Point3 = [number, number, number];

// Paleta da fita: em repouso (azul-marinho e aço) e acesa (azuis da marca).
const IDLE_DARK: RGB = [16, 26, 48];
const IDLE_LIGHT: RGB = [128, 144, 178];
const LIT_DARK: RGB = [0, 50, 140]; // sombra do #0066FF
const LIT_MID: RGB = [0, 102, 255]; // #0066FF
const LIT_LIGHT: RGB = [122, 214, 255]; // clareado do #38BDF8

const REST_PHASE = 0.9; // posição de repouso
const ENTRY_TURN = 2.6; // giro da entrada, em radianos
const ENTRY_MS = 3200;
const PER_DRAG_PX = 0.012;
const TILT_Y = (12 * Math.PI) / 180;
const TILT_X = (8 * Math.PI) / 180;

const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const css = (c: RGB, k = 1) => `rgb(${Math.round(c[0] * k)},${Math.round(c[1] * k)},${Math.round(c[2] * k)})`;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

interface Frame {
  phase: number;
  tiltX: number; // -0.5 a 0.5
  tiltY: number;
  glow: number; // 0 repouso, 1 aceso
  scale: number;
}

function drawRibbon(ctx: CanvasRenderingContext2D, width: number, height: number, f: Frame) {
  ctx.clearRect(0, 0, width, height);

  const narrow = width < 700;
  const count = narrow ? 34 : 56;
  const from = narrow ? -0.04 * width : 0.1 * width;
  const to = 1.04 * width;
  const centerX = (from + to) / 2;
  const centerY = height * (narrow ? 0.5 : 0.56);
  const half = narrow ? Math.min(height * 0.32, 118) : Math.min(height * 0.2, 150);
  const amplitude = narrow ? Math.min(height * 0.11, 42) : Math.min(height * 0.09, 70);
  const slatWidth = ((to - from) / count) * 0.62;
  const focal = 900;

  const yaw = f.tiltX * 2 * TILT_Y;
  const pitch = -f.tiltY * 2 * TILT_X;

  const project = ([x, y, z]: Point3): Point3 => {
    // inclinação em torno do centro da fita, depois perspectiva
    const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
    const z1 = -x * Math.sin(yaw) + z * Math.cos(yaw);
    const y1 = y * Math.cos(pitch) - z1 * Math.sin(pitch);
    const z2 = y * Math.sin(pitch) + z1 * Math.cos(pitch);
    const k = (focal / (focal + z2)) * f.scale;
    return [centerX + x1 * k, centerY + y1 * k, z2];
  };

  const slats = Array.from({ length: count }, (_, i) => {
    const u = i / (count - 1);
    const theta = u * Math.PI * 2.3 + f.phase;
    const x = from + (to - from) * u - centerX;
    const y = Math.sin(u * Math.PI * 2 + f.phase * 0.5) * amplitude;
    const length = half * (0.72 + 0.28 * Math.sin(u * Math.PI));

    // eixo longo da placa, levemente inclinado
    const norm = Math.hypot(0.32, 1);
    const ax: Point3 = [0.32 / norm, Math.cos(theta) / norm, Math.sin(theta) / norm];
    const w = slatWidth / 2;
    const cut = slatWidth * 0.9; // pontas cortadas na diagonal, como no símbolo

    const corner = (along: number, side: number) =>
      project([x + ax[0] * along + w * side, y + ax[1] * along, ax[2] * along]);

    const points = [
      corner(-length + cut, -1),
      corner(-length, 1),
      corner(length - cut, 1),
      corner(length, -1),
    ];

    return {
      points,
      depth: (points[0][2] + points[1][2] + points[2][2] + points[3][2]) / 4,
      light: Math.abs(Math.cos(theta - 0.7)),
    };
  });

  slats.sort((a, b) => b.depth - a.depth);

  for (const slat of slats) {
    const s = slat.light;
    const idle = mix(IDLE_DARK, IDLE_LIGHT, s * s);
    const lit = s < 0.55 ? mix(LIT_DARK, LIT_MID, s / 0.55) : mix(LIT_MID, LIT_LIGHT, (s - 0.55) / 0.45);
    const color = mix(idle, lit, f.glow);

    const [p0, p1, p2, p3] = slat.points;
    const gradient = ctx.createLinearGradient(p0[0], p0[1], p3[0], p3[1]);
    gradient.addColorStop(0, css(color, 1.08));
    gradient.addColorStop(1, css(color, 0.45));

    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.lineTo(p1[0], p1[1]);
    ctx.lineTo(p2[0], p2[1]);
    ctx.lineTo(p3[0], p3[1]);
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = `rgba(190, 225, 255, ${0.1 + s * 0.22})`;
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

export default function HeroRibbon() {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isStill, setIsStill] = useState<boolean | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Movimento reduzido ou economia de dados: fica o desenho parado.
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    const update = () => setIsStill(query.matches || Boolean(saveData));
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const card = stage?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (isStill === null || !stage || !canvas || !card || !ctx) return;

    let width = 0;
    let height = 0;
    const frame: Frame = {
      phase: isStill ? REST_PHASE : REST_PHASE - ENTRY_TURN,
      tiltX: 0,
      tiltY: 0,
      glow: isStill ? 1 : 0,
      scale: 1,
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = stage.clientWidth;
      height = stage.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawRibbon(ctx, width, height, frame);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(stage);

    if (isStill) return () => resizeObserver.disconnect();

    const target = { tiltX: 0, tiltY: 0 };
    let velocity = 0; // giro extra por inércia (rad/s)
    let mouseOver = false;
    let keyboardFocus = false;
    let tapUntil = 0;
    let mouseX: number | null = null;
    let touch: { id: number; startX: number; x: number; time: number; dragging: boolean } | null = null;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        const rect = card.getBoundingClientRect();
        target.tiltX = (e.clientX - rect.left) / rect.width - 0.5;
        target.tiltY = (e.clientY - rect.top) / rect.height - 0.5;
        if (mouseX !== null) velocity = clamp(velocity + (e.clientX - mouseX) * 0.006, -2.5, 2.5);
        mouseX = e.clientX;
        mouseOver = true;
        setHasInteracted(true);
        return;
      }
      if (!touch || e.pointerId !== touch.id) return;
      if (!touch.dragging && Math.abs(e.clientX - touch.startX) < 8) return;
      const dx = e.clientX - touch.x;
      const dt = Math.max(0.016, (e.timeStamp - touch.time) / 1000);
      touch = { ...touch, x: e.clientX, time: e.timeStamp, dragging: true };
      frame.phase += dx * PER_DRAG_PX;
      velocity = clamp((dx * PER_DRAG_PX) / dt, -4, 4);
      setHasInteracted(true);
    };

    // Toque: só dentro da área da fita e fora de links e botões.
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      if ((e.target as Element).closest('a, button')) return;
      const rect = stage.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;
      velocity = 0;
      touch = { id: e.pointerId, startX: e.clientX, x: e.clientX, time: e.timeStamp, dragging: false };
    };
    const onPointerUp = (e: PointerEvent) => {
      if (!touch || e.pointerId !== touch.id) return;
      tapUntil = performance.now() + 1000;
      touch = null;
      setHasInteracted(true);
    };
    // O navegador cancela o ponteiro quando o gesto vira rolagem vertical.
    const onPointerCancel = () => {
      touch = null;
    };
    const onPointerLeave = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      mouseOver = false;
      mouseX = null;
      target.tiltX = 0;
      target.tiltY = 0;
    };
    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as Element;
      keyboardFocus = Boolean(el.closest('.hero-actions')) && el.matches(':focus-visible');
    };
    const onFocusOut = () => {
      keyboardFocus = false;
    };

    card.addEventListener('pointermove', onPointerMove);
    card.addEventListener('pointerdown', onPointerDown);
    card.addEventListener('pointerup', onPointerUp);
    card.addEventListener('pointercancel', onPointerCancel);
    card.addEventListener('pointerleave', onPointerLeave);
    card.addEventListener('focusin', onFocusIn);
    card.addEventListener('focusout', onFocusOut);

    let animation = 0;
    let previous = performance.now();
    let entryStart: number | null = null; // a entrada acontece uma vez
    let entryDone = 0; // parte do giro de entrada já aplicada (0 a 1)
    let hover = 0; // brilho vindo do visitante
    let drawn = '';

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - previous) / 1000);
      previous = now;

      entryStart ??= now;
      const progress = clamp((now - entryStart) / ENTRY_MS, 0, 1);
      const eased = easeOut(progress);
      frame.phase += (eased - entryDone) * ENTRY_TURN;
      entryDone = eased;

      if (!touch) {
        frame.phase += velocity * dt;
        velocity = Math.abs(velocity) < 0.01 ? 0 : velocity * 0.95;
      }

      const lit = mouseOver || keyboardFocus || touch?.dragging || now < tapUntil;
      hover += ((lit ? 1 : 0) - hover) * 0.07;
      // na entrada a fita acende no azul da marca e volta ao repouso
      frame.glow = Math.max(hover, Math.sin(progress * Math.PI));
      frame.tiltX += (target.tiltX - frame.tiltX) * 0.06;
      frame.tiltY += (target.tiltY - frame.tiltY) * 0.06;
      frame.scale += ((mouseOver ? 1.04 : 1) - frame.scale) * 0.05;

      // em repouso nada é redesenhado
      const state = [frame.phase, frame.tiltX, frame.tiltY, frame.glow, frame.scale].map((v) => v.toFixed(3)).join();
      if (state !== drawn) {
        drawn = state;
        drawRibbon(ctx, width, height, frame);
      }
      animation = requestAnimationFrame(tick);
    };

    // Só anima enquanto a fita está na tela.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(animation);
      if (!entry.isIntersecting) return;
      previous = performance.now();
      animation = requestAnimationFrame(tick);
    });
    visibility.observe(stage);

    return () => {
      cancelAnimationFrame(animation);
      visibility.disconnect();
      resizeObserver.disconnect();
      card.removeEventListener('pointermove', onPointerMove);
      card.removeEventListener('pointerdown', onPointerDown);
      card.removeEventListener('pointerup', onPointerUp);
      card.removeEventListener('pointercancel', onPointerCancel);
      card.removeEventListener('pointerleave', onPointerLeave);
      card.removeEventListener('focusin', onFocusIn);
      card.removeEventListener('focusout', onFocusOut);
    };
  }, [isStill]);

  return (
    <div className="ribbon" ref={stageRef} aria-hidden="true">
      <canvas ref={canvasRef} />
      {isStill === false && !hasInteracted && (
        <span className="ribbon-hint">
          <span className="hint-mouse">Passe o mouse</span>
          <span className="hint-touch">Arraste para os lados</span>
        </span>
      )}
    </div>
  );
}
