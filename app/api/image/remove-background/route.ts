import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // 🔹 REMOVE BASE64 PREFIX
    const base64Data = imageBase64.replace(
      /^data:image\/\w+;base64,/,
      ''
    );

    // 🔹 CONVERT BASE64 → UINT8ARRAY → BLOB
    const byteArray = Uint8Array.from(
      Buffer.from(base64Data, 'base64')
    );

    const imageBlob = new Blob([byteArray], {
      type: 'image/png',
    });

    // 🔹 FORM DATA
    const formData = new FormData();
    formData.append('image_file', imageBlob, 'image.png');
    formData.append('size', 'auto');

    // 🔹 CALL REMOVE.BG API
    const response = await fetch(
      'https://api.remove.bg/v1.0/removebg',
      {
        method: 'POST',
        headers: {
          'X-Api-Key': process.env.REMOVE_BG_API_KEY!,
        },
        body: formData,
      }
    );

    if (!response.ok) {
      const text = await response.text();
      console.error('❌ Remove.bg error:', text);
      return NextResponse.json(
        { error: 'Background removal failed' },
        { status: 500 }
      );
    }

    const buffer = await response.arrayBuffer();
    const cleanedBase64 =
      `data:image/png;base64,${Buffer.from(buffer).toString('base64')}`;

    return NextResponse.json({
      cleanedImage: cleanedBase64,
    });
  } catch (error) {
    console.error('❌ Background removal failed:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
