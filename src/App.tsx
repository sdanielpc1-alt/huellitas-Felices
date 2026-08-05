import React, { useState, useEffect, useMemo, useRef } from 'react';
import { MOCK_PETS } from './data/mockPets';
import { Pet, FilterState, ApplicationRecord, Species } from './types';
import { Navbar } from './components/Navbar';
import { HeroBanner } from './components/HeroBanner';
import { PetFilters } from './components/PetFilters';
import { PetCard } from './components/PetCard';
import { PetDetailModal } from './components/PetDetailModal';
import { AdoptionFormModal } from './components/AdoptionFormModal';
import { DonationModal } from './components/DonationModal';
import { VolunteerModal } from './components/VolunteerModal';
import { FavoritesDrawer } from './components/FavoritesDrawer';
import { HowItWorks } from './components/HowItWorks';
import { DesignSystemViewer } from './components/DesignSystemViewer';
import { ApplicationsModal } from './components/ApplicationsModal';
import { Footer } from './components/Footer';
import { RotateCcw, PawPrint } from 'lucide-react';

const INITIAL_FILTERS: FilterState = {
  searchQuery: '',
  species: 'todos',
  size: 'todos',
  ageCategory: 'todos',
  energyLevel: 'todos',
  gender: 'todos',
  compatibilities: [],
  sortBy: 'ingreso_reciente',
};

export default function App() {
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  
  // Favorites Persistence
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('hf_favorites');
      return saved ? JSON.parse(saved) : ['pet-1', 'pet-2'];
    } catch (e) {
      return ['pet-1', 'pet-2'];
    }
  });

  // Submitted Applications Persistence
  const [applications, setApplications] = useState<ApplicationRecord[]>(() => {
    try {
      const saved = localStorage.getItem('hf_applications');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Modals & Drawers State
  const [selectedDetailPet, setSelectedDetailPet] = useState<Pet | null>(null);
  const [selectedAdoptionPet, setSelectedAdoptionPet] = useState<Pet | null>(null);
  const [selectedSponsorPet, setSelectedSponsorPet] = useState<Pet | null>(null);
  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);
  const [isDonateOpen, setIsDonateOpen] = useState(false);
  const [isVolunteerOpen, setIsVolunteerOpen] = useState(false);
  const [isDesignSystemOpen, setIsDesignSystemOpen] = useState(false);
  const [isApplicationsOpen, setIsApplicationsOpen] = useState(false);

  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem('hf_favorites', JSON.stringify(favorites));
    } catch (e) {}
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem('hf_applications', JSON.stringify(applications));
    } catch (e) {}
  }, [applications]);

  // Toggle favorite helper
  const handleToggleFavorite = (petId: string) => {
    setFavorites((prev) =>
      prev.includes(petId) ? prev.filter((id) => id !== petId) : [...prev, petId]
    );
  };

  // Filtered & Sorted Pets Logic
  const filteredPets = useMemo(() => {
    return MOCK_PETS.filter((pet) => {
      // Search query
      if (filters.searchQuery.trim()) {
        const query = filters.searchQuery.toLowerCase();
        const matchName = pet.name.toLowerCase().includes(query);
        const matchBreed = pet.breed.toLowerCase().includes(query);
        const matchPersonality = pet.personality.some((p) => p.toLowerCase().includes(query));
        const matchLocation = pet.location.toLowerCase().includes(query);
        if (!matchName && !matchBreed && !matchPersonality && !matchLocation) return false;
      }

      // Species
      if (filters.species !== 'todos' && pet.species !== filters.species) return false;

      // Size
      if (filters.size !== 'todos' && pet.size !== filters.size) return false;

      // Age category
      if (filters.ageCategory !== 'todos' && pet.ageCategory !== filters.ageCategory) return false;

      // Energy level
      if (filters.energyLevel !== 'todos' && pet.energyLevel !== filters.energyLevel) return false;

      // Gender
      if (filters.gender !== 'todos' && pet.gender !== filters.gender) return false;

      // Compatibilities (must match all selected)
      if (filters.compatibilities.length > 0) {
        const hasAllCompatibilities = filters.compatibilities.every((comp) =>
          pet.compatibilities.includes(comp)
        );
        if (!hasAllCompatibilities) return false;
      }

      return true;
    }).sort((a, b) => {
      if (filters.sortBy === 'ingreso_reciente') {
        return new Date(b.rescueDate).getTime() - new Date(a.rescueDate).getTime();
      }
      if (filters.sortBy === 'nombre_asc') {
        return a.name.localeCompare(b.name);
      }
      if (filters.sortBy === 'edad_asc') {
        return a.weightKg - b.weightKg;
      }
      if (filters.sortBy === 'edad_desc') {
        return b.weightKg - a.weightKg;
      }
      return 0;
    });
  }, [filters]);

  const favoritePetsList = useMemo(() => {
    return MOCK_PETS.filter((pet) => favorites.includes(pet.id));
  }, [favorites]);

  const handleUpdateFilters = (updated: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
  };

  const handleScrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleScrollToHowItWorks = () => {
    const el = document.getElementById('how-it-works');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleApplicationSubmitted = (record: ApplicationRecord) => {
    setApplications((prev) => [record, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#FEFAE0] flex flex-col font-sans text-[#293241] antialiased selection:bg-[#E07A5F] selection:text-white">
      
      {/* Navigation Bar */}
      <Navbar
        favoritesCount={favorites.length}
        onOpenFavorites={() => setIsFavoritesOpen(true)}
        onOpenDonate={() => {
          setSelectedSponsorPet(null);
          setIsDonateOpen(true);
        }}
        onOpenVolunteer={() => setIsVolunteerOpen(true)}
        onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
        onOpenApplications={() => setIsApplicationsOpen(true)}
        applicationsCount={applications.length}
        onScrollToCatalog={handleScrollToCatalog}
        onScrollToHowItWorks={handleScrollToHowItWorks}
      />

      {/* Main Content Flow */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <HeroBanner
          searchQuery={filters.searchQuery}
          onSearchChange={(query) => handleUpdateFilters({ searchQuery: query })}
          selectedSpecies={filters.species}
          onSpeciesSelect={(species) => handleUpdateFilters({ species })}
          totalPetsCount={MOCK_PETS.length}
        />

        {/* Catalog & Faceted Filtering Section */}
        <div ref={catalogRef} className="scroll-mt-20">
          <PetFilters
            filters={filters}
            onFilterChange={handleUpdateFilters}
            onResetFilters={handleResetFilters}
            filteredCount={filteredPets.length}
            totalCount={MOCK_PETS.length}
          />

          {/* Interactive Pet Grid */}
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            {filteredPets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                {filteredPets.map((pet) => (
                  <PetCard
                    key={pet.id}
                    pet={pet}
                    isFavorite={favorites.includes(pet.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onSelectPet={(p) => setSelectedDetailPet(p)}
                    onApplyForAdoption={(p) => setSelectedAdoptionPet(p)}
                  />
                ))}
              </div>
            ) : (
              /* State "Sin Resultados" */
              <div className="py-16 px-6 text-center bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xs max-w-lg mx-auto space-y-5">
                <div className="w-20 h-20 rounded-full bg-[#FEFAE0] text-[#E07A5F] mx-auto flex items-center justify-center shadow-xs">
                  <PawPrint className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-2xl text-[#293241]">
                    No encontramos coincidencias
                  </h3>
                  <p className="text-xs text-[#5C677D] font-medium leading-relaxed">
                    No hay rescatados que coincidan exactamente con la combinación de filtros seleccionada. Prueba ampliando los criterios o limpiando la búsqueda.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-3 rounded-2xl bg-[#E07A5F] hover:bg-[#D0694E] text-white font-extrabold text-xs shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Restablecer Filtros y Ver Todas ({MOCK_PETS.length})</span>
                </button>
              </div>
            )}
          </section>
        </div>

        {/* How It Works Section */}
        <HowItWorks />
      </main>

      {/* Footer */}
      <Footer
        onScrollToCatalog={handleScrollToCatalog}
        onOpenDonate={() => {
          setSelectedSponsorPet(null);
          setIsDonateOpen(true);
        }}
        onOpenVolunteer={() => setIsVolunteerOpen(true)}
        onOpenDesignSystem={() => setIsDesignSystemOpen(true)}
      />

      {/* --- MODALS & DRAWERS --- */}

      {/* Detailed Pet Profile Modal */}
      {selectedDetailPet && (
        <PetDetailModal
          pet={selectedDetailPet}
          onClose={() => setSelectedDetailPet(null)}
          isFavorite={favorites.includes(selectedDetailPet.id)}
          onToggleFavorite={handleToggleFavorite}
          onApplyForAdoption={(p) => setSelectedAdoptionPet(p)}
          onSponsorPet={(p) => {
            setSelectedSponsorPet(p);
            setIsDonateOpen(true);
          }}
        />
      )}

      {/* Multi-Step Adoption Application Form Modal */}
      {selectedAdoptionPet && (
        <AdoptionFormModal
          pet={selectedAdoptionPet}
          onClose={() => setSelectedAdoptionPet(null)}
          onSubmitSuccess={handleApplicationSubmitted}
        />
      )}

      {/* Donation & Sponsorship Modal */}
      {isDonateOpen && (
        <DonationModal
          preselectedPet={selectedSponsorPet}
          onClose={() => {
            setIsDonateOpen(false);
            setSelectedSponsorPet(null);
          }}
        />
      )}

      {/* Volunteer Registration Modal */}
      {isVolunteerOpen && (
        <VolunteerModal onClose={() => setIsVolunteerOpen(false)} />
      )}

      {/* Saved Favorites Drawer */}
      {isFavoritesOpen && (
        <FavoritesDrawer
          favoritePets={favoritePetsList}
          onClose={() => setIsFavoritesOpen(false)}
          onRemoveFavorite={handleToggleFavorite}
          onSelectPet={(p) => setSelectedDetailPet(p)}
          onApplyForAdoption={(p) => setSelectedAdoptionPet(p)}
        />
      )}

      {/* Figma Design System Specification Viewer */}
      {isDesignSystemOpen && (
        <DesignSystemViewer onClose={() => setIsDesignSystemOpen(false)} />
      )}

      {/* Submitted Applications List Modal */}
      {isApplicationsOpen && (
        <ApplicationsModal
          applications={applications}
          onClose={() => setIsApplicationsOpen(false)}
        />
      )}
    </div>
  );
}
