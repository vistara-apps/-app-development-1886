import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || '',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export const aiService = {
  async generateLandingPage(prompt, projectType = 'landing-page') {
    try {
      const systemPrompt = `You are an expert web designer and copywriter. Generate a complete landing page structure based on the user's prompt. Return a JSON object with the following structure:

{
  "title": "Page title",
  "description": "Meta description",
  "sections": [
    {
      "type": "hero",
      "content": {
        "headline": "Main headline",
        "subheadline": "Supporting text",
        "cta": "Call to action text",
        "backgroundType": "gradient" // or "image" or "color"
      }
    },
    {
      "type": "features",
      "content": {
        "title": "Section title",
        "features": [
          {
            "title": "Feature title",
            "description": "Feature description",
            "icon": "icon-name"
          }
        ]
      }
    },
    {
      "type": "testimonials",
      "content": {
        "title": "Section title",
        "testimonials": [
          {
            "quote": "Testimonial text",
            "author": "Author name",
            "role": "Author role",
            "company": "Company name"
          }
        ]
      }
    },
    {
      "type": "cta",
      "content": {
        "headline": "CTA headline",
        "description": "CTA description",
        "buttonText": "Button text"
      }
    }
  ]
}

Make sure the content is compelling, professional, and tailored to the user's specific needs.`

      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Create a ${projectType} for: ${prompt}` }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })

      const content = response.choices[0].message.content
      
      // Try to parse JSON, fallback to structured content if it fails
      try {
        return JSON.parse(content)
      } catch (e) {
        // Fallback structure if JSON parsing fails
        return {
          title: "Generated Landing Page",
          description: "AI-generated landing page",
          sections: [
            {
              type: "hero",
              content: {
                headline: "Welcome to Your New Landing Page",
                subheadline: content.substring(0, 200) + "...",
                cta: "Get Started",
                backgroundType: "gradient"
              }
            }
          ]
        }
      }
    } catch (error) {
      console.error('AI Generation Error:', error)
      throw new Error('Failed to generate content. Please try again.')
    }
  },

  async improvePage(currentContent, improvement) {
    try {
      const response = await openai.chat.completions.create({
        model: "google/gemini-2.0-flash-001",
        messages: [
          {
            role: "system",
            content: "You are a conversion optimization expert. Improve the provided landing page content based on the user's request. Return the improved content in the same JSON format."
          },
          {
            role: "user",
            content: `Current content: ${JSON.stringify(currentContent)}

Improvement request: ${improvement}

Please improve the content and return it in the same JSON structure.`
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      })

      const content = response.choices[0].message.content
      return JSON.parse(content)
    } catch (error) {
      console.error('AI Improvement Error:', error)
      throw new Error('Failed to improve content. Please try again.')
    }
  }
}