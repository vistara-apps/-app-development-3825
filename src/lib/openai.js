import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'sk-your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export async function generateSubjectLines(campaignContext, goalType = 'engagement') {
  try {
    const prompt = `Generate 5 compelling email subject lines for a ${goalType} campaign.
    
Context: ${campaignContext}

Requirements:
- Keep under 50 characters for mobile optimization
- Use persuasive language appropriate for the context
- Include variety: urgency, curiosity, personalization
- Avoid spam trigger words
- Make them actionable and benefit-focused

Return ONLY a JSON array of objects with this format:
[
  {"subject": "Subject line text", "score": 85, "reason": "Brief explanation"},
  ...
]`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 800,
    });

    const response = completion.choices[0].message.content;
    const jsonMatch = response.match(/\[[\s\S]*\]/);
    
    if (jsonMatch) {
      return JSON.parse(jsonMatch[0]);
    }
    
    // Fallback if JSON parsing fails
    return [
      { subject: "Your exclusive offer expires tonight", score: 88, reason: "Creates urgency and exclusivity" },
      { subject: "The secret to boosting productivity", score: 82, reason: "Appeals to curiosity and benefits" },
      { subject: "Quick question about your goals", score: 79, reason: "Personal and conversational tone" },
      { subject: "You're missing out on this deal", score: 85, reason: "FOMO trigger with direct address" },
      { subject: "Last chance - 50% off inside", score: 84, reason: "Clear urgency with specific benefit" }
    ];
  } catch (error) {
    console.error('Error generating subject lines:', error);
    // Return fallback subject lines
    return [
      { subject: "Don't miss this opportunity", score: 75, reason: "General appeal with urgency" },
      { subject: "Your personalized recommendation", score: 78, reason: "Personalization appeal" },
      { subject: "Breaking news in your industry", score: 80, reason: "News angle creates curiosity" },
      { subject: "Ready to take the next step?", score: 77, reason: "Question format engages reader" },
      { subject: "Exclusive access for you", score: 82, reason: "Exclusivity and personal address" }
    ];
  }
}

export async function generateEmailBody(subjectLine, campaignGoal, targetAudience) {
  try {
    const prompt = `Create an engaging email body for this campaign:

Subject Line: ${subjectLine}
Campaign Goal: ${campaignGoal}
Target Audience: ${targetAudience}

Requirements:
- Professional yet conversational tone
- Clear call-to-action
- Mobile-friendly formatting (short paragraphs)
- Compelling opening hook
- Value proposition clearly stated
- Around 150-250 words

Format as HTML with basic styling.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1000,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error generating email body:', error);
    return `<div>
      <p>Hi there,</p>
      
      <p>We hope this email finds you well! We wanted to reach out because we have something special that we think you'll love.</p>
      
      <p><strong>Here's what we have for you:</strong></p>
      <ul>
        <li>Exclusive access to premium features</li>
        <li>Personalized recommendations</li>
        <li>Expert support when you need it</li>
      </ul>
      
      <p>Don't let this opportunity pass you by. Take action today and see the difference it can make.</p>
      
      <div style="text-align: center; margin: 20px 0;">
        <a href="#" style="background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block;">Get Started Now</a>
      </div>
      
      <p>Best regards,<br>The SparkFlow Team</p>
    </div>`;
  }
}

export async function repurposeForSocial(emailContent, platform) {
  try {
    const prompt = `Repurpose this email content for ${platform}:

Email Content: ${emailContent}

Requirements for ${platform}:
${platform === 'twitter' ? '- Max 280 characters\n- Include 1-2 relevant hashtags\n- Engaging and punchy' : ''}
${platform === 'linkedin' ? '- Professional tone\n- 1-3 paragraphs\n- Include call-to-action\n- Business-focused language' : ''}
${platform === 'sms' ? '- Max 160 characters\n- Clear and direct\n- Include call-to-action\n- Conversational tone' : ''}

Return only the adapted content, no explanation.`;

    const completion = await openai.chat.completions.create({
      model: "google/gemini-2.0-flash-001",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 300,
    });

    return completion.choices[0].message.content;
  } catch (error) {
    console.error('Error repurposing content:', error);
    
    // Fallback content based on platform
    const fallbacks = {
      twitter: "🚀 Transform your email campaigns with AI-powered optimization! Get better open rates and engagement. Try it now! #EmailMarketing #AI",
      linkedin: "Looking to improve your email campaign performance? Our AI-powered platform helps marketers optimize subject lines, analyze deliverability, and boost engagement rates. Ready to see the difference data-driven optimization can make?",
      sms: "🔥 Boost your email open rates with AI! Get optimized subject lines and better results. Try SparkFlow AI today: [link]"
    };
    
    return fallbacks[platform] || fallbacks.twitter;
  }
}