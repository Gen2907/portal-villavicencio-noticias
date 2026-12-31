import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { Menu, Search, X } from "lucide-react";

const navigation = [
  { label: "Inicio", path: "/" },
  { label: "Noticias", path: "/noticias" },
  { label: "Denuncias", path: "/denuncias" },
];

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-[#f3ead9] text-[#102A43]">
      <div className="bg-[#181614] text-[#fffaf2]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">
          <span>Villavicencio, Colombia</span>
          <span>Edición digital · Contenido demostrativo</span>
        </div>
      </div>

      <header className="border-b-4 border-[#1F2933] bg-[#f3ead9]/95 shadow-[0_12px_40px_rgba(24,22,20,0.08)] backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-5">
          <Link to="/" className="block text-center">
            <span className="block font-serif text-4xl font-black uppercase leading-none tracking-tight text-[#102A43] md:text-6xl">
              Portal Villavicencio
            </span>
            <span className="mt-2 block text-xs font-bold uppercase tracking-[0.32em] text-[#3E4A55]">
              Noticias · Región · Comunidad
            </span>
          </Link>
        </div>

        <div className="border-t border-slate-300">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4">
            <nav className="hidden h-12 items-center gap-8 md:flex">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`h-full border-b-4 pt-3 text-sm font-bold uppercase tracking-widest ${
                    location.pathname === item.path
                      ? "border-[#1F2933] text-[#1F2933]"
                      : "border-transparent text-slate-700"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <button
              type="button"
              onClick={() => setSearchOpen(!searchOpen)}
              className="hidden p-3 text-slate-700 md:block"
              aria-label="Buscar"
            >
              <Search size={19} />
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              className="p-3 md:hidden"
              aria-label="Abrir menú"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-300 px-4 py-3 md:hidden">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-slate-200 py-3 font-bold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      {searchOpen && (
        <div className="border-b border-slate-300 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-4">
            <input
              type="search"
              placeholder="Buscar noticias..."
              className="w-full border-b-2 border-slate-950 bg-transparent py-2 outline-none"
            />
          </div>
        </div>
      )}

      <main className="mx-auto min-h-[70vh] max-w-7xl px-4 py-8">
        <Outlet />
      </main>

      <footer className="bg-[#181614] text-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <p className="font-serif text-2xl font-bold text-white">
            Portal Villavicencio
          </p>
          <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">
            Interfaz demostrativa para presentar noticias locales. No contiene
            datos personales ni fuentes públicas reales.
          </p>
          <p className="mt-8 border-t border-slate-800 pt-5 text-xs text-slate-500">
            © {new Date().getFullYear()} Portal Villavicencio · Proyecto
            demostrativo
          </p>
        </div>
      </footer>
    </div>
  );
}
