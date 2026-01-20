import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import GeneratedOutfit from '@/models/GeneratedOutfit';

export async function POST(req: NextRequest) {
  try {
    await connectToDatabase();

    const { clerkId, outfit, prompt } = await req.json();

    if (!clerkId || !outfit) {
      return NextResponse.json(
        { error: 'Missing required data' },
        { status: 400 }
      );
    }

    const saved = await GeneratedOutfit.create({
      clerkId,
      prompt: prompt || '',
      response: JSON.stringify(outfit), // ✅ FIX
    });

    return NextResponse.json(
      { message: 'Outfit saved successfully', saved },
      { status: 200 }
    );
  } catch (error) {
    console.error('❌ Save outfit error:', error);
    return NextResponse.json(
      { error: 'Failed to save outfit' },
      { status: 500 }
    );
  }
}
