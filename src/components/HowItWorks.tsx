import React from 'react';
import { Search, FileText, HeartHandshake, Home, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: Search,
      title: 'Explora y Conecta',
      description: 'Navega en nuestro catálogo interactivo. Filtra por especie, tamaño, energía y grado de compatibilidad con tu entorno.',
      color: 'bg-[#E07A5F]',
    },
    {
      number: '02',
      icon: FileText,
      title: 'Postula en 3 Pasos',
      description: 'Completa el cuestionario de idoneidad. Evaluamos espacio, experiencia y horarios para asegurar una convivencia exitosa.',
      color: 'bg-[#3D5A80]',
    },
    {
      number: '03',
      icon: HeartHandshake,
      title: 'Entrevista y Visita',
      description: 'Coordinamos una videollamada y visita previa de conocimiento. Podrás interactuar con la mascota y resolver todas tus dudas.',
      color: 'bg-purple-600',
    },
    {
      number: '04',
      icon: Home,
      title: '¡Bienvenido a Casa!',
      description: 'Firma el compromiso de adopción responsable. Entregamos carnet sanitario, microchip y kit de adaptación de regalo.',
      color: 'bg-emerald-600',
    },
  ];

  return (
    <section id="how-it-works" className="py-16 bg-[#FEFAE0]/60 border-y border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3D5A80]/10 text-[#3D5A80] text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#E07A5F]" />
            Proceso Transparente & Seguro
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#293241]">
            ¿Cómo funciona la adopción en Huellas Felices?
          </h2>
          <p className="text-sm text-[#5C677D] font-medium leading-relaxed">
            Diseñamos un flujo centrado en la seguridad del animal y la tranquilidad del adoptante, minimizando devoluciones y garantizando matches duraderos.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                className="relative bg-[#FAF9F6] p-6 rounded-3xl border border-[#E2E8F0] shadow-xs hover:shadow-lg transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className={`w-12 h-12 rounded-2xl ${step.color} text-white flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="font-heading font-black text-2xl text-slate-300">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-heading font-black text-xl text-[#293241]">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#5C677D] leading-relaxed font-medium">
                    {step.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E2E8F0] flex items-center gap-1.5 text-[11px] font-bold text-[#3D5A80]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Proceso 100% verificado</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="p-6 sm:p-8 rounded-3xl bg-[#3D5A80] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-[#E07A5F]" />
              <h3 className="font-heading font-black text-xl">Garantía de Acompañamiento Etológico</h3>
            </div>
            <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">
              Durante los primeros 6 meses brindamos asesoría gratuita con entrenadores positivos para asegurar la transición perfecta en tu hogar.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4">
            <div className="text-center px-4 py-2 rounded-2xl bg-white/10 border border-white/20">
              <div className="font-heading font-black text-2xl">98.4%</div>
              <div className="text-[10px] uppercase font-bold text-white/80">Adopciones exitosas</div>
            </div>
            <div className="text-center px-4 py-2 rounded-2xl bg-white/10 border border-white/20">
              <div className="font-heading font-black text-2xl">&lt; 24h</div>
              <div className="text-[10px] uppercase font-bold text-white/80">Tiempo de respuesta</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
