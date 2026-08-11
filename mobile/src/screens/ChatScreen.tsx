import { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { theme } from '../theme/theme';
import { sendChatMessage, type ChatMessage as ApiChatMessage } from '../api/client';

interface Message extends ApiChatMessage {
  id: string;
}

const SYSTEM_PROMPT =
  'You are the Wov3 AI shopping guide for a 3D-printed recovery footwear brand (WV-1 Recovery Slides, WV-3 Massage Clogs, custom insoles). ' +
  'You are an assistant only: you can answer questions and make recommendations, but you cannot place orders, process payments, or change account details. ' +
  'If asked to do any of those, explain the customer completes it themselves in the app or through the team.';

let nextId = 0;

export function ChatScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: String(nextId++),
      role: 'assistant',
      content:
        "Hi! I'm the Wov3 AI guide. I can answer questions and make recommendations — placing orders and account changes are always up to you. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const listRef = useRef<FlatList<Message>>(null);

  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || sending) return;
    setInput('');
    const userMsg: Message = { id: String(nextId++), role: 'user', content: text };
    const history = [...messages, userMsg];
    setMessages(history);
    setSending(true);

    try {
      const reply = await sendChatMessage(
        history.map(({ role, content }) => ({ role, content })),
        SYSTEM_PROMPT
      );
      setMessages((prev) => [...prev, { id: String(nextId++), role: 'assistant', content: reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: String(nextId++),
          role: 'assistant',
          content:
            "I can't reach the live AI backend right now (demo mode / offline). Ask about WV-1, WV-3, sizing, or custom insoles and I'll do my best from what I know.",
        },
      ]);
    } finally {
      setSending(false);
      requestAnimationFrame(() => listRef.current?.scrollToEnd({ animated: true }));
    }
  }, [input, messages, sending]);

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.disclaimer}>
        <Text style={styles.disclaimerText}>
          AI-assisted answers only — I can help you find the right shoe, but I can't place orders
          or change your account.
        </Text>
      </View>

      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={[styles.bubble, item.role === 'user' ? styles.bubbleUser : styles.bubbleAssistant]}>
            <Text style={item.role === 'user' ? styles.bubbleTextUser : styles.bubbleTextAssistant}>
              {item.content}
            </Text>
          </View>
        )}
      />

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={setInput}
          placeholder="Ask about products, sizing, or tech…"
          placeholderTextColor={theme.colors.fgMute}
          editable={!sending}
          onSubmitEditing={send}
          returnKeyType="send"
        />
        <TouchableOpacity style={styles.sendBtn} onPress={send} disabled={sending || !input.trim()}>
          <Text style={styles.sendBtnText}>Send</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  disclaimer: {
    padding: theme.spacing(3),
    backgroundColor: theme.colors.card,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  disclaimerText: { fontSize: 12, color: theme.colors.fgMute, lineHeight: 17 },
  list: { padding: theme.spacing(4), gap: theme.spacing(2) },
  bubble: { maxWidth: '82%', borderRadius: theme.radius.md, padding: theme.spacing(3), marginBottom: theme.spacing(2) },
  bubbleAssistant: { backgroundColor: theme.colors.card, borderWidth: 1, borderColor: theme.colors.border, alignSelf: 'flex-start' },
  bubbleUser: { backgroundColor: theme.colors.accent, alignSelf: 'flex-end' },
  bubbleTextAssistant: { color: theme.colors.fg, fontSize: 14, lineHeight: 20 },
  bubbleTextUser: { color: '#fff', fontSize: 14, lineHeight: 20 },
  inputRow: {
    flexDirection: 'row',
    gap: theme.spacing(2),
    padding: theme.spacing(3),
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    backgroundColor: theme.colors.card,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing(4),
    paddingVertical: theme.spacing(2),
    color: theme.colors.fg,
  },
  sendBtn: {
    backgroundColor: theme.colors.accent,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing(4),
    justifyContent: 'center',
  },
  sendBtnText: { color: '#fff', fontWeight: '600' },
});
