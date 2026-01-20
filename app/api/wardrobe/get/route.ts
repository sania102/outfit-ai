import { connectToDatabase } from '@/lib/mongodb';
import Wardrobe from '@/models/Wardrobe';
import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    const clerkId = req.nextUrl.searchParams.get('clerkId');
    const category = req.nextUrl.searchParams.get('category');

    if (!clerkId) {
      return NextResponse.json(
        { message: 'Missing clerkId' },
        { status: 400 }
      );
    }

    let query: any = { clerkId };

    if (category && category !== 'all') {
      query.category = category;
    }

    const items = await Wardrobe.find(query).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        items,
        totalCount: items.length,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Get wardrobe error:', error);
    return NextResponse.json(
      { message: 'Error fetching items', error: error.message },
      { status: 500 }
    );
  }
}
