import React, { useState } from 'react';
import { X, Gift, Heart, ShieldCheck, Sparkles, CheckCircle2, CreditCard } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Pet } from '../types';

interface DonationModalProps {
  preselectedPet: Pet | null;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({
  preselectedPet,
  onClose,
}) => {
  const [amount, setAmount] = useState<number>(25000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isRecurring, setIsRecurring] = useState<boolean>(false);
  const [destination, setDestination] = useState<string>('gastos_medicos');
  const [donorName, setDonorName] = useState<string>('');
  const [donorEmail, setDonorEmail] = useState<string>('');
  const [isSuccess, setIsSuccess] = useState<boolean>(false);

  const PRESET_AMOUNTS = [5000, 10000, 25000, 50000];

  const handleSelectPreset = (amt: number) => {
    setAmount(amt);
    setCustomAmount('');
  };

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!finalAmount || finalAmount <= 0) return;

    setIsSuccess(true);
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#E07A5F', '#3D5A80', '#52B788'],
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-lg bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-6">
        
        {/* Top Banner */}
        <div className="p-6 bg-[#E07A5F] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-xs">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-heading font-black text-xl">
                {preselectedPet ? `Apadrinar a ${preselectedPet.name}` : 'Aporte Solidario Huellas Felices'}
              </h2>
              <p className="text-xs text-white/90 font-medium">
                100% destinado a rescate, alimento y atención veterinaria.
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

        {!isSuccess ? (
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            
            {/* Recurring Toggle */}
            <div className="p-1 rounded-2xl bg-[#FEFAE0] border border-[#3D5A80]/15 grid grid-cols-2 text-center text-xs font-bold">
              <button
                type="button"
                onClick={() => setIsRecurring(false)}
                className={`py-2.5 rounded-xl transition-all ${
                  !isRecurring ? 'bg-[#3D5A80] text-white shadow-xs' : 'text-[#5C677D]'
                }`}
              >
                Aporte Único
              </button>
              <button
                type="button"
                onClick={() => setIsRecurring(true)}
                className={`py-2.5 rounded-xl transition-all ${
                  isRecurring ? 'bg-[#3D5A80] text-white shadow-xs' : 'text-[#5C677D]'
                }`}
              >
                Socio Mensual 💖
              </button>
            </div>

            {/* Select Amount Grid */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#293241]">Selecciona el Monto ($ CLP)</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {PRESET_AMOUNTS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => handleSelectPreset(amt)}
                    className={`p-3 rounded-xl font-heading font-black text-sm border transition-all ${
                      amount === amt && !customAmount
                        ? 'bg-[#E07A5F] text-white border-[#E07A5F] shadow-xs'
                        : 'bg-white text-[#293241] border-[#E2E8F0] hover:border-[#E07A5F]'
                    }`}
                  >
                    ${amt.toLocaleString('es-CL')}
                  </button>
                ))}
              </div>

              {/* Custom amount */}
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                placeholder="Otro monto personalizado ($ CLP)..."
                className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium focus:ring-2 focus:ring-[#E07A5F]"
              />
            </div>

            {/* Destination selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-[#293241]">Destino del Aporte</label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium focus:ring-2 focus:ring-[#E07A5F]"
              >
                <option value="gastos_medicos">🩺 Gastos Médicos y Quirúrgicos</option>
                <option value="alimentos">🥗 Alimento y Nutrición Especializada</option>
                <option value="refugio">🏡 Mantenimiento de Refugio e Insumos</option>
                <option value="apadrinamiento">🐾 Apadrinamiento Directo de Rescatados</option>
              </select>
            </div>

            {/* Donor info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-[#293241]">Tu Nombre</label>
                <input
                  type="text"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="Camila Silva"
                  required
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#293241]">Tu Email (para comprobante)</label>
                <input
                  type="email"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  placeholder="camila@ejemplo.cl"
                  required
                  className="w-full p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium"
                />
              </div>
            </div>

            {/* Simulated Impact Calculation */}
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>
                Con tu aporte de <strong>${finalAmount.toLocaleString('es-CL')}</strong> garantizas el alimento de <strong>{Math.max(1, Math.floor(finalAmount / 10000))} animal(es)</strong> por 1 mes.
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-2xl bg-[#E07A5F] hover:bg-[#D0694E] text-white font-black text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CreditCard className="w-5 h-5" />
              <span>Realizar Aporte de ${finalAmount.toLocaleString('es-CL')} {isRecurring ? '/ mes' : ''}</span>
            </button>
          </form>
        ) : (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <h3 className="font-heading font-black text-2xl text-[#293241]">
                ¡Muchísimas Gracias, {donorName}!
              </h3>
              <p className="text-xs text-[#5C677D] font-medium">
                Hemos procesado tu aporte de <strong className="text-[#E07A5F]">${finalAmount.toLocaleString('es-CL')}</strong>. Recibirás el certificado de donación en {donorEmail}.
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#3D5A80] text-white font-bold text-sm shadow-md"
            >
              Volver a Huellas Felices
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
