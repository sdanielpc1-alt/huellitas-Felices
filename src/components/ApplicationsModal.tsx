import React from 'react';
import { X, FileText, Clock, CheckCircle2, PawPrint, Sparkles } from 'lucide-react';
import { ApplicationRecord } from '../types';

interface ApplicationsModalProps {
  applications: ApplicationRecord[];
  onClose: () => void;
}

export const ApplicationsModal: React.FC<ApplicationsModalProps> = ({
  applications,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      
      <div className="relative w-full max-w-xl bg-[#FAF9F6] rounded-3xl border border-[#E2E8F0] shadow-2xl overflow-hidden my-6">
        
        {/* Header */}
        <div className="p-6 bg-[#3D5A80] text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-white/20 backdrop-blur-xs">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="font-heading font-black text-xl">
                Mis Postulaciones de Adopción
              </h2>
              <p className="text-xs text-white/90 font-medium">
                {applications.length} postulación(es) en seguimiento activo.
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

        {/* Content Body */}
        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">
          {applications.length > 0 ? (
            applications.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={app.petImage}
                      alt={app.petName}
                      className="w-12 h-12 rounded-xl object-cover border-2 border-[#E07A5F]"
                    />
                    <div>
                      <h4 className="font-heading font-black text-base text-[#293241]">
                        Postulación para {app.petName}
                      </h4>
                      <p className="text-xs text-[#5C677D]">
                        Fecha: {app.submittedAt}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black border border-amber-200">
                    <Clock className="w-3.5 h-3.5" />
                    En Revisión
                  </span>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#5C677D]">
                  <span>Código ID: <strong>{app.id}</strong></span>
                  <span>Postulante: {app.applicantName}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-10 space-y-3 bg-white p-6 rounded-2xl border border-[#E2E8F0]">
              <PawPrint className="w-10 h-10 text-[#E07A5F] mx-auto" />
              <p className="text-sm text-[#5C677D] font-bold">No tienes postulaciones recientes.</p>
              <p className="text-xs text-slate-400">Selecciona una mascota en el catálogo y haz clic en "Postular para adopción".</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#FEFAE0] border-t border-[#E2E8F0] text-right">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#3D5A80] text-white font-bold text-xs"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
