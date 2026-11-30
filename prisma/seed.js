const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding DELproperties database...');

  // ─── Create Nigeria + States + Cities + Districts ────────────

  const nigeria = await prisma.country.create({
    data: {
      name: 'Nigeria',
      code: 'NG',
    },
  });

  // Osun State
  const osun = await prisma.state.create({
    data: {
      name: 'Osun State',
      slug: 'osun',
      countryId: nigeria.id,
    },
  });

  const ileIfe = await prisma.city.create({
    data: { name: 'Ile-Ife', slug: 'ile-ife', stateId: osun.id },
  });
  const osogbo = await prisma.city.create({
    data: { name: 'Osogbo', slug: 'osogbo', stateId: osun.id },
  });
  const ilesa = await prisma.city.create({
    data: { name: 'Ilesa', slug: 'ilesa', stateId: osun.id },
  });
  const ede = await prisma.city.create({
    data: { name: 'Ede', slug: 'ede', stateId: osun.id },
  });

  // Lagos State
  const lagos = await prisma.state.create({
    data: {
      name: 'Lagos State',
      slug: 'lagos',
      countryId: nigeria.id,
    },
  });

  const lekkiCity = await prisma.city.create({
    data: { name: 'Lekki', slug: 'lekki', stateId: lagos.id },
  });
  const ajahCity = await prisma.city.create({
    data: { name: 'Ajah', slug: 'ajah', stateId: lagos.id },
  });

  // Districts for Ile-Ife
  const ifeDistricts = await Promise.all([
    prisma.district.create({ data: { name: 'Modakeke', slug: 'modakeke', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Mayfair', slug: 'mayfair', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'OAU Campus Area', slug: 'oau-campus', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Sabo', slug: 'sabo', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Opa Road', slug: 'opa-road', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Ilode', slug: 'ilode', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Enuwa', slug: 'enuwa', cityId: ileIfe.id } }),
    prisma.district.create({ data: { name: 'Lagere', slug: 'lagere', cityId: ileIfe.id } }),
  ]);

  // Districts for Osogbo
  const osogboDistricts = await Promise.all([
    prisma.district.create({ data: { name: 'GRA Osogbo', slug: 'gra', cityId: osogbo.id } }),
    prisma.district.create({ data: { name: 'Oke Fia', slug: 'oke-fia', cityId: osogbo.id } }),
    prisma.district.create({ data: { name: 'Aregbe', slug: 'aregbe', cityId: osogbo.id } }),
    prisma.district.create({ data: { name: 'Ogo Oluwa', slug: 'ogo-oluwa', cityId: osogbo.id } }),
  ]);

  // Districts for Lekki
  const lekkiDistricts = await Promise.all([
    prisma.district.create({ data: { name: 'Lekki Phase 1', slug: 'lekki-phase-1', cityId: lekkiCity.id } }),
    prisma.district.create({ data: { name: 'Lekki Phase 2', slug: 'lekki-phase-2', cityId: lekkiCity.id } }),
    prisma.district.create({ data: { name: 'Chevron', slug: 'chevron', cityId: lekkiCity.id } }),
    prisma.district.create({ data: { name: 'VGC', slug: 'vgc', cityId: lekkiCity.id } }),
  ]);

  // Districts for Ajah
  await Promise.all([
    prisma.district.create({ data: { name: 'Sangotedo', slug: 'sangotedo', cityId: ajahCity.id } }),
    prisma.district.create({ data: { name: 'Abraham Adesanya', slug: 'abraham-adesanya', cityId: ajahCity.id } }),
    prisma.district.create({ data: { name: 'Ogombo', slug: 'ogombo', cityId: ajahCity.id } }),
  ]);

  console.log('✅ Geographic data seeded');

  // ─── Create Users ─────────────────────────────────────────────

  const hashedPassword = await bcrypt.hash('password123', 12);

  const admin = await prisma.user.create({
    data: {
      email: 'admin@delproperties.com',
      phone: '+2348001234567',
      password: hashedPassword,
      firstName: 'Admin',
      lastName: 'Danethicals',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  const owner1 = await prisma.user.create({
    data: {
      email: 'owner@example.com',
      phone: '+2348012345678',
      password: hashedPassword,
      firstName: 'Adebayo',
      lastName: 'Ogunlade',
      role: 'OWNER',
      isVerified: true,
    },
  });

  const owner2 = await prisma.user.create({
    data: {
      email: 'owner2@example.com',
      phone: '+2348023456789',
      password: hashedPassword,
      firstName: 'Funke',
      lastName: 'Adeyemi',
      role: 'OWNER',
      isVerified: true,
    },
  });

  const fieldRep = await prisma.user.create({
    data: {
      email: 'rep@delproperties.com',
      phone: '+2348034567890',
      password: hashedPassword,
      firstName: 'Segun',
      lastName: 'Akinola',
      role: 'FIELD_REP',
      isVerified: true,
    },
  });

  const buyer = await prisma.user.create({
    data: {
      email: 'buyer@example.com',
      phone: '+2348045678901',
      password: hashedPassword,
      firstName: 'Chioma',
      lastName: 'Nwankwo',
      role: 'USER',
      isVerified: true,
    },
  });

  console.log('✅ Users seeded');

  // ─── Create Sample Properties ──────────────────────────────────

  const property1 = await prisma.property.create({
    data: {
      title: 'Half Plot of Land at Modakeke, Ile-Ife',
      slug: 'half-plot-land-modakeke-ile-ife',
      description: 'A well-located half plot of land in a serene area of Modakeke, Ile-Ife. Close to major roads and amenities. Suitable for residential development. Survey plan available and verified.',
      category: 'LAND',
      transactionType: 'SALE',
      price: 2500000,
      districtId: ifeDistricts[0].id,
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
  });

  const property2 = await prisma.property.create({
    data: {
      title: '3 Bedroom Flat for Rent at Mayfair, Ile-Ife',
      slug: '3-bedroom-flat-rent-mayfair-ile-ife',
      description: 'Spacious 3 bedroom flat in the prestigious Mayfair area of Ile-Ife. All rooms ensuite with modern fittings. Prepaid meter, water supply, and ample parking space. Suitable for families.',
      category: 'RESIDENTIAL',
      transactionType: 'RENT',
      price: 350000,
      districtId: ifeDistricts[1].id,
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
  });

  const property3 = await prisma.property.create({
    data: {
      title: 'Student Self-Contain Near OAU Campus',
      slug: 'student-self-contain-oau-campus',
      description: 'Affordable self-contained apartment ideal for OAU students. Walking distance to campus gate. Includes prepaid meter, tiled floors, and modern bathroom. Very secure environment.',
      category: 'STUDENT_APARTMENT',
      transactionType: 'RENT',
      price: 180000,
      districtId: ifeDistricts[2].id,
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
  });

  const property4 = await prisma.property.create({
    data: {
      title: 'Commercial Shop Space at Lagere, Ile-Ife',
      slug: 'commercial-shop-lagere-ile-ife',
      description: 'Prime commercial shop space at the busy Lagere market area. Ideal for retail business, boutique, or phone accessories shop. High foot traffic guaranteed.',
      category: 'COMMERCIAL',
      transactionType: 'RENT',
      price: 500000,
      districtId: ifeDistricts[7].id,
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
  });

  const property5 = await prisma.property.create({
    data: {
      title: 'Full Plot of Land at GRA Osogbo',
      slug: 'full-plot-land-gra-osogbo',
      description: 'A prime full plot of land in the Government Reserved Area (GRA) of Osogbo. C of O available. Perfect for a luxury residential building or commercial development.',
      category: 'LAND',
      transactionType: 'SALE',
      price: 8000000,
      districtId: osogboDistricts[0].id,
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
  });

  const property6 = await prisma.property.create({
    data: {
      title: '4 Bedroom Duplex for Sale at Lekki Phase 1',
      slug: '4-bedroom-duplex-sale-lekki-phase-1',
      description: 'Luxury 4 bedroom semi-detached duplex with BQ in Lekki Phase 1. Fully fitted kitchen, all rooms ensuite, CCTV, smart home features. Gated estate with 24/7 security.',
      category: 'RESIDENTIAL',
      transactionType: 'SALE',
      price: 85000000,
      districtId: lekkiDistricts[0].id,
      address: 'Admiralty Way, Lekki Phase 1',
      bedrooms: 4,
      bathrooms: 5,
      titleType: "Governor's Consent",
      status: 'ACTIVE',
      publishedAt: new Date(),
      ownerId: owner2.id,
      publishSource: 'SELF',
      posterType: 'AGENT',
      lga: 'Eti-Osa',
    },
  });

  // Add images for properties
  await prisma.propertyImage.createMany({
    data: [
      {
        url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80',
        caption: 'Plot frontage with clear beacon markers',
        propertyId: property1.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?auto=format&fit=crop&w=400&q=80',
        caption: 'Topographical view along access road',
        propertyId: property1.id,
        sortOrder: 1,
      },
      {
        url: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80',
        caption: 'Modern exterior & dedicated parking',
        propertyId: property2.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=400&q=80',
        caption: 'Spacious tiled living room',
        propertyId: property2.id,
        sortOrder: 1,
      },
      {
        url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=400&q=80',
        caption: 'Self-contain room with study desk & en-suite bathroom',
        propertyId: property3.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80',
        caption: 'Direct street-facing commercial frontage',
        propertyId: property4.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1524813686514-a57563d77d66?auto=format&fit=crop&w=400&q=80',
        caption: 'GRA Osogbo prime dry table land',
        propertyId: property5.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=400&q=80',
        caption: 'Modern luxury 4-bedroom detached duplex exterior',
        propertyId: property6.id,
        sortOrder: 0,
      },
      {
        url: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        thumbnail: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=400&q=80',
        caption: 'Luxury fitted kitchen & marble finishes',
        propertyId: property6.id,
        sortOrder: 1,
      },
    ],
  });

  console.log('✅ Properties seeded');

  // ─── Create Sample Property Requests ────────────────────────────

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

  console.log('✅ Property requests seeded');

  // ─── Create Sample Construction Projects ────────────────────────

  await prisma.constructionProject.createMany({
    data: [
      {
        title: '5 Bedroom Detached Duplex - Lekki',
        description: 'Luxury 5 bedroom detached duplex with swimming pool and home automation. Built with premium materials and modern architectural design. Project completed in 14 months.',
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
        description: '24-room student hostel block with en-suite rooms, study area, and common facilities. Designed for maximum occupancy and comfort. Completed within budget and timeline.',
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
        description: 'Complete perimeter fencing with decorative gate house for a 2-acre residential estate. Includes electric fence installation and security post.',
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
        description: 'Contemporary 3 bedroom bungalow with open-plan living area, fitted kitchen, and landscaped compound. Energy-efficient design with solar panel provisions.',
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

  console.log('✅ Construction projects seeded');

  // ─── Site Settings ──────────────────────────────────────────────

  await prisma.siteSetting.createMany({
    data: [
      { key: 'site_name', value: 'DELproperties' },
      { key: 'company_name', value: 'Danethicals Limited' },
      { key: 'tagline', value: 'Direct. Verified. Affordable.' },
      { key: 'contact_email', value: 'info@delproperties.com' },
      { key: 'contact_phone', value: '+234 800 DEL PROP' },
      { key: 'whatsapp_number', value: '+2348001234567' },
      { key: 'min_fee_percentage', value: '5' },
      { key: 'max_fee_percentage', value: '10' },
      { key: 'office_address', value: 'Ile-Ife, Osun State, Nigeria' },
    ],
  });

  console.log('✅ Site settings seeded');
  console.log('🎉 Database seeding completed!');
  console.log('');
  console.log('📋 Test Accounts:');
  console.log('   Admin:     admin@delproperties.com / password123');
  console.log('   Owner 1:   owner@example.com / password123');
  console.log('   Owner 2:   owner2@example.com / password123');
  console.log('   Field Rep: rep@delproperties.com / password123');
  console.log('   Buyer:     buyer@example.com / password123');
}

main()
  .catch((e) => {
    console.error('❌ Seeding error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

