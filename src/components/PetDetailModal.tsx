import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Share2, ShieldCheck, MapPin, Calendar, Activity, CheckCircle2, Sparkles, Gift, Eye, Award } from 'lucide-react';
import { Pet } from '../types';

interface PetDetailModalProps {
  pet: Pet | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (petId: string) => void;
  onApplyForAdoption: (pet: Pet) => void;
  onSponsorPet: (pet: Pet) => void;
}

export const PetDetailModal: React.FC<PetDetailModalProps> = ({
  pet,
  onClose,
  isFavorite,
  onToggleFavorite,
  onApplyForAdoption,
  onSponsorPet,
}) => {
  if (!pet) return null;

  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % pet.images.length);
  };

  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + pet.images.length) % pet.images.length);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      
      {/* Container Frame */}
      <div className="relative w-full max-w-4xl bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col md:flex-row">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/90 hover:bg-white text-slate-700 shadow-md transition-all cursor-pointer"
          aria-label="Cerrar modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Carousel & Image Gallery */}
        <div className="md:w-1/2 relative bg-slate-900 flex flex-col justify-between overflow-hidden min-h-[320px] md:min-h-[500px]">
          
          {/* Main Display Image */}
          <div className="relative flex-1 w-full h-full flex items-center justify-center bg-black">
            <img
              src={pet.images[currentImageIndex]}
              alt={`${pet.name} imagen ${currentImageIndex + 1}`}
              className="w-full h-full object-cover"
            />

            {/* Carousel Arrow Controls */}
            {pet.images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-xs transition-all cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            {/* Species Badge Overlay */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-white/90 text-[#293241] backdrop-blur-xs shadow-xs capitalize">
                {pet.species} • {pet.breed}
              </span>
            </div>
          </div>

          {/* Thumbnails Row */}
          {pet.images.length > 1 && (
            <div className="p-3 bg-black/60 backdrop-blur-xs flex items-center justify-center gap-2 z-10">
              {pet.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                    currentImageIndex === idx ? 'border-[#E07A5F] scale-105' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Pet Details & Application Panel */}
        <div className="md:w-1/2 p-6 sm:p-8 overflow-y-auto space-y-6 flex flex-col justify-between bg-[#FAF9F6]">
          <div className="space-y-6">
            
            {/* Header Title & Favorite/Share Buttons */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#293241]">
                    {pet.name}
                  </h2>
                  <span className="text-sm font-bold px-3 py-1 rounded-full bg-[#FEFAE0] text-[#3D5A80] border border-[#3D5A80]/20">
                    {pet.gender === 'macho' ? '♂ Macho' : '♀ Hembra'}
                  </span>
                </div>
                <p className="text-sm text-[#5C677D] font-medium mt-1 flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-[#E07A5F]" />
                  {pet.location}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => onToggleFavorite(pet.id)}
                  className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
                    isFavorite
                      ? 'bg-rose-50 border-rose-200 text-rose-500'
                      : 'bg-white border-[#E2E8F0] text-slate-600 hover:text-rose-500'
                  }`}
                  title="Guardar en favoritos"
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-current' : ''}`} />
                </button>

                <button
                  onClick={handleShare}
                  className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-slate-600 hover:text-[#3D5A80] transition-all cursor-pointer relative"
                  title="Compartir ficha"
                >
                  <Share2 className="w-5 h-5" />
                  {copiedLink && (
                    <span className="absolute -bottom-8 right-0 bg-slate-800 text-white text-[10px] py-1 px-2 rounded-md whitespace-nowrap z-30">
                      ¡Enlace copiado!
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Social Proof Notice */}
            <div className="p-3 rounded-2xl bg-[#FEFAE0] border border-[#3D5A80]/15 flex items-center gap-2 text-xs text-[#3D5A80] font-semibold">
              <Eye className="w-4 h-4 text-[#E07A5F] shrink-0" />
              <span>4 familias han explorado la ficha de {pet.name} esta semana.</span>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 p-3.5 rounded-2xl bg-white border border-[#E2E8F0] text-center">
              <div>
                <span className="text-[11px] font-extrabold text-[#5C677D] uppercase">Edad</span>
                <p className="font-heading font-black text-sm text-[#293241] mt-0.5">{pet.age}</p>
              </div>
              <div className="border-x border-[#E2E8F0]">
                <span className="text-[11px] font-extrabold text-[#5C677D] uppercase">Tamaño</span>
                <p className="font-heading font-black text-sm text-[#293241] capitalize mt-0.5">{pet.size} ({pet.weightKg} kg)</p>
              </div>
              <div>
                <span className="text-[11px] font-extrabold text-[#5C677D] uppercase">Energía</span>
                <p className="font-heading font-black text-sm text-[#293241] capitalize mt-0.5">{pet.energyLevel}</p>
              </div>
            </div>

            {/* Story & Personality */}
            <div className="space-y-3">
              <h3 className="font-heading font-extrabold text-base text-[#293241]">Historia de Rescate</h3>
              <p className="text-xs sm:text-sm text-[#5C677D] leading-relaxed bg-white p-4 rounded-2xl border border-[#E2E8F0]">
                {pet.story}
              </p>
            </div>

            {/* Personality Traits */}
            <div className="space-y-2">
              <h3 className="font-heading font-extrabold text-xs text-[#5C677D] uppercase tracking-wider">
                Personalidad
              </h3>
              <div className="flex flex-wrap gap-2">
                {pet.personality.map((trait, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FEFAE0] text-[#3D5A80] border border-[#3D5A80]/20"
                  >
                    ✨ {trait}
                  </span>
                ))}
              </div>
            </div>

            {/* Medical History */}
            <div className="space-y-2.5">
              <h3 className="font-heading font-extrabold text-xs text-[#5C677D] uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#3D5A80]" />
                Historial Médico Certificado
              </h3>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 ${pet.medicalHistory.vaccinated ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className="font-semibold text-[#293241]">Vacunas al día</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 ${pet.medicalHistory.spayedOrNeutered ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className="font-semibold text-[#293241]">Esterilizado / Castrado</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 ${pet.medicalHistory.microchipped ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className="font-semibold text-[#293241]">Microchip registrado</span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-2">
                  <CheckCircle2 className={`w-4 h-4 ${pet.medicalHistory.dewormed ? 'text-emerald-600' : 'text-slate-300'}`} />
                  <span className="font-semibold text-[#293241]">Desparasitado interno/ext</span>
                </div>
              </div>

              {pet.medicalHistory.specialCare && (
                <p className="text-xs text-amber-800 bg-amber-50 p-3 rounded-xl border border-amber-200 font-medium">
                  📌 <strong>Nota Veterinaria:</strong> {pet.medicalHistory.specialCare}
                </p>
              )}
            </div>

            {/* Compatibility Badges */}
            <div className="space-y-2">
              <h3 className="font-heading font-extrabold text-xs text-[#5C677D] uppercase tracking-wider">
                Hogar Ideal & Compatibilidad
              </h3>
              <div className="flex flex-wrap gap-2">
                {pet.compatibilities.map((comp, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full text-xs font-bold bg-white text-[#5C677D] border border-[#E2E8F0] shadow-2xs flex items-center gap-1.5"
                  >
                    <Award className="w-3.5 h-3.5 text-[#E07A5F]" />
                    {comp}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Action CTAs Bottom Fixed Panel */}
          <div className="pt-6 mt-6 border-t border-[#E2E8F0] space-y-3">
            <button
              onClick={() => {
                onClose();
                onApplyForAdoption(pet);
              }}
              className="w-full py-4 px-6 rounded-2xl bg-[#E07A5F] hover:bg-[#D0694E] text-white font-black text-base shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>Postular para Adopción de {pet.name}</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  onClose();
                  onSponsorPet(pet);
                }}
                className="py-2.5 px-3 rounded-xl bg-white hover:bg-[#FEFAE0] border border-[#E2E8F0] text-[#3D5A80] text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Gift className="w-4 h-4 text-[#E07A5F]" />
                <span>Apadrinar este rescate</span>
              </button>

              <button
                onClick={() => onToggleFavorite(pet.id)}
                className="py-2.5 px-3 rounded-xl bg-white hover:bg-rose-50 border border-[#E2E8F0] text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{isFavorite ? 'Guardado' : 'Guardar a Favoritos'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
