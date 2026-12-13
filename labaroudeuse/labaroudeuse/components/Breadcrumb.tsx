import Link from "next/link";

export default function Breadcrumb({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="breadcrumb">
      {items.map((i, n) => (
        <span key={n}>
          {i.href ? <Link href={i.href}>{i.label}</Link> : <span>{i.label}</span>}
          {n < items.length - 1 && <span className="sep"> → </span>}
        </span>
      ))}
    </nav>
  );
}
