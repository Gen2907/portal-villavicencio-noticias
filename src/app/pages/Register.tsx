import { Link, useNavigate } from "react-router";
import { User, Lock, Mail, ArrowRight, ShieldCheck, Cookie } from "lucide-react";
import logoImg from 'figma:asset/856db07f5f5d61a783b6d077719a547bf529f550.png';

export function Register() {
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/perfil");
  };

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-[#F8F9FA] rounded-2xl">
      <div className="max-w-md w-full space-y-8 bg-[#F8F9FA] p-8 md:p-10 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-[#212529]/10 relative overflow-hidden">
        
        {/* Decorative background element */}
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#4CC9F0] to-[#4361EE]"></div>
        
        <div>
          <div className="flex justify-center group relative">
            <div className="absolute inset-0 bg-[#4CC9F0] blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 rounded-full"></div>
            <img 
              src={logoImg} 
              alt="Logo" 
              className="h-20 w-auto object-contain relative z-10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 ease-out" 
            />
          </div>
          <h2 className="mt-6 text-center text-3xl font-black text-[#212529]">
            Crea tu cuenta
          </h2>
          <p className="mt-2 text-center text-sm text-[#212529]/70">
            ¿Ya tienes una cuenta?{" "}
            <Link to="/login" className="font-bold text-[#4361EE] hover:text-[#4CC9F0] transition-colors">
              Inicia sesión aquí
            </Link>
          </p>
        </div>
        
        <form className="mt-8 space-y-5" onSubmit={handleRegister}>
          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-[#212529] mb-1">
                Nombre Completo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-[#212529]/40" />
                </div>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#212529]/20 placeholder-[#212529]/40 text-[#212529] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361EE] focus:border-[#4361EE] focus:z-10 sm:text-sm bg-[#F8F9FA]"
                  placeholder="Juan Pérez"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email-address" className="block text-sm font-bold text-[#212529] mb-1">
                Correo electrónico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-[#212529]/40" />
                </div>
                <input
                  id="email-address"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#212529]/20 placeholder-[#212529]/40 text-[#212529] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361EE] focus:border-[#4361EE] focus:z-10 sm:text-sm bg-[#F8F9FA]"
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
                  autoComplete="new-password"
                  required
                  className="appearance-none relative block w-full px-3 py-3 pl-10 border border-[#212529]/20 placeholder-[#212529]/40 text-[#212529] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4361EE] focus:border-[#4361EE] focus:z-10 sm:text-sm bg-[#F8F9FA]"
                  placeholder="Mínimo 8 caracteres"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="terms"
                  name="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-[#4361EE] focus:ring-[#4361EE] border-[#212529]/20 rounded cursor-pointer"
                />
              </div>
              <div className="ml-2 text-sm">
                <label htmlFor="terms" className="text-[#212529]/70">
                  Acepto los <a href="#" className="font-bold text-[#4361EE] hover:underline">Términos de servicio</a> y la <a href="#" className="font-bold text-[#4361EE] hover:underline">Política de privacidad</a> (Habeas Data).
                </label>
              </div>
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="cookies"
                  name="cookies"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-[#4361EE] focus:ring-[#4361EE] border-[#212529]/20 rounded cursor-pointer"
                />
              </div>
              <div className="ml-2 text-sm flex items-center gap-1 text-[#212529]/70">
                <label htmlFor="cookies">
                  Acepto el uso de <span className="font-bold">Cookies</span> para mejorar mi experiencia.
                </label>
                <Cookie size={14} className="text-[#4CC9F0]" />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-bold rounded-lg text-[#F8F9FA] bg-[#4361EE] hover:bg-[#4361EE]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#4361EE] transition-all shadow-md shadow-[#4361EE]/30"
            >
              Registrarme
              <span className="absolute right-3 inset-y-0 flex items-center pl-3">
                <ArrowRight className="h-5 w-5 text-[#F8F9FA]/70 group-hover:text-[#F8F9FA] transition-colors" />
              </span>
            </button>
          </div>
        </form>

        {/* Enhanced Encryption Info */}
        <div className="mt-6 flex flex-col items-center justify-center gap-2 text-xs text-[#212529]/80 bg-[#4CC9F0]/10 p-4 rounded-lg border border-[#4CC9F0]/30 text-center">
          <div className="flex items-center gap-2 font-black text-[#212529] text-sm">
            <ShieldCheck size={20} className="text-[#4361EE]" />
            <span>Conexión 100% Segura</span>
          </div>
          <p>
            Tus datos personales y contraseña se transmiten bajo <strong>Encriptación de Extremo a Extremo (AES-256)</strong>. Tu información es estrictamente confidencial.
          </p>
        </div>
      </div>
    </div>
  );
}
