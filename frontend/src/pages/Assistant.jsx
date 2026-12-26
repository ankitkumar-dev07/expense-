import { useState } from 'react';
import api from '../services/api';
import { Sparkles, Send } from 'lucide-react';
export default function Assistant() {
  const [q, setQ] = useState(''),
    [messages, setMessages] = useState([]),
    [busy, setBusy] = useState(false);
  async function send(e) {
    e.preventDefault();
    if (!q.trim()) return;
    const question = q;
    setQ('');
    setMessages((m) => [...m, { role: 'user', text: question }]);
    setBusy(true);
    try {
      const { data } = await api.post('/ai/chat', { question });
      setMessages((m) => [...m, { role: 'ai', text: data.answer }]);
    } catch (e) {
      setMessages((m) => [
        ...m,
        {
          role: 'ai',
          text:
            e.response?.data?.message ||
            'AI is currently unavailable. Configure an AI provider in backend environment.',
        },
      ]);
    } finally {
      setBusy(false);
    }
  }
  return (
    <>
      <div className="eyebrow">A MORE INTELLIGENT MONEY CONVERSATION</div>
      <h1 className="page-title">Finora AI assistant</h1>
      <div className="panel mt-6 flex min-h-[65vh] flex-col p-5">
        <div className="flex items-center gap-3 border-b border-line pb-4">
          <div className="rounded-xl bg-ivory p-3 text-wine-800">
            <Sparkles />
          </div>
          <div>
            <b>Finora</b>
            <div className="text-xs text-muted">
              Your personal finance companion
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-4 overflow-y-auto py-5">
          {!messages.length && (
            <div className="mx-auto max-w-lg py-12 text-center">
              <Sparkles className="mx-auto text-wine-500" size={30} />
              <h2 className="mt-4 font-serif text-2xl">
                What would you like to understand?
              </h2>
              <p className="mt-2 text-sm text-muted">
                Ask about your spending, budgets, or savings. Answers use your
                recent financial records.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {[
                  'How much did I spend recently?',
                  'Where does most of my money go?',
                  'How can I save more?',
                ].map((x) => (
                  <button
                    onClick={() => setQ(x)}
                    className="secondary-btn"
                    key={x}
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>
          )}
          {messages.map((m, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl p-4 text-sm leading-6 ${m.role === 'user' ? 'ml-auto bg-wine-900 text-white' : 'bg-ivory'}`}
            >
              <div className="mb-1 text-[10px] font-bold uppercase tracking-widest opacity-60">
                {m.role === 'user' ? 'You' : 'Finora AI'}
              </div>
              {m.text}
            </div>
          ))}
          {busy && (
            <div className="text-sm text-muted">Finora is thinking…</div>
          )}
        </div>
        <form onSubmit={send} className="flex gap-2 border-t border-line pt-4">
          <input
            className="field mt-0"
            placeholder="Ask about your finances…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <button disabled={busy} className="primary-btn">
            <Send size={17} />
          </button>
        </form>
        <p className="mt-3 text-center text-[10px] text-muted">
          AI responses are informational, not personalized investment or tax
          advice.
        </p>
      </div>
    </>
  );
}
