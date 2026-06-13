"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Bot, Sparkles, MessageCircle, Loader2, ArrowUpRight, SendHorizonal, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChatMessage {
  role: "assistant" | "user";
  content: string;
}

export default function CoachPage() {
  const [messages, setMessages] = React.useState<ChatMessage[]>([
    { role: "assistant", content: "Hi! I'm your AI career coach. I can help with resume optimization, interview prep, skill gap analysis, company research, and application strategy. What would you like to focus on?" },
  ]);
  const [query, setQuery] = React.useState("");
  const [sending, setSending] = React.useState(false);

  const suggestions = [
    "How can I improve my resume for FAANG?",
    "What skills should I learn for AI/ML roles?",
    "Review my application strategy",
    "Prepare me for technical interviews",
  ];

  const sendMessage = async (text: string) => {
    if (!text.trim() || sending) return;
    const updated = [...messages, { role: "user", content: text } as ChatMessage];
    setMessages(updated);
    setQuery("");
    setSending(true);
    try {
      const history = updated.slice(0, -1).map((m) => ({ role: m.role, content: m.content }));
      const res = await fetch("/api/coach/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });
      const json = await res.json();
      if (json.success) {
        setMessages((prev) => [...prev, { role: "assistant", content: json.data.response }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I couldn't process that. Please try again." }]);
      }
    } catch {
      setMessages((prev) => [...prev, { role: "assistant", content: "Sorry, I couldn't process that. Please try again." }]);
    }
    setSending(false);
  };

  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">AI Coach</h1>
          <p className="mt-0.5 text-sm text-muted-foreground flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            Your personal career intelligence assistant
          </p>
        </div>
        <span className="tag tag-primary"><Sparkles className="h-3 w-3" /> Beta</span>
      </div>

      <div className="glass-card flex flex-col" style={{ height: "520px" }}>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={cn(
                "flex h-8 w-8 shrink-0 items-center justify-center rounded-xl",
                msg.role === "assistant" ? "bg-primary/15" : "bg-muted"
              )}>
                {msg.role === "assistant" ? (
                  <Bot className="h-4 w-4 text-primary" />
                ) : (
                  <User className="h-4 w-4 text-muted-foreground" />
                )}
              </div>
              <div className={cn(
                "max-w-[80%] rounded-xl p-3 text-sm leading-relaxed whitespace-pre-line",
                msg.role === "assistant"
                  ? "bg-muted/50 border border-border"
                  : "bg-primary/10 text-foreground"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          {sending && (
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-primary/15">
                <Bot className="h-4 w-4 text-primary" />
              </div>
              <div className="flex items-center gap-1.5 rounded-xl bg-muted/50 border border-border px-3 py-2">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="border-t border-border p-3 space-y-2">
          {messages.length <= 1 && (
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-border bg-muted/50 px-3 py-1.5 text-2xs font-medium text-muted-foreground transition-all duration-150 hover:border-primary/30 hover:bg-accent hover:text-accent-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          <form
            onSubmit={(e) => { e.preventDefault(); sendMessage(query); }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ask anything about your career..."
              className="flex-1 h-10 rounded-lg border border-border bg-muted/50 px-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:outline-none focus:ring-1 focus:ring-primary/30"
            />
            <button
              type="submit"
              disabled={!query.trim() || sending}
              className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-all duration-150 hover:bg-primary/90 disabled:opacity-50"
            >
              <SendHorizonal className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Resume Review", desc: "Get ATS optimization tips", icon: ArrowUpRight, msg: "How can I improve my resume for FAANG?" },
          { label: "Mock Interview", desc: "Practice with AI-powered questions", icon: MessageCircle, msg: "Prepare me for technical interviews" },
        ].map((cta) => (
          <div
            key={cta.label}
            onClick={() => sendMessage(cta.msg)}
            className="glass-card p-3 flex items-center gap-3 cursor-pointer hover-lift"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
              <cta.icon className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium">{cta.label}</div>
              <div className="text-xs text-muted-foreground">{cta.desc}</div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-muted-foreground" />
          </div>
        ))}
      </div>
    </motion.div>
  );
}
