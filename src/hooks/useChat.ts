import { useState } from "react";

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

type Status = "idle" | "answering" | "failed";

// The function in netlify/functions/chat.mts applies the same limit.
const MAX_MESSAGES = 20;

/** Yields the text of each server-sent event as it arrives. */
async function* streamAnswer(messages: ChatMessage[]) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: messages.slice(-MAX_MESSAGES) }),
  });
  if (!response.ok || !response.body)
    throw new Error(`Chat returned ${response.status}`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) throw new Error("Chat ended before the answer was complete");
    buffer += decoder.decode(value, { stream: true });
    const events = buffer.split("\n\n");
    buffer = events.pop() ?? "";
    for (const event of events) {
      const data = event.replace(/^data: /, "");
      if (data === "[DONE]") return;
      const { text, error } = JSON.parse(data);
      if (error) throw new Error(error);
      yield text as string;
    }
  }
}

export const useChat = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [status, setStatus] = useState<Status>("idle");

  const answer = async (history: ChatMessage[]) => {
    setMessages(history);
    setStatus("answering");
    try {
      let content = "";
      for await (const text of streamAnswer(history)) {
        content += text;
        setMessages([...history, { role: "assistant", content }]);
      }
      if (!content) throw new Error("Chat returned an empty answer");
      setStatus("idle");
    } catch (error) {
      console.error(error);
      setStatus("failed");
    }
  };

  return {
    messages,
    status,
    ask: (question: string) =>
      answer([...messages, { role: "user", content: question }]),
    /** Asks the last question again, dropping any half-finished answer. */
    retry: () =>
      answer(
        messages.at(-1)?.role === "assistant" ? messages.slice(0, -1) : messages,
      ),
  };
};
