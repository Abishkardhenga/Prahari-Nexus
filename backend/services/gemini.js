const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

async function extractEntities(complaintText) {
  try {
    const prompt = `Extract criminal identifiers from this complaint:

${complaintText}

Return ONLY a JSON array (no markdown, no explanation):
[
  {"type": "NAME", "value": "Ram Bahadur"},
  {"type": "PHONE", "value": "+977-9812345678"},
  {"type": "EMAIL", "value": "scammer@email.com"},
  {"type": "SOCIAL_MEDIA", "value": "@username", "platform": "Instagram"},
  {"type": "CRYPTO_WALLET", "value": "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh"},
  {"type": "BANK_ACCOUNT", "value": "1234567890"}
]

Supported types: NAME, PHONE, EMAIL, SOCIAL_MEDIA, CRYPTO_WALLET, BANK_ACCOUNT
Extract suspect/scammer names as NAME type.
Normalize Nepal phones to +977 format.
For social media, include platform (Instagram, Facebook, TikTok, Twitter).`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Extract JSON from response (might be wrapped in markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error('No JSON found in Gemini response:', text);
      return [];
    }

    return JSON.parse(jsonMatch[0]);
  } catch (error) {
    console.error('Gemini extraction failed:', error.message);
    return []; // Return empty array, complaint still saved
  }
}

module.exports = { extractEntities };
