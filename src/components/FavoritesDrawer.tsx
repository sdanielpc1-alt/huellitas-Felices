import React from 'react';
import { X, Heart, Trash2, Sparkles, PawPrint } from 'lucide-react';
import { Pet } from '../types';

interface FavoritesDrawerProps {
  favoritePets: Pet[];
  onClose: () => void;
  onRemoveFavorite: (petId: string) => void;
  onSelectPet: (pet: Pet) => void;
  onApplyForAdoption: (pet: Pet) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  favoritePets,
  onClose,
  onRemoveFavorite,
  onSelectPet,
  onApplyForAdoption,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      
      <div className="w-full max-w-md bg-[#FAF9F6] h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl">
        <div className="space-y-6">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-rose-100 text-rose-500">
                <Heart className="w-5 h-5 fill-current" />
              </div>
              <div>
                <h3 className="font-heading font-extrabold text-xl text-[#293241]">Mis Mascotas Favoritas</h3>
                <p className="text-xs text-[#5C677D] font-medium">{favoritePets.length} rescatados guardados</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white border border-[#E2E8F0] text-slate-700 hover:bg-slate-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List of Favorite Pets */}
          {favoritePets.length > 0 ? (
            <div className="space-y-4">
              {favoritePets.map((pet) => (
                <div
                  key={pet.id}
                  className="p-3.5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex items-center gap-3 group hover:border-[#E07A5F] transition-all"
                >
                  <img
                    src={pet.images[0]}
                    alt={pet.name}
                    className="w-16 h-16 rounded-xl object-cover cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectPet(pet);
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <h4
                      onClick={() => {
                        onClose();
                        onSelectPet(pet);
                      }}
                      className="font-heading font-black text-base text-[#293241] truncate cursor-pointer hover:text-[#E07A5F]"
                    >
                      {pet.name}
                    </h4>
                    <p className="text-xs text-[#5C677D] font-medium truncate">
                      {pet.breed} • {pet.age}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1.5">
                      <button
                        onClick={() => {
                          onClose();
                          onApplyForAdoption(pet);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#E07A5F] hover:bg-[#D0694E] text-white text-[11px] font-extrabold flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3" />
                        Postular
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => onRemoveFavorite(pet.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    title="Quitar de favoritos"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-4 bg-white rounded-3xl border border-[#E2E8F0] p-6">
              <div className="w-16 h-16 rounded-full bg-[#FEFAE0] text-[#E07A5F] mx-auto flex items-center justify-center">
                <PawPrint className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="font-heading font-extrabold text-base text-[#293241]">Aún no tienes favoritos</h4>
                <p className="text-xs text-[#5C677D] font-medium">
                  Presiona el ícono de corazón en las tarjetas de mascotas para guardarlas aquí y revisarlas más tarde.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-6 border-t border-[#E2E8F0]">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-[#3D5A80] text-white font-bold text-sm"
          >
            Volver al Catálogo
          </button>
        </div>
      </div>
    </div>
  );
};
