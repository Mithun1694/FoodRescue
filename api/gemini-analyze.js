// Vercel serverless function for Gemini analysis.
// Place this file at /api/gemini-analyze.js in your project root. Vercel exposes it at /api/gemini-analyze.
// IMPORTANT: Set GEMINI_API_KEY in the Vercel (or server) environment. Do NOT expose it to client-side code or prefix with VITE_.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { imageBase64, foodName, description, pickupBefore } = req.body || {}
  const GEMINI_KEY = process.env.GEMINI_API_KEY
  if (!GEMINI_KEY) {
    return res.status(500).json({ error: 'Gemini API key not configured on the server (GEMINI_API_KEY)' })
  }

  // Build the message parts for the Generative Language API
  const textPart = {
    text: `You are a food analysis AI for a food rescue platform. Analyze this food donation and return JSON with the exact fields: foodName (string), estimatedServings (number), urgency (\"high\"|\"medium\"|\"low\"), category (string), isVegetarian (boolean), description (one sentence). Pickup deadline: ${pickupBefore || 'unknown'}. Name hint: ${foodName || 'unknown'}. Description: ${description || 'none'}`,
  }

  const parts = [textPart]

  if (imageBase64) {
    // Expect data URL like: data:<mime>;base64,<data>
    const [header, data] = imageBase64.split(',')
    const mimeType = header?.match(/data:(.*?);/)?.[1] || 'image/jpeg'
    parts.push({ inline_data: { mime_type: mimeType, data } })
  }

  const body = {
    contents: [{ parts }],
    generationConfig: {
      responseMimeType: 'application/json',
      temperature: 0.3,
    },
  }

  try {
    // Use a current Gemini model that supports image inputs and content generation
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_KEY}`
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      const text = await response.text()
      return res.status(response.status).json({ error: 'Gemini API error', details: text })
    }

    const data = await response.json()
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text || ''

    // Parse JSON returned by the model. The model is asked for application/json, but be defensive.
    try {
      const parsed = JSON.parse(text)
      return res.status(200).json(parsed)
    } catch (err) {
      const match = text.match(/\{[\s\S]*\}/)
      if (match) {
        try {
          const parsed2 = JSON.parse(match[0])
          return res.status(200).json(parsed2)
        } catch (e) {
          // fall through
        }
      }
      return res.status(200).json({ error: 'Could not parse model response as JSON', raw: text })
    }
  } catch (err) {
    return res.status(500).json({ error: 'Server error', details: err.message })
  }
}
