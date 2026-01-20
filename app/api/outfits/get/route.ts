import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import GeneratedOutfit from '@/models/GeneratedOutfit';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    const clerkId = req.nextUrl.searchParams.get('clerkId');

    if (!clerkId) {
      return NextResponse.json(
        { error: 'Missing clerkId' },
        { status: 400 }
      );
    }

    const outfits = await GeneratedOutfit.find({ clerkId })
      .sort({ createdAt: -1 });

    const parsedOutfits = [];

    for (const item of outfits) {
      try {
        // ✅ SAFE JSON PARSE
        const parsed = JSON.parse(item.response);

        parsedOutfits.push({
          _id: item._id,
          outfit: parsed,
          prompt: item.prompt,
          createdAt: item.createdAt,
        });
      } catch (err) {
        // ❌ Skip OLD broken records
        console.warn(
          'Skipping invalid saved outfit:',
          item._id.toString()
        );
      }
    }

    return NextResponse.json(
      { outfits: parsedOutfits },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Fetch saved outfits error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch saved outfits' },
      { status: 500 }
    );
  }
}
