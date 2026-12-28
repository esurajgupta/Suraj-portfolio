import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { FaPaperPlane, FaXmark } from "react-icons/fa6";
import { chat, profile } from "../data/portfolio";
import type { useChat } from "../hooks/useChat";

interface ChatPanelProps {
  chatState: ReturnType<typeof useChat>;
  onClose: () => void;
}

const LINK = /(https?:\/\/[^\s<>]*[\w/=-]|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/;

/** Turns URLs and email addresses in an answer into links. */
const withLinks = (text: string) =>
  text.split(LINK).map((part, index) =>
    // `split` puts the matches at the odd positions.
    index % 2 === 0 ? (
      part
    ) : (
      <a
        key={index}
        href={part.startsWith("http") ? part : `mailto:${part}`}
        target={part.startsWith("http") ? "_blank" : undefined}
        rel="noreferrer"
        className="text-link"
      >
        {part}
      </a>
    ),
  );

const ChatPanel = ({ chatState, onClose }: ChatPanelProps) => {
  const { messages, status, ask, retry } = chatState;
  const [draft, setDraft] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const followRef = useRef(true);
  const answering = status === "answering";

  // On touch screens, focusing the input would open the keyboard over the
  // starter questions.
  useEffect(() => {
    const hasMouse = window.matchMedia("(pointer: fine)").matches;
    (hasMouse ? inputRef : panelRef).current?.focus();
  }, []);

  // Follow the answer as it grows, unless the visitor has scrolled up.
  useLayoutEffect(() => {
    const log = logRef.current;
    if (log && followRef.current) log.scrollTop = log.scrollHeight;
  }, [messages, status]);

  const send = (question: string) => {
    if (answering || !question.trim()) return;
    followRef.current = true;
    setDraft("");
    void ask(question.trim());
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    send(draft);
  };

  const handleInputKeyDown = (event: KeyboardEvent) => {
    // Enter also confirms a word in some keyboards, such as Hindi or Japanese.
    if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing)
      return;
    event.preventDefault();
    send(draft);
  };

  return (
    <div
      ref={panelRef}
      id="chat-panel"
      role="dialog"
      aria-labelledby="chat-title"
      tabIndex={-1}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="chat-panel fixed right-3 bottom-3 z-30 flex h-144 max-h-[calc(100dvh-5.5rem)] w-[calc(100%-1.5rem)] max-w-104 flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl outline-none sm:right-5 sm:bottom-5"
    >
      <div className="flex items-start justify-between gap-4 border-b border-line py-3 pr-2 pl-5">
        <div>
          <h2 id="chat-title" className="wide text-xl font-bold">
            {chat.title}
          </h2>
          <p className="text-base leading-snug text-muted">{chat.note}</p>
        </div>
        <button
          type="button"
          aria-label="Close chat"
          onClick={onClose}
          className="-mt-1 flex size-12 shrink-0 items-center justify-center rounded-xl text-2xl hover:bg-raised"
        >
          <FaXmark aria-hidden />
        </button>
      </div>

      <div
        ref={logRef}
        role="log"
        aria-label="Conversation"
        aria-busy={answering}
        tabIndex={0}
        onScroll={({ currentTarget: log }) => {
          followRef.current =
            log.scrollHeight - log.scrollTop - log.clientHeight < 40;
        }}
        className="flex grow flex-col gap-4 overflow-y-auto overscroll-contain p-5 -outline-offset-3"
      >
        {messages.length === 0 && (
          <ul className="mt-auto space-y-2">
            {chat.starters.map((question) => (
              <li key={question}>
                <button
                  type="button"
                  onClick={() => {
                    send(question);
                    // This button is about to go, so keep focus in the panel.
                    panelRef.current?.focus();
                  }}
                  className="btn btn-secondary w-full justify-start px-4 text-left leading-snug"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        )}

        {messages.map(({ role, content }, index) => (
          <div
            key={index}
            className={`wrap-anywhere whitespace-pre-wrap ${
              role === "user"
                ? "ml-10 self-end rounded-2xl bg-accent px-4 py-2 text-on-accent"
                : ""
            }`}
          >
            <span className="sr-only">
              {role === "user" ? "You: " : "Assistant: "}
            </span>
            {role === "user" ? content : withLinks(content)}
          </div>
        ))}

        {answering && messages.at(-1)?.role === "user" && (
          <p className="text-muted">Thinking...</p>
        )}
        {status === "failed" && (
          <p className="text-danger">
            The answer didn't come through.{" "}
            <button
              type="button"
              onClick={() => {
                void retry();
                panelRef.current?.focus();
              }}
              className="font-semibold underline"
            >
              Try again
            </button>{" "}
            or email{" "}
            <a href={`mailto:${profile.email}`} className="underline">
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex items-end gap-2 border-t border-line p-3"
      >
        <textarea
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleInputKeyDown}
          rows={1}
          maxLength={1000}
          aria-label="Your question"
          placeholder="Ask a question"
          className="field field-sizing-content max-h-36 min-h-12 resize-none py-2.5 placeholder:text-muted"
        />
        <button
          type="submit"
          aria-label="Send"
          aria-disabled={answering || !draft.trim()}
          className="btn btn-primary size-12 shrink-0 p-0 aria-disabled:cursor-not-allowed aria-disabled:opacity-70"
        >
          <FaPaperPlane aria-hidden />
        </button>
      </form>
    </div>
  );
};

export default ChatPanel;
