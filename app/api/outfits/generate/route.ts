import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import User from '@/models/User';
import Wardrobe from '@/models/Wardrobe';

export async function POST(req: NextRequest) {
  try {
    console.log('🔥 OUTFIT GENERATE API HIT');

    await connectToDatabase();

    const { clerkId, prompt } = await req.json();

    if (!clerkId || !prompt) {
      return NextResponse.json(
        { error: 'Missing clerkId or prompt' },
        { status: 400 }
      );
    }

    const user = await User.findOne({ clerkId });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const wardrobeItems = await Wardrobe.find({ clerkId });

    if (!wardrobeItems || wardrobeItems.length === 0) {
      return NextResponse.json({ error: 'Wardrobe is empty' }, { status: 400 });
    }

    // -------------------------------
    // 1. INTENT DETECTION (RULE BASED)
    // -------------------------------
    const text = prompt.toLowerCase();

    let intent: 'gym' | 'party' | 'formal' | 'casual' | 'office' = 'casual';

    if (text.includes('gym') || text.includes('workout')) intent = 'gym';
    else if (text.includes('party') || text.includes('club') || text.includes('birthday')) intent = 'party';
    else if (text.includes('office') || text.includes('meeting') || text.includes('work')) intent = 'office';
    else if (text.includes('formal') || text.includes('wedding') || text.includes('function')) intent = 'formal';
    else intent = 'casual';

    console.log('🧠 Detected intent:', intent);

    // -------------------------------
    // 2. CATEGORY FILTERING
    // -------------------------------
    const tops = wardrobeItems.filter((i: any) => i.category === 'tops');
    const bottoms = wardrobeItems.filter((i: any) => i.category === 'bottoms');
    const dresses = wardrobeItems.filter((i: any) => i.category === 'dresses');
    const outerwear = wardrobeItems.filter((i: any) => i.category === 'outerwear');
    const shoes = wardrobeItems.filter((i: any) => i.category === 'shoes');
    const accessories = wardrobeItems.filter((i: any) => i.category === 'accessories');

    // -------------------------------
    // 3. SMART PICKING LOGIC
    // -------------------------------
    function pickRandom(arr: any[]) {
      if (!arr || arr.length === 0) return null;
      return arr[Math.floor(Math.random() * arr.length)];
    }

    let selectedTop = null;
    let selectedBottom = null;
    let selectedDress = null;
    let selectedShoes = null;
    let selectedOuterwear = null;
    let selectedAccessory = null;

    if (intent === 'gym') {
      selectedTop = pickRandom(tops);
      selectedBottom = pickRandom(bottoms);
      selectedShoes = pickRandom(shoes);
    }

    else if (intent === 'party') {
      if (dresses.length > 0) {
        selectedDress = pickRandom(dresses);
      } else {
        selectedTop = pickRandom(tops);
        selectedBottom = pickRandom(bottoms);
      }
      selectedAccessory = pickRandom(accessories);
      selectedShoes = pickRandom(shoes);
    }

    else if (intent === 'formal' || intent === 'office') {
      selectedTop = pickRandom(tops);
      selectedBottom = pickRandom(bottoms);
      selectedOuterwear = pickRandom(outerwear);
      selectedShoes = pickRandom(shoes);
    }

    else {
      // casual
      if (dresses.length > 0 && Math.random() > 0.5) {
        selectedDress = pickRandom(dresses);
      } else {
        selectedTop = pickRandom(tops);
        selectedBottom = pickRandom(bottoms);
      }
      selectedShoes = pickRandom(shoes);
      selectedAccessory = pickRandom(accessories);
    }

    // -------------------------------
    // 4. CLEAN RESPONSE FORMAT
    // -------------------------------
    const outfit = {
      top: selectedTop
        ? {
            _id: selectedTop._id,
            imageUrl: selectedTop.imageUrl,
            category: selectedTop.category,
          }
        : null,

      bottom: selectedBottom
        ? {
            _id: selectedBottom._id,
            imageUrl: selectedBottom.imageUrl,
            category: selectedBottom.category,
          }
        : null,

      dress: selectedDress
        ? {
            _id: selectedDress._id,
            imageUrl: selectedDress.imageUrl,
            category: selectedDress.category,
          }
        : null,

      outerwear: selectedOuterwear
        ? {
            _id: selectedOuterwear._id,
            imageUrl: selectedOuterwear.imageUrl,
            category: selectedOuterwear.category,
          }
        : null,

      shoes: selectedShoes
        ? {
            _id: selectedShoes._id,
            imageUrl: selectedShoes.imageUrl,
            category: selectedShoes.category,
          }
        : null,

      accessory: selectedAccessory
        ? {
            _id: selectedAccessory._id,
            imageUrl: selectedAccessory.imageUrl,
            category: selectedAccessory.category,
          }
        : null,

      reason: `This outfit is selected based on your "${intent}" request and your personal style preferences.`,
    };

    console.log('✅ Generated Outfit:', outfit);

    return NextResponse.json({ result: outfit }, { status: 200 });
  } catch (error) {
    console.error('Generate outfit error:', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
