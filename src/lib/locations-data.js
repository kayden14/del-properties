// src/lib/locations-data.js
// Comprehensive Nigerian States & Osun State LGAs (Local Government Areas)

export const NIGERIAN_STATES = [
  { name: 'Osun State', code: 'osun', isAnchor: true },
  { name: 'Lagos State', code: 'lagos', isAnchor: false },
  { name: 'Abuja FCT', code: 'abuja', isAnchor: false },
  { name: 'Oyo State', code: 'oyo', isAnchor: false },
  { name: 'Ogun State', code: 'ogun', isAnchor: false },
  { name: 'Ondo State', code: 'ondo', isAnchor: false },
  { name: 'Ekiti State', code: 'ekiti', isAnchor: false },
  { name: 'Kwara State', code: 'kwara', isAnchor: false },
  { name: 'Rivers State', code: 'rivers', isAnchor: false },
  { name: 'Delta State', code: 'delta', isAnchor: false },
  { name: 'Edo State', code: 'edo', isAnchor: false },
  { name: 'Enugu State', code: 'enugu', isAnchor: false },
  { name: 'Anambra State', code: 'anambra', isAnchor: false },
  { name: 'Kano State', code: 'kano', isAnchor: false },
  { name: 'Kaduna State', code: 'kaduna', isAnchor: false },
];

export const OSUN_LGAS = [
  {
    name: 'Ife Central',
    slug: 'ife-central',
    headquarters: 'Ile-Ife',
    majorAreas: ['Mayfair', 'OAU Campus Area', 'Lagere', 'Sabo', 'Opa Road', 'Ilode', 'Enuwa', 'Iremo'],
  },
  {
    name: 'Ife East',
    slug: 'ife-east',
    headquarters: 'Oke-Ogbo',
    majorAreas: ['Modakeke', 'Oke-Ogbo', 'Ilode Axis', 'Okerewe'],
  },
  {
    name: 'Ife North',
    slug: 'ife-north',
    headquarters: 'Ipetumodu',
    majorAreas: ['Ipetumodu', 'Moro', 'Edunabon', 'Asipa', 'Akinlalu'],
  },
  {
    name: 'Ife South',
    slug: 'ife-south',
    headquarters: 'Ifetedo',
    majorAreas: ['Ifetedo', 'Olode', 'Araromi Oke-Odo', 'Aye Oba'],
  },
  {
    name: 'Osogbo',
    slug: 'osogbo',
    headquarters: 'Osogbo',
    majorAreas: ['GRA Osogbo', 'Oke-Fia', 'Station Road', 'Alekuwodo', 'Old Garage', 'Ataoja Area'],
  },
  {
    name: 'Olorunda',
    slug: 'olorunda',
    headquarters: 'Igbona',
    majorAreas: ['Igbona', 'Aregbe', 'Ogo-Oluwa', 'Agowande', 'Kola Balogun'],
  },
  {
    name: 'Ede North',
    slug: 'ede-north',
    headquarters: 'Oja Timi',
    majorAreas: ['Oja Timi', 'Poly Ede Axis', 'Sagba', 'Asunmo'],
  },
  {
    name: 'Ede South',
    slug: 'ede-south',
    headquarters: 'Agbale',
    majorAreas: ['Agbale', 'Babasanya', 'Alajue', 'Adejuwon'],
  },
  {
    name: 'Ilesa East',
    slug: 'ilesa-east',
    headquarters: 'Iyemogun',
    majorAreas: ['Iloro', 'Bolorunduro', 'Iyemogun', 'Ijofi', 'Biladu'],
  },
  {
    name: 'Ilesa West',
    slug: 'ilesa-west',
    headquarters: 'Ereja',
    majorAreas: ['Ereja Square', 'Omi Aladiye', 'Isokun', 'Brewery Area'],
  },
  {
    name: 'Egbedore',
    slug: 'egbedore',
    headquarters: 'Awo',
    majorAreas: ['Awo', 'Iragberi', 'Ikotun', 'Idoo'],
  },
  {
    name: 'Ejigbo',
    slug: 'ejigbo',
    headquarters: 'Ejigbo',
    majorAreas: ['Ejigbo Central', 'Inisa-Edoro', 'Ola', 'Ika'],
  },
  {
    name: 'Irepodun',
    slug: 'irepodun',
    headquarters: 'Ilobu',
    majorAreas: ['Ilobu', 'Erin-Osun', 'Cac Area'],
  },
  {
    name: 'Orolu',
    slug: 'orolu',
    headquarters: 'Ifon-Osun',
    majorAreas: ['Ifon-Osun', 'Olufon Area'],
  },
  {
    name: 'Boripe',
    slug: 'boripe',
    headquarters: 'Iragbiji',
    majorAreas: ['Iragbiji', 'Ada', 'Aagba', 'Ororuwo'],
  },
  {
    name: 'Boluwaduro',
    slug: 'boluwaduro',
    headquarters: 'Otan Ayegbaju',
    majorAreas: ['Otan Ayegbaju', 'Eripa', 'Iresi'],
  },
  {
    name: 'Ifelodun',
    slug: 'ifelodun',
    headquarters: 'Ikirun',
    majorAreas: ['Ikirun Central', 'Alamisi', 'Eko-Ende', 'Oba'],
  },
  {
    name: 'Ila',
    slug: 'ila',
    headquarters: 'Ila Orangun',
    majorAreas: ['Ila Orangun', 'Eyindi', 'Isinmi'],
  },
  {
    name: 'Odo Otin',
    slug: 'odo-otin',
    headquarters: 'Okuku',
    majorAreas: ['Okuku', 'Inisa', 'Oyan', 'Igbaye', 'Ekosin'],
  },
  {
    name: 'Ayedaade',
    slug: 'ayedaade',
    headquarters: 'Gbongan',
    majorAreas: ['Gbongan', 'Ode-Omu', 'Orile-Owu'],
  },
  {
    name: 'Ayedire',
    slug: 'ayedire',
    headquarters: 'Ile-Ogbo',
    majorAreas: ['Ile-Ogbo', 'Kuta', 'Oluponna'],
  },
  {
    name: 'Irewole',
    slug: 'irewole',
    headquarters: 'Ikire',
    majorAreas: ['Ikire', 'Majeroku', 'Wasinmi'],
  },
  {
    name: 'Isokan',
    slug: 'isokan',
    headquarters: 'Apomu',
    majorAreas: ['Apomu', 'Ikoyi'],
  },
  {
    name: 'Atakunmosa East',
    slug: 'atakunmosa-east',
    headquarters: 'Iperindo',
    majorAreas: ['Iperindo', 'Iwara', 'Igila'],
  },
  {
    name: 'Atakunmosa West',
    slug: 'atakunmosa-west',
    headquarters: 'Osu',
    majorAreas: ['Osu', 'Ibodi', 'Ifewara'],
  },
  {
    name: 'Obokun',
    slug: 'obokun',
    headquarters: 'Ibokun',
    majorAreas: ['Ibokun', 'Ilare', 'Esa-Oke', 'Imesi-Ile'],
  },
  {
    name: 'Oriade',
    slug: 'oriade',
    headquarters: 'Ijebu-Jesa',
    majorAreas: ['Ijebu-Jesa', 'Erinmo', 'Ipetu-Ijesa', 'Ikeji-Arakeji'],
  },
  {
    name: 'Ola Oluwa',
    slug: 'ola-oluwa',
    headquarters: 'Bode Osi',
    majorAreas: ['Bode Osi', 'Ogbaagba', 'Iwara'],
  },
];

// Major LGAs for secondary state expansion (Lagos)
export const LAGOS_LGAS = [
  { name: 'Eti-Osa (Lekki / Ikoyi / VGC)', slug: 'eti-osa', majorAreas: ['Lekki Phase 1', 'Chevron', 'VGC', 'Ikate', 'Agungi'] },
  { name: 'Ibeju-Lekki / Ajah', slug: 'ibeju-lekki', majorAreas: ['Sangotedo', 'Abraham Adesanya', 'Ogombo', 'Eleko'] },
  { name: 'Ikeja', slug: 'ikeja', majorAreas: ['GRA Ikeja', 'Allen Avenue', 'Opebi', 'Alausa'] },
  { name: 'Surulere', slug: 'surulere', majorAreas: ['Bode Thomas', 'Aguda', 'Masha', 'Adeniran Ogunsanya'] },
];

export function getLgasForState(stateCode) {
  if (!stateCode || stateCode === 'osun') {
    return OSUN_LGAS;
  }
  if (stateCode === 'lagos') {
    return LAGOS_LGAS;
  }
  return [];
}
