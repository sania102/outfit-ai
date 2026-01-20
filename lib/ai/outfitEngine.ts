type WardrobeItem = {
  _id: string;
  category: string;
  imageUrl: string;
  color?: string;
};

type UserProfile = {
  gender: string;
  bodyType: string;
  stylePreference: string;
  colorPreference: string;
};

export function generateOutfit({
  wardrobe,
  profile,
  occasion,
}: {
  wardrobe: WardrobeItem[];
  profile: UserProfile;
  occasion: string;
}) {
  // Group by category
  const tops = wardrobe.filter((i) => i.category === 'tops');
  const bottoms = wardrobe.filter((i) => i.category === 'bottoms');
  const dresses = wardrobe.filter((i) => i.category === 'dresses');
  const outerwear = wardrobe.filter((i) => i.category === 'outerwear');
  const shoes = wardrobe.filter((i) => i.category === 'shoes');
  const accessories = wardrobe.filter((i) => i.category === 'accessories');

  let outfit: any = {
    top: null,
    bottom: null,
    dress: null,
    outerwear: null,
    shoes: null,
    accessories: [],
    missingItems: [],
    reason: '',
  };

  // ========== CORE LOGIC ==========

  // Rule 1: If style is ethnic → prefer dress
  if (profile.stylePreference.toLowerCase() === 'ethnic' && dresses.length > 0) {
    outfit.dress = dresses[0];
  }

  // Rule 2: If no dress selected → use top + bottom
  if (!outfit.dress) {
    if (tops.length > 0 && bottoms.length > 0) {
      outfit.top = tops[0];
      outfit.bottom = bottoms[0];
    }
  }

  // Rule 3: Outerwear for cold / formal
  if (
    occasion.toLowerCase().includes('winter') ||
    occasion.toLowerCase().includes('office') ||
    occasion.toLowerCase().includes('formal')
  ) {
    if (outerwear.length > 0) {
      outfit.outerwear = outerwear[0];
    }
  }

  // Rule 4: Shoes
  if (shoes.length > 0) {
    outfit.shoes = shoes[0];
  } else {
    outfit.missingItems.push({
      item: 'Shoes',
      reason: 'Every outfit needs suitable footwear',
    });
  }

  // Rule 5: Accessories (optional)
  if (accessories.length > 0) {
    outfit.accessories = accessories.slice(0, 2);
  }

  // Rule 6: Reason
  outfit.reason = `This outfit matches your ${profile.stylePreference} style and is suitable for ${occasion}.`;

  return outfit;
}
