import React, { useState } from 'react';
import { PawPrint, Heart, Gift, Users, Palette, Menu, X, CheckCircle2, FileText } from 'lucide-react';

interface NavbarProps {
  favoritesCount: number;
  onOpenFavorites: () => void;
  onOpenDonate: () => void;
  onOpenVolunteer: () => void;
  onOpenDesignSystem: () => void;
  onOpenApplications: () => void;
  applicationsCount: number;
  onScrollToCatalog: () => void;
  onScrollToHowItWorks: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  favoritesCount,
  onOpenFavorites,
  onOpenDonate,
  onOpenVolunteer,
  onOpenDesignSystem,
  onOpenApplications,
  applicationsCount,
  onScrollToCatalog,
  onScrollToHowItWorks,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={onScrollToCatalog}>
            <div className="w-12 h-12 rounded-2xl bg-[#E07A5F] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
              <PawPrint className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-heading font-extrabold text-2xl tracking-tight text-[#293241]">
                  Huellas<span className="text-[#E07A5F]">Felices</span>
                </span>
              </div>
              <p className="text-xs text-[#5C677D] font-medium hidden sm:block">
                Adopción responsable y bienestar animal
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-[#293241]">
            <button
              onClick={onScrollToCatalog}
              className="hover:text-[#E07A5F] transition-colors py-2 px-1 border-b-2 border-transparent hover:border-[#E07A5F]"
            >
              Catálogo de Mascotas
            </button>
            <button
              onClick={onScrollToHowItWorks}
              className="hover:text-[#E07A5F] transition-colors py-2 px-1 border-b-2 border-transparent hover:border-[#E07A5F]"
            >
              Cómo Adoptar
            </button>
            <button
              onClick={onOpenVolunteer}
              className="hover:text-[#3D5A80] transition-colors py-2 px-1 flex items-center gap-1.5"
            >
              <Users className="w-4 h-4 text-[#3D5A80]" />
              Voluntariado
            </button>
            <button
              onClick={onOpenDesignSystem}
              className="px-3 py-1.5 rounded-full bg-[#FEFAE0] text-[#3D5A80] border border-[#3D5A80]/20 hover:border-[#3D5A80] transition-all flex items-center gap-1.5 text-xs font-bold"
              title="Ver Design System y Tokens Figma"
            >
              <Palette className="w-3.5 h-3.5 text-[#E07A5F]" />
              Design System (Figma)
            </button>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Applications counter button */}
            {applicationsCount > 0 && (
              <button
                onClick={onOpenApplications}
                className="relative p-2.5 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 transition-colors flex items-center gap-1.5 text-xs font-semibold"
                title="Mis postulaciones"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Postulaciones</span>
                <span className="w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center">
                  {applicationsCount}
                </span>
              </button>
            )}

            {/* Favorites Button */}
            <button
              onClick={onOpenFavorites}
              className="relative p-2.5 rounded-xl bg-[#FEFAE0] text-[#293241] hover:bg-[#F3E8FF] hover:text-[#6C5CE7] transition-colors border border-[#E2E8F0]"
              aria-label="Ver favoritos"
            >
              <Heart className={`w-5 h-5 ${favoritesCount > 0 ? 'fill-[#E07A5F] text-[#E07A5F]' : ''}`} />
              {favoritesCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#E07A5F] text-white text-xs font-bold flex items-center justify-center shadow-xs">
                  {favoritesCount}
                </span>
              )}
            </button>

            {/* Primary CTA - Donar */}
            <button
              onClick={onOpenDonate}
              className="px-5 py-2.5 rounded-2xl btn-primary-polished text-sm flex items-center gap-2 cursor-pointer"
            >
              <Gift className="w-4 h-4" />
              <span>Donar</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl bg-[#FAF9F6] border border-[#E2E8F0] text-[#293241]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-[#FAF9F6] px-4 pt-4 pb-6 space-y-3 shadow-lg">
          <button
            onClick={() => {
              onScrollToCatalog();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#FEFAE0] font-semibold text-[#293241] flex items-center gap-3"
          >
            <PawPrint className="w-5 h-5 text-[#E07A5F]" />
            Catálogo de Mascotas
          </button>
          <button
            onClick={() => {
              onScrollToHowItWorks();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#FEFAE0] font-semibold text-[#293241] flex items-center gap-3"
          >
            <CheckCircle2 className="w-5 h-5 text-[#3D5A80]" />
            Cómo Adoptar
          </button>
          <button
            onClick={() => {
              onOpenVolunteer();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-3 px-4 rounded-xl hover:bg-[#FEFAE0] font-semibold text-[#293241] flex items-center gap-3"
          >
            <Users className="w-5 h-5 text-[#3D5A80]" />
            Programa de Voluntariado
          </button>
          <button
            onClick={() => {
              onOpenDesignSystem();
              setMobileMenuOpen(false);
            }}
            className="w-full text-left py-3 px-4 rounded-xl bg-[#FEFAE0] font-semibold text-[#3D5A80] flex items-center gap-3 border border-[#3D5A80]/20"
          >
            <Palette className="w-5 h-5 text-[#E07A5F]" />
            Ver Design System (Tokens Figma)
          </button>
        </div>
      )}
    </header>
  );
};
