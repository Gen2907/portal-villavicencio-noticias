import { Link } from "react-router";
import { ArrowRight, Radio } from "lucide-react";
import { NewsCard } from "../components/NewsCard";
import { leadNews, latestNews, popularNews } from "../../data/news";

export function Home() {
  return (
    <div className="space-y-10">
      <section className="border-y border-slate-300 py-3">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="inline-flex items-center gap-3 rounded-md border-2 border-[#B91C1C] bg-[#B91C1C] px-5 py-2.5 text-lg font-black uppercase tracking-[0.16em] text-white shadow-[0_8px_22px_rgba(185,28,28,0.28)]">
            <Radio size={22} />
            Última hora
          </span>
          <p className="font-medium text-slate-700">
            Información local presentada como contenido demostrativo.
          </p>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
        <article className="border-b-4 border-slate-950 pb-8">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.22em] text-red-700">
            {leadNews.section}
          </p>
          <h1 className="max-w-4xl font-serif text-4xl font-bold leading-[1.05] text-slate-950 md:text-6xl">
            {leadNews.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {leadNews.summary}
          </p>
          <div className="mt-7 flex items-center gap-4 border-t border-slate-200 pt-5 text-sm">
            <span className="font-bold uppercase tracking-wide text-slate-800">
              Redacción
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">{leadNews.published}</span>
          </div>
        </article>

        <aside className="rounded-[28px] border border-white bg-[linear-gradient(145deg,#ffffff_0%,#ffffff_68%,#edf6fa_100%)] p-7 text-[#181614] shadow-[0_24px_60px_rgba(24,22,20,0.12),0_0_55px_rgba(125,179,204,0.16)] backdrop-blur-xl">
          <div className="flex items-center gap-3 border-b-4 border-[#7daec6] pb-4">
            <span aria-hidden="true" className="text-3xl">◆</span>
            <h2 className="font-serif text-3xl font-black uppercase leading-none tracking-[0.08em] text-[#181614] md:text-4xl">
              Lo más leído
            </h2>
            <span aria-hidden="true" className="ml-auto text-2xl">★</span>
          </div>
          <ol className="mt-2">
            {popularNews.map((title, index) => (
              <li
                key={title}
                className="grid grid-cols-[32px_1fr] gap-3 border-b border-[#dcebf2]/80 py-5 transition-colors hover:text-[#4c7890]"
              >
                <span className="font-serif text-3xl font-black text-[#4c7890]">
                  {index + 1}
                </span>
                <p className="flex items-start gap-2 text-lg font-black uppercase leading-6 tracking-wide">
                  <span aria-hidden="true" className="mt-0.5 text-[#7daec6]">
                    {index === 0 ? "●" : index === 1 ? "▲" : "■"}
                  </span>
                  <span>{title}</span>
                </p>
              </li>
            ))}
          </ol>
        </aside>
      </section>

      <section>
        <div className="mb-6 flex items-end justify-between border-b-2 border-slate-950 pb-3">
          <h2 className="font-serif text-3xl font-bold text-slate-950">
            Noticias recientes
          </h2>
          <Link
            to="/noticias"
            className="hidden items-center gap-2 text-sm font-bold uppercase tracking-widest text-red-700 sm:flex"
          >
            Ver secciones
            <ArrowRight size={16} />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {latestNews.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 bg-slate-100 p-7 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-red-700">
            Participación ciudadana
          </p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-slate-950">
            Conecta con tu comunidad
          </h2>
          <p className="mt-2 max-w-2xl text-slate-600">
            Explora el módulo de reportes con información de prueba y sin datos
            personales reales.
          </p>
        </div>
        <Link
          to="/denuncias"
          className="inline-flex items-center justify-center gap-2 bg-red-700 px-6 py-3 font-bold text-white hover:bg-red-800"
        >
          Ver módulo
          <ArrowRight size={18} />
        </Link>
      </section>
    </div>
  );
}
