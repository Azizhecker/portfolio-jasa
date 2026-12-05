
export interface Service {
  id: number;
  slug: string;
  title: string;
  category: string;
  icon: string;
  description: string;
  minPrice: number;
  maxPrice: number;
  unit: string;
}

export type PackageLevel =
  | "Basic"
  | "Standard"
  | "Premium";

export interface ServicePackage {
  id: string;
  name: PackageLevel;
  title: string;
  price: number;
  description: string;
  duration: string;
  features: string[];
  popular?: boolean;
}

export interface ServiceDetail {
  overview: string;
  benefits: string[];
  packages: ServicePackage[];
}
