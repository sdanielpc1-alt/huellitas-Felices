import React, { useState } from 'react';
import { X, CheckCircle2, ChevronRight, ChevronLeft, ShieldCheck, Heart, User, Home, FileCheck, Sparkles, Loader2, Copy } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Pet, AdoptionFormData, ApplicationRecord } from '../types';

interface AdoptionFormModalProps {
  pet: Pet | null;
  onClose: () => void;
  onSubmitSuccess: (record: ApplicationRecord) => void;
}

const INITIAL_FORM_DATA: AdoptionFormData = {
  fullName: '',
  email: '',
  phone: '',
  dni: '',
  city: '',
  address: '',
  housingType: '',
  outdoorSpace: '',
  homeOwnership: '',
  hasLandlordPermission: true,
  previousPetExperience: '',
  currentPetsDetails: '',
  hoursAloneDaily: 4,
  familyAgreement: false,
  followUpVisitConsent: false,
  acceptTerms: false,
};

export const AdoptionFormModal: React.FC<AdoptionFormModalProps> = ({
  pet,
  onClose,
  onSubmitSuccess,
}) => {
  if (!pet) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 'success'>(1);
  const [formData, setFormData] = useState<AdoptionFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<ApplicationRecord | null>(null);

  const updateField = (field: keyof AdoptionFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error for field on change
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  // Validation logic per step
  const validateStep1 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Este campo es necesario para procesar tu postulación.';
    if (!formData.email.trim() || !formData.email.includes('@')) newErrors.email = 'Ingresa un correo electrónico válido.';
    if (!formData.phone.trim() || formData.phone.length < 8) newErrors.phone = 'Ingresa un teléfono de contacto válido.';
    if (!formData.dni.trim()) newErrors.dni = 'Ingresa tu documento de identidad / DNI.';
    if (!formData.city.trim()) newErrors.city = 'Ingresa tu ciudad o comuna.';
    if (!formData.address.trim()) newErrors.address = 'Ingresa tu dirección particular.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.housingType) newErrors.housingType = 'Selecciona tu tipo de vivienda.';
    if (!formData.outdoorSpace) newErrors.outdoorSpace = 'Indica las características de tu espacio exterior.';
    if (!formData.homeOwnership) newErrors.homeOwnership = 'Selecciona la propiedad de la vivienda.';
    if (!formData.previousPetExperience) newErrors.previousPetExperience = 'Selecciona tu nivel de experiencia previa.';
    if (!formData.familyAgreement) newErrors.familyAgreement = 'Debes confirmar la conformidad de todos los integrantes del hogar.';
    if (!formData.followUpVisitConsent) newErrors.followUpVisitConsent = 'Es requisito aceptar la visita de seguimiento post-adopción.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateStep3 = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.acceptTerms) newErrors.acceptTerms = 'Debes aceptar los términos y condiciones de adopción responsable.';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handlePrev = () => {
    if (step === 2) setStep(1);
    if (step === 3) setStep(2);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;

    setIsSubmitting(true);

    // Simulate realistic loading & processing
    setTimeout(() => {
      setIsSubmitting(false);

      const record: ApplicationRecord = {
        id: `HF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
        petId: pet.id,
        petName: pet.name,
        petImage: pet.images[0],
        petSpecies: pet.species,
        applicantName: formData.fullName,
        applicantEmail: formData.email,
        submittedAt: new Date().toLocaleDateString('es-ES', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        }),
        status: 'en_revision',
      };

      setSubmittedRecord(record);
      onSubmitSuccess(record);
      setStep('success');

      // Trigger celebration confetti
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#E07A5F', '#3D5A80', '#FEFAE0', '#52B788'],
      });
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-2xl bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-6">
        
        {/* Modal Top Header */}
        <div className="p-6 bg-[#FEFAE0] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={pet.images[0]}
              alt={pet.name}
              className="w-12 h-12 rounded-xl object-cover border-2 border-[#E07A5F]"
            />
            <div>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#3D5A80]">
                Postulación de Adopción
              </span>
              <h2 className="font-heading font-black text-xl text-[#293241]">
                Adoptar a {pet.name}
              </h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white text-slate-600 hover:text-slate-900 border border-[#E2E8F0]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Stepper Bar (Only shown during form steps 1-3) */}
        {step !== 'success' && (
          <div className="px-6 py-4 bg-white border-b border-[#E2E8F0]">
            <div className="flex items-center justify-between max-w-md mx-auto relative">
              
              {/* Connector line */}
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-[#E2E8F0] -translate-y-1/2 z-0" />
              <div
                className="absolute top-1/2 left-0 h-1 bg-[#E07A5F] -translate-y-1/2 z-0 transition-all duration-300"
                style={{ width: step === 1 ? '0%' : step === 2 ? '50%' : '100%' }}
              />

              {/* Step 1 Indicator */}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    step >= 1 ? 'bg-[#E07A5F] text-white shadow-md' : 'bg-white text-slate-400 border border-slate-300'
                  }`}
                >
                  <User className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#293241]">1. Datos</span>
              </div>

              {/* Step 2 Indicator */}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    step >= 2 ? 'bg-[#E07A5F] text-white shadow-md' : 'bg-white text-slate-400 border border-slate-300'
                  }`}
                >
                  <Home className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#293241]">2. Idoneidad</span>
              </div>

              {/* Step 3 Indicator */}
              <div className="relative z-10 flex flex-col items-center gap-1">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                    step === 3 ? 'bg-[#E07A5F] text-white shadow-md' : 'bg-white text-slate-400 border border-slate-300'
                  }`}
                >
                  <FileCheck className="w-4 h-4" />
                </div>
                <span className="text-[11px] font-bold text-[#293241]">3. Resumen</span>
              </div>
            </div>
          </div>
        )}

        {/* Modal Form Content */}
        <div className="p-6 sm:p-8 max-h-[70vh] overflow-y-auto">
          
          {/* STEP 1: DATOS PERSONALES */}
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-[#293241]">Paso 1: Datos de Contacto del Postulante</h3>
                <p className="text-xs text-[#5C677D] mt-0.5">Información básica para comunicarnos durante el proceso de validación.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-[#293241]">Nombre Completo *</label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => updateField('fullName', e.target.value)}
                      placeholder="Ej. Valentina Morales Rojas"
                      className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                        errors.fullName ? 'border-rose-400 focus:ring-rose-400' : formData.fullName.trim() ? 'border-emerald-500 focus:ring-emerald-500' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                      }`}
                    />
                    {formData.fullName.trim() && !errors.fullName && (
                      <CheckCircle2 className="absolute right-3 top-3.5 w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                  {errors.fullName && <p className="text-xs text-rose-600 font-semibold">{errors.fullName}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#293241]">Correo Electrónico *</label>
                  <div className="relative">
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="valentina@ejemplo.cl"
                      className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                        errors.email ? 'border-rose-400 focus:ring-rose-400' : formData.email.includes('@') ? 'border-emerald-500 focus:ring-emerald-500' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                      }`}
                    />
                    {formData.email.includes('@') && !errors.email && (
                      <CheckCircle2 className="absolute right-3 top-3.5 w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                  {errors.email && <p className="text-xs text-rose-600 font-semibold">{errors.email}</p>}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#293241]">Teléfono de Contacto *</label>
                  <div className="relative">
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+56 9 9123 4567"
                      className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                        errors.phone ? 'border-rose-400 focus:ring-rose-400' : formData.phone.length >= 8 ? 'border-emerald-500 focus:ring-emerald-500' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                      }`}
                    />
                    {formData.phone.length >= 8 && !errors.phone && (
                      <CheckCircle2 className="absolute right-3 top-3.5 w-4 h-4 text-emerald-500" />
                    )}
                  </div>
                  {errors.phone && <p className="text-xs text-rose-600 font-semibold">{errors.phone}</p>}
                </div>

                {/* DNI / ID */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#293241]">RUT / DNI *</label>
                  <input
                    type="text"
                    value={formData.dni}
                    onChange={(e) => updateField('dni', e.target.value)}
                    placeholder="18.765.432-K"
                    className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                      errors.dni ? 'border-rose-400' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                    }`}
                  />
                  {errors.dni && <p className="text-xs text-rose-600 font-semibold">{errors.dni}</p>}
                </div>

                {/* City */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-[#293241]">Ciudad / Comuna *</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => updateField('city', e.target.value)}
                    placeholder="Ej. Providencia, Santiago"
                    className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                      errors.city ? 'border-rose-400' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                    }`}
                  />
                  {errors.city && <p className="text-xs text-rose-600 font-semibold">{errors.city}</p>}
                </div>

                {/* Address */}
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-xs font-bold text-[#293241]">Dirección de Residencia *</label>
                  <input
                    type="text"
                    value={formData.address}
                    onChange={(e) => updateField('address', e.target.value)}
                    placeholder="Av. Los Leones 1234, Depto 402"
                    className={`w-full min-h-[48px] p-3 rounded-xl border bg-white text-sm font-medium focus:outline-none focus:ring-2 ${
                      errors.address ? 'border-rose-400' : 'border-[#E2E8F0] focus:ring-[#E07A5F]'
                    }`}
                  />
                  {errors.address && <p className="text-xs text-rose-600 font-semibold">{errors.address}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: CUESTIONARIO DE IDONEIDAD */}
          {step === 2 && (
            <div className="space-y-5 animate-in fade-in">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-[#293241]">Paso 2: Evaluación del Entorno del Hogar</h3>
                <p className="text-xs text-[#5C677D] mt-0.5">Queremos asegurar que {pet.name} se adapte armónicamente a tu estilo de vida.</p>
              </div>

              <div className="space-y-4">
                {/* Tipo de vivienda */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#293241]">Tipo de Vivienda *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'casa', label: '🏡 Casa' },
                      { id: 'departamento', label: '🏢 Departamento' },
                      { id: 'finca', label: '🌿 Finca / Campo' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => updateField('housingType', item.id)}
                        className={`min-h-[48px] p-3 rounded-xl text-xs font-bold border transition-all ${
                          formData.housingType === item.id
                            ? 'bg-[#3D5A80] text-white border-[#3D5A80]'
                            : 'bg-white text-[#293241] border-[#E2E8F0] hover:border-[#3D5A80]'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  {errors.housingType && <p className="text-xs text-rose-600 font-semibold">{errors.housingType}</p>}
                </div>

                {/* Espacio Exterior */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#293241]">Espacio Exterior / Seguridad *</label>
                  <select
                    value={formData.outdoorSpace}
                    onChange={(e) => updateField('outdoorSpace', e.target.value)}
                    className="w-full min-h-[48px] p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium focus:ring-2 focus:ring-[#E07A5F]"
                  >
                    <option value="">Selecciona una opción...</option>
                    <option value="jardin_cerrado">Jardín o patio con cerco seguro completo</option>
                    <option value="jardin_abierto">Patio sin cerco / Abierto</option>
                    <option value="balcon_protegido">Balcón con malla de seguridad anticaídas</option>
                    <option value="sin_espacio">Sin espacio exterior (sólo paseos exteriores)</option>
                  </select>
                  {errors.outdoorSpace && <p className="text-xs text-rose-600 font-semibold">{errors.outdoorSpace}</p>}
                </div>

                {/* Propiedad de Vivienda */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#293241]">Tenencia de la Vivienda *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => updateField('homeOwnership', 'propia')}
                      className={`min-h-[44px] p-2.5 rounded-xl text-xs font-bold border ${
                        formData.homeOwnership === 'propia' ? 'bg-[#E07A5F] text-white' : 'bg-white text-[#293241] border-[#E2E8F0]'
                      }`}
                    >
                      Propia
                    </button>
                    <button
                      type="button"
                      onClick={() => updateField('homeOwnership', 'alquilada')}
                      className={`min-h-[44px] p-2.5 rounded-xl text-xs font-bold border ${
                        formData.homeOwnership === 'alquilada' ? 'bg-[#E07A5F] text-white' : 'bg-white text-[#293241] border-[#E2E8F0]'
                      }`}
                    >
                      Alquilada (Con permiso del arrendador)
                    </button>
                  </div>
                  {errors.homeOwnership && <p className="text-xs text-rose-600 font-semibold">{errors.homeOwnership}</p>}
                </div>

                {/* Experiencia Previa */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#293241]">Experiencia Previa con Mascotas *</label>
                  <select
                    value={formData.previousPetExperience}
                    onChange={(e) => updateField('previousPetExperience', e.target.value)}
                    className="w-full min-h-[48px] p-3 rounded-xl border border-[#E2E8F0] bg-white text-sm font-medium focus:ring-2 focus:ring-[#E07A5F]"
                  >
                    <option value="">Selecciona tu experiencia...</option>
                    <option value="mucha">He tenido mascotas toda la vida (Alta experiencia)</option>
                    <option value="moderada">He tenido mascotas en el pasado (Experiencia moderada)</option>
                    <option value="ninguna">Sería mi primera mascota (Principiante comprometido)</option>
                  </select>
                  {errors.previousPetExperience && <p className="text-xs text-rose-600 font-semibold">{errors.previousPetExperience}</p>}
                </div>

                {/* Horas a solas */}
                <div className="space-y-2 p-4 bg-white rounded-2xl border border-[#E2E8F0]">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-[#293241]">Horas estimadas que la mascota pasará sola al día</label>
                    <span className="font-heading font-extrabold text-sm text-[#E07A5F]">
                      {formData.hoursAloneDaily} hrs/día
                    </span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="12"
                    step="1"
                    value={formData.hoursAloneDaily}
                    onChange={(e) => updateField('hoursAloneDaily', Number(e.target.value))}
                    className="w-full accent-[#E07A5F] cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-[#5C677D]">
                    <span>0h (Siempre con alguien)</span>
                    <span>6h (Jornada estándar)</span>
                    <span>12h</span>
                  </div>
                </div>

                {/* Checkboxes de conformidad */}
                <div className="space-y-3 pt-2">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.familyAgreement}
                      onChange={(e) => updateField('familyAgreement', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-[#E07A5F] focus:ring-[#E07A5F]"
                    />
                    <span className="text-xs text-[#293241] font-medium leading-tight">
                      Confirmo que todos los integrantes del hogar están de acuerdo con la adopción de {pet.name}.
                    </span>
                  </label>
                  {errors.familyAgreement && <p className="text-xs text-rose-600 font-semibold">{errors.familyAgreement}</p>}

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={formData.followUpVisitConsent}
                      onChange={(e) => updateField('followUpVisitConsent', e.target.checked)}
                      className="mt-1 w-4 h-4 rounded text-[#E07A5F] focus:ring-[#E07A5F]"
                    />
                    <span className="text-xs text-[#293241] font-medium leading-tight">
                      Acepto recibir una visita previa de conocimiento y seguimiento etológico post-adopción por parte del equipo de Huellas Felices.
                    </span>
                  </label>
                  {errors.followUpVisitConsent && <p className="text-xs text-rose-600 font-semibold">{errors.followUpVisitConsent}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: RESUMEN Y ENVÍO */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-[#293241]">Paso 3: Resumen y Compromiso de Adopción</h3>
                <p className="text-xs text-[#5C677D] mt-0.5">Revisa la información antes de enviar la postulación a revisión.</p>
              </div>

              {/* Summary Card */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="font-bold text-[#5C677D]">Mascota Solicitada:</span>
                  <span className="font-extrabold text-[#E07A5F] text-sm">{pet.name} ({pet.species})</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#5C677D]">Postulante:</span>
                  <span className="font-semibold text-[#293241]">{formData.fullName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#5C677D]">Email:</span>
                  <span className="font-semibold text-[#293241]">{formData.email}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#5C677D]">Teléfono:</span>
                  <span className="font-semibold text-[#293241]">{formData.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#5C677D]">Vivienda:</span>
                  <span className="font-semibold text-[#293241] capitalize">{formData.housingType} ({formData.homeOwnership})</span>
                </div>
              </div>

              {/* Declaration of Responsibility */}
              <div className="p-4 rounded-2xl bg-[#FEFAE0] border border-[#3D5A80]/20 space-y-2">
                <div className="flex items-center gap-2 text-[#3D5A80]">
                  <ShieldCheck className="w-5 h-5 text-[#E07A5F]" />
                  <h4 className="font-heading font-bold text-sm">Compromiso de Adopción Responsable</h4>
                </div>
                <p className="text-[11px] text-[#5C677D] leading-relaxed">
                  Al postular te comprometes a brindar alimentación adecuada, atención veterinaria preventiva y de urgencia, afecto, espacio digno y mantener al animal protegido durante toda su vida (12-18 años promedio).
                </p>
              </div>

              {/* Terms Checkbox */}
              <div className="space-y-1">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.acceptTerms}
                    onChange={(e) => updateField('acceptTerms', e.target.checked)}
                    className="mt-1 w-4 h-4 rounded text-[#E07A5F] focus:ring-[#E07A5F]"
                  />
                  <span className="text-xs text-[#293241] font-bold">
                    Acepto los términos de adopción responsable y declaro que toda la información provista es verídica. *
                  </span>
                </label>
                {errors.acceptTerms && <p className="text-xs text-rose-600 font-semibold">{errors.acceptTerms}</p>}
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-[#E07A5F] hover:bg-[#D0694E] text-white font-extrabold text-base shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Validando y enviando postulación...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    <span>Enviar Postulación para Adopción</span>
                  </>
                )}
              </button>
            </form>
          )}

          {/* SUCCESS CONFIRMATION FEEDBACK SCREEN */}
          {step === 'success' && submittedRecord && (
            <div className="text-center py-6 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black uppercase tracking-wider">
                  ¡Postulación Recibida con Éxito!
                </span>
                <h3 className="font-heading font-black text-3xl text-[#293241]">
                  ¡Gracias {submittedRecord.applicantName}!
                </h3>
                <p className="text-sm text-[#5C677D] font-medium max-w-md mx-auto">
                  Tu postulación para adoptar a <strong className="text-[#E07A5F]">{submittedRecord.petName}</strong> ha sido registrada en nuestro sistema de evaluación.
                </p>
              </div>

              {/* Code Record Box */}
              <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] max-w-md mx-auto space-y-2">
                <div className="text-xs text-[#5C677D] font-bold uppercase">Código de Seguimiento</div>
                <div className="font-heading font-black text-2xl text-[#3D5A80] tracking-widest">
                  {submittedRecord.id}
                </div>
                <p className="text-[11px] text-[#5C677D]">
                  Tiempo estimado de revisión: <strong>24 a 48 horas hábiles</strong>. Te contactaremos vía email ({submittedRecord.applicantEmail}) y llamada telefónica.
                </p>
              </div>

              {/* Close / Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl bg-[#3D5A80] hover:bg-[#2B4263] text-white font-bold text-sm shadow-md"
                >
                  Seguir Explorando Mascotas
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Controls (Steps 1 & 2) */}
        {step !== 'success' && (
          <div className="p-4 bg-[#FEFAE0] border-t border-[#E2E8F0] flex items-center justify-between">
            {step > 1 ? (
              <button
                type="button"
                onClick={handlePrev}
                className="px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#293241] font-bold text-xs flex items-center gap-1 hover:bg-slate-100"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
            ) : (
              <div />
            )}

            {step < 3 && (
              <button
                type="button"
                onClick={handleNext}
                className="px-6 py-2.5 rounded-xl bg-[#E07A5F] hover:bg-[#D0694E] text-white font-extrabold text-xs flex items-center gap-1 shadow-sm"
              >
                <span>Siguiente paso</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
