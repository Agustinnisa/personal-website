import Link from "next/link";
import Flow from "./Flow";

export default function Thumb({ p, wide }) {
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={wide ? "thumb group lg:col-span-2" : "thumb group"}
    >
      <div className="cover">
        {p.img ? (
          <img src={`/${p.img}`} alt={p.title} />
        ) : (
          <Flow steps={p.flow.map(([icon, name]) => [icon, name])} />
        )}
      </div>
      <div className="flex grow flex-col p-5">
        <p className="meta mb-1">{p.type}</p>
        <h4>{p.title}</h4>
        <p className="mb-3 text-sm text-ink/80">{p.summary}</p>
        <span className="link mt-auto self-start text-sm">View details</span>
      </div>
    </Link>
  );
}