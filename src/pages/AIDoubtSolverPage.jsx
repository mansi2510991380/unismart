import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Trash2, Sparkles } from 'lucide-react';
import { askAcademicAI } from '../services/aiService';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useToast } from '../context/ToastContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import LoadingSpinner from '../components/LoadingSpinner';

const QUICK_PROMPTS = [
  'Explain React Hooks (useState, useEffect, useMemo)',
  'When should I use Redux Toolkit vs Context API?',
  'How is 75% attendance calculated?',
  'Explain Deadlock Coffman conditions in OS',
];

const INITIAL_MESSAGES = [
  {
    id: 'msg-welcome',
    sender: 'ai',
    text: 'Hi! I am your UniSmart Academic Assistant (Demo Mode). Ask me about React, Redux, DSA, OS, Attendance math, or CGPA.',
  },
];

export default function AIDoubtSolverPage() {
  useDocumentTitle('AI Doubt Solver');
  const { showToast } = useToast();
  const [messages, setMessages] = useLocalStorage('unismart_ai_chat', INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const sendQuestion = async (questionText) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    setErrorMsg('');
    const userMsg = { id: `u-${Date.now()}`, sender: 'user', text: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await askAcademicAI(trimmed);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, sender: 'ai', text: response.answer },
      ]);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to get AI response.');
      showToast('AI request failed. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '900px' }}>
      <div className="page-header animate-fade-up" style={{ marginBottom: '4px' }}>
        <div>
          <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>AI Doubt Solver</h2>
          <p className="page-subtitle">
            Instant academic Q&amp;A with conversation history (safe Demo Mode—no API keys exposed).
          </p>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => {
            setMessages(INITIAL_MESSAGES);
            showToast('Conversation cleared.', 'info');
          }}
        >
          <Trash2 size={15} /> Clear Chat
        </button>
      </div>

      {/* Quick Prompts */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} className="animate-fade-up delay-100">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            className="btn btn-secondary"
            style={{ padding: '7px 12px', fontSize: '0.8rem' }}
            onClick={() => sendQuestion(q)}
          >
            <Sparkles size={13} color="var(--color-primary)" /> {q}
          </button>
        ))}
      </div>

      {/* Chat Window */}
      <section
        className="card animate-fade-up delay-200"
        style={{
          display: 'flex',
          flexDirection: 'column',
          height: '460px',
          padding: 0,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                  gap: '10px',
                }}
              >
                {!isUser && (
                  <div className="avatar-circle" style={{ width: '32px', height: '32px' }}>
                    <Bot size={16} />
                  </div>
                )}
                <div
                  style={{
                    maxWidth: '75%',
                    padding: '12px 16px',
                    borderRadius: 'var(--radius-lg)',
                    backgroundColor: isUser
                      ? 'var(--color-primary)'
                      : 'var(--bg-page)',
                    color: isUser ? '#ffffff' : 'var(--text-primary)',
                    border: isUser ? 'none' : '1px solid var(--border-light)',
                    fontSize: '0.92rem',
                    lineHeight: 1.55,
                  }}
                >
                  {msg.text}
                </div>
                {isUser && (
                  <div
                    className="avatar-circle"
                    style={{
                      width: '32px',
                      height: '32px',
                      background: 'var(--bg-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <User size={16} />
                  </div>
                )}
              </div>
            );
          })}

          {loading && <LoadingSpinner label="Thinking..." />}
          {errorMsg && (
            <div className="badge badge-danger" style={{ alignSelf: 'center', padding: '8px 14px' }}>
              {errorMsg}
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: 'flex',
            gap: '10px',
            padding: '14px 18px',
            borderTop: '1px solid var(--border-light)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <input
            type="text"
            className="form-control"
            placeholder="Ask an academic doubt (e.g., Explain Dijkstra's algorithm)..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Academic question"
          />
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading || !input.trim()}
          >
            <Send size={16} /> Send
          </button>
        </form>
      </section>
    </div>
  );
}
