export function detectContext(prompt: string) {
  const text = prompt.toLowerCase();

  const occasion =
    text.includes('gym') || text.includes('workout')
      ? 'gym'
      : text.includes('party') || text.includes('club')
      ? 'party'
      : text.includes('office') || text.includes('meeting')
      ? 'formal'
      : text.includes('date')
      ? 'date'
      : 'casual';

  const weather =
    text.includes('hot') || text.includes('summer')
      ? 'hot'
      : text.includes('cold') || text.includes('winter')
      ? 'cold'
      : 'normal';

  const mood =
    text.includes('energetic')
      ? 'energetic'
      : text.includes('relaxed')
      ? 'relaxed'
      : text.includes('romantic')
      ? 'romantic'
      : 'neutral';

  const culture =
    text.includes('indian')
      ? 'indian'
      : text.includes('western')
      ? 'western'
      : 'western';

  return { occasion, weather, mood, culture };
}

export function allowedCategories(occasion: string) {
  switch (occasion) {
    case 'gym':
      return ['tops', 'bottoms', 'shoes'];
    case 'party':
      return ['dresses', 'tops', 'bottoms', 'accessories', 'shoes'];
    case 'formal':
      return ['tops', 'bottoms', 'outerwear', 'shoes'];
    case 'date':
      return ['dresses', 'tops', 'bottoms', 'accessories'];
    default:
      return ['tops', 'bottoms', 'dresses', 'outerwear', 'shoes', 'accessories'];
  }
}
