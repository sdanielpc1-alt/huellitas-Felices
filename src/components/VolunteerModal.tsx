import React, { useState } from 'react';
import { X, Users, HeartHandshake, CheckCircle2, Sparkles, Home, Car, Calendar, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface VolunteerModalProps {
  onClose: () => void;
}

export const VolunteerModal: React.FC<VolunteerModalProps> = ({ onClose }) => {
  const [role, setRole] = useState<'hogar_paso' | 'transporte' | 'eventos' | 'refugio'>('hogar_paso');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#3D5A80', '#E07A5F', '#52B788'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="p-6 bg-[#3D5A80] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-xs">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-heading font-black text-xl">
                Red de Voluntariado & Hogares de Paso
              </h2>
              <p className="text-xs text-white/90 font-medium">
                Tu tiempo y espacio salvan vidas directamente.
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

        {!submitted ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Role Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#293241]">Modalidad de Voluntariado *</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'hogar_paso', label: '🏡 Hogar de Paso', desc: 'Acoge temporalmente a un rescatado' },
                  { id: 'transporte', label: '🚗 Transporte', desc: 'Traslado a veterinarias o refugio' },
                  { id: 'eventos', label: '🎉 Eventos & Difusión', desc: 'Ayuda en jornadas de adopción' },
                  { id: 'refugio', label: '🐾 Cuidado en Refugio', desc: 'Paseos, limpieza y socialización' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setRole(item.id as any)}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      role === item.id
                        ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                        : 'bg-white text-[#293241] border-[#E2E8F0] hover:border-[#E07A5F]'
                    }`}
                  >
                    <div className="font-heading font-bold text-xs">{item.label}</div>
                    <div className={`text-[10px] mt-0.5 ${role === item.id ? 'text-white/90' : 'text-[#5C677D]'}`}>
                      {item.desc}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Inputs */}
            <div className="space-y-3">
              <div>
                <label className="text-xs font-bold text-[#293241]">Nombre Completo *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Diego Alarcón"
                  required
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-[#293241]">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="diego@ejemplo.cl"
                    required
                    className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#293241]">Teléfono / WhatsApp *</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+56 9 8765 4321"
                    required
                    className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#293241]">Comuna / Ciudad *</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ñuñoa, Santiago"
                  required
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#293241]">Experiencia o disponibilidad de tiempo</label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Cuéntanos brevemente sobre tus horarios disponibles y experiencia previa con animales..."
                  rows={3}
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#3D5A80] hover:bg-[#2B4263] text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <HeartHandshake className="w-5 h-5 text-[#E07A5F]" />
              <span>Unirme como Voluntario / Hogar de Paso</span>
            </button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-black text-2xl text-[#293241]">
                ¡Bienvenido a la red, {name}!
              </h3>
              <p className="text-xs text-[#5C677D] font-medium">
                Hemos recibido tu inscripción para la modalidad de <strong>{role.replace('_', ' ')}</strong>. El coordinador de voluntariado te escribirá a {email} dentro de las próximas 24 horas.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#E07A5F] text-white font-bold text-sm shadow-md"
            >
              Cerrar y Continuar
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
