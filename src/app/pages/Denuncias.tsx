import { Upload, AlertTriangle, CheckCircle2, FileText, Camera } from "lucide-react";
import { useState } from "react";

export function Denuncias() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="max-w-3xl mx-auto bg-[#F8F9FA] rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.1)] border border-[#212529]/10 p-12 text-center my-12">
        <div className="w-24 h-24 bg-[#4CC9F0]/20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
          <CheckCircle2 className="text-[#4361EE] w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black text-[#212529] mb-4">¡Denuncia Recibida!</h2>
        <p className="text-[#212529]/80 font-medium mb-8 max-w-lg mx-auto leading-relaxed">
          Gracias por contribuir a nuestra comunidad. Nuestro equipo periodístico revisará tu reporte. Si es necesario, nos pondremos en contacto contigo de forma confidencial.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="bg-[#4361EE] hover:bg-[#4CC9F0] hover:text-[#212529] text-[#F8F9FA] font-black py-3 px-8 rounded-lg transition-colors shadow-lg"
        >
          Enviar otra denuncia
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 my-8 text-[#212529]">
      
      {/* Form Section */}
      <div className="lg:col-span-7 bg-[#F8F9FA] rounded-2xl shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-[#212529]/10 p-6 md:p-8">
        <div className="flex items-center gap-4 mb-8 border-b border-[#212529]/10 pb-6">
          <div className="bg-[#4361EE]/10 p-4 rounded-xl border border-[#4361EE]/20">
            <AlertTriangle className="text-[#4361EE] w-8 h-8" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-black text-[#212529] mb-1">Denuncia Ciudadana</h1>
            <p className="text-[#212529]/60 text-sm font-bold">Tu reporte es confidencial y seguro (Ley Habeas Data).</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-wide text-[#212529]">Tipo de Denuncia</label>
              <select className="w-full border border-[#212529]/20 rounded-lg p-3.5 text-[#212529] font-medium focus:outline-none focus:ring-2 focus:ring-[#4361EE] bg-[#F8F9FA] shadow-sm cursor-pointer">
                <option value="">Selecciona una categoría...</option>
                <option value="infraestructura">Problemas de Infraestructura / Vías</option>
                <option value="seguridad">Seguridad / Robos</option>
                <option value="servicios">Fallas en Servicios Públicos</option>
                <option value="corrupcion">Corrupción</option>
                <option value="otro">Otro</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-black uppercase tracking-wide text-[#212529]">Barrio o Sector</label>
              <input 
                type="text" 
                placeholder="Ej: Centro, La Grama..." 
                required
                className="w-full border border-[#212529]/20 rounded-lg p-3.5 text-[#212529] font-medium focus:outline-none focus:ring-2 focus:ring-[#4361EE] bg-[#F8F9FA] shadow-sm"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-wide text-[#212529]">Título de la Denuncia</label>
            <input 
              type="text" 
              placeholder="Resume el problema en una frase corta" 
              required
              className="w-full border border-[#212529]/20 rounded-lg p-3.5 text-[#212529] font-medium focus:outline-none focus:ring-2 focus:ring-[#4361EE] bg-[#F8F9FA] shadow-sm"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-wide text-[#212529]">Descripción Detallada</label>
            <textarea 
              rows={5}
              placeholder="Explica qué sucedió, cuándo y los detalles relevantes..." 
              required
              className="w-full border border-[#212529]/20 rounded-lg p-3.5 text-[#212529] font-medium focus:outline-none focus:ring-2 focus:ring-[#4361EE] bg-[#F8F9FA] shadow-sm resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-black uppercase tracking-wide text-[#212529]">Adjuntar Evidencia</label>
            <div className="border-2 border-dashed border-[#4CC9F0] rounded-xl p-8 text-center bg-[#4CC9F0]/5 hover:bg-[#4CC9F0]/10 transition-colors cursor-pointer group shadow-inner">
              <div className="w-14 h-14 bg-[#F8F9FA] rounded-full flex items-center justify-center mx-auto shadow-md border border-[#4CC9F0]/30 mb-4 group-hover:scale-110 transition-transform duration-300">
                <Camera className="text-[#4361EE] w-6 h-6" />
              </div>
              <p className="text-[#212529] font-bold text-lg mb-1">Haz clic o arrastra tus archivos aquí</p>
              <p className="text-[#212529]/60 text-sm font-medium">Máximo 5MB por archivo (JPG, PNG, MP4)</p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#212529]/10">
            <p className="text-xs text-[#212529]/60 mb-6 flex gap-3 items-start font-medium leading-relaxed bg-[#212529]/5 p-4 rounded-lg">
              <AlertTriangle className="shrink-0 w-5 h-5 text-[#4361EE]" />
              <span>Al enviar esta denuncia, aceptas nuestros términos de privacidad. Tus datos personales, si los proporcionas, estarán protegidos según la Ley de Habeas Data y no serán publicados.</span>
            </p>
            <button 
              type="submit"
              className="w-full bg-[#212529] hover:bg-[#4361EE] text-[#F8F9FA] font-black py-4 px-6 rounded-lg transition-colors flex items-center justify-center gap-2 text-lg shadow-lg"
            >
              <Upload size={20} />
              Enviar Reporte Ciudadano
            </button>
          </div>

        </form>
      </div>

      {/* Info/Context Panel */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-[#212529] rounded-2xl overflow-hidden relative shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-[#4361EE]/30">
          <img 
            src="https://images.unsplash.com/photo-1560782202-154b39d57ef2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3Rob2xlJTIwc3RyZWV0JTIwcHJvYmxlbXxlbnwxfHx8fDE3NzU4NDQ3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080" 
            alt="Reporte ciudadano" 
            className="w-full h-56 object-cover opacity-30 mix-blend-luminosity"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#212529] via-[#212529]/80 to-transparent"></div>
          <div className="p-8 relative z-10 -mt-20">
            <h3 className="text-[#F8F9FA] text-2xl font-black mb-3">Tu voz construye la ciudad</h3>
            <p className="text-[#F8F9FA]/80 text-sm leading-relaxed mb-6 font-medium">
              Cada día recibimos decenas de reportes que nos ayudan a evidenciar problemáticas reales que afectan a Villavicencio. Nuestro equipo periodístico investiga los casos más relevantes.
            </p>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3 text-[#F8F9FA] bg-[#4361EE]/20 p-4 rounded-lg border border-[#4CC9F0]/30 backdrop-blur-md">
                <FileText className="w-6 h-6 shrink-0 text-[#4CC9F0]" />
                <span className="text-sm font-bold">Investigamos las fuentes para evitar "Fake News"</span>
              </div>
              <div className="flex items-center gap-3 text-[#F8F9FA] bg-[#4361EE]/20 p-4 rounded-lg border border-[#4CC9F0]/30 backdrop-blur-md">
                <CheckCircle2 className="w-6 h-6 shrink-0 text-[#4CC9F0]" />
                <span className="text-sm font-bold">Garantizamos tu anonimato si lo requieres</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#4CC9F0]/10 rounded-2xl border border-[#4CC9F0]/30 p-8 shadow-sm">
          <h4 className="text-[#212529] font-black text-xl mb-3">¿Prefieres WhatsApp?</h4>
          <p className="text-[#212529]/80 text-sm mb-6 font-medium leading-relaxed">
            También puedes enviarnos tus fotos, videos o notas de voz directamente a nuestra línea segura de atención ciudadana.
          </p>
          <button className="w-full bg-[#4361EE] hover:bg-[#212529] text-[#F8F9FA] font-black py-4 px-4 rounded-lg transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#4361EE]/20">
            Abrir chat en WhatsApp
          </button>
        </div>
      </div>

    </div>
  );
}
