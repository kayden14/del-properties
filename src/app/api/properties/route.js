import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export async function GET(req) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    const transactionType = searchParams.get('type');
    const citySlug = searchParams.get('city');
    const posterType = searchParams.get('posterType');
    const lga = searchParams.get('lga');
    const isVerified = searchParams.get('verified') === 'true';
    const all = searchParams.get('all') === 'true';

    const where = {};

    if (!all) {
      where.status = { in: ['ACTIVE', 'FEATURED'] };
    }

    if (category) where.category = category;
    if (transactionType) where.transactionType = transactionType;
    if (posterType) where.posterType = posterType;
    if (isVerified) where.isVerified = true;

    if (lga) {
      where.OR = [
        { lga: { contains: lga.replace(/-/g, ' ') } },
        { district: { slug: { contains: lga } } },
        { district: { name: { contains: lga.replace(/-/g, ' ') } } },
      ];
    }

    if (citySlug) {
      where.district = {
        city: {
          slug: citySlug,
        },
      };
    }

    const properties = await prisma.property.findMany({
      where,
      include: {
        district: {
          include: {
            city: {
              include: { state: true },
            },
          },
        },
        images: true,
        owner: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            phone: true,
          },
        },
      },
      orderBy: [{ isFeatured: 'desc' }, { createdAt: 'desc' }],
    });

    return NextResponse.json({ properties });
  } catch (error) {
    console.error('Failed fetching properties:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    const body = await req.json();

    const {
      title,
      description,
      category,
      transactionType,
      price,
      districtId,
      address,
      plotSize,
      plotUnit,
      titleType,
      surveyStatus,
      bedrooms,
      bathrooms,
      campusProximity,
      rentalTerms,
      verificationMethod,
      docNotes,
      images,
      posterType,
      lga,
    } = body;

    if (!title || !category || !transactionType || !price || !districtId) {
      return NextResponse.json(
        { error: 'Required fields missing' },
        { status: 400 }
      );
    }

    // Default to owner1 if no active session in dev
    let ownerId = session?.user?.id;
    if (!ownerId) {
      const defaultOwner = await prisma.user.findFirst({
        where: { role: 'OWNER' },
      });
      ownerId = defaultOwner?.id;
    }

    if (!ownerId) {
      return NextResponse.json({ error: 'No owner account available' }, { status: 401 });
    }

    // Generate unique slug
    const baseSlug = slugify(title);
    const uniqueSuffix = Date.now().toString(36);
    const slug = `${baseSlug}-${uniqueSuffix}`;

    // Create property
    const property = await prisma.property.create({
      data: {
        title,
        slug,
        description: description || title,
        category,
        transactionType,
        price: Number(price),
        districtId,
        address,
        plotSize,
        plotUnit,
        titleType,
        surveyStatus,
        bedrooms: bedrooms ? Number(bedrooms) : null,
        bathrooms: bathrooms ? Number(bathrooms) : null,
        campusProximity,
        rentalTerms,
        ownerId,
        status: 'PENDING', // Awaits verification desk review
        verificationMethod: verificationMethod || 'DOCUMENT',
        posterType: posterType === 'AGENT' ? 'AGENT' : 'OWNER',
        lga: lga || null,
      },
    });

    // Create verification entry
    await prisma.verification.create({
      data: {
        propertyId: property.id,
        ownerId,
        method: verificationMethod || 'DOCUMENT',
        status: 'PENDING',
        documentReviewNotes: docNotes || null,
      },
    });

    // Create image records if provided
    if (images && Array.isArray(images) && images.length > 0) {
      await prisma.propertyImage.createMany({
        data: images.map((url, index) => ({
          url,
          propertyId: property.id,
          sortOrder: index,
        })),
      });
    }

    return NextResponse.json(property, { status: 201 });
  } catch (error) {
    console.error('Failed creating property:', error);
    return NextResponse.json({ error: error.message || 'Internal server error' }, { status: 500 });
  }
}
