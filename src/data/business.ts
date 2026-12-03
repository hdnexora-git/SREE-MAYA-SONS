import type { Business } from '../types/business'

export const business: Business = {
  name: 'Sree Maya & Sons',
  type: 'Wholesale & Retail',
  street: '915, Rangai Gounder Street',
  city: 'Coimbatore',
  postalCode: '641001',
  state: 'Tamil Nadu',
  country: 'India',
  phone: '+91 63800 37716',
}

export const phoneLink = `tel:${business.phone.replace(/\s/g, '')}`
export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  `${business.name}, ${business.street}, ${business.city} ${business.postalCode}, ${business.state}`,
)}`
