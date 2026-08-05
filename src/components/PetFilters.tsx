import React, { useState } from 'react';
import { Filter, X, ArrowUpDown, Dog, Cat, Rabbit, Zap, Calendar, Maximize2, Users, SlidersHorizontal, RotateCcw } from 'lucide-react';
import { FilterState, Species, Size, AgeCategory, EnergyLevel, Gender } from '../types';
import { ALL_COMPATIBILITY_OPTIONS } from '../data/mockPets';

interface PetFiltersProps {
  filters: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  filteredCount: number;
  totalCount: number;
}

export const PetFilters: React.FC<PetFiltersProps> = ({
  filters,
  onFilterChange,
  onResetFilters,
  filteredCount,
  totalCount,
}) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Check how many active filters we have
  const activeFiltersCount =
    (filters.species !== 'todos' ? 1 : 0) +
    (filters.size !== 'todos' ? 1 : 0) +
    (filters.ageCategory !== 'todos' ? 1 : 0) +
    (filters.energyLevel !== 'todos' ? 1 : 0) +
    (filters.gender !== 'todos' ? 1 : 0) +
    filters.compatibilities.length +
    (filters.searchQuery ? 1 : 0);

  const toggleCompatibility = (comp: string) => {
    const exists = filters.compatibilities.includes(comp);
    if (exists) {
      onFilterChange({
        compatibilities: filters.compatibilities.filter((c) => c !== comp),
      });
    } else {
      onFilterChange({
        compatibilities: [...filters.compatibilities, comp],
      });
    }
  };

  return (
    <div className="bg-[#FAF9F6] border-b border-[#E2E8F0] py-4 sticky top-20 z-30 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Filter Bar Header & Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          
          {/* Left: Counter & Active Filters Summary */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-lg text-[#293241]">
                Catálogo de Rescatados
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#3D5A80]/10 text-[#3D5A80] text-xs font-black">
                {filteredCount} de {totalCount}
              </span>
            </div>

            {/* Mobile Filter Trigger Button */}
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="lg:hidden px-3.5 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] font-bold text-xs flex items-center gap-2 shadow-xs"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#E07A5F]" />
              <span>Filtros</span>
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#E07A5F] text-white text-[10px] font-bold flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>

          {/* Right: Sort dropdown & desktop quick reset */}
          <div className="flex items-center gap-3">
            {activeFiltersCount > 0 && (
              <button
                onClick={onResetFilters}
                className="hidden lg:flex items-center gap-1.5 text-xs text-[#E07A5F] font-bold hover:underline"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Restablecer filtros</span>
              </button>
            )}

            <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-[#E2E8F0] shadow-xs">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#5C677D]" />
              <label htmlFor="sort-select" className="text-xs text-[#5C677D] font-medium hidden sm:inline">
                Ordenar por:
              </label>
              <select
                id="sort-select"
                value={filters.sortBy}
                onChange={(e) => onFilterChange({ sortBy: e.target.value as FilterState['sortBy'] })}
                className="text-xs font-bold text-[#293241] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="ingreso_reciente">Ingreso más reciente</option>
                <option value="edad_asc">Edad: Menor a Mayor</option>
                <option value="edad_desc">Edad: Mayor a Menor</option>
                <option value="nombre_asc">Nombre: A-Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Faceted Filters Section */}
        <div className="hidden lg:block mt-4 pt-4 border-t border-[#E2E8F0]/70 space-y-3">
          <div className="grid grid-cols-5 gap-3">
            
            {/* Species */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider flex items-center gap-1">
                <Dog className="w-3 h-3 text-[#E07A5F]" /> Especie
              </label>
              <select
                value={filters.species}
                onChange={(e) => onFilterChange({ species: e.target.value as Species | 'todos' })}
                className="w-full text-xs font-bold p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] focus:ring-2 focus:ring-[#E07A5F] focus:outline-none"
              >
                <option value="todos">Todas las especies</option>
                <option value="perro">Perros 🐕</option>
                <option value="gato">Gatos 🐈</option>
                <option value="otro">Otras Especies 🐇</option>
              </select>
            </div>

            {/* Size */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider flex items-center gap-1">
                <Maximize2 className="w-3 h-3 text-[#3D5A80]" /> Tamaño
              </label>
              <select
                value={filters.size}
                onChange={(e) => onFilterChange({ size: e.target.value as Size | 'todos' })}
                className="w-full text-xs font-bold p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] focus:ring-2 focus:ring-[#E07A5F] focus:outline-none"
              >
                <option value="todos">Todos los tamaños</option>
                <option value="pequeño">Pequeño (&lt; 10 kg)</option>
                <option value="mediano">Mediano (10 - 25 kg)</option>
                <option value="grande">Grande (&gt; 25 kg)</option>
              </select>
            </div>

            {/* Age */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider flex items-center gap-1">
                <Calendar className="w-3 h-3 text-purple-600" /> Etapa de Vida
              </label>
              <select
                value={filters.ageCategory}
                onChange={(e) => onFilterChange({ ageCategory: e.target.value as AgeCategory | 'todos' })}
                className="w-full text-xs font-bold p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] focus:ring-2 focus:ring-[#E07A5F] focus:outline-none"
              >
                <option value="todos">Todas las edades</option>
                <option value="cachorro">Cachorro (&lt; 1 año)</option>
                <option value="joven">Joven (1 - 3 años)</option>
                <option value="adulto">Adulto (3 - 7 años)</option>
                <option value="senior">Senior (+7 años)</option>
              </select>
            </div>

            {/* Energy Level */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider flex items-center gap-1">
                <Zap className="w-3 h-3 text-amber-500" /> Nivel de Energía
              </label>
              <select
                value={filters.energyLevel}
                onChange={(e) => onFilterChange({ energyLevel: e.target.value as EnergyLevel | 'todos' })}
                className="w-full text-xs font-bold p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] focus:ring-2 focus:ring-[#E07A5F] focus:outline-none"
              >
                <option value="todos">Cualquier energía</option>
                <option value="bajo">Bajo (Relajado / Sedentario)</option>
                <option value="medio">Medio (Paseos moderados)</option>
                <option value="alto">Alto (Muy activo / Juguetón)</option>
              </select>
            </div>

            {/* Gender */}
            <div className="space-y-1">
              <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider flex items-center gap-1">
                <Users className="w-3 h-3 text-emerald-600" /> Género
              </label>
              <select
                value={filters.gender}
                onChange={(e) => onFilterChange({ gender: e.target.value as Gender | 'todos' })}
                className="w-full text-xs font-bold p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] focus:ring-2 focus:ring-[#E07A5F] focus:outline-none"
              >
                <option value="todos">Ambos géneros</option>
                <option value="macho">Macho</option>
                <option value="hembra">Hembra</option>
              </select>
            </div>
          </div>

          {/* Compatibility Chips Row */}
          <div className="pt-2 flex flex-wrap items-center gap-2">
            <span className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider mr-2">
              Compatibilidad:
            </span>
            {ALL_COMPATIBILITY_OPTIONS.map((comp) => {
              const active = filters.compatibilities.includes(comp);
              return (
                <button
                  key={comp}
                  onClick={() => toggleCompatibility(comp)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#3D5A80] text-white shadow-2xs'
                      : 'bg-white text-[#5C677D] border border-[#E2E8F0] hover:border-[#3D5A80]'
                  }`}
                >
                  {comp}
                </button>
              );
            })}
          </div>
        </div>

        {/* Removable Active Filter Chips Bar */}
        {activeFiltersCount > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 pt-2 border-t border-[#E2E8F0]">
            <span className="text-xs text-[#5C677D] font-bold">Filtros activos:</span>
            
            {filters.searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E07A5F]/15 text-[#E07A5F] text-xs font-extrabold border border-[#E07A5F]/30">
                Búsqueda: "{filters.searchQuery}"
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ searchQuery: '' })}
                />
              </span>
            )}

            {filters.species !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E07A5F]/15 text-[#E07A5F] text-xs font-extrabold border border-[#E07A5F]/30">
                Especie: {filters.species}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ species: 'todos' })}
                />
              </span>
            )}

            {filters.size !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3D5A80]/15 text-[#3D5A80] text-xs font-extrabold border border-[#3D5A80]/30">
                Tamaño: {filters.size}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ size: 'todos' })}
                />
              </span>
            )}

            {filters.ageCategory !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold border border-purple-200">
                Edad: {filters.ageCategory}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ ageCategory: 'todos' })}
                />
              </span>
            )}

            {filters.energyLevel !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold border border-amber-200">
                Energía: {filters.energyLevel}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ energyLevel: 'todos' })}
                />
              </span>
            )}

            {filters.gender !== 'todos' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold border border-emerald-200">
                Género: {filters.gender}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => onFilterChange({ gender: 'todos' })}
                />
              </span>
            )}

            {filters.compatibilities.map((comp) => (
              <span
                key={comp}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEFAE0] text-[#3D5A80] text-xs font-extrabold border border-[#3D5A80]/30"
              >
                {comp}
                <X
                  className="w-3.5 h-3.5 cursor-pointer hover:scale-125 transition-transform"
                  onClick={() => toggleCompatibility(comp)}
                />
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Mobile Touch Filter Drawer */}
      {mobileDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end lg:hidden">
          <div className="w-full max-w-md bg-[#FAF9F6] h-full overflow-y-auto p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200">
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-5 h-5 text-[#E07A5F]" />
                  <h3 className="font-heading font-extrabold text-xl text-[#293241]">Filtros de Búsqueda</h3>
                </div>
                <button
                  onClick={() => setMobileDrawerOpen(false)}
                  className="p-2 rounded-xl bg-slate-200 text-slate-700 hover:bg-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Mobile Specie buttons */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider">Especie</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Todas', val: 'todos' },
                    { label: 'Perros 🐕', val: 'perro' },
                    { label: 'Gatos 🐈', val: 'gato' },
                    { label: 'Otros 🐇', val: 'otro' },
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => onFilterChange({ species: item.val as Species | 'todos' })}
                      className={`min-h-[48px] px-3 py-2.5 rounded-xl text-xs font-bold border ${
                        filters.species === item.val
                          ? 'bg-[#E07A5F] text-white border-[#E07A5F]'
                          : 'bg-white text-[#293241] border-[#E2E8F0]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile Size */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider">Tamaño</label>
                <select
                  value={filters.size}
                  onChange={(e) => onFilterChange({ size: e.target.value as Size | 'todos' })}
                  className="w-full min-h-[48px] font-bold p-3 rounded-xl bg-white border border-[#E2E8F0] text-[#293241]"
                >
                  <option value="todos">Todos los tamaños</option>
                  <option value="pequeño">Pequeño</option>
                  <option value="mediano">Mediano</option>
                  <option value="grande">Grande</option>
                </select>
              </div>

              {/* Mobile Age */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider">Etapa de Vida</label>
                <select
                  value={filters.ageCategory}
                  onChange={(e) => onFilterChange({ ageCategory: e.target.value as AgeCategory | 'todos' })}
                  className="w-full min-h-[48px] font-bold p-3 rounded-xl bg-white border border-[#E2E8F0] text-[#293241]"
                >
                  <option value="todos">Todas las edades</option>
                  <option value="cachorro">Cachorro</option>
                  <option value="joven">Joven</option>
                  <option value="adulto">Adulto</option>
                  <option value="senior">Senior</option>
                </select>
              </div>

              {/* Mobile Energy */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider">Nivel de Energía</label>
                <select
                  value={filters.energyLevel}
                  onChange={(e) => onFilterChange({ energyLevel: e.target.value as EnergyLevel | 'todos' })}
                  className="w-full min-h-[48px] font-bold p-3 rounded-xl bg-white border border-[#E2E8F0] text-[#293241]"
                >
                  <option value="todos">Cualquiera</option>
                  <option value="bajo">Bajo (Calmo)</option>
                  <option value="medio">Medio (Moderado)</option>
                  <option value="alto">Alto (Juguetón)</option>
                </select>
              </div>

              {/* Mobile Compatibilities */}
              <div className="space-y-2">
                <label className="text-xs font-extrabold text-[#5C677D] uppercase tracking-wider">Compatibilidades</label>
                <div className="flex flex-wrap gap-2">
                  {ALL_COMPATIBILITY_OPTIONS.map((comp) => {
                    const active = filters.compatibilities.includes(comp);
                    return (
                      <button
                        key={comp}
                        onClick={() => toggleCompatibility(comp)}
                        className={`min-h-[44px] px-3 py-2 rounded-xl text-xs font-semibold ${
                          active
                            ? 'bg-[#3D5A80] text-white'
                            : 'bg-white text-[#5C677D] border border-[#E2E8F0]'
                        }`}
                      >
                        {comp}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-6 border-t border-[#E2E8F0] space-y-3">
              <button
                onClick={() => setMobileDrawerOpen(false)}
                className="w-full min-h-[48px] rounded-xl bg-[#E07A5F] text-white font-bold text-base shadow-md"
              >
                Ver ({filteredCount}) mascotas
              </button>
              <button
                onClick={onResetFilters}
                className="w-full py-2 text-center text-xs font-bold text-[#5C677D] hover:underline"
              >
                Limpiar todos los filtros
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
