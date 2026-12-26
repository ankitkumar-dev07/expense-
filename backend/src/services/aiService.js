export async function askFinance(question, context) {
  const base = process.env.AI_BASE_URL,
    provider = process.env.AI_PROVIDER || 'ollama';
  if (!base) throw new Error('AI_BASE_URL is not configured');
  const response = await fetch(`${base.replace(/\/$/, '')}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(process.env.AI_API_KEY
        ? { Authorization: `Bearer ${process.env.AI_API_KEY}` }
        : {}),
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL || 'llama3.2',
      messages: [
        {
          role: 'system',
          content: `You are Finora, a cautious personal finance assistant. Use only supplied aggregate data. Do not claim to be a licensed advisor. Never request credentials. Context: ${JSON.stringify(context)}`,
        },
        { role: 'user', content: question },
      ],
      temperature: 0.3,
    }),
  });
  if (!response.ok) throw new Error(`AI provider returned ${response.status}`);
  const data = await response.json();
  return (
    data.choices?.[0]?.message?.content || 'I could not generate a response.'
  );
}
