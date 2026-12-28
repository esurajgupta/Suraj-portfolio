import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { FaCommentDots } from "react-icons/fa6";
import { chat } from "../data/portfolio";
import { useChat } from "../hooks/useChat";
import ChatPanel from "./ChatPanel";

/** The chat bubble. It keeps the conversation while the panel is closed. */
const ChatWidget = () => {
  const [open, setOpen] = useState(false);
  const bubbleRef = useRef<HTMLButtonElement>(null);
  const chatState = useChat();

  const close = () => {
    // The bubble must be visible again before it can take focus.
    flushSync(() => setOpen(false));
    bubbleRef.current?.focus();
  };

  return (
    <>
      <button
        ref={bubbleRef}
        type="button"
        aria-label={chat.title}
        title={chat.title}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className={`btn btn-primary fixed right-5 bottom-5 z-30 size-14 rounded-full p-0 text-2xl shadow-lg ring-2 ring-ground ${open ? "invisible" : ""}`}
      >
        <FaCommentDots aria-hidden />
      </button>
      {open && <ChatPanel chatState={chatState} onClose={close} />}
    </>
  );
};

export default ChatWidget;
