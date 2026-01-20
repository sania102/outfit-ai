import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import GeneratedOutfit from '@/models/GeneratedOutfit';

export async function DELETE(req: NextRequest) {
  try {
    await connectToDatabase();

    const id = req.nextUrl.searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Missing outfit id' },
        { status: 400 }
      );
    }

    await GeneratedOutfit.findByIdAndDelete(id);

    return NextResponse.json(
      { message: 'Outfit deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Delete outfit error:', error);
    return NextResponse.json(
      { error: 'Failed to delete outfit' },
      { status: 500 }
    );
  }
}
