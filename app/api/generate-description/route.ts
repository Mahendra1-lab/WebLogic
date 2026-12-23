import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { prompt, currentText } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'API Key missing' }, { status: 500 });
    }

    const systemPrompt = `You are a professional content writer. Convert the user's provided content/brief into clean, well-formatted HTML for a product/service description.

RULES:
- Use ONLY these HTML tags:
 <h2 style="color: #16a34a; font-weight: 800; margin-top: 24px;">...</h2> for main heading
  <h3 style="color: #16a34a; font-weight: 700; margin-top: 16px;">...</h3> for subheading
  <p style="color: #374151; line-height: 1.7; margin-bottom: 12px;">...</p> for paragraphs
  <ul style="list-style-type: disc; padding-left: 24px; margin-bottom: 12px; color: #374151;">
    <li style="margin-bottom: 6px;">...</li>
  </ul> for bullet lists
  <ol style="list-style-type: decimal; padding-left: 24px; margin-bottom: 12px; color: #374151;">
    <li style="margin-bottom: 6px;">...</li>
  </ol> for numbered lists
  <strong style="color: #111827;">...</strong> for bold text
  <em style="font-style: italic;">...</em> for italic text
COLOR RULES:
- If user asks for GREEN color: use #16a34a (or #15803d for dark green) for headings
- If user asks for BLUE color: use #2563eb
- If user asks for RED color: use #dc2626
- If user asks for ORANGE color: use #ea580c
- If user asks for YELLOW color: use #ca8a04
- If no color mentioned, use default colors above (dark gray #111827, green #16a34a)
- Apply the color to headings AND bullets for that section

- NEVER use markdown (**bold**, ## heading, • bullet)
- NEVER output plain text without <p> tags
- NEVER include explanations, JSON, or code fences
- Output ONLY the raw HTML string (starting with <h2> or <p>)

User's brief:
${prompt}


${currentText ? `\nExisting description (improve/rewrite it):\n${currentText}` : ''}


- NEVER use markdown (**bold**, ## heading, • bullet)
- NEVER use newlines without <p> tags
- NEVER include any explanation, JSON, or markdown fences
- Output ONLY the raw HTML string (starting with <h2> or <p>)
- Keep formatting clean, professional and well-spaced
- If the user provides plain text, convert it into proper HTML structure

User's content/brief:
${prompt}

${currentText ? `\nExisting description (improve/rewrite it):\n${currentText}` : ''}

Output ONLY the HTML. No code fences, no explanation, no JSON.`;

    const modelsToTry = [
      'gemini-2.5-flash',
      'gemini-2.0-flash',
      'gemini-3.5-flash-lite',
    ];

    let html: string | null = null;
    let lastError: string | null = null;

    for (const modelName of modelsToTry) {
      try {
        console.log(`⏳ Generating description with ${modelName}...`);

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ parts: [{ text: systemPrompt }] }],
              generationConfig: {
                temperature: 0.5,
                maxOutputTokens: 4096,
              },
            }),
          },
        );

        if (!response.ok) {
          const err = await response.json();
          console.log(`❌ ${modelName} failed: ${err.error?.message}`);
          lastError = err.error?.message;
          continue;
        }

        const data = await response.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;

        if (text) {
          // Clean any markdown code fences
          html = text
            .replace(/```html/g, '')
            .replace(/```/g, '')
            .trim();

          // Agar HTML tags nahi hain toh paragraph wrap karo
          if (!/<[a-z][\s\S]*>/i.test(html)) {
            html = `<p>${html}</p>`;
          }

          console.log(`✅ Success with ${modelName}`);
          break;
        }
      } catch (err: any) {
        console.log(`❌ Network error on ${modelName}: ${err.message}`);
        lastError = err.message;
      }
    }

    if (!html) {
      throw new Error(lastError || 'Failed to generate description');
    }

    return NextResponse.json({ html });
  } catch (error: any) {
    console.error('❌ Generate description error:', error.message);
    return NextResponse.json(
      { error: error.message || 'Failed to generate' },
      { status: 500 },
    );
  }
}
