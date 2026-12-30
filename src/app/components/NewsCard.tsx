import type { NewsItem } from "../../data/news";

type NewsCardProps = {
  item: NewsItem;
};

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="border-t-4 border-slate-900 bg-white p-5 shadow-sm">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-red-700">
        {item.section}
      </p>
      <h3 className="font-serif text-xl font-bold leading-tight text-slate-950">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">{item.summary}</p>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-400">
        {item.published}
      </p>
    </article>
  );
}
