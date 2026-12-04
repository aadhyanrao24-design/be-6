import { useEffect, useRef, useState, type FormEvent } from "react";
import { Loader2, MessageSquareText, SendHorizontal, Sparkles } from "lucide-react";

import { askAssistant } from "@/lib/assistant.server";

type Message = { role: "user" | "assistant"; content: string };

const DEFAULT_OPENERS = [
  "What is the real range?",
  "How long does charging take?",
  "What does it cost per km?",
  "What does the warranty cover?",
];

/**
 * Answers questions from the facts published on this site. It sits above the
 * written FAQ: ask it anything, or read the five set answers below.
 */
export function FaqAssistant({
  openers = DEFAULT_OPENERS,
  hint = "Ask anything about the BE 6. Answers come from the figures on this site.",
  tilted = true,
}: {
  openers?: string[];
  hint?: string;
  tilted?: boolean;
} = {}) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const threadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const thread = threadRef.current;
    if (thread && messages.length > 0) thread.scrollTop = thread.scrollHeight;
  }, [messages, busy]);

  async function send(question: string) {
    const text = question.trim();
    if (!text || busy) return;

    const next: Message[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setDraft("");
    setBusy(true);
    try {
      const result = await askAssistant({ data: { messages: next } });
      setMessages([...next, { role: "assistant", content: result.answer }]);
    } catch (error) {
      console.error(error);
      setMessages([
        ...next,
        {
          role: "assistant",
          content:
            "Something went wrong at my end. Try again, or read the answers below, which cover range, charging, cost and the warranty.",
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(draft);
  }

  return (
    <div className={tilted ? "assistant" : "assistant assistant--flat"} data-reveal>
      <div className="assistant-head">
        <span className="assistant-badge">
          <Sparkles aria-hidden="true" /> BE 6 assistant
        </span>
        <p className="assistant-hint">{hint}</p>
      </div>

      <div
        aria-live="polite"
        className="assistant-thread"
        ref={threadRef}
        role="log"
        tabIndex={messages.length > 0 ? 0 : -1}
      >
        {messages.length === 0 ? (
          <div className="assistant-empty">
            <MessageSquareText aria-hidden="true" />
            <p>Range, charging, running cost, warranty, price. Ask away.</p>
          </div>
        ) : (
          messages.map((message, index) => (
            <p
              className={message.role === "user" ? "bubble bubble--you" : "bubble bubble--bot"}
              key={`${message.role}-${index}`}
            >
              {message.content}
            </p>
          ))
        )}
        {busy ? (
          <p className="bubble bubble--bot bubble--busy">
            <Loader2 aria-hidden="true" className="spin" /> Looking it up
          </p>
        ) : null}
      </div>

      {messages.length === 0 ? (
        <div className="assistant-openers">
          {openers.map((question) => (
            <button
              className="assistant-opener"
              key={question}
              onClick={() => void send(question)}
              type="button"
            >
              {question}
            </button>
          ))}
        </div>
      ) : null}

      <form className="assistant-form" onSubmit={handleSubmit}>
        <label className="sr-only" htmlFor="assistant-input">
          Ask about the BE 6
        </label>
        <input
          autoComplete="off"
          className="assistant-input"
          id="assistant-input"
          maxLength={300}
          onChange={(event) => setDraft(event.target.value)}
          placeholder="Ask anything…"
          value={draft}
        />
        <button aria-label="Send" className="assistant-send" disabled={busy} type="submit">
          <SendHorizontal aria-hidden="true" />
        </button>
      </form>

      <p className="assistant-foot">
        A student project, not Mahindra. For anything official, check with a dealer.
      </p>
    </div>
  );
}
