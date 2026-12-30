import { Clock, Share2, TrendingUp } from "lucide-react";

export function Noticias() {
  const allNews = [
    {
      id: 1,
      title: "Nueva obra de infraestructura busca aliviar el tráfico en la vía al Llano",
      category: "Política",
      date: "Hace 2 horas",
      author: "Redacción Villavicencio",
      image: "https://images.unsplash.com/photo-1661641172357-73091e102023?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xvbWJpYSUyMGNpdHklMjBzdHJlZXR8ZW58MXx8fHwxNzc1ODQ0NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "El gobierno local anunció hoy una inversión histórica para mejorar la movilidad y seguridad de los ciudadanos, un proyecto que promete cambiar la dinámica comercial de la capital del Meta.",
      featured: true
    },
    {
      id: 2,
      title: "Festival del Retorno se prepara para su edición más grande",
      category: "Cultura",
      date: "Hace 4 horas",
      author: "María González",
      image: "https://images.unsplash.com/photo-1663903246824-f1ac4bca9b5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW9wbGUlMjBjdWx0dXJhbCUyMGV2ZW50fGVufDF8fHx8MTc3NTg0NDcxOHww&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "La celebración cultural más importante del Meta ya tiene fecha confirmada. Se esperan más de 50,000 asistentes de todo el país.",
      featured: false
    },
    {
      id: 3,
      title: "Llaneros FC asegura su pase a los cuadrangulares finales",
      category: "Deportes",
      date: "Ayer",
      author: "Carlos Ramírez",
      image: "https://images.unsplash.com/flagged/photo-1568105631375-d992b82a905b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2NjZXIlMjBzcG9ydHMlMjBtYXRjaHxlbnwxfHx8fDE3NzU4NDQ3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Con una victoria contundente 3-1, el equipo local clasificó a la siguiente fase del torneo, generando euforia en los hinchas.",
      featured: false
    },
    {
      id: 4,
      title: "El sector agrícola del Meta reporta crecimiento del 12% este semestre",
      category: "Economía",
      date: "Ayer",
      author: "Ana Martínez",
      image: "https://images.unsplash.com/photo-1734856080638-71e78b3d8d5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGVjb25vbXklMjBncmFwaHxlbnwxfHx8fDE3NzU4NDQ3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Los productores locales celebran un semestre exitoso impulsado por las exportaciones de arroz y palma de aceite.",
      featured: false
    },
    {
      id: 5,
      title: "Autoridades advierten sobre cadenas falsas de seguridad en WhatsApp",
      category: "Seguridad",
      date: "Hace 1 hora",
      author: "Redacción Villavicencio",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaG9uZSUyMHNlY3VyaXR5fGVufDF8fHx8MTc3NTg0NDcxOHww&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "La Policía Nacional alerta sobre mensajes de cadena que circulan con información falsa sobre robos y secuestros en la región.",
      featured: false
    },
    {
      id: 6,
      title: "Nuevos horarios para el pico y placa en el centro de la ciudad",
      category: "Movilidad",
      date: "Hace 3 horas",
      author: "Pedro Sánchez",
      image: "https://images.unsplash.com/photo-1486754735734-325b5831c3ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwdHJhZmZpY3xlbnwxfHx8fDE3NzU4NDQ3MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "La Secretaría de Movilidad implementa nuevas restricciones vehiculares para mejorar el flujo en las horas pico.",
      featured: false
    },
    {
      id: 7,
      title: "¿Cómo avanza la construcción del nuevo polideportivo?",
      category: "Infraestructura",
      date: "Hace 5 horas",
      author: "Laura Torres",
      image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjBjZW50ZXIlMjBjb25zdHJ1Y3Rpb258ZW58MXx8fHwxNzc1ODQ0NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "El proyecto tiene un avance del 65% y se espera que esté listo para el primer trimestre del próximo año.",
      featured: false
    },
    {
      id: 8,
      title: "Programación oficial de los eventos del fin de semana",
      category: "Cultura",
      date: "Hace 8 horas",
      author: "Juan Rodríguez",
      image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxldmVudCUyMGNvbmNlcnR8ZW58MXx8fHwxNzc1ODQ0NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080",
      excerpt: "Conciertos, ferias y actividades familiares componen la agenda cultural de este fin de semana en Villavicencio.",
      featured: false
    }
  ];

  const categories = ["Todas", "Política", "Cultura", "Deportes", "Economía", "Seguridad", "Movilidad", "Infraestructura"];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="border-l-4 border-[#4361EE] pl-6 mb-8">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="text-[#4361EE]" size={32} />
          <h1 className="text-4xl font-black text-[#212529]">Todas las Noticias</h1>
        </div>
        <p className="text-[#212529]/70 text-lg">
          Mantente informado con las últimas noticias de Villavicencio y el Meta
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              cat === "Todas"
                ? "bg-[#4361EE] text-white shadow-md"
                : "bg-[#F8F9FA] text-[#212529]/70 border border-[#212529]/10 hover:border-[#4361EE] hover:text-[#4361EE]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {allNews.map((news) => (
          <article
            key={news.id}
            className="bg-white rounded-xl shadow-sm overflow-hidden border border-[#212529]/10 group cursor-pointer hover:shadow-xl hover:border-[#4CC9F0]/50 transition-all duration-300"
          >
            <div className="relative h-48 overflow-hidden">
              <div className="absolute top-3 left-3 z-10 bg-[#4361EE] text-white text-xs font-bold uppercase tracking-wider py-1 px-3 rounded shadow-md">
                {news.category}
              </div>
              <img
                src={news.image}
                alt={news.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
            </div>

            <div className="p-5">
              <h3 className="text-xl font-bold leading-tight mb-3 group-hover:text-[#4361EE] transition-colors line-clamp-2">
                {news.title}
              </h3>

              <p className="text-[#212529]/70 text-sm mb-4 leading-relaxed line-clamp-3">
                {news.excerpt}
              </p>

              <div className="flex items-center justify-between text-xs text-[#212529]/60 border-t border-[#212529]/10 pt-3">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#212529]">{news.author}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  <span>{news.date}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center pt-8">
        <button className="bg-[#4361EE] text-white px-8 py-3 rounded-lg font-bold hover:bg-[#4CC9F0] hover:text-[#212529] transition-all duration-300 shadow-md hover:shadow-xl">
          Cargar más noticias
        </button>
      </div>
    </div>
  );
}
