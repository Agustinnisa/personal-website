import Link from "next/link";
import Flow from "./Flow";

export default function Thumb({ p }) {
  return (
    <Link href={`/projects/${p.slug}`} className="thumb">
      <div className="cover">{p.img ? <img src={`/${p.img}`} alt="" /> : <Flow steps={p.flow.map(([icon, name]) => [icon, name])} />}</div>
      <div className="p-5">
        <p className="meta mb-1">{p.type}</p>
        <h4>{p.title}</h4>
        <p className="mb-3 text-sm">{p.summary}</p>
        <span className="link text-sm">View details</span>
      </div>
    </Link>
  );
}
