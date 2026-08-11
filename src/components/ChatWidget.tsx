import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CHAT_KNOWLEDGE } from '../data/wov3.data';
import { chatAgent, type ChatMessage } from '../chat/chat-agent';
import { useShop } from '../shop/ShopProvider';

function formatMessage(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\n/g, '<br>');
}

export function ChatWidget() {
  const { products, shopifyLive } = useShop();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatAgent.setProductContext(products, shopifyLive);
  }, [products, shopifyLive]);

  useEffect(() => {
    return chatAgent.subscribe((next) => {
      setMessages(next);
      setTyping(chatAgent.isTyping());
    });
  }, []);

  useEffect(() => {
    const el = listRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const send = async (text: string) => {
    setInput('');
    await chatAgent.send(text);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || typing) return;
    void send(input);
  };

  return (
    <div className={`chat-widget${open ? ' open' : ''}`}>
      <button
        type="button"
        className="chat-fab"
        aria-label={open ? 'Close AI guide' : 'Open AI guide'}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        ) : (
          <>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            <span className="chat-fab-pulse" aria-hidden="true" />
          </>
        )}
      </button>

      {open && (
        <div className="chat-panel" role="dialog" aria-label="Wov3 AI Guide">
          <div className="chat-header">
            <div className="chat-header-info">
              <div className="chat-avatar">W3</div>
              <div>
                <h3>Wov3 AI Guide</h3>
                <span className="chat-status">Online · AI shopping guide</span>
              </div>
            </div>
            <button type="button" className="chat-minimize" aria-label="Minimize chat" onClick={() => setOpen(false)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
            </button>
          </div>

          <div className="chat-disclaimer">
            AI-assisted answers only — I can help you find the right shoe or explain sizing, but I can't place orders, process payments, or change your account. Every purchase and account action is handled by you, our team, or Shopify checkout.
          </div>

          <div className="chat-messages" ref={listRef}>
            {messages.map((m) => (
              <div key={m.id} className={`chat-msg chat-msg--${m.role}`}>
                {m.role === 'assistant' && <div className="chat-msg-avatar">W3</div>}
                <div
                  className="chat-msg-bubble"
                  dangerouslySetInnerHTML={{ __html: formatMessage(m.content) }}
                />
              </div>
            ))}
            {typing && (
              <div className="chat-msg chat-msg--assistant">
                <div className="chat-msg-avatar">W3</div>
                <div className="chat-msg-bubble chat-typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
          </div>

          <div className="chat-quick-actions">
            {CHAT_KNOWLEDGE.quickActions.map((action) => (
              <button
                key={action}
                type="button"
                className="quick-chip"
                disabled={typing}
                onClick={() => void send(action)}
              >
                {action}
              </button>
            ))}
          </div>

          <form className="chat-input-form" onSubmit={onSubmit}>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, sizing, or tech..."
              autoComplete="off"
              aria-label="Chat message"
              disabled={typing}
            />
            <button type="submit" aria-label="Send message" disabled={typing || !input.trim()}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
