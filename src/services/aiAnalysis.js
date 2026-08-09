const MOCK_FOODS = [
  { name: 'Vegetable Rice', category: 'Cooked Vegetarian Meal', servings: 40, vegetarian: true },
  { name: 'Mixed Vegetable Curry', category: 'Cooked Vegetarian Meal', servings: 30, vegetarian: true },
  { name: 'Chicken Biryani', category: 'Cooked Non-Veg Meal', servings: 35, vegetarian: false },
  { name: 'Chapati & Dal', category: 'Cooked Vegetarian Meal', servings: 50, vegetarian: true },
  { name: 'Sandwich Platters', category: 'Packaged Food', servings: 20, vegetarian: true },
  { name: 'Fruit Salad', category: 'Fruits & Vegetables', servings: 15, vegetarian: true },
  { name: 'Pasta with Sauce', category: 'Cooked Vegetarian Meal', servings: 25, vegetarian: true },
  { name: 'Bread Rolls', category: 'Bakery Items', servings: 30, vegetarian: true },
]

function computeUrgency(pickupBefore) {
  if (!pickupBefore) return { level: 'medium', label: 'Medium', hours: 3 }

  const now = new Date()
  const [time, period] = pickupBefore.split(' ')
  let [hours, minutes] = time.split(':').map(Number)
  if (period === 'PM' && hours !== 12) hours += 12
  if (period === 'AM' && hours === 12) hours = 0

  const deadline = new Date()
  deadline.setHours(hours, minutes, 0, 0)
  if (deadline < now) deadline.setDate(deadline.getDate() + 1)

  const diffHours = (deadline - now) / (1000 * 60 * 60)

  if (diffHours <= 2) return { level: 'high', label: 'High', hours: Math.max(1, Math.round(diffHours)) }
  if (diffHours <= 4) return { level: 'medium', label: 'Medium', hours: Math.round(diffHours) }
  return { level: 'low', label: 'Low', hours: Math.round(diffHours) }
}

function generateDescription(food, vegetarian) {
  const diet = vegetarian ? 'vegetarian' : 'non-vegetarian'
  return `Freshly prepared ${diet} ${food.toLowerCase()} suitable for immediate redistribution. Safe for consumption within recommended pickup window.`
}

function mockAnalysis({ foodName, description, pickupBefore }) {
  const matched = MOCK_FOODS.find((f) =>
    foodName?.toLowerCase().includes(f.name.toLowerCase().split(' ')[0])
  ) || MOCK_FOODS[Math.floor(Math.random() * MOCK_FOODS.length)]

  const name = foodName || matched.name
  const urgency = computeUrgency(pickupBefore)

  return {
    foodName: name,
    estimatedServings: matched.servings + Math.floor(Math.random() * 10 - 5),
    urgency: urgency.level,
    urgencyLabel: urgency.label,
    urgencyMessage: `Pickup recommended within ${urgency.hours} hour${urgency.hours !== 1 ? 's' : ''}`,
    category: matched.category,
    isVegetarian: matched.vegetarian,
    description: description || generateDescription(name, matched.vegetarian),
    confidence: 0.85 + Math.random() * 0.1,
  }
}

async function geminiEndpointAnalysis({ imageBase64, foodName, description, pickupBefore }) {
  // Client-side: forward the request to a serverless endpoint that holds the GEMINI_API_KEY server-side.
  try {
    const res = await fetch('/api/gemini-analyze', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64, foodName, description, pickupBefore }),
    })
    if (!res.ok) return null
    const data = await res.json()
    return data
  } catch (err) {
    return null
  }
}

export async function analyzeFood({ imageFile, foodName, description, pickupBefore }) {
  await new Promise((r) => setTimeout(r, 2500))

  let imageBase64 = null
  if (imageFile) {
    imageBase64 = await new Promise((resolve) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.readAsDataURL(imageFile)
    })
  }

  try {
    const aiResult = await geminiEndpointAnalysis({ imageBase64, foodName, description, pickupBefore })
    if (aiResult) return aiResult
  } catch {
    // fall through to mock
  }

  return mockAnalysis({ foodName, description, pickupBefore })
}

export function estimateCO2(meals) {
  return (meals * 0.75).toFixed(1)
}
