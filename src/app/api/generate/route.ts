import { OpenAI } from 'openai';
export async function POST(req: Request) {
  const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  const { input } = await req.json();
  const { dungeonType, floorCount, difficultyCurve, theme, algorithm } = input;
  const prompt = `You are an expert procedural dungeon designer. Generate a complete dungeon seed design using the ${algorithm} algorithm.\n\nDungeon Type: ${dungeonType}\nFloors: ${floorCount}\nDifficulty Curve: ${difficultyCurve}\nTheme: ${theme}\n\nProvide:\n1. Dungeon Seed Concept & Lore (one paragraph)\n2. Floor-by-Floor Layout Description (ASCII or spatial)\n3. Room Generation Rules (${algorithm} algorithm parameters)\n4. Key Rooms per Floor (boss room, treasure, secret, shop/rest)\n5. Monster Density & Encounter Design per Floor\n6. Trap & Puzzle Placement Strategy\n7. Connectivity & Backtracking Design\n8. Procedural Generation Seed Parameters (for reproducible seeds)\n\nBe precise, detailed, and practical for implementation.` ;
  const completion = await openai.chat.completions.create({ model: 'deepseek-chat', messages: [{ role: 'user', content: prompt }], max_tokens: 1500 });
  return Response.json({ result: completion.choices[0].message.content });
}
