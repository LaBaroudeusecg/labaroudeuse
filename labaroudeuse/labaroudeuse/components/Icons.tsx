type P = { size?: number };
const base = (size = 28) => ({ width: size, height: size, viewBox: "0 0 32 32", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" as const, strokeLinejoin: "round" as const });

export const PlaneIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M3 15 29 4 22 28l-7-9-12-4Z" /><path d="m15 19 14-15" /><path d="M15 19v7l3-4" /></svg>
);
export const LeafIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M6 26C6 12 14 5 27 5c0 14-8 21-21 21Z" /><path d="M6 26 20 12" /></svg>
);
export const SproutIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M16 28V14" /><path d="M16 16c-6 0-9-4-9-9 6 0 9 4 9 9Z" /><path d="M16 14c0-5 3-8 9-8 0 5-3 8-9 8Z" /></svg>
);
export const HeartIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M16 27S4 19.5 4 11.5A6 6 0 0 1 16 9a6 6 0 0 1 12 2.5C28 19.5 16 27 16 27Z" /></svg>
);
export const AirplaneIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M13 18 5 15l2-2 8 1 7-7c1.5-1.5 4-1.5 4 0s0 2.5-1.5 4l-7 7 1 8-2 2-3-8-4 4v3l-2 1-1-4-4-1 1-2h3l4-4Z" /></svg>
);
export const ShopIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M5 13v15h22V13" /><path d="M3 13 6 5h20l3 8Z" /><path d="M13 28v-8h6v8" /></svg>
);
export const CompassIcon = ({ size }: P) => (
  <svg {...base(size)}><path d="M16 2v28M2 16h28" /><path d="m16 8 3 8-3 8-3-8Z" fill="currentColor" /></svg>
);
export const ArrowIcon = ({ size = 14 }: P) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M2 8h12M10 4l4 4-4 4" /></svg>
);
