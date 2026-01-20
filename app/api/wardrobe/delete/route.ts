import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import Wardrobe from '@/models/Wardrobe';

export async function DELETE(req: NextRequest) {
  try {
    await connectToDatabase();

    const { clerkId, itemId } = await req.json();

    if (!clerkId || !itemId) {
      return NextResponse.json(
        { message: 'Missing clerkId or itemId' },
        { status: 400 }
      );
    }

    const deletedItem = await Wardrobe.findOneAndDelete({
      _id: itemId,
      clerkId: clerkId,
    });

    if (!deletedItem) {
      return NextResponse.json(
        { message: 'Item not found or already deleted' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: 'Item deleted successfully' },
      { status: 200 }
    );
  } catch (error: any) {
    console.error('Delete wardrobe error:', error);
    return NextResponse.json(
      { message: 'Error deleting item', error: error.message },
      { status: 500 }
    );
  }
}
