import { Link } from "react-router";
import { Mail, Shield, AlertTriangle, Edit3, Heart, Settings, LogOut, CheckCircle2 } from "lucide-react";
import logoImg from 'figma:asset/856db07f5f5d61a783b6d077719a547bf529f550.png';

export function Profile() {
  const user = {
    name: "Juan Pérez",
    email: "juan.perez@ejemplo.com",
    memberSince: "Octubre 2023",
    status: "Verificado"
  };

  const myReports = [
    {
      id: "REP-001",
      title: "Hueco peligroso en la vía principal",
      date: "Hace 2 días",
      status: "En revisión",
      statusColor: "text-[#212529] bg-[#4CC9F0]/20 border border-[#4CC9F0]/30"
    },
    {
      id: "REP-002",
      title: "Falta de alumbrado público parque central",
      date: "Hace 2 semanas",
      status: "Resuelto",
      statusColor: "text-[#F8F9FA] bg-[#4361EE] border border-[#4361EE]"
    }
  ];

  return (
    <div className="max-w-5xl mx-auto my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 text-[#212529]">
      
      {/* Sidebar Profile Info */}
      <aside className="lg:col-span-4 flex flex-col gap-6">
        <div className="bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 p-6 flex flex-col items-center text-center">
          
          {/* Interactive Logo Area */}
          <div className="group relative w-32 h-32 mb-4">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#4361EE] to-[#4CC9F0] rounded-full animate-[spin_4s_linear_infinite] opacity-60 blur-md group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute inset-1 bg-[#F8F9FA] rounded-full flex items-center justify-center overflow-hidden border-2 border-[#4CC9F0] z-10 group-hover:scale-105 transition-transform duration-300 shadow-inner">
               <img 
                 src={logoImg} 
                 alt="Logo Avatar" 
                 className="w-20 h-auto object-contain group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(76,201,240,0.8)] transition-all duration-500" 
               />
            </div>
            <div className="absolute bottom-0 right-0 bg-[#4361EE] p-2.5 rounded-full border-2 border-[#F8F9FA] cursor-pointer hover:bg-[#4CC9F0] transition-colors z-20 shadow-lg group-hover:rotate-12">
              <Edit3 size={16} className="text-[#F8F9FA]" />
            </div>
          </div>
          
          <h2 className="text-2xl font-black text-[#212529] mb-1">{user.name}</h2>
          <div className="flex items-center gap-2 text-sm text-[#212529]/60 mb-4 font-medium">
            <Mail size={14} />
            <span>{user.email}</span>
          </div>

          <div className="flex items-center gap-2 bg-[#4CC9F0]/10 px-4 py-2 rounded-full border border-[#4CC9F0]/30 text-xs font-black text-[#4361EE] mb-6">
            <Shield size={16} />
            <span className="uppercase tracking-wider">Usuario {user.status}</span>
          </div>

          <div className="w-full border-t border-[#212529]/10 pt-6 flex flex-col gap-3">
            <button className="flex items-center justify-between w-full px-4 py-3 text-sm font-bold text-[#212529]/80 bg-[#212529]/5 hover:bg-[#4CC9F0]/10 hover:text-[#4361EE] rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <Settings size={18} className="text-[#212529]/50" />
                Ajustes de cuenta
              </div>
            </button>
            <button className="flex items-center justify-between w-full px-4 py-3 text-sm font-bold text-[#F8F9FA] bg-[#212529] hover:bg-[#212529]/90 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <LogOut size={18} />
                Cerrar Sesión
              </div>
            </button>
          </div>
        </div>

        {/* Subscription / Support Card */}
        <div className="bg-[#212529] rounded-2xl shadow-lg border border-[#4CC9F0]/20 p-6 text-[#F8F9FA]">
          <div className="flex items-center gap-2 text-[#4CC9F0] mb-3">
            <Heart size={20} className="fill-[#4CC9F0]" />
            <h3 className="font-black">Apoya el periodismo local</h3>
          </div>
          <p className="text-sm text-[#F8F9FA]/80 mb-4 leading-relaxed font-medium">
            Tu contribución nos ayuda a mantener nuestro contenido libre de "Fake News" y accesible para todos en Villavicencio.
          </p>
          <button className="w-full bg-[#4361EE] hover:bg-[#4361EE]/80 text-[#F8F9FA] font-bold py-3 rounded-lg transition-colors shadow-lg shadow-[#4361EE]/30 text-sm">
            Convertirme en Patrocinador
          </button>
        </div>
      </aside>

      {/* Main Dashboard Area */}
      <div className="lg:col-span-8 flex flex-col gap-8">
        
        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 p-6 flex items-center gap-4">
            <div className="bg-[#4361EE]/10 p-4 rounded-xl">
              <AlertTriangle size={24} className="text-[#4361EE]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#212529]/60 mb-1">Denuncias Realizadas</p>
              <h4 className="text-3xl font-black text-[#212529]">2</h4>
            </div>
          </div>
          <div className="bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 p-6 flex items-center gap-4">
            <div className="bg-[#4CC9F0]/20 p-4 rounded-xl">
              <CheckCircle2 size={24} className="text-[#4361EE]" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#212529]/60 mb-1">Denuncias Resueltas</p>
              <h4 className="text-3xl font-black text-[#212529]">1</h4>
            </div>
          </div>
        </div>

        {/* My Reports */}
        <div className="bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 overflow-hidden">
          <div className="px-6 py-5 border-b border-[#212529]/10 flex items-center justify-between bg-[#F8F9FA]">
            <h3 className="text-lg font-black text-[#212529] flex items-center gap-2">
              <AlertTriangle size={20} className="text-[#4361EE]" />
              Mis Denuncias Recientes
            </h3>
            <Link to="/denuncias" className="text-sm font-bold text-[#F8F9FA] bg-[#4361EE] px-4 py-2 rounded-lg hover:bg-[#4CC9F0] transition-colors shadow-md">
              Nueva Denuncia
            </Link>
          </div>
          
          <div className="divide-y divide-[#212529]/5">
            {myReports.map((report) => (
              <div key={report.id} className="px-6 py-4 hover:bg-[#212529]/5 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-black text-[#4CC9F0] uppercase tracking-wider">{report.id}</span>
                    <span className="text-xs text-[#212529]/50 font-bold">• {report.date}</span>
                  </div>
                  <h4 className="font-bold text-[#212529]">{report.title}</h4>
                </div>
                <div className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center justify-center min-w-[110px] shadow-sm ${report.statusColor}`}>
                  {report.status}
                </div>
              </div>
            ))}
          </div>
          
          <div className="px-6 py-4 bg-[#212529]/5 border-t border-[#212529]/10 text-center">
            <button className="text-sm font-bold text-[#212529]/70 hover:text-[#4361EE] transition-colors">
              Ver todo mi historial
            </button>
          </div>
        </div>

        {/* Saved Articles Teaser */}
        <div className="bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 p-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 bg-[#212529]/5 rounded-full flex items-center justify-center mb-4 border border-[#212529]/10">
            <Heart size={24} className="text-[#212529]/40" />
          </div>
          <h3 className="text-lg font-black text-[#212529] mb-2">Aún no has guardado noticias</h3>
          <p className="text-[#212529]/60 text-sm max-w-md mx-auto mb-6 font-medium">
            Explora el Portal y guarda los artículos que más te interesen para leerlos más tarde o hacerles seguimiento.
          </p>
          <Link to="/" className="inline-flex bg-[#212529] hover:bg-[#4361EE] text-[#F8F9FA] font-bold py-3 px-8 rounded-lg transition-colors text-sm shadow-lg">
            Explorar Noticias
          </Link>
        </div>

      </div>
    </div>
  );
}
