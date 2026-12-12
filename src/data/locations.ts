// Single source of truth for Nigerian States and LGAs.
// Add LGAs for any state here without changing application code.

export interface StateOption {
  name: string;
  slug: string;
  lgas: string[]; // Empty array means "Coming soon"
}

export const OSUN_LGAS: string[] = [
  'Aiyedaade',
  'Aiyedire',
  'Atakunmosa East',
  'Atakunmosa West',
  'Boluwaduro',
  'Boripe',
  'Ede North',
  'Ede South',
  'Egbedore',
  'Ejigbo',
  'Ife Central',
  'Ife East',
  'Ife North',
  'Ife South',
  'Ifedayo',
  'Ifelodun',
  'Ila',
  'Ilesa East',
  'Ilesa West',
  'Irepodun',
  'Irewole',
  'Isokan',
  'Iwo',
  'Obokun',
  'Odo Otin',
  'Ola Oluwa',
  'Olorunda',
  'Oriade',
  'Orolu',
  'Osogbo',
];

export const NIGERIA_LOCATIONS: StateOption[] = [
  { name: 'Abia', slug: 'abia', lgas: [] },
  { name: 'Adamawa', slug: 'adamawa', lgas: [] },
  { name: 'Akwa Ibom', slug: 'akwa-ibom', lgas: [] },
  { name: 'Anambra', slug: 'anambra', lgas: [] },
  { name: 'Bauchi', slug: 'bauchi', lgas: [] },
  { name: 'Bayelsa', slug: 'bayelsa', lgas: [] },
  { name: 'Benue', slug: 'benue', lgas: [] },
  { name: 'Borno', slug: 'borno', lgas: [] },
  { name: 'Cross River', slug: 'cross-river', lgas: [] },
  { name: 'Delta', slug: 'delta', lgas: [] },
  { name: 'Ebonyi', slug: 'ebonyi', lgas: [] },
  { name: 'Edo', slug: 'edo', lgas: [] },
  { name: 'Ekiti', slug: 'ekiti', lgas: [] },
  { name: 'Enugu', slug: 'enugu', lgas: [] },
  { name: 'FCT Abuja', slug: 'fct-abuja', lgas: [] },
  { name: 'Gombe', slug: 'gombe', lgas: [] },
  { name: 'Imo', slug: 'imo', lgas: [] },
  { name: 'Jigawa', slug: 'jigawa', lgas: [] },
  { name: 'Kaduna', slug: 'kaduna', lgas: [] },
  { name: 'Kano', slug: 'kano', lgas: [] },
  { name: 'Katsina', slug: 'katsina', lgas: [] },
  { name: 'Kebbi', slug: 'kebbi', lgas: [] },
  { name: 'Kogi', slug: 'kogi', lgas: [] },
  { name: 'Kwara', slug: 'kwara', lgas: [] },
  { name: 'Lagos', slug: 'lagos', lgas: [] },
  { name: 'Nasarawa', slug: 'nasarawa', lgas: [] },
  { name: 'Niger', slug: 'niger', lgas: [] },
  { name: 'Ogun', slug: 'ogun', lgas: [] },
  { name: 'Ondo', slug: 'ondo', lgas: [] },
  { name: 'Osun', slug: 'osun', lgas: OSUN_LGAS },
  { name: 'Oyo', slug: 'oyo', lgas: [] },
  { name: 'Plateau', slug: 'plateau', lgas: [] },
  { name: 'Rivers', slug: 'rivers', lgas: [] },
  { name: 'Sokoto', slug: 'sokoto', lgas: [] },
  { name: 'Taraba', slug: 'taraba', lgas: [] },
  { name: 'Yobe', slug: 'yobe', lgas: [] },
  { name: 'Zamfara', slug: 'zamfara', lgas: [] },
];

export function getLgasByState(stateName: string): { lgas: string[]; comingSoon: boolean } {
  const found = NIGERIA_LOCATIONS.find(
    (s) => s.name.toLowerCase() === stateName.toLowerCase() || s.slug === stateName.toLowerCase()
  );
  if (!found) {
    return { lgas: [], comingSoon: false };
  }
  return {
    lgas: found.lgas,
    comingSoon: found.lgas.length === 0,
  };
}
