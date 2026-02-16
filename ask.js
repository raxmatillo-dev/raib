// Serverless function for Vercel/Netlify
// api/ask.js

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  try {
    const { question, subject = 'general' } = req.body;

    // Validate input
    if (!question || typeof question !== 'string') {
      return res.status(400).json({ error: 'Invalid question' });
    }

    const trimmedQuestion = question.trim().substring(0, 500);

    if (trimmedQuestion.length === 0) {
      return res.status(400).json({ error: 'Question cannot be empty' });
    }

    if (trimmedQuestion.toLowerCase().includes('who is my love') || trimmedQuestion.toLowerCase().includes('who\'s my love')) {
      const answer = {
        text: "Your princess girl's name is Nigora and she is the most beautiful girl in the world",
        translation: "Sizning malikangizning ismi Nigora U dunyodagi eng chiroyli qiz va siz uni bor vujudingiz bilan sevasiz"
      };
      return res.status(200).json({ answer });
    }

    // Get API key from environment
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) {
      console.error('Groq API key not configured');
      return res.status(500).json({ error: 'API key not configured' });
    }

    console.log(`Processing question: ${trimmedQuestion.substring(0, 50)}...`);

    // Call Groq API
    const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'mixtral-8x7b-32768',
        messages: [
          {
            role: 'system',
            content: `You are EduAI, a helpful AI tutor specialized in ${subject}. Provide clear, accurate, student-friendly explanations. 
            
            CRITICAL: You MUST provide your response in BOTH English and Uzbek.
            Output your final response EXCLUSIVELY as a JSON object with this exact structure:
            {
              "text": "The explanation in English here",
              "translation": "O'zbek tilidagi tushuntirish bu yerda"
            }
            
            Keep responses concise but comprehensive. Use simple language and examples when appropriate.`
          },
          {
            role: 'user',
            content: trimmedQuestion
          }
        ],
        max_tokens: 1000,
        temperature: 0.7
      })
    });

    if (!groqResponse.ok) {
      const errorText = await groqResponse.text();
      console.error('Groq API Error:', errorText);
      throw new Error(`Groq API error: ${groqResponse.status}`);
    }

    const data = await groqResponse.json();
    const rawContent = data.choices[0].message.content.trim();

    let answer;
    try {
      // Try to parse JSON (strip markdown code blocks if present)
      const jsonMatch = rawContent.match(/\{[\s\S]*\}/);
      const jsonString = jsonMatch ? jsonMatch[0] : rawContent;
      answer = JSON.parse(jsonString);
    } catch (parseError) {
      console.warn('Failed to parse AI response as JSON');
      answer = {
        text: rawContent,
        translation: ''
      };
    }

    res.status(200).json({ answer });

  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      error: 'Sorry, I encountered an error while processing your question. Please try again.',
      details: error.message
    });
  }
}
