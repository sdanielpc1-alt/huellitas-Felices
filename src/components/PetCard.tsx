import React from 'react';
import { Heart, MapPin, Sparkles, Check, Zap, ShieldCheck } from 'lucide-react';
import { Pet } from '../types';

interface PetCardProps {
  pet: Pet;
  isFavorite: boolean;
  onToggleFavorite: (petId: string) => void;
  onSelectPet: (pet: Pet) => void;
  onApplyForAdoption: (pet: Pet) => void;
}

export const PetCard: React.FC<PetCardProps> = ({
  pet,
  isFavorite,
  onToggleFavorite,
  onSelectPet,
  onApplyForAdoption,
}) => {
  // Map species to label & emoji
  const speciesLabelMap = {
    perro: { name: 'Perro', emoji: '🐕' },
    gato: { name: 'Gato', emoji: '🐈' },
    otro: { name: 'Otro', emoji: '🐇' },
  };

  const speciesInfo = speciesLabelMap[pet.species];

  return (
    <div
      data-category={pet.species}
      className="group relative bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden hover:-translate-y-1.5"
    >
      {/* Top Image & Floating Badges Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 cursor-pointer" onClick={() => onSelectPet(pet)}>
        <img
          src={pet.images[0]}
          alt={pet.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 opacity-80" />

        {/* Top Badges Bar */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          <span className="px-3 py-1 rounded-full text-xs font-extrabold shadow-sm bg-white/95 text-[#293241] backdrop-blur-xs flex items-center gap-1">
            <span>{speciesInfo.emoji}</span>
            <span>{speciesInfo.name}</span>
          </span>

          <div className="flex items-center gap-2">
            {pet.urgent && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-black bg-rose-500 text-white shadow-sm animate-pulse">
                Urgente
              </span>
            )}

            {/* Favorite Heart Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(pet.id);
              }}
              aria-label={`Guardar a ${pet.name} en favoritos`}
              className={`p-2 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer ${
                isFavorite
                  ? 'bg-rose-500 text-white shadow-md animate-pulse-heart'
                  : 'bg-white/80 hover:bg-white text-slate-700 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Bottom Image Overlay Info */}
        <div className="absolute bottom-3 left-3 right-3 text-white z-10 flex items-end justify-between">
          <div>
            <h3 className="font-heading font-black text-2xl tracking-tight leading-none drop-shadow-md">
              {pet.name}
            </h3>
            <p className="text-xs text-slate-200 font-medium drop-shadow-xs mt-1">
              {pet.breed} • {pet.age}
            </p>
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-black/40 backdrop-blur-xs text-white border border-white/20 capitalize">
            {pet.size}
          </span>
        </div>
      </div>

      {/* Card Body Information */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          
          {/* Location & Rescue Tag */}
          <div className="flex items-center justify-between text-xs text-[#5C677D]">
            <span className="flex items-center gap-1 font-medium truncate">
              <MapPin className="w-3.5 h-3.5 text-[#E07A5F] shrink-0" />
              <span className="truncate">{pet.location}</span>
            </span>

            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60 shrink-0">
              <ShieldCheck className="w-3 h-3" />
              Sano & Vacunado
            </span>
          </div>

          {/* Personality Chips (Max 3 visible) */}
          <div className="flex flex-wrap gap-1.5">
            {pet.personality.slice(0, 3).map((trait, idx) => (
              <span
                key={idx}
                className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#FEFAE0] text-[#3D5A80] border border-[#3D5A80]/10"
              >
                {trait}
              </span>
            ))}
          </div>

          {/* Compatibilities Badges */}
          <div className="flex flex-wrap gap-1">
            {pet.compatibilities.slice(0, 2).map((comp, idx) => (
              <span
                key={idx}
                className="text-[10px] font-bold text-[#5C677D] bg-slate-100 px-2 py-0.5 rounded-md flex items-center gap-1"
              >
                <Check className="w-3 h-3 text-[#E07A5F]" />
                {comp}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons Footer */}
        <div className="pt-3 border-t border-[#E2E8F0]/80 grid grid-cols-2 gap-2">
          <button
            onClick={() => onSelectPet(pet)}
            className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#FEFAE0] border border-[#E2E8F0] text-[#293241] text-xs font-bold transition-all hover:scale-[1.02] active:scale-95 text-center cursor-pointer shadow-2xs"
          >
            Ver Ficha Completa
          </button>

          <button
            onClick={() => onApplyForAdoption(pet)}
            className="py-2.5 px-3 rounded-xl btn-primary-polished text-xs font-extrabold text-center flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Postular</span>
          </button>
        </div>
      </div>
    </div>
  );
};
