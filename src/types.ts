export type Species = 'perro' | 'gato' | 'otro';
export type Size = 'pequeño' | 'mediano' | 'grande';
export type AgeCategory = 'cachorro' | 'joven' | 'adulto' | 'senior';
export type EnergyLevel = 'bajo' | 'medio' | 'alto';
export type Gender = 'macho' | 'hembra';

export interface Pet {
  id: string;
  name: string;
  species: Species;
  breed: string;
  age: string; // e.g. "1 año y 2 meses"
  ageCategory: AgeCategory;
  size: Size;
  weightKg: number;
  gender: Gender;
  energyLevel: EnergyLevel;
  location: string;
  rescueDate: string;
  images: string[];
  story: string;
  personality: string[];
  medicalHistory: {
    vaccinated: boolean;
    spayedOrNeutered: boolean;
    microchipped: boolean;
    dewormed: boolean;
    specialCare?: string;
  };
  compatibilities: string[]; // e.g. ["Bueno con niños", "Apto para departamento", "Sociable con perros"]
  shelterContact: {
    name: string;
    phone: string;
    email: string;
  };
  featured?: boolean;
  urgent?: boolean;
}

export interface FilterState {
  searchQuery: string;
  species: Species | 'todos';
  size: Size | 'todos';
  ageCategory: AgeCategory | 'todos';
  energyLevel: EnergyLevel | 'todos';
  gender: Gender | 'todos';
  compatibilities: string[];
  sortBy: 'ingreso_reciente' | 'edad_asc' | 'edad_desc' | 'nombre_asc';
}

export interface AdoptionFormData {
  // Step 1 - Datos Personales
  fullName: string;
  email: string;
  phone: string;
  dni: string;
  city: string;
  address: string;

  // Step 2 - Cuestionario de Idoneidad
  housingType: 'casa' | 'departamento' | 'finca' | '';
  outdoorSpace: 'jardin_cerrado' | 'jardin_abierto' | 'balcon_protegido' | 'sin_espacio' | '';
  homeOwnership: 'propia' | 'alquilada' | '';
  hasLandlordPermission: boolean;
  previousPetExperience: 'mucha' | 'moderada' | 'ninguna' | '';
  currentPetsDetails: string;
  hoursAloneDaily: number;
  familyAgreement: boolean;
  followUpVisitConsent: boolean;

  // Step 3 - Términos
  acceptTerms: boolean;
}

export interface ApplicationRecord {
  id: string;
  petId: string;
  petName: string;
  petImage: string;
  petSpecies: Species;
  applicantName: string;
  applicantEmail: string;
  submittedAt: string;
  status: 'en_revision' | 'aprobado' | 'entrevista';
}
