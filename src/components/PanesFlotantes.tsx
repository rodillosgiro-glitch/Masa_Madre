import { useMemo } from 'react';

/* Íconos SVG dibujados en código — transparentes, estilo flat */
const PanIcon = () => (
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 13 q-3 -4 0 -8" stroke="#7a5230" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M32 12 q-3 -4 0 -8" stroke="#7a5230" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M40 13 q-3 -4 0 -8" stroke="#7a5230" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
    <path d="M8 54 v-6 a24 20 0 0 1 48 0 v6 z" fill="#F5B83D"/>
    <path d="M8 54 h48 v3 a4 4 0 0 1 -4 4 h-40 a4 4 0 0 1 -4 -4 z" fill="#D99A2B"/>
    <path d="M26 44 l5 -9" stroke="#C77414" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M35 44 l5 -9" stroke="#C77414" strokeWidth="3.5" strokeLinecap="round"/>
    <path d="M44 44 l5 -9" stroke="#C77414" strokeWidth="3.5" strokeLinecap="round"/>
  </svg>
);

const CroissantIcon = () => (
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <path d="M4 50 C2 44 5 38 10 37 C14 36 17 40 15 44 C13 48 8 51 4 50 Z" fill="#EDAA33"/>
    <path d="M60 50 C62 44 59 38 54 37 C50 36 47 40 49 44 C51 48 56 51 60 50 Z" fill="#EDAA33"/>
    <ellipse cx="16" cy="36" rx="7" ry="10" fill="#F5B83D" transform="rotate(-30 16 36)"/>
    <ellipse cx="48" cy="36" rx="7" ry="10" fill="#F5B83D" transform="rotate(30 48 36)"/>
    <ellipse cx="32" cy="30" rx="11" ry="14" fill="#FFC94D"/>
    <path d="M22 22 C20 28 20 34 23 40" stroke="#D99A2B" strokeWidth="2" fill="none" strokeLinecap="round"/>
    <path d="M42 22 C44 28 44 34 41 40" stroke="#D99A2B" strokeWidth="2" fill="none" strokeLinecap="round"/>
  </svg>
);

const RodilloIcon = () => (
  <svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <g transform="rotate(-45 32 32)">
      <rect x="28.5" y="0" width="7" height="8" rx="3.5" fill="#4a3223"/>
      <rect x="23" y="6" width="18" height="52" rx="8" fill="#6b4a2f"/>
      <rect x="23" y="7.5" width="18" height="4" fill="#F5B83D"/>
      <rect x="23" y="52.5" width="18" height="4" fill="#F5B83D"/>
      <rect x="28.5" y="56" width="7" height="8" rx="3.5" fill="#4a3223"/>
    </g>
  </svg>
);

/* Figuras extraídas del Fondo.png — solo para Recetas */
const FIGURAS = [
  '/image/fig-donut.svg',
  '/image/fig-pretzel.png',
  '/image/fig-hogaza.png',
  '/image/fig-trigo.png',
  '/image/fig-croissant-real.svg',
];

export default function PanesFlotantes({
  cantidad = 14,
  top = '100vh',
  variante = 'svg',
  factorDuracion = 1,
}: {
  cantidad?: number;
  top?: string;
  variante?: 'svg' | 'figuras';
  factorDuracion?: number;
}) {
  const total = variante === 'figuras' ? FIGURAS.length : 3;
  const items = useMemo(
    () =>
      Array.from({ length: cantidad }, (_, i) => {
        const duration = (15 + Math.random() * 10) * factorDuracion; // 15-25s recorriendo toda la página
        return {
          left: Math.random() * 100, // Posición horizontal aleatoria
          top: 90 + Math.random() * 10, // Fallback: cerca del fondo
          size: variante === 'figuras' ? 250 + Math.random() * 100 : 60 + Math.random() * 60,
          duration,
          delay: -Math.random() * duration, // Delay proporcional para distribuirlas en todo el recorrido
          icono: i % total,
          rotation: Math.random() * 360, // Rotación inicial aleatoria
        };
      }),
    [cantidad, total, variante, factorDuracion]
  );

  return (
    <div className="flotantes-fondo" aria-hidden="true" style={{ top }}>
      {items.map((it, i) => (
        <span
          key={i}
          className="flotante"
          style={{
            left: `${it.left}%`,
            top: `${it.top}%`,
            width: `${it.size}px`,
            animationDuration: `${it.duration}s`,
            animationDelay: `${it.delay}s`,
            transform: `rotate(${it.rotation}deg)`,
          }}
        >
          {variante === 'figuras' ? (
            <img src={FIGURAS[it.icono]} alt="" />
          ) : it.icono === 0 ? (
            <PanIcon />
          ) : it.icono === 1 ? (
            <RodilloIcon />
          ) : (
            <CroissantIcon />
          )}
        </span>
      ))}
    </div>
  );
}
