import React from 'react';
import { X, Palette, Layers, Sparkles, Check, Heart, Dog, Cat, Rabbit } from 'lucide-react';

interface DesignSystemViewerProps {
  onClose: () => void;
}

export const DesignSystemViewer: React.FC<DesignSystemViewerProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-4xl bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-6 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-[#3D5A80] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-xs">
              <Palette className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-heading font-black text-xl">
                  Figma Design System — "Calidez Funcional"
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E07A5F] text-white text-[10px] font-black uppercase">
                  v1.2 MVP
                </span>
              </div>
              <p className="text-xs text-white/90 font-medium">
                Especificaciones de Tokens, Componentes Maestros y Paletas Dinámicas
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-8 text-xs text-[#293241]">
          
          {/* Philosophy Statement */}
          <div className="p-4 rounded-2xl bg-[#FEFAE0] border border-[#3D5A80]/20 space-y-2">
            <div className="flex items-center gap-2 text-[#3D5A80] font-heading font-black text-sm">
              <Sparkles className="w-4 h-4 text-[#E07A5F]" />
              <span>Filosofía de UI: Calidez Funcional</span>
            </div>
            <p className="text-xs text-[#5C677D] leading-relaxed">
              Equilibra la seriedad del proceso de adopción con la calidez emocional que conecta a las personas con los animales. Utiliza bordes suaves (border-radius de 16px a 24px), sombras orgánicas y acentos dinámicos por especie.
            </p>
          </div>

          {/* 1. Color Palette Tokens */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm uppercase text-[#5C677D] tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#E07A5F]" />
              1. Color Tokens & Variables Sistema
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                <div className="h-12 rounded-xl bg-[#E07A5F] shadow-xs" />
                <div>
                  <div className="font-bold text-[#293241]">--primary</div>
                  <div className="text-[11px] text-[#5C677D]">#E07A5F (Terracota)</div>
                  <div className="text-[10px] text-slate-400 mt-1">CTAs positivos, Adopción</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                <div className="h-12 rounded-xl bg-[#3D5A80] shadow-xs" />
                <div>
                  <div className="font-bold text-[#293241]">--secondary</div>
                  <div className="text-[11px] text-[#5C677D]">#3D5A80 (Azul Serenidad)</div>
                  <div className="text-[10px] text-slate-400 mt-1">Confianza, Voluntariado</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                <div className="h-12 rounded-xl bg-[#FEFAE0] border border-[#E2E8F0] shadow-xs" />
                <div>
                  <div className="font-bold text-[#293241]">--surface-base</div>
                  <div className="text-[11px] text-[#5C677D]">#FEFAE0 (Crema Cálido)</div>
                  <div className="text-[10px] text-slate-400 mt-1">Fondo general acogedor</div>
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                <div className="h-12 rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] shadow-xs" />
                <div>
                  <div className="font-bold text-[#293241]">--surface-card</div>
                  <div className="text-[11px] text-[#5C677D]">#FAF9F6 (Blanco Hueso)</div>
                  <div className="text-[10px] text-slate-400 mt-1">Tarjetas & Contenedores</div>
                </div>
              </div>
            </div>

            {/* Dynamic Species Tokens */}
            <div className="pt-2">
              <div className="text-xs font-bold text-[#5C677D] mb-2">Acentos Dinámicos por Especie:</div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Perros */}
                <div className="p-3 rounded-2xl bg-[#FDF0ED] border border-[#F4A261] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#B84227]">
                    <Dog className="w-4 h-4" /> Perros (data-category="perro")
                  </div>
                  <p className="text-[10px] text-amber-900">
                    Acentos Terracota intensificados. Transmite energía y calidez.
                  </p>
                </div>

                {/* Gatos */}
                <div className="p-3 rounded-2xl bg-[#F3E8FF] border border-[#A855F7] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#582C83]">
                    <Cat className="w-4 h-4" /> Gatos (data-category="gato")
                  </div>
                  <p className="text-[10px] text-purple-900">
                    Acentos Lavanda y Gris Azulado. Transmite elegancia y calma.
                  </p>
                </div>

                {/* Otros */}
                <div className="p-3 rounded-2xl bg-[#E8F5E9] border border-[#74C69D] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#1B4332]">
                    <Rabbit className="w-4 h-4" /> Otras Especies (data-category="otro")
                  </div>
                  <p className="text-[10px] text-emerald-900">
                    Acentos Verde Salvia. Transmite naturaleza y tranquilidad.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Typography Spec */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm uppercase text-[#5C677D] tracking-wider">
              2. Jerarquía Tipográfica Responsiva
            </h3>

            <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Titulares / Display</span>
                <div className="font-heading font-black text-2xl text-[#293241]">
                  Nunito Bold / Black (32px / 24px)
                </div>
              </div>
              <div className="border-t border-[#E2E8F0] pt-2">
                <span className="text-[10px] uppercase font-bold text-slate-400">Cuerpo & Formularios</span>
                <div className="font-sans font-medium text-sm text-[#5C677D] leading-relaxed">
                  Figtree / Inter Regular & Medium (16px / 14px, line-height 1.6)
                </div>
              </div>
            </div>
          </div>

          {/* 3. Component Master Variants */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-sm uppercase text-[#5C677D] tracking-wider">
              3. Librería de Componentes & Variantes Maestras
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Buttons */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                <div className="font-bold text-[#293241]">Componente: Button</div>
                <div className="flex flex-wrap items-center gap-2">
                  <button className="px-4 py-2 rounded-xl bg-[#E07A5F] text-white font-bold text-xs">
                    Primary (#E07A5F)
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-[#3D5A80] text-white font-bold text-xs">
                    Secondary (#3D5A80)
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-slate-200 text-slate-500 font-bold text-xs cursor-not-allowed">
                    Disabled
                  </button>
                </div>
              </div>

              {/* Badges */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                <div className="font-bold text-[#293241]">Componente: Badges</div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#FDF0ED] text-[#B84227] text-xs font-bold border border-[#F4A261]">
                    🐕 Perro
                  </span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
                    ✓ Vacunado
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#FEFAE0] text-[#3D5A80] text-xs font-bold border border-[#3D5A80]/20">
                    Apto Departamento
                  </span>
                </div>
              </div>

              {/* Form Fields */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3 sm:col-span-2">
                <div className="font-bold text-[#293241]">Componente: FormField Estados</div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400">Estado: Default</span>
                    <input
                      type="text"
                      readOnly
                      value="Valor por defecto"
                      className="w-full p-2.5 rounded-xl border border-[#E2E8F0] text-xs"
                    />
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-emerald-600">Estado: Success (Completado)</span>
                    <div className="relative">
                      <input
                        type="text"
                        readOnly
                        value="Valentina Morales"
                        className="w-full p-2.5 rounded-xl border border-emerald-500 text-xs bg-emerald-50/30"
                      />
                      <Check className="w-4 h-4 text-emerald-600 absolute right-2.5 top-2.5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-rose-600">Estado: Error</span>
                    <input
                      type="text"
                      readOnly
                      value=""
                      className="w-full p-2.5 rounded-xl border border-rose-400 text-xs bg-rose-50/30"
                    />
                    <p className="text-[10px] text-rose-600">Este campo es necesario para procesar tu postulación.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FEFAE0] border-t border-[#E2E8F0] text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#3D5A80] text-white font-bold text-xs"
          >
            Cerrar Especificaciones
          </button>
        </div>
      </div>
    </div>
  );
};
