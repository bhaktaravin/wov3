import { CHAT_KNOWLEDGE } from '../data/wov3.data';
import type { CatalogProduct } from '../data/site-data';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

type ChatListener = (messages: ChatMessage[]) => void;

let messageId = 0;
let productContext: CatalogProduct[] = [];
let usingLiveProducts = false;

function nextId(): string {
  messageId += 1;
  return `msg-${messageId}`;
}

function findProductByIntent(q: string): CatalogProduct | undefined {
  const checks: Array<[RegExp, string]> = [
    [/wv-?1\b|wv1|recovery slide|slide/, 'WV-1'],
    [/wv-?2\b|wv2|running/, 'WV-2'],
    [/wv-?3\b|wv3|massage|clog/, 'WV-3'],
    [/wv-?4\b|wv4|insole|custom/, 'CUSTOM'],
  ];

  for (const [pattern, sku] of checks) {
    if (pattern.test(q)) {
      return productContext.find((p) => p.sku === sku);
    }
  }
  return undefined;
}

function buildProductResponse(product: CatalogProduct): string {
  const price = product.price ? ` ${product.price}.` : '';
  const specs =
    product.specs.length > 0
      ? ` Specs: ${product.specs
          .slice(0, 2)
          .map(([k, v]) => `${k} ${v}`)
          .join(', ')}.`
      : '';
  return `${product.skuLabel} — ${product.name}. ${product.short}${price}${specs}`;
}

function buildCompareResponse(): string {
  if (productContext.length > 0) {
    const lines = productContext.map(
      (p) => `• ${p.skuLabel} — ${p.short}${p.price ? ` (${p.price})` : ''}`
    );
    return `Here's our current lineup:\n${lines.join('\n')}\n\nAsk me about any product for more details.`;
  }
  return CHAT_KNOWLEDGE.responses.compare;
}

function matchIntent(input: string): string {
  const q = input.toLowerCase();
  const matched = findProductByIntent(q);
  if (matched) return buildProductResponse(matched);

  if (q.includes('compare') || q.includes('all product') || q.includes('difference') || q.includes('which')) {
    return buildCompareResponse();
  }
  if (q.includes('hals') || q.includes('3d print') || q.includes('technology') || q.includes('lattice') || q.includes('how does')) {
    return CHAT_KNOWLEDGE.responses.hals;
  }
  if (q.includes('scan') || q.includes('insole process') || q.includes('foot scan') || q.includes('fitting')) {
    return CHAT_KNOWLEDGE.responses.custom;
  }
  if (q.includes('size') || q.includes('return') || q.includes('fit') || q.includes('shipping')) {
    return CHAT_KNOWLEDGE.responses.sizing;
  }
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) {
    return CHAT_KNOWLEDGE.greeting;
  }
  if (q.includes('price') || q.includes('cost') || q.includes('how much')) {
    return buildCompareResponse();
  }
  if (q.includes('book') || q.includes('calendly') || q.includes('appointment')) {
    return 'You can book a free fitting / foot scan from Contact or the “Request a fitting” button in the nav. We scan at Hacker Dojo in Mountain View.';
  }

  return CHAT_KNOWLEDGE.responses.default;
}

function buildSystemPrompt(): string {
  const productLines =
    productContext.length > 0
      ? productContext.map((p) => `${p.skuLabel} (${p.price ?? 'see collection'})`).join('; ')
      : 'WV-1 Recovery Slides, WV-2 Running Shoes, WV-3 Massage Clogs, Custom 3D Insoles';

  return `You are the Wov3 AI shopping guide for a 3D-printed recovery footwear brand.
Products: ${productLines}.
Technology: open-cell TPU lattice / HALS-style 3D printing for pressure distribution and recovery.
${usingLiveProducts ? 'Live Shopify catalog is active — prices and availability are current.' : 'Demo catalog — recommend products and fittings.'}
Be concise, friendly, and helpful. Recommend products based on user needs. Suggest booking a fitting for custom insoles.
You are an assistant only: you can answer questions and make recommendations, but you cannot place orders, process payments, modify carts, or change account/account details. Never imply you performed or will perform any of those actions — if asked, explain that the customer completes it themselves through Shop/checkout, or that the team handles it, and point them to the right place.`;
}

export class ChatAgent {
  private messages: ChatMessage[] = [];
  private listeners: ChatListener[] = [];
  private typing = false;

  constructor() {
    this.messages.push({
      id: nextId(),
      role: 'assistant',
      content: CHAT_KNOWLEDGE.greeting,
      timestamp: new Date(),
    });
  }

  setProductContext(products: CatalogProduct[], live: boolean): void {
    productContext = products;
    usingLiveProducts = live;
  }

  subscribe(listener: ChatListener): () => void {
    this.listeners.push(listener);
    listener([...this.messages]);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  private notify(): void {
    this.listeners.forEach((l) => l([...this.messages]));
  }

  isTyping(): boolean {
    return this.typing;
  }

  async send(text: string): Promise<void> {
    const trimmed = text.trim();
    if (!trimmed) return;

    this.messages.push({
      id: nextId(),
      role: 'user',
      content: trimmed,
      timestamp: new Date(),
    });
    this.notify();

    this.typing = true;
    this.notify();

    await new Promise((r) => setTimeout(r, 500 + Math.random() * 400));

    const reply = await this.callBackendAI(trimmed);

    this.typing = false;
    this.messages.push({
      id: nextId(),
      role: 'assistant',
      content: reply,
      timestamp: new Date(),
    });
    this.notify();
  }

  private async callBackendAI(userMessage: string): Promise<string> {
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system: buildSystemPrompt(),
          messages: [
            ...this.messages.slice(-6).map((m) => ({
              role: m.role,
              content: m.content,
            })),
            { role: 'user', content: userMessage },
          ],
        }),
      });

      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const reply = typeof data.reply === 'string' ? data.reply.trim() : '';
      return reply || matchIntent(userMessage);
    } catch {
      return matchIntent(userMessage);
    }
  }
}

export const chatAgent = new ChatAgent();
