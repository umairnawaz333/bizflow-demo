"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const CANNED_ANSWERS: { keywords: string[]; answer: string }[] = [
  {
    keywords: ["sales this month", "revenue this month"],
    answer:
      "Your revenue this month is $28,420, which is 14.2% higher than last month. The biggest contributor was the Electronics category ($9,340).",
  },
  {
    keywords: ["low in stock", "low stock"],
    answer:
      "4 products are below minimum stock: Bubble Wrap Roll 100m (3 units left), Security Camera Kit (6 units left), Industrial Tablet 10″ (10 units left) and Mechanical Keyboard Pro (12 units left). I can draft purchase orders for their suppliers if you like.",
  },
  {
    keywords: ["overdue"],
    answer:
      "There are 4 overdue invoices totaling $6,180. The oldest is INV-2019 for Vertex Supplies, 6 days overdue ($1,980). I can create follow-up tasks for all of them.",
  },
  {
    keywords: ["top customers"],
    answer:
      "Your top customers by revenue this year: 1. Ahmed Trading Co. ($14,230), 2. Nova Retail Group ($11,890), 3. Zenith Pharma ($9,640).",
  },
  {
    keywords: ["orders today"],
    answer:
      "You’ve received 2 orders today totaling $2,060: ORD-1048 from Ahmed Trading Co. ($1,240, already completed) and ORD-1047 from Nova Retail Group ($820, currently processing).",
  },
];

const FALLBACK_ANSWER =
  "In the full version I can answer questions about any of your business data — sales, inventory, customers, invoices and more. Try one of the suggested prompts below.";

const SUGGESTED_PROMPTS = [
  "How were my sales this month?",
  "Which products are low in stock?",
  "Do I have any overdue invoices?",
  "Who are my top customers?",
  "How many orders today?",
];

const WELCOME_MESSAGE: ChatMessage = {
  id: 0,
  role: "assistant",
  content:
    "Hi! I’m your BizFlow assistant. I’m connected to your orders, inventory, invoices and customers — ask me anything about your business, or try one of the suggestions below.",
};

function answerFor(question: string): string {
  const q = question.toLowerCase();
  for (const { keywords, answer } of CANNED_ANSWERS) {
    if (keywords.some((k) => q.includes(k))) return answer;
  }
  return FALLBACK_ANSWER;
}

function ThinkingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <Bot className="h-4 w-4" />
      </div>
      <div className="flex items-center gap-1 rounded-lg bg-muted px-4 py-3.5">
        <span className="sr-only">Assistant is thinking</span>
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
        <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
      </div>
    </div>
  );
}

export function AiChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const nextId = useRef(1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, thinking]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const send = (text: string) => {
    const question = text.trim();
    if (!question || thinking) return;
    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: "user", content: question },
    ]);
    setInput("");
    setThinking(true);
    timerRef.current = setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId.current++, role: "assistant", content: answerFor(question) },
      ]);
      setThinking(false);
    }, 800);
  };

  return (
    <Card className="flex min-h-[70vh] flex-col gap-0 p-0">
      <div className="flex-1 space-y-4 overflow-y-auto p-4 md:p-6">
        {messages.map((message) =>
          message.role === "assistant" ? (
            <div key={message.id} className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Bot className="h-4 w-4" />
              </div>
              <div className="max-w-[85%] rounded-lg bg-muted px-4 py-3 text-sm leading-relaxed md:max-w-[75%]">
                {message.content}
              </div>
            </div>
          ) : (
            <div key={message.id} className="flex justify-end">
              <div className="max-w-[85%] rounded-lg bg-primary px-4 py-3 text-sm leading-relaxed text-primary-foreground md:max-w-[75%]">
                {message.content}
              </div>
            </div>
          )
        )}
        {thinking ? <ThinkingIndicator /> : null}
        <div ref={bottomRef} />
      </div>

      <div className="space-y-3 border-t p-4">
        <form
          className="flex items-center gap-2"
          onSubmit={(event) => {
            event.preventDefault();
            send(input);
          }}
        >
          <div className="relative flex-1">
            <Sparkles className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about sales, stock, invoices, customers…"
              className="pl-9"
              aria-label="Ask the assistant a question"
            />
          </div>
          <Button type="submit" disabled={!input.trim() || thinking}>
            <Send className="h-4 w-4" />
            Send
          </Button>
        </form>
        <div className="flex flex-wrap gap-2">
          {SUGGESTED_PROMPTS.map((prompt) => (
            <Button
              key={prompt}
              type="button"
              variant="outline"
              size="sm"
              className="rounded-full text-xs font-normal text-muted-foreground"
              onClick={() => send(prompt)}
              disabled={thinking}
            >
              {prompt}
            </Button>
          ))}
        </div>
      </div>
    </Card>
  );
}
