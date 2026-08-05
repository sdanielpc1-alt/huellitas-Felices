import React from 'react';
import { Search, ShieldCheck, HeartHandshake, Sparkles, Dog, Cat, Rabbit } from 'lucide-react';
import { Species } from '../types';

interface HeroBannerProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSpecies: Species | 'todos';
  onSpeciesSelect: (species: Species | 'todos') => void;
  totalPetsCount: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  searchQuery,
  onSearchChange,
  selectedSpecies,
  onSpeciesSelect,
  totalPetsCount,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FEFAE0] via-[#FEFAE0]/80 to-[#FAF9F6] py-12 md:py-16 border-b border-[#E2E8F0]">
      {/* Subtle organic background glow accents */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#E07A5F]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-[#3D5A80]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto space-y-5">
          {/* Trust eyebrow badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3D5A80]/10 text-[#3D5A80] text-xs font-extrabold uppercase tracking-wider border border-[#3D5A80]/20">
            <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
            <span>Adopción Responsable & Trasparente</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-black text-[#293241] leading-tight">
            Conecta con tu <span className="text-[#E07A5F] underline decoration-[#E07A5F]/30 decoration-wavy">compañero perfecto</span>
          </h1>

          <p className="text-base sm:text-lg text-[#5C677D] font-medium leading-relaxed max-w-2xl mx-auto">
            Decenas de animales rescatados aguardan una segunda oportunidad. Nuestro proceso guiado evalúa la compatibilidad para garantizar hogares amorosos para toda la vida.
          </p>

          {/* Integrated Search Bar */}
          <div className="mt-6 max-w-xl mx-auto relative">
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-[#5C677D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Busca por nombre, raza o personalidad (ej. Milo, labrador, juguetón)..."
                className="w-full pl-12 pr-10 py-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-md text-[#293241] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#E07A5F] focus:border-transparent text-sm sm:text-base font-medium transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-4 text-xs bg-slate-200 hover:bg-slate-300 text-slate-700 px-2 py-1 rounded-md transition-colors"
                >
                  Limpiar
                </button>
              )}
            </div>
          </div>

          {/* Quick Species Filter Pills */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => onSpeciesSelect('todos')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                selectedSpecies === 'todos'
                  ? 'bg-[#3D5A80] text-white shadow-sm scale-105'
                  : 'bg-white text-[#293241] border border-[#E2E8F0] hover:border-[#3D5A80]'
              }`}
            >
              <span>Todas las especies</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-black/10">
                {totalPetsCount}
              </span>
            </button>

            <button
              onClick={() => onSpeciesSelect('perro')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                selectedSpecies === 'perro'
                  ? 'bg-[#E07A5F] text-white shadow-sm scale-105'
                  : 'bg-white text-[#293241] border border-[#E2E8F0] hover:border-[#E07A5F]'
              }`}
            >
              <Dog className="w-4 h-4 text-[#E07A5F]" />
              <span>Perros</span>
            </button>

            <button
              onClick={() => onSpeciesSelect('gato')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                selectedSpecies === 'gato'
                  ? 'bg-[#6C5CE7] text-white shadow-sm scale-105'
                  : 'bg-white text-[#293241] border border-[#E2E8F0] hover:border-[#6C5CE7]'
              }`}
            >
              <Cat className="w-4 h-4 text-[#6C5CE7]" />
              <span>Gatos</span>
            </button>

            <button
              onClick={() => onSpeciesSelect('otro')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-2 ${
                selectedSpecies === 'otro'
                  ? 'bg-[#52B788] text-white shadow-sm scale-105'
                  : 'bg-white text-[#293241] border border-[#E2E8F0] hover:border-[#52B788]'
              }`}
            >
              <Rabbit className="w-4 h-4 text-[#52B788]" />
              <span>Otras Especies</span>
            </button>
          </div>
        </div>

        {/* Social Proof & Trust Badges */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#E2E8F0] shadow-xs flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#E07A5F]/10 text-[#E07A5F]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <div>
              <div className="font-heading font-black text-xl text-[#293241]">+240 Adopciones</div>
              <div className="text-xs text-[#5C677D] font-medium">Hogares felices consolidados en 2025-2026</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#E2E8F0] shadow-xs flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#3D5A80]/10 text-[#3D5A80]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="font-heading font-black text-xl text-[#293241]">100% Verificados</div>
              <div className="text-xs text-[#5C677D] font-medium">Vacunación y esterilización certificada</div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#E2E8F0] shadow-xs flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-50 text-[#6C5CE7]">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="font-heading font-black text-xl text-[#293241]">Acompañamiento</div>
              <div className="text-xs text-[#5C677D] font-medium">Seguimiento etológico post-adopción</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
