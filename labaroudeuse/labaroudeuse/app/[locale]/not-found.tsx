import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page center">
      <h1 className="hand big">Oops…</h1>
      <p>Questa pagina è rimasta nel taccuino · Cette page est restée dans le carnet · This page stayed in the sketchbook</p>
      <Link href="/it" className="btn btn-outline">Home</Link>
    </div>
  );
}
