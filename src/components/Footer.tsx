import React from 'react';
import { PawPrint, Heart, Phone, Mail, MapPin, ShieldCheck, Instagram, Facebook, Palette } from 'lucide-react';

interface FooterProps {
  onScrollToCatalog: () => void;
  onOpenDonate: () => void;
  onOpenVolunteer: () => void;
  onOpenDesignSystem: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onScrollToCatalog,
  onOpenDonate,
  onOpenVolunteer,
  onOpenDesignSystem,
}) => {
  return (
    <footer className="bg-[#1D2D44] text-slate-200 pt-16 pb-12 border-t-4 border-[#E07A5F]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#E07A5F] flex items-center justify-center text-white font-bold shadow-md">
                <PawPrint className="w-6 h-6" />
              </div>
              <span className="font-heading font-black text-2xl text-white">
                Huellas<span className="text-[#E07A5F]">Felices</span>
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Plataforma digital dedicada al rescate, rehabilitación y adopción responsable de animales en situación de vulnerabilidad. Conectando vidas con amor y responsabilidad.
            </p>

            <div className="pt-2 flex items-center gap-3 text-slate-300">
              <a href="#social" className="p-2 rounded-xl bg-white/10 hover:bg-[#E07A5F] hover:text-white transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#social" className="p-2 rounded-xl bg-white/10 hover:bg-[#E07A5F] hover:text-white transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs font-semibold text-slate-300">
              <li>
                <button onClick={onScrollToCatalog} className="hover:text-[#E07A5F] transition-colors">
                  Catálogo de Mascotas
                </button>
              </li>
              <li>
                <button onClick={onOpenDonate} className="hover:text-[#E07A5F] transition-colors">
                  Donaciones & Apadrinamiento
                </button>
              </li>
              <li>
                <button onClick={onOpenVolunteer} className="hover:text-[#E07A5F] transition-colors">
                  Red de Voluntarios & Hogares de Paso
                </button>
              </li>
              <li>
                <button onClick={onOpenDesignSystem} className="hover:text-[#E07A5F] transition-colors flex items-center gap-1.5 text-amber-300">
                  <Palette className="w-3.5 h-3.5" /> Design System (Figma Spec)
                </button>
              </li>
            </ul>
          </div>

          {/* Emergency & Rescues */}
          <div className="space-y-3">
            <h4 className="font-heading font-black text-sm text-white uppercase tracking-wider">
              Contacto & Refugio
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E07A5F] shrink-0 mt-0.5" />
                <span>Refugio Central: Av. La Montaña 4500, Santiago</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E07A5F] shrink-0" />
                <span>Urgencias / Adopciones: +56 9 8765 4321</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#E07A5F] shrink-0" />
                <span>adopciones@huellasfelices.org</span>
              </li>
            </ul>
          </div>

          {/* Trust Seal */}
          <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Transparencia Garantizada</span>
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Todos los fondos recaudados son auditados mensualmente y destinados 100% a medicina veterinaria, esterilizaciones y alimentación de animales rescatados.
            </p>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-700/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Huellas Felices. Todos los derechos reservados. Adopción Responsable.</p>
          <div className="flex items-center gap-1 text-[#E07A5F] font-bold">
            <span>Hecho con</span>
            <Heart className="w-3.5 h-3.5 fill-current" />
            <span>para el bienestar animal</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
