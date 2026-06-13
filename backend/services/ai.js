// AI Service using OpenRouter API
// Supports multiple AI models through OpenRouter

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || "google/gemini-2.5-flash-lite";
const OPENROUTER_BASE_URL = "https://openrouter.ai/api/v1";

async function extractEntities(complaintText) {
  try {
    if (!OPENROUTER_API_KEY) {
      console.error('OPENROUTER_API_KEY not set in environment');
      return [];
    }

    const prompt = `Extract criminal identifiers from this complaint:

${complaintText}

Return ONLY a JSON array (no markdown, no explanation):
[
  {"type": "person", "value": "Ram Bahadur"},
  {"type": "phone", "value": "+977-9812345678"},
  {"type": "account", "value": "1234567890"},
  {"type": "bank", "value": "Nepal Bank"},
  {"type": "location", "value": "Kathmandu"},
  {"type": "organization", "value": "ABC Company"}
]

Supported types: person, phone, account, bank, location, organization
Extract suspect/scammer names as person type.
Normalize Nepal phones to +977 format.
Extract bank account numbers as account type.
Extract financial institution names as bank type.`;

    const response = await fetch(`${OPENROUTER_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "HTTP-Referer": "https://github.com/prahari-nexus",
        "X-Title": "Prahari Nexus Intelligence System",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OPENROUTER_MODEL,
        messages: [
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.1,
        max_tokens: 1000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('OpenRouter API error:', response.status, errorText);
      return [];
    }

    const data = await response.json();
    const text = data.choices[0]?.message?.content || "";

    // Extract JSON from response (might be wrapped in markdown code blocks)
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      console.error('No JSON found in AI response:', text);
      return [];
    }

    const entities = JSON.parse(jsonMatch[0]);
    console.log(`✓ Extracted ${entities.length} entities using ${OPENROUTER_MODEL}`);
    return entities;

  } catch (error) {
    console.error('AI extraction failed:', error.message);
    return []; // Return empty array, complaint still saved
  }
}

module.exports = { extractEntities };
