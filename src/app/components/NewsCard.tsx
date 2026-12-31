import type { NewsItem } from "../../data/news";

type NewsCardProps = {
  item: NewsItem;
};

export function NewsCard({ item }: NewsCardProps) {
  return (
    <article className="rounded-2xl border border-white/80 border-t-4 border-t-[#3E4A55] bg-white p-5 shadow-[0_12px_35px_rgba(24,22,20,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(24,22,20,0.14)]">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-[#A66A36]">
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
