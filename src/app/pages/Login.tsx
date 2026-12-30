import { Link, useNavigate } from "react-router";
import { User, Lock, ArrowRight, CheckCircle2 } from "lucide-react";
import logoImg from 'figma:asset/856db07f5f5d61a783b6d077719a547bf529f550.png';

export function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/perfil");
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA] rounded-2xl">
      <div className="max-w-md w-full space-y-8 bg-[#F8F9FA] p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-[#212529]/10 relative overflow-hidden">
        
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#4361EE] to-[#4CC9F0]"></div>
        
        <div>
          <div className="flex justify-center group relative">
            <div className="absolute inset-0 bg-[#4CC9F0] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full"></div>
            <img 
              src={logoImg} 
              alt="Logo" 
              className="h-20 w-auto object-contain relative z-10 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500 ease-out" 
            />
          </div>
          <h2 className="mt-6 text-center text-3xl font-black text-[#212529]">
            Inicia Sesión
          </h2>
          <p className="mt-2 text-center text-sm text-[#212529]/70">
            O{" "}
            <Link to="/registro" className="font-bold text-[#4361EE] hover:text-[#4CC9F0] transition-colors">
              crea tu cuenta gratis
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4 rounded-md">
            <div>
              <label htmlFor="email-address" className="block text-sm font-bold text-[#212529] mb-1">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-[#212529]/40" />
                </div>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#212529]/20 placeholder-[#212529]/40 text-[#212529] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361EE] focus:border-[#4361EE] sm:text-sm bg-[#F8F9FA]"
                  placeholder="tu@correo.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="password" className="block text-sm font-bold text-[#212529] mb-1">
                Contraseña
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-[#212529]/40" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#212529]/20 placeholder-[#212529]/40 text-[#212529] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361EE] focus:border-[#4361EE] sm:text-sm bg-[#F8F9FA]"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-[#4361EE] focus:ring-[#4361EE] border-[#212529]/20 rounded cursor-pointer"
              />
              <label htmlFor="remember-me" className="ml-2 block text-sm font-bold text-[#212529]/70 cursor-pointer">
                Recordarme
              </label>
            </div>

            <div className="text-sm">
              <a href="#" className="font-bold text-[#4361EE] hover:text-[#4CC9F0] transition-colors">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-black rounded-lg text-[#F8F9FA] bg-[#4361EE] hover:bg-[#4361EE]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4361EE] transition-all shadow-md shadow-[#4361EE]/30"
            >
              Entrar al Portal
              <span className="absolute right-3 inset-y-0 flex items-center pl-3">
                <ArrowRight className="h-5 w-5 text-[#F8F9FA]/70 group-hover:text-[#F8F9FA] transition-colors" />
              </span>
            </button>
          </div>
        </form>

        <div className="mt-8 border-t border-[#212529]/10 pt-6">
          <div className="flex items-center justify-center gap-2 text-xs font-black text-[#212529]/50 uppercase tracking-wider mb-4">
            <span className="bg-[#F8F9FA] px-2">Beneficios al iniciar sesión</span>
          </div>
          <ul className="space-y-3 text-sm font-bold text-[#212529]/80">
            <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#4CC9F0]" /> Guarda tus noticias favoritas</li>
            <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#4CC9F0]" /> Haz seguimiento a tus denuncias</li>
            <li className="flex items-center gap-3"><CheckCircle2 size={18} className="text-[#4CC9F0]" /> Comenta en los artículos</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
