import { Layout, Grid, Type, Palette } from "lucide-react";

export function DesignSystem() {
  const colors = [
    {
      name: "Violeta Oscuro / Índigo",
      description: "Color vibrante que destaca en pantallas móviles",
      hex: "#4361EE",
      rgb: "rgb(67, 97, 238)",
      variable: "--color-primary-brand"
    },
    {
      name: "Cian Eléctrico",
      description: "Para detalles pequeños, iconos o enlaces",
      hex: "#4CC9F0",
      rgb: "rgb(76, 201, 240)",
      variable: "--color-accent-brand"
    },
    {
      name: "Blanco Nieve",
      description: "Fondo principal para mantener la limpieza visual",
      hex: "#F8F9FA",
      rgb: "rgb(248, 249, 250)",
      variable: "--color-background-light"
    },
    {
      name: "Gris Carbón",
      description: "Para que los textos largos no cansen la vista",
      hex: "#212529",
      rgb: "rgb(33, 37, 41)",
      variable: "--color-text-primary"
    },
    {
      name: "Violeta Oscuro (Hover)",
      description: "Estado hover para elementos interactivos",
      hex: "#3651D9",
      rgb: "rgb(54, 81, 217)",
      variable: "--color-primary-hover"
    },
    {
      name: "Cian Claro",
      description: "Variante clara para fondos y estados",
      hex: "#7DD9F4",
      rgb: "rgb(125, 217, 244)",
      variable: "--color-accent-light"
    }
  ];

  const typography = [
    {
      tag: "h1",
      label: "Heading 1",
      size: "32px",
      weight: "800 (Extra Bold)",
      lineHeight: "1.2",
      opacity: "100%",
      fontFamily: "Inter",
      usage: "Títulos principales, encabezados de página"
    },
    {
      tag: "h2",
      label: "Heading 2",
      size: "24px",
      weight: "700 (Bold)",
      lineHeight: "1.3",
      opacity: "100%",
      fontFamily: "Inter",
      usage: "Subtítulos de secciones, títulos de artículos"
    },
    {
      tag: "h3",
      label: "Heading 3",
      size: "20px",
      weight: "600 (Semi Bold)",
      lineHeight: "1.4",
      opacity: "95%",
      fontFamily: "Inter",
      usage: "Títulos de tarjetas, subsecciones"
    },
    {
      tag: "h4",
      label: "Heading 4",
      size: "18px",
      weight: "600 (Semi Bold)",
      lineHeight: "1.4",
      opacity: "90%",
      fontFamily: "Inter",
      usage: "Etiquetas destacadas, categorías"
    },
    {
      tag: "p",
      label: "Body Text / Párrafo",
      size: "16px",
      weight: "400 (Regular)",
      lineHeight: "1.6",
      opacity: "85%",
      fontFamily: "Inter",
      usage: "Texto de contenido principal, párrafos de artículos"
    },
    {
      tag: "small",
      label: "Small Text",
      size: "14px",
      weight: "400 (Regular)",
      lineHeight: "1.5",
      opacity: "70%",
      fontFamily: "Inter",
      usage: "Metadatos, fechas, pie de fotos"
    },
    {
      tag: "caption",
      label: "Caption / Nota",
      size: "12px",
      weight: "400 (Regular)",
      lineHeight: "1.4",
      opacity: "60%",
      fontFamily: "Inter",
      usage: "Texto legal, copyright, notas al pie"
    }
  ];

  const spacing = [
    { name: "xs", value: "4px", rem: "0.25rem", usage: "Espaciado mínimo entre íconos" },
    { name: "sm", value: "8px", rem: "0.5rem", usage: "Padding interno de botones" },
    { name: "md", value: "16px", rem: "1rem", usage: "Espaciado estándar entre elementos" },
    { name: "lg", value: "24px", rem: "1.5rem", usage: "Separación entre secciones pequeñas" },
    { name: "xl", value: "32px", rem: "2rem", usage: "Separación entre secciones principales" },
    { name: "2xl", value: "48px", rem: "3rem", usage: "Márgenes de página y contenedores" },
    { name: "3xl", value: "64px", rem: "4rem", usage: "Espaciado extra grande para secciones destacadas" }
  ];

  const breakpoints = [
    { name: "Mobile", size: "< 768px", cols: "4 columnas", gutter: "16px", margin: "16px" },
    { name: "Tablet", size: "768px - 1024px", cols: "8 columnas", gutter: "24px", margin: "24px" },
    { name: "Desktop", size: "> 1024px", cols: "12 columnas", gutter: "32px", margin: "auto (max-width: 1280px)" }
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="mb-16 border-l-4 border-[#4361EE] pl-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-[#4361EE] text-white p-3 rounded-xl">
              <Palette size={28} />
            </div>
            <h1 className="text-4xl font-black text-[#212529] tracking-tight">
              Sistema de Diseño
            </h1>
          </div>
          <p className="text-[#212529]/70 text-lg">
            Portal Villavicencio · Documentación de diseño y componentes
          </p>
          <div className="mt-4 inline-block bg-[#4CC9F0]/10 border border-[#4CC9F0] text-[#212529] px-4 py-2 rounded-lg text-sm font-medium">
            🔒 Solo visible para editores
          </div>
        </div>

        {/* Sección: Colores */}
        <section className="mb-16 bg-white rounded-2xl shadow-lg p-8 border border-[#212529]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-[#4361EE] to-[#4CC9F0] p-2.5 rounded-lg">
              <Palette className="text-white" size={24} />
            </div>
            <h2 className="text-3xl font-bold text-[#212529]">Paleta de Colores</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {colors.map((color, idx) => (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-[#212529]/10"
              >
                <div
                  className="h-48 w-full relative group cursor-pointer"
                  style={{ backgroundColor: color.hex }}
                >
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                  <div className="absolute top-4 left-4 right-4">
                    <h3 className={`font-bold text-lg ${
                      color.hex === '#F8F9FA' ? 'text-[#212529]' : 'text-white'
                    }`}>
                      {color.name}
                    </h3>
                    <p className={`text-sm mt-1 ${
                      color.hex === '#F8F9FA' ? 'text-[#212529]/70' : 'text-white/90'
                    }`}>
                      {color.description}
                    </p>
                  </div>
                </div>
                <div className="bg-white p-5 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-[#212529]/60 uppercase tracking-wider">HEX</span>
                    <code className="bg-[#212529]/5 px-3 py-1 rounded-md text-sm font-mono font-bold text-[#212529]">
                      {color.hex}
                    </code>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-medium text-[#212529]/60 uppercase tracking-wider">RGB</span>
                    <code className="bg-[#212529]/5 px-3 py-1 rounded-md text-sm font-mono text-[#212529]">
                      {color.rgb}
                    </code>
                  </div>
                  <div className="pt-2 border-t border-[#212529]/10">
                    <span className="text-xs text-[#212529]/50 font-mono">
                      {color.variable}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sección: Tipografía */}
        <section className="mb-16 bg-white rounded-2xl shadow-lg p-8 border border-[#212529]/10">
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-[#4361EE] p-2.5 rounded-lg">
              <Type className="text-white" size={24} />
            </div>
            <h2 className="text-3xl font-bold text-[#212529]">Tipografía</h2>
          </div>

          <div className="mb-8 bg-gradient-to-r from-[#4361EE]/10 to-[#4CC9F0]/10 rounded-xl p-6 border-l-4 border-[#4361EE]">
            <h3 className="text-2xl font-black text-[#212529] mb-2" style={{ fontFamily: 'Inter' }}>Inter</h3>
            <p className="text-[#212529]/70 mb-4">Fuente principal utilizada en toda la aplicación</p>
            <div className="flex flex-wrap gap-2">
              {['300', '400', '500', '600', '700', '800', '900'].map((weight) => (
                <div key={weight} className="bg-white px-4 py-2 rounded-lg border border-[#212529]/10">
                  <span className="text-xs text-[#212529]/60 block mb-1">Weight</span>
                  <span className="font-bold text-[#212529]" style={{ fontWeight: weight }}>
                    {weight}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            {typography.map((typo, idx) => (
              <div
                key={idx}
                className="pb-8 border-b border-[#212529]/10 last:border-b-0 last:pb-0"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Preview */}
                  <div className="bg-[#F8F9FA] rounded-xl p-6 flex items-center">
                    <div
                      className="text-[#212529]"
                      style={{
                        fontSize: typo.size,
                        fontWeight: typo.weight.split(' ')[0],
                        lineHeight: typo.lineHeight,
                        opacity: typo.opacity
                      }}
                    >
                      {typo.label}
                    </div>
                  </div>

                  {/* Especificaciones */}
                  <div className="space-y-3">
                    <div className="flex items-baseline gap-3">
                      <code className="bg-[#4361EE] text-white px-3 py-1 rounded-md text-sm font-mono font-bold">
                        {typo.tag}
                      </code>
                      <h4 className="text-xl font-bold text-[#212529]">{typo.label}</h4>
                    </div>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <span className="text-[#212529]/60 font-medium block mb-1">Familia</span>
                        <span className="text-[#212529] font-bold" style={{ fontFamily: typo.fontFamily }}>
                          {typo.fontFamily}
                        </span>
                      </div>
                      <div>
                        <span className="text-[#212529]/60 font-medium block mb-1">Tamaño</span>
                        <span className="text-[#212529] font-bold">{typo.size}</span>
                      </div>
                      <div>
                        <span className="text-[#212529]/60 font-medium block mb-1">Peso</span>
                        <span className="text-[#212529] font-bold">{typo.weight}</span>
                      </div>
                      <div>
                        <span className="text-[#212529]/60 font-medium block mb-1">Alto de línea</span>
                        <span className="text-[#212529] font-bold">{typo.lineHeight}</span>
                      </div>
                      <div>
                        <span className="text-[#212529]/60 font-medium block mb-1">Opacidad</span>
                        <span className="text-[#212529] font-bold">{typo.opacity}</span>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#212529]/10">
                      <span className="text-xs text-[#212529]/60 font-medium block mb-1">Uso</span>
                      <p className="text-[#212529]/80 text-sm">{typo.usage}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sección: Espaciado */}
        <section className="mb-16 bg-white rounded-2xl shadow-lg p-8 border border-[#212529]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-[#4CC9F0] p-2.5 rounded-lg">
              <Layout className="text-[#212529]" size={24} />
            </div>
            <h2 className="text-3xl font-bold text-[#212529]">Espaciado y Retículas</h2>
          </div>

          <div className="mb-10">
            <h3 className="text-xl font-bold text-[#212529] mb-4">Sistema de Espaciado</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {spacing.map((space, idx) => (
                <div
                  key={idx}
                  className="bg-[#F8F9FA] rounded-xl p-5 border border-[#212529]/10 hover:border-[#4361EE] transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <code className="bg-[#4361EE] text-white px-2 py-1 rounded text-xs font-mono font-bold">
                      {space.name}
                    </code>
                    <span className="text-lg font-bold text-[#212529]">{space.value}</span>
                  </div>
                  <div
                    className="bg-[#4CC9F0] rounded mb-3"
                    style={{ height: '4px', width: space.value }}
                  ></div>
                  <p className="text-xs text-[#212529]/70 mb-1">{space.usage}</p>
                  <code className="text-xs text-[#212529]/50 font-mono">{space.rem}</code>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xl font-bold text-[#212529] mb-4">Breakpoints y Grid System</h3>
            <div className="space-y-4">
              {breakpoints.map((bp, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-r from-[#4361EE]/5 to-[#4CC9F0]/5 rounded-xl p-6 border-l-4 border-[#4361EE]"
                >
                  <div className="grid md:grid-cols-5 gap-4 items-center">
                    <div>
                      <h4 className="text-lg font-bold text-[#212529] mb-1">{bp.name}</h4>
                      <code className="text-sm text-[#4361EE] font-mono font-bold">{bp.size}</code>
                    </div>
                    <div>
                      <span className="text-xs text-[#212529]/60 font-medium block mb-1">Columnas</span>
                      <span className="text-[#212529] font-bold">{bp.cols}</span>
                    </div>
                    <div>
                      <span className="text-xs text-[#212529]/60 font-medium block mb-1">Gutter</span>
                      <span className="text-[#212529] font-bold">{bp.gutter}</span>
                    </div>
                    <div className="md:col-span-2">
                      <span className="text-xs text-[#212529]/60 font-medium block mb-1">Margen</span>
                      <span className="text-[#212529] font-bold">{bp.margin}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sección: Frames */}
        <section className="mb-16 bg-white rounded-2xl shadow-lg p-8 border border-[#212529]/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="bg-gradient-to-br from-[#4361EE] to-[#4CC9F0] p-2.5 rounded-lg">
              <Grid className="text-white" size={24} />
            </div>
            <h2 className="text-3xl font-bold text-[#212529]">Frames Desktop y Mobile</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Desktop Frame */}
            <div className="bg-[#F8F9FA] rounded-xl p-6 border-2 border-[#4361EE]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#212529]">Desktop</h3>
                <code className="bg-[#4361EE] text-white px-3 py-1 rounded-md text-sm font-mono">
                  1440px
                </code>
              </div>
              <div className="bg-white rounded-lg border-2 border-[#212529]/20 aspect-video mb-4 relative overflow-hidden">
                <div className="absolute top-2 left-2 right-2 h-8 bg-[#4361EE]/10 rounded"></div>
                <div className="absolute top-12 left-2 right-2 bottom-2 grid grid-cols-12 gap-2">
                  {Array.from({ length: 12 }).map((_, i) => (
                    <div key={i} className="bg-[#4CC9F0]/20 rounded"></div>
                  ))}
                </div>
              </div>
              <ul className="space-y-2 text-sm text-[#212529]/80">
                <li className="flex justify-between">
                  <span>Ancho máximo:</span>
                  <strong>1440px</strong>
                </li>
                <li className="flex justify-between">
                  <span>Contenedor:</span>
                  <strong>1280px (max-width)</strong>
                </li>
                <li className="flex justify-between">
                  <span>Columnas:</span>
                  <strong>12</strong>
                </li>
                <li className="flex justify-between">
                  <span>Gutter:</span>
                  <strong>32px</strong>
                </li>
              </ul>
            </div>

            {/* Mobile Frame */}
            <div className="bg-[#F8F9FA] rounded-xl p-6 border-2 border-[#4CC9F0]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-[#212529]">Mobile</h3>
                <code className="bg-[#4CC9F0] text-[#212529] px-3 py-1 rounded-md text-sm font-mono font-bold">
                  375px
                </code>
              </div>
              <div className="bg-white rounded-lg border-2 border-[#212529]/20 aspect-[9/16] max-w-xs mx-auto mb-4 relative overflow-hidden">
                <div className="absolute top-2 left-2 right-2 h-6 bg-[#4CC9F0]/10 rounded"></div>
                <div className="absolute top-10 left-2 right-2 bottom-2 grid grid-cols-4 gap-1.5">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="bg-[#4361EE]/20 rounded"></div>
                  ))}
                </div>
              </div>
              <ul className="space-y-2 text-sm text-[#212529]/80">
                <li className="flex justify-between">
                  <span>Ancho base:</span>
                  <strong>375px</strong>
                </li>
                <li className="flex justify-between">
                  <span>Breakpoint:</span>
                  <strong>&lt; 768px</strong>
                </li>
                <li className="flex justify-between">
                  <span>Columnas:</span>
                  <strong>4</strong>
                </li>
                <li className="flex justify-between">
                  <span>Gutter:</span>
                  <strong>16px</strong>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Footer del sistema de diseño */}
        <div className="text-center py-8 border-t border-[#212529]/10">
          <p className="text-[#212529]/60 text-sm">
            Sistema de Diseño · Portal Villavicencio · Versión 1.0 · Última actualización: Abril 2026
          </p>
        </div>

      </div>
    </div>
  );
}
