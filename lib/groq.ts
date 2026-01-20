import Groq from 'groq-sdk';

export const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function generateOutfitRecommendations(
  userProfile: any,
  wardrobeItems: any[],
  occasion: string
) {
  try {
    const wardrobeDescription = wardrobeItems
      .map(
        (item: any) =>
          `${item.category}: ${item.color ? item.color : 'color not specified'}`
      )
      .join(', ');

    const prompt = `You are an AI fashion stylist. Based on the user's body type, skin tone, and the occasion, recommend 3 complete outfits from their wardrobe.

User Profile:
- Height: ${userProfile.height}
- Weight: ${userProfile.weight}
- Body Type: ${userProfile.bodyType}
- Skin Tone: ${userProfile.skinTone}
- Style Preference: ${userProfile.stylePreference}
- Color Preference: ${userProfile.colorPreference}

Available Wardrobe Items:
${wardrobeDescription}

Occasion: ${occasion}

Please provide 3 different outfit recommendations. For each outfit, include:
1. Which items to wear together
2. Why this combination suits the user
3. How to style it

Format as JSON with array of 3 outfits, each with: { outfit_number, items: [], reasoning: "", styling_tips: "" }`;

    const message = await groq.messages.create({
      model: 'mixtral-8x7b-32768',
      max_tokens: 2048,
      messages: [
        {
          role: 'user',
          content: prompt,
        },
      ],
    });

    const responseText =
      message.content[0].type === 'text' ? message.content[0].text : '';
    
    const jsonMatch = responseText.match(/\[[\s\S]*\]/);
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    return JSON.parse(responseText);
  } catch (error) {
    console.error('Error generating outfit recommendations:', error);
    throw error;
  }
}
