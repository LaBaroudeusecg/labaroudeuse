// Mostra il disegno: se in content/ è indicato un file immagine (es. "/drawings/tallinn.jpg")
// viene usata la scansione vera, altrimenti un segnaposto disegnato in stile acquerello.
import Image from "next/image";

type Props = {
  seed: string;
  label?: string;
  sublabel?: string;
  image?: string;
  alt?: string;
  className?: string;
  sizes?: string;
};

function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

const roofs = ["#c0704f", "#b5603f", "#d2a24c", "#7d96a8", "#a3b18a"];
const walls = ["#f3e3c3", "#ead2b0", "#efe6d2", "#e9cfb9", "#dfe3d0"];

export default function Sketch({ seed, label, sublabel, image, alt, className, sizes }: Props) {
  if (image) {
    return (
      <div className={`sketch ${className ?? ""}`}>
        <Image src={image} alt={alt ?? label ?? ""} fill sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"} style={{ objectFit: "cover" }} />
      </div>
    );
  }
  const r = rng(seed);
  const buildings: { x: number; w: number; h: number; roof: string; wall: string; spire: boolean }[] = [];
  let x = 18;
  while (x < 282) {
    const w = 22 + r() * 30;
    const spire = r() < 0.18;
    buildings.push({ x, w, h: 40 + r() * 55 + (spire ? 30 : 0), roof: roofs[Math.floor(r() * roofs.length)], wall: walls[Math.floor(r() * walls.length)], spire });
    x += w - 2;
  }
  const sky = r() < 0.5 ? "#c9d6dd" : "#e8d3b4";
  const id = `wc-${seed.replace(/[^a-z0-9]/gi, "")}`;
  return (
    <div className={`sketch ${className ?? ""}`} role="img" aria-label={alt ?? label}>
      <svg viewBox="0 0 300 220" preserveAspectRatio="xMidYMid slice">
        <defs>
          <filter id={id}>
            <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed={Math.floor(r() * 100)} />
            <feDisplacementMap in="SourceGraphic" scale="7" />
          </filter>
        </defs>
        <rect width="300" height="220" fill="#f8f1e4" />
        <g filter={`url(#${id})`} opacity="0.85">
          <ellipse cx={90 + r() * 120} cy="55" rx="150" ry="55" fill={sky} opacity="0.7" />
          {buildings.map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={180 - b.h} width={b.w} height={b.h} fill={b.wall} />
              <polygon points={`${b.x - 2},${181 - b.h} ${b.x + b.w / 2},${(b.spire ? 120 : 160) - b.h} ${b.x + b.w + 2},${181 - b.h}`} fill={b.roof} />
            </g>
          ))}
          <rect x="0" y="178" width="300" height="42" fill="#a3b18a" opacity="0.45" />
        </g>
        <g fill="none" stroke="#3a332c" strokeWidth="0.9" strokeLinecap="round" opacity="0.8">
          {buildings.map((b, i) => (
            <g key={i}>
              <path d={`M${b.x} 180 V${180 - b.h} H${b.x + b.w} V180`} />
              <path d={`M${b.x - 2} ${181 - b.h} L${b.x + b.w / 2} ${(b.spire ? 120 : 160) - b.h} L${b.x + b.w + 2} ${181 - b.h}`} />
              {Array.from({ length: Math.floor(b.h / 22) }).map((_, j) => (
                <rect key={j} x={b.x + b.w / 2 - 3} y={180 - b.h + 10 + j * 20} width="6" height="9" />
              ))}
            </g>
          ))}
          <path d="M5 182 Q150 176 295 183" />
        </g>
        {label && (
          <text x="16" y="30" className="sketch-label" fill="#3a332c">
            {label}
            {sublabel && (
              <tspan x="16" dy="22" fontSize="15">
                {sublabel}
              </tspan>
            )}
          </text>
        )}
      </svg>
    </div>
  );
}
