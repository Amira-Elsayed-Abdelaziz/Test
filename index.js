import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const content = [
  "This text will be converted to an embedding.",
];

async function main() {
  const response = await ai.models.embedContent({
    model: 'gemini-embedding-001',
    contents: content,
  });

  console.log(response.embeddings);
}

main();
