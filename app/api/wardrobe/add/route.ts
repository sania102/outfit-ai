import { connectToDatabase } from '@/lib/mongodb';
import Wardrobe from '@/models/Wardrobe';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const {
      clerkId,
      name,
      category,
      color,
      imageUrl,
      cloudinaryId,
      description,
    } = await req.json();

    if (!clerkId || !category || !imageUrl || !cloudinaryId) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newItem = await Wardrobe.create({
      clerkId,               // 🔥 IMPORTANT
      category,
      color: color || '',
      imageUrl,
      cloudinaryId,
      description: description || '',
    });

    return NextResponse.json(
      {
        message: 'Item added successfully',
        item: newItem,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Add wardrobe error:', error);
    return NextResponse.json(
      { message: 'Error adding item', error: error.message },
      { status: 500 }
    );
  }
}
