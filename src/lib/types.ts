export type PropertyStatus = 'draft' | 'published' | 'hidden' | 'pending_review'
export type MediaType = 'image' | 'video'
export type ApplicationStatus = 'new' | 'reviewing' | 'approved' | 'rejected' | 'contacted'

export interface PropertyMedia {
  id: string
  property_id: string
  media_type: MediaType
  media_url: string
  thumbnail_url: string | null
  sort_order: number
  created_at: string
}

export interface Property {
  id: string
  title: string
  description: string | null
  suburb: string
  city: string
  address: string | null
  property_type: string
  monthly_rent: number
  deposit: number | null
  bedrooms: number | null
  bathrooms: number | null
  available_date: string | null
  lease_period: string | null
  student_friendly: boolean
  furnished: boolean
  wifi_available: boolean
  parking_available: boolean
  water_included: boolean
  electricity_included: boolean
  security_features: string | null
  status: PropertyStatus
  is_demo: boolean
  created_at: string
  updated_at: string
  property_media?: PropertyMedia[]
}

export interface Application {
  id: string
  property_id: string | null
  full_name: string
  phone: string
  email: string
  id_or_passport: string | null
  institution: string | null
  course: string | null
  year_of_study: string | null
  student_number: string | null
  preferred_suburb: string | null
  monthly_budget: number | null
  move_in_date: string | null
  accommodation_preference: string | null
  furnished_preference: string | null
  supporting_document_url: string | null
  status: ApplicationStatus
  created_at: string
  properties?: { title: string } | null
}

export interface Enquiry {
  id: string
  property_id: string | null
  full_name: string
  phone: string | null
  email: string | null
  message: string | null
  created_at: string
  properties?: { title: string } | null
}

export const PROPERTY_TYPES = [
  'Student Room',
  'Shared Accommodation',
  'Flat',
  'Apartment',
  'Student House',
  'Cottage',
  'Other',
] as const

export const SUBURBS = [
  'Scottsville',
  'Hayfields',
  'Pietermaritzburg Central',
  'Northdale',
  'Chase Valley',
  'Other',
] as const
