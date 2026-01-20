import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function POST(req: NextRequest) {
  try {
    console.log('🔥 PROFILE SAVE API HIT');

    await connectToDatabase();

    const body = await req.json();
    console.log('📦 Incoming body:', body);

    const {
      clerkId,
      gender,
      height,
      weight,
      bodyType,
      skinTone,
      stylePreference,
      colorPreference,
    } = body;

    if (!clerkId) {
      console.log('❌ Missing clerkId');
      return NextResponse.json({ error: 'Missing clerkId' }, { status: 400 });
    }

    const user = await User.findOneAndUpdate(
      { clerkId },
      {
        clerkId,
        gender,
        height,
        weight,
        bodyType,
        skinTone,
        stylePreference,
        colorPreference,
        profileSetupComplete: true,
      },
      { new: true, upsert: true }
    );

    console.log('✅ Saved user:', user);

    return NextResponse.json({ success: true, user });
  } catch (error) {
    console.error('❌ Profile save error:', error);
    return NextResponse.json({ error: 'Error saving profile' }, { status: 500 });
  }
}
