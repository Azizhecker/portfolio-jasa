
export type PackageLevel =
  | "Basic"
  | "Standard"
  | "Premium";

export interface AdminServiceOption {
  id: number;
  title: string;
  slug: string;
  is_active: boolean;
}

export interface AdminPackage {
  id: string;
  service_id: number;
  name: PackageLevel;
  title: string;
  price: number;
  description: string;
  duration: string;
  features: string[];
  popular: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PackageInput {
  service_id: number;
  name: PackageLevel;
  title: string;
  price: number;
  description: string;
  duration: string;
  features: string[];
  popular: boolean;
  is_active: boolean;
}

export interface PackageActionResult {
  success: boolean;
  message: string;
}
