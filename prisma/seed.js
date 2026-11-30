const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function ensureState(name, slug, countryId) {
  return prisma.state.upsert({
    where: { slug },
    update: {},
    create: { name, slug, countryId },
  });
}

async function ensureCity(name, slug, stateId) {
  return prisma.city.upsert({
    where: { slug_stateId: { slug, stateId } },
    update: {},
    create: { name, slug, stateId },
  });
}

async function ensureDistrict(name, slug, cityId) {
  return prisma.district.upsert({
    where: { slug_cityId: { slug, cityId } },
    update: {},
    create: { name, slug, cityId },
  });
}

async function ensureUser(data) {
  return prisma.user.upsert({
    where: { email: data.email },
    update: {},
    create: data,
  });
}

async function ensurePropertyWithImages(propertyData, images) {
  const existing = await prisma.property.findUnique({
    where: { slug: propertyData.slug },
  });
  if (existing) {
    return existing;
  }

  const created = await prisma.property.create({
    data: propertyData,
  });

  if (images && images.length > 0) {
    await prisma.propertyImage.createMany({
      data: images.map((img, idx) => ({
        url: img.url,
        thumbnail: img.thumbnail || img.url,
        caption: img.caption || propertyData.title,
        propertyId: created.id,
        sortOrder: idx,
      })),
    });
  }

  return created;
}

async function main() {
  console.log('🌱 Seeding DELproperties database...');

  // ─── Country, States, Cities & Districts ─────────────────────
  const nigeria = await prisma.country.upsert({
    where: { code: 'NG' },
    update: {},
    create: { name: 'Nigeria', code: 'NG' },
  });

  // Osun State
  const osun = await ensureState('Osun State', 'osun', nigeria.id);
  const ileIfe = await ensureCity('Ile-Ife', 'ile-ife', osun.id);
  const osogbo = await ensureCity('Osogbo', 'osogbo', osun.id);
  const ilesa = await ensureCity('Ilesa', 'ilesa', osun.id);
  const ede = await ensureCity('Ede', 'ede', osun.id);

  // Lagos State
  const lagos = await ensureState('Lagos State', 'lagos', nigeria.id);
  const lekkiCity = await ensureCity('Lekki', 'lekki', lagos.id);
  const ajahCity = await ensureCity('Ajah', 'ajah', lagos.id);
  const ikejaCity = await ensureCity('Ikeja', 'ikeja', lagos.id);

  // Abuja FCT
  const abuja = await ensureState('Abuja FCT', 'abuja', nigeria.id);
  const abujaCity = await ensureCity('Abuja', 'abuja-city', abuja.id);

  // Oyo State
  const oyo = await ensureState('Oyo State', 'oyo', nigeria.id);
  const ibadanCity = await ensureCity('Ibadan', 'ibadan', oyo.id);

  // Rivers State
  const rivers = await ensureState('Rivers State', 'rivers', nigeria.id);
  const phCity = await ensureCity('Port Harcourt', 'port-harcourt', rivers.id);

  // Districts
  const ifeModakeke = await ensureDistrict('Modakeke', 'modakeke', ileIfe.id);
  const ifeMayfair = await ensureDistrict('Mayfair', 'mayfair', ileIfe.id);
  const ifeOau = await ensureDistrict('OAU Campus Area', 'oau-campus', ileIfe.id);
  await ensureDistrict('Sabo', 'sabo', ileIfe.id);
  const ifeOpa = await ensureDistrict('Opa Road', 'opa-road', ileIfe.id);
  await ensureDistrict('Ilode', 'ilode', ileIfe.id);
  await ensureDistrict('Enuwa', 'enuwa', ileIfe.id);
  const ifeLagere = await ensureDistrict('Lagere', 'lagere', ileIfe.id);

  const osogboGra = await ensureDistrict('GRA Osogbo', 'gra', osogbo.id);
  const osogboOkeFia = await ensureDistrict('Oke Fia', 'oke-fia', osogbo.id);
  await ensureDistrict('Aregbe', 'aregbe', osogbo.id);
  const osogboOgoOluwa = await ensureDistrict('Ogo Oluwa', 'ogo-oluwa', osogbo.id);

  const ilesaIloro = await ensureDistrict('Iloro', 'iloro', ilesa.id);
  const edePoly = await ensureDistrict('Poly Ede Axis', 'poly-ede-axis', ede.id);

  const lekkiPhase1 = await ensureDistrict('Lekki Phase 1', 'lekki-phase-1', lekkiCity.id);
  const lekkiChevron = await ensureDistrict('Chevron', 'chevron', lekkiCity.id);
  await ensureDistrict('Lekki Phase 2', 'lekki-phase-2', lekkiCity.id);
  await ensureDistrict('VGC', 'vgc', lekkiCity.id);

  const ajahSangotedo = await ensureDistrict('Sangotedo', 'sangotedo', ajahCity.id);
  await ensureDistrict('Abraham Adesanya', 'abraham-adesanya', ajahCity.id);
  await ensureDistrict('Ogombo', 'ogombo', ajahCity.id);

  const ikejaGra = await ensureDistrict('Ikeja GRA', 'ikeja-gra', ikejaCity.id);
  const abujaWuse = await ensureDistrict('Wuse II', 'wuse-2', abujaCity.id);
  const abujaGwarinpa = await ensureDistrict('Gwarinpa', 'gwarinpa', abujaCity.id);
  const ibadanBodija = await ensureDistrict('Bodija', 'bodija', ibadanCity.id);
  const phGra = await ensureDistrict('New GRA', 'new-gra', phCity.id);

  console.log('✅ Geographic data seeded');

  // ─── Users ───────────────────────────────────────────────────
  const hashedPassword = await bcrypt.hash('password123', 12);

  await ensureUser({
    email: 'admin@delproperties.com',
    phone: '+2348001234567',
    password: hashedPassword,
    firstName: 'Admin',
    lastName: 'Danethicals',
    role: 'ADMIN',
    isVerified: true,
  });

  const owner1 = await ensureUser({
    email: 'owner@example.com',
    phone: '+2348012345678',
    password: hashedPassword,
    firstName: 'Adebayo',
    lastName: 'Ogunlade',
    role: 'OWNER',
    isVerified: true,
  });

  const owner2 = await ensureUser({
    email: 'owner2@example.com',
    phone: '+2348023456789',
    password: hashedPassword,
    firstName: 'Funke',
    lastName: 'Adeyemi',
    role: 'OWNER',
    isVerified: true,
  });

  await ensureUser({
    email: 'rep@delproperties.com',
    phone: '+2348034567890',
    password: hashedPassword,
    firstName: 'Segun',
    lastName: 'Akinola',
    role: 'FIELD_REP',
    isVerified: true,
  });

  const buyer = await ensureUser({
    email: 'buyer@example.com',
    phone: '+2348045678901',
    password: hashedPassword,
    firstName: 'Chioma',
    lastName: 'Nwankwo',
    role: 'USER',
    isVerified: true,
  });

  console.log('✅ Users seeded');

  // ─── Properties with Internet Photos ─────────────────────────
  const propertyCatalog = [
    {
      data: {
        title: 'Half Plot of Land at Modakeke, Ile-Ife',
        slug: 'half-plot-land-modakeke-ile-ife',
        description:
          'A well-located half plot of land in a serene area of Modakeke, Ile-Ife. Close to major roads and amenities. Suitable for residential development. Survey plan available and verified.',
        category: 'LAND',
        transactionType: 'SALE',
        price: 2500000,
        districtId: ifeModakeke.id,
        address: 'Beside Modakeke Grammar School, Modakeke',
        plotSize: '60x120',
        plotUnit: 'feet',
        titleType: 'Survey Plan',
        surveyStatus: 'SURVEYED',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ife East',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
          caption: 'Plot frontage with clear beacon markers',
        },
        {
          url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=80',
          caption: 'Topographical view along access road',
        },
      ],
    },
    {
      data: {
        title: '3 Bedroom Flat for Rent at Mayfair, Ile-Ife',
        slug: '3-bedroom-flat-rent-mayfair-ile-ife',
        description:
          'Spacious 3 bedroom flat in the prestigious Mayfair area of Ile-Ife. All rooms ensuite with modern fittings. Prepaid meter, water supply, and ample parking space. Suitable for families.',
        category: 'RESIDENTIAL',
        transactionType: 'RENT',
        price: 350000,
        districtId: ifeMayfair.id,
        address: 'Mayfair Gardens, Ile-Ife',
        bedrooms: 3,
        bathrooms: 3,
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'FEATURED',
        publishedAt: new Date(),
        isFeatured: true,
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ife Central',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern exterior & dedicated parking',
        },
        {
          url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
          caption: 'Spacious tiled living room',
        },
      ],
    },
    {
      data: {
        title: 'Student Self-Contain Near OAU Campus',
        slug: 'student-self-contain-oau-campus',
        description:
          'Affordable self-contained apartment ideal for OAU students. Walking distance to campus gate. Includes prepaid meter, tiled floors, and modern bathroom. Very secure environment.',
        category: 'STUDENT_APARTMENT',
        transactionType: 'RENT',
        price: 180000,
        districtId: ifeOau.id,
        address: 'Off Ife-Ibadan Road, Near OAU Gate',
        bedrooms: 1,
        bathrooms: 1,
        campusProximity: 'WALKING',
        rentalTerms: 'YEARLY',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'ASSISTED',
        posterType: 'OWNER',
        lga: 'Ife Central',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
          caption: 'Self-contain room with study desk & en-suite bathroom',
        },
      ],
    },
    {
      data: {
        title: 'Commercial Shop Space at Lagere, Ile-Ife',
        slug: 'commercial-shop-lagere-ile-ife',
        description:
          'Prime commercial shop space at the busy Lagere market area. Ideal for retail business, boutique, or phone accessories shop. High foot traffic guaranteed.',
        category: 'COMMERCIAL',
        transactionType: 'RENT',
        price: 500000,
        districtId: ifeLagere.id,
        address: 'Lagere Junction, Ile-Ife',
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'BOTH',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'AGENT',
        lga: 'Ife Central',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
          caption: 'Direct street-facing commercial frontage',
        },
      ],
    },
    {
      data: {
        title: 'Full Plot of Land at GRA Osogbo',
        slug: 'full-plot-land-gra-osogbo',
        description:
          'A prime full plot of land in the Government Reserved Area (GRA) of Osogbo. C of O available. Perfect for a luxury residential building or commercial development.',
        category: 'LAND',
        transactionType: 'SALE',
        price: 8000000,
        districtId: osogboGra.id,
        address: 'GRA Layout, Osogbo',
        plotSize: '100x100',
        plotUnit: 'feet',
        titleType: 'C of O',
        surveyStatus: 'SURVEYED',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'FEATURED',
        publishedAt: new Date(),
        isFeatured: true,
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Osogbo',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=1200&q=80',
          caption: 'GRA Osogbo prime dry table land',
        },
      ],
    },
    {
      data: {
        title: '4 Bedroom Duplex for Sale at Lekki Phase 1',
        slug: '4-bedroom-duplex-sale-lekki-phase-1',
        description:
          'Luxury 4 bedroom semi-detached duplex with BQ in Lekki Phase 1. Fully fitted kitchen, all rooms ensuite, CCTV, smart home features. Gated estate with 24/7 security.',
        category: 'RESIDENTIAL',
        transactionType: 'SALE',
        price: 85000000,
        districtId: lekkiPhase1.id,
        address: 'Admiralty Way, Lekki Phase 1',
        bedrooms: 4,
        bathrooms: 5,
        titleType: "Governor's Consent",
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'BOTH',
        status: 'FEATURED',
        publishedAt: new Date(),
        isFeatured: true,
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'AGENT',
        lga: 'Eti-Osa',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern luxury 4-bedroom detached duplex exterior',
        },
        {
          url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          caption: 'Luxury fitted kitchen & marble finishes',
        },
      ],
    },
    {
      data: {
        title: 'Executive 2 Bedroom Apartment at Oke-Fia, Osogbo',
        slug: 'executive-2-bedroom-apartment-oke-fia-osogbo',
        description:
          'Newly built 2 bedroom apartment in a quiet gated compound at Oke-Fia, Osogbo. POP ceiling, borehole water, dedicated prepaid meter, and interlocking paved yard.',
        category: 'RESIDENTIAL',
        transactionType: 'RENT',
        price: 450000,
        districtId: osogboOkeFia.id,
        address: 'Oke-Fia Government House Road, Osogbo',
        bedrooms: 2,
        bathrooms: 2,
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Osogbo',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
          caption: 'Clean gated compound exterior',
        },
        {
          url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
          caption: 'Bright modern living space',
        },
      ],
    },
    {
      data: {
        title: 'Modern 3 Bedroom Bungalow for Sale in Ogo-Oluwa, Osogbo',
        slug: 'modern-3-bedroom-bungalow-ogo-oluwa-osogbo',
        description:
          'Direct owner sale of a finished 3 bedroom detached bungalow on a full plot in Ogo-Oluwa, Osogbo. Fenced and gated with car port, Gerard roof, and registered Survey Plan.',
        category: 'RESIDENTIAL',
        transactionType: 'SALE',
        price: 28000000,
        districtId: osogboOgoOluwa.id,
        address: 'Off Gbongan-Osogbo Expressway, Ogo-Oluwa',
        bedrooms: 3,
        bathrooms: 4,
        plotSize: '60x120',
        plotUnit: 'feet',
        titleType: 'Survey Plan',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'BOTH',
        status: 'FEATURED',
        publishedAt: new Date(),
        isFeatured: true,
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Olorunda',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=80',
          caption: 'Finished detached bungalow facade',
        },
        {
          url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          caption: 'Spacious compound and driveway',
        },
      ],
    },
    {
      data: {
        title: 'Newly Built Student Hostel Rooms Near Federal Poly Ede',
        slug: 'student-hostel-rooms-federal-poly-ede',
        description:
          'Clean, tiled single-room self-contained units 5 minutes from Federal Polytechnic Ede gate. Constant water supply, fenced security, and wardrobe installed.',
        category: 'STUDENT_APARTMENT',
        transactionType: 'RENT',
        price: 150000,
        districtId: edePoly.id,
        address: 'Oke-Gada Poly Road, Ede',
        bedrooms: 1,
        bathrooms: 1,
        campusProximity: 'WALKING',
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ede North',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern furnished student apartment interior',
        },
      ],
    },
    {
      data: {
        title: '2 Acres Dry Commercial Land Along Opa Road, Ile-Ife',
        slug: '2-acres-commercial-land-opa-road-ile-ife',
        description:
          'Dry, level 2-acre parcel directly fronting Opa Road, Ile-Ife. Ideal for private hostel development, school, or shopping complex. Verified Deed of Assignment & Survey.',
        category: 'LAND',
        transactionType: 'SALE',
        price: 18500000,
        districtId: ifeOpa.id,
        address: 'Opa Road Express, Ile-Ife',
        plotSize: '2',
        plotUnit: 'acres',
        titleType: 'Deed of Assignment',
        surveyStatus: 'SURVEYED',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ife Central',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
          caption: 'Expansive dry parcel along main road',
        },
      ],
    },
    {
      data: {
        title: '3 Bedroom Terrace Duplex for Rent at Chevron, Lekki',
        slug: '3-bedroom-terrace-duplex-chevron-lekki',
        description:
          'Serviced 3 bedroom terrace duplex inside a serene estate off Chevron Drive, Lekki. Treated water, 24-hour power arrangement, fitted kitchen, and gym access.',
        category: 'RESIDENTIAL',
        transactionType: 'RENT',
        price: 4500000,
        districtId: lekkiChevron.id,
        address: 'Chevron Drive, Lekki, Lagos',
        bedrooms: 3,
        bathrooms: 4,
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'AGENT',
        lga: 'Eti-Osa',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern terrace duplex living area',
        },
        {
          url: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80',
          caption: 'Contemporary kitchen & dining finish',
        },
      ],
    },
    {
      data: {
        title: '500sqm Residential Plot at Sangotedo, Ajah',
        slug: '500sqm-residential-plot-sangotedo-ajah',
        description:
          'Dry, buy-and-build 500sqm residential plot in a gated estate near Novare Mall, Sangotedo. Title: Governor’s Consent. Instant physical allocation upon escrow clearance.',
        category: 'LAND',
        transactionType: 'SALE',
        price: 22000000,
        districtId: ajahSangotedo.id,
        address: 'Monastery Road, Sangotedo, Ajah',
        plotSize: '500',
        plotUnit: 'sqm',
        titleType: "Governor's Consent",
        surveyStatus: 'SURVEYED',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'BOTH',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ibeju-Lekki',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
          caption: 'Cleared estate plot ready for construction',
        },
      ],
    },
    {
      data: {
        title: 'Corporate Office Suite at Ikeja GRA, Lagos',
        slug: 'corporate-office-suite-ikeja-gra-lagos',
        description:
          'Open-plan 180sqm corporate office space in Ikeja GRA. Includes reception area, conference room partition, elevator access, and dedicated parking bays.',
        category: 'COMMERCIAL',
        transactionType: 'LEASE',
        price: 7500000,
        districtId: ikejaGra.id,
        address: 'Joel Ogunnaike Street, Ikeja GRA',
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ikeja',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern open-plan office interior',
        },
      ],
    },
    {
      data: {
        title: '5 Bedroom Fully Detached Residence at Wuse II, Abuja',
        slug: '5-bedroom-residence-wuse-2-abuja',
        description:
          'Exquisite 5 bedroom detached home with swimming pool, 2-room BQ, and smart security in the heart of Wuse II, Abuja. Direct owner verified.',
        category: 'RESIDENTIAL',
        transactionType: 'SALE',
        price: 240000000,
        districtId: abujaWuse.id,
        address: 'Aminu Kano Crescent Axis, Wuse II, Abuja',
        bedrooms: 5,
        bathrooms: 6,
        titleType: 'C of O',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'BOTH',
        status: 'FEATURED',
        publishedAt: new Date(),
        isFeatured: true,
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Abuja Municipal (AMAC)',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80',
          caption: 'Luxury detached residence with pool',
        },
        {
          url: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
          caption: 'Double-volume living room interior',
        },
      ],
    },
    {
      data: {
        title: '3 Bedroom Terrace Apartment at Gwarinpa, Abuja',
        slug: '3-bedroom-terrace-gwarinpa-abuja',
        description:
          'Well-maintained 3 bedroom apartment in 3rd Avenue, Gwarinpa Estate. Steady power, tarred access road, and spacious compound.',
        category: 'RESIDENTIAL',
        transactionType: 'RENT',
        price: 3800000,
        districtId: abujaGwarinpa.id,
        address: '3rd Avenue, Gwarinpa, Abuja',
        bedrooms: 3,
        bathrooms: 3,
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'AGENT',
        lga: 'Abuja Municipal (AMAC)',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
          caption: 'Gwarinpa residential terrace exterior',
        },
      ],
    },
    {
      data: {
        title: '4 Bedroom Semi-Detached Duplex at Old Bodija, Ibadan',
        slug: '4-bedroom-duplex-old-bodija-ibadan',
        description:
          'Classic 4 bedroom family home in Old Bodija, Ibadan. Serene tree-lined street, proximity to UI, C of O title.',
        category: 'RESIDENTIAL',
        transactionType: 'SALE',
        price: 65000000,
        districtId: ibadanBodija.id,
        address: 'Awolowo Avenue, Old Bodija, Ibadan',
        bedrooms: 4,
        bathrooms: 4,
        titleType: 'C of O',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'DOCUMENT',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ibadan North',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1200&q=80',
          caption: 'Modern duplex in Old Bodija',
        },
      ],
    },
    {
      data: {
        title: 'Luxury 2 Bedroom Serviced Flat at New GRA, Port Harcourt',
        slug: 'luxury-2-bedroom-flat-new-gra-port-harcourt',
        description:
          'Tastefully finished 2 bedroom apartment in New GRA, Port Harcourt. 24/7 estate security, borehole, and modern fitted kitchen.',
        category: 'RESIDENTIAL',
        transactionType: 'RENT',
        price: 2500000,
        districtId: phGra.id,
        address: 'Tombia Extension, New GRA, Port Harcourt',
        bedrooms: 2,
        bathrooms: 3,
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner2.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Obio/Akpor',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1560185007-cde436f6a4d0?auto=format&fit=crop&w=1200&q=80',
          caption: 'Contemporary living room & balcony',
        },
      ],
    },
    {
      data: {
        title: 'Commercial Warehouse & Plaza Space at Iloro, Ilesa',
        slug: 'commercial-warehouse-plaza-iloro-ilesa',
        description:
          'Spacious ground-floor commercial hall and storage space in Ilesa East. Ideal for supermarket, pharmacy, or distribution hub.',
        category: 'COMMERCIAL',
        transactionType: 'RENT',
        price: 850000,
        districtId: ilesaIloro.id,
        address: 'Iloro Main Road, Ilesa',
        rentalTerms: 'YEARLY',
        isVerified: true,
        verifiedAt: new Date(),
        verificationMethod: 'PHYSICAL',
        status: 'ACTIVE',
        publishedAt: new Date(),
        ownerId: owner1.id,
        publishSource: 'SELF',
        posterType: 'OWNER',
        lga: 'Ilesa East',
      },
      images: [
        {
          url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
          caption: 'Commercial plaza frontage',
        },
      ],
    },
  ];

  for (const item of propertyCatalog) {
    await ensurePropertyWithImages(item.data, item.images);
  }

  console.log(`✅ ${propertyCatalog.length} properties with internet photos ensured`);

  // ─── Sample Property Requests (only if none exist) ───────────
  const existingRequests = await prisma.propertyRequest.count();
  if (existingRequests === 0) {
    await prisma.propertyRequest.createMany({
      data: [
        {
          userId: buyer.id,
          transactionType: 'RENT',
          category: 'STUDENT_APARTMENT',
          budgetMin: 100000,
          budgetMax: 200000,
          targetZone: 'OAU Campus Area, Ile-Ife',
          bedrooms: 1,
          timeline: 'IMMEDIATE',
          additionalNotes: 'Need a self-contain close to OAU campus. Preferably with prepaid meter.',
          status: 'OPEN',
        },
        {
          guestName: 'Ibrahim Musa',
          guestPhone: '+2348056789012',
          guestEmail: 'ibrahim@email.com',
          transactionType: 'BUY',
          category: 'LAND',
          budgetMax: 5000000,
          targetZone: 'Modakeke, Ede Road, or Mayfair area',
          timeline: 'WITHIN_3_MONTHS',
          additionalNotes: 'Looking for a full plot for residential building. Must have proper documentation.',
          status: 'OPEN',
        },
      ],
    });
  }
  console.log('✅ Property requests seeded');

  // ─── Sample Construction Projects (only if none exist) ───────
  const existingProjects = await prisma.constructionProject.count();
  if (existingProjects === 0) {
    await prisma.constructionProject.createMany({
      data: [
        {
          title: '5 Bedroom Detached Duplex - Lekki',
          description:
            'Luxury 5 bedroom detached duplex with swimming pool and home automation. Built with premium materials and modern architectural design. Project completed in 14 months.',
          category: 'DUPLEX',
          images: JSON.stringify([
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
          ]),
          renders3d: JSON.stringify([
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
          ]),
          location: 'Lekki Phase 2, Lagos',
          status: 'COMPLETED',
          completedAt: new Date('2024-06-15'),
        },
        {
          title: 'Student Hostel Block - OAU Ile-Ife',
          description:
            '24-room student hostel block with en-suite rooms, study area, and common facilities. Designed for maximum occupancy and comfort. Completed within budget and timeline.',
          category: 'STUDENT_HOSTEL',
          images: JSON.stringify([
            'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1200&q=80',
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
          ]),
          location: 'Opa Road, Ile-Ife',
          status: 'COMPLETED',
          completedAt: new Date('2024-03-20'),
        },
        {
          title: 'Perimeter Fencing & Gate House - Osogbo',
          description:
            'Complete perimeter fencing with decorative gate house for a 2-acre residential estate. Includes electric fence installation and security post.',
          category: 'FENCING',
          images: JSON.stringify([
            'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
          ]),
          location: 'GRA, Osogbo',
          status: 'COMPLETED',
          completedAt: new Date('2024-01-10'),
        },
        {
          title: 'Modern 3 Bedroom Bungalow - Ede',
          description:
            'Contemporary 3 bedroom bungalow with open-plan living area, fitted kitchen, and landscaped compound. Energy-efficient design with solar panel provisions.',
          category: 'BUNGALOW',
          images: JSON.stringify([
            'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
          ]),
          renders3d: JSON.stringify([
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          ]),
          location: 'Ede, Osun State',
          status: 'COMPLETED',
          completedAt: new Date('2023-11-28'),
        },
      ],
    });
  }
  console.log('✅ Construction projects seeded');

  // ─── Site Settings ───────────────────────────────────────────
  const settings = [
    { key: 'site_name', value: 'DELproperties' },
    { key: 'company_name', value: 'Danethicals Limited' },
    { key: 'tagline', value: 'Direct. Verified. Affordable.' },
    { key: 'contact_email', value: 'info@delproperties.com' },
    { key: 'contact_phone', value: '+234 800 DEL PROP' },
    { key: 'whatsapp_number', value: '+2348001234567' },
    { key: 'min_fee_percentage', value: '5' },
    { key: 'max_fee_percentage', value: '10' },
    { key: 'office_address', value: 'Ile-Ife, Osun State, Nigeria' },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: s,
    });
  }

  console.log('✅ Site settings seeded');
  console.log('🎉 Database seeding completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
