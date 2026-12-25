import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Loader2, Send, Sparkles, Trash2, User } from 'lucide-react';
import { AppLayout } from '@/components/layout/AppLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert } from '@/components/ui/alert';
import { useAuth } from '@/contexts/AuthContext';
import { useCareerData } from '@/contexts/CareerDataContext';
import { formatTime } from '@/lib/utils';

const STARTER_PROMPTS = [
  'How do I become an AI engineer?',
  'Which skills should I learn first?',
  'What is the difference between B.Tech and diploma pathways?',
  'Which vocational courses suit my interests?',
  'How can I improve my logical reasoning?',
  'What projects should I build as a beginner?',
];

function renderInlineBold(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*\s][^*]*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#c7d2fe]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic text-[#cbd5e1] font-medium">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (keyPrefix: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={`${keyPrefix}-list`} className="list-disc pl-5 space-y-1 my-1.5">
        {listItems.map((item, i) => (
          <li key={i}>{renderInlineBold(item)}</li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const trimmed = rawLine.trim();
    const bulletMatch = trimmed.match(/^(?:\*|-)\s+(.*)$/);
    if (bulletMatch) {
      listItems.push(bulletMatch[1]);
      return;
    }
    flushList(`l${idx}`);
    if (!trimmed) {
      blocks.push(<div key={`sp-${idx}`} className="h-1.5" />);
    } else if (trimmed.startsWith('### ')) {
      blocks.push(
        <p key={`h-${idx}`} className="font-display font-bold text-navy-900 mt-2">
          {renderInlineBold(trimmed.slice(4))}
        </p>
      );
    } else {
      blocks.push(
        <p key={`p-${idx}`} className="leading-relaxed">
          {renderInlineBold(trimmed)}
        </p>
      );
    }
  });
  flushList('end');

  return <div className="space-y-1">{blocks}</div>;
}

export function ChatPage() {
  const { user, isConfigured } = useAuth();
  const { chatMessages, sendChat, clearChatHistory, aiError, clearAiError } = useCareerData();

  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, sending]);

  const handleSend = async (textToSend?: string) => {
    const content = (textToSend ?? input).trim();
    if (!content || sending) return;
    setLocalError(null);
    clearAiError();

    if (!isConfigured || !user) {
      setLocalError(
        'The AI Career Chatbot calls the real Google Gemini API securely via Supabase Edge Functions. Please configure Supabase + GEMINI_API_KEY and sign in first.'
      );
      return;
    }

    setInput('');
    setSending(true);
    const res = await sendChat(content);
    setSending(false);
    if (!res.ok) {
      setLocalError(res.error);
      setInput(content);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSend();
  };

  return (
    <AppLayout>
      <PageHeader
        badge={<Badge variant="purple">Live Google Gemini API</Badge>}
        title="AI Career Chatbot"
        description="Ask beginner-friendly questions about AI careers, B.Tech vs Diploma vs ITI, vocational pathways, skills, and starter projects. Conversation history is private and saved to your account."
        actions={
          chatMessages.length > 0 ? (
            <Button variant="outline" size="sm" onClick={clearChatHistory}>
              <Trash2 className="h-3.5 w-3.5" />
              Clear History
            </Button>
          ) : undefined
        }
      />

      {(!isConfigured || !user) && (
        <Alert variant="warning" className="mb-4" title="Live AI connection required">
          This chatbot never uses fake hardcoded answers. Connect your Supabase backend with <code className="text-xs bg-amber-100 px-1 rounded">GEMINI_API_KEY</code> and{' '}
          <Link to="/login" className="underline font-semibold">sign in</Link> to chat with the real Gemini career mentor. See{' '}
          <Link to="/settings" className="underline font-semibold">Settings → Setup Guide</Link>.
        </Alert>
      )}

      {(localError || aiError) && (
        <Alert variant="error" className="mb-4">
          {localError || aiError}
        </Alert>
      )}

      <Card className="flex flex-col overflow-hidden h-[640px] max-h-[75vh]">
        {/* Chat Stream */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50">
          {chatMessages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#818cf8]/35 bg-gradient-to-br from-[#6366f1]/25 to-[#0c0c12] text-[#c7d2fe] shadow-glow">
                <Bot className="h-7 w-7" />
              </div>
              <h3 className="font-display text-lg font-bold text-navy-900">
                Hi! I’m your AI Career Compass mentor.
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-slate-600">
                Ask me anything about career options, vocational courses, learning skills, or explaining pathways to your parents. Try one of these starters:
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 max-w-2xl">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    className="rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-navy-900 shadow-sm transition hover:border-brand-purple hover:bg-indigo-50 hover:text-brand-purple"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {chatMessages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    {!isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#14141c] text-[#a5b4fc]">
                        <Bot className="h-4 w-4" />
                      </div>
                    )}
                    <div
                      className={`max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#f5f5f7] text-[#050507] font-medium rounded-tr-sm whitespace-pre-wrap shadow-soft'
                          : 'bg-[#101016] border border-white/[0.09] text-[#e4e4e7] shadow-sm rounded-tl-sm'
                      }`}
                    >
                      {isUser ? msg.content : <FormattedMessage content={msg.content} />}
                      <div
                        className={`mt-1.5 flex items-center gap-2 text-[10px] ${
                          isUser ? 'text-[#050507]/60 justify-end' : 'text-[#71717a]'
                        }`}
                      >
                        <span>{formatTime(msg.created_at)}</span>
                        {!isUser && msg.model_used && <span>• {msg.model_used}</span>}
                      </div>
                    </div>
                    {isUser && (
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
                        <User className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                );
              })}

              {sending && (
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#14141c] text-[#a5b4fc]">
                    <Bot className="h-4 w-4" />
                  </div>
                  <div className="rounded-2xl border border-white/[0.09] bg-[#101016] px-4 py-3 text-sm text-[#d4d4d8] flex items-center gap-2 shadow-sm">
                    <Loader2 className="h-4 w-4 animate-spin text-brand-purple" />
                    Thinking with Gemini AI...
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </>
          )}
        </div>

        {/* Starter Strip when active */}
        {chatMessages.length > 0 && (
          <div className="flex gap-2 overflow-x-auto border-t border-slate-100 bg-white px-4 py-2">
            {STARTER_PROMPTS.slice(0, 4).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => handleSend(p)}
                className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-700 hover:bg-indigo-50 hover:text-brand-purple"
              >
                {p}
              </button>
            ))}
          </div>
        )}

        {/* Composer */}
        <form onSubmit={handleSubmit} className="flex items-center gap-2.5 border-t border-slate-200 bg-white p-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a career, diploma, ITI, or AI skill question..."
            className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-purple focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-purple/20"
            disabled={sending}
          />
          <Button type="submit" variant="brand" disabled={sending || !input.trim()}>
            {sending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send
          </Button>
        </form>
      </Card>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <Sparkles className="h-3.5 w-3.5 text-brand-purple" />
        Responses are generated for exploration and guidance only. Always verify official admission criteria, scholarships, and fees on government portals.
      </p>
    </AppLayout>
  );
}
