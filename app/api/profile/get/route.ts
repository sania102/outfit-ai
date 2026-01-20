import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: NextRequest) {
  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const clerkId = searchParams.get('clerkId');

    console.log('🔥 PROFILE GET API HIT');
    console.log('🆔 clerkId:', clerkId);

    if (!clerkId) {
      return NextResponse.json({ error: 'Missing clerkId' }, { status: 400 });
    }

    const user = await User.findOne({ clerkId });

    console.log('📦 User from DB:', user);

    return NextResponse.json(user);
  } catch (error) {
    console.error('❌ Profile get error:', error);
    return NextResponse.json({ error: 'Error fetching profile' }, { status: 500 });
  }
}
