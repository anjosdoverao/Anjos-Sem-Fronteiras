export type ReportType = 'FOUND' | 'LOST'; // FOUND = "Estou perto", LOST = "Estou procurando"

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface Report {
  id: string; // generated: ddmmyyyy-sequence
  type: ReportType;
  category: string;
  initial?: string;
  age?: string; // 0-100 or 'Não disponível'
  clothingColor?: string;
  clothingType?: string;
  referencePoint: string;
  state: string;
  city: string;
  locationDetail: string; // Bairro/Praia
  location: GeoLocation | null;
  timestamp: number;
  
  // Security/Contact Info
  contactName: string;
  countryCode: string;
  areaCode: string;
  phoneNumber: string; // The "Security Code"
}

export interface SearchFilters {
  initial: string;
  clothing: string;
  age: string;
}