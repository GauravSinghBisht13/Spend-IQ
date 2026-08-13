"use client";

import { useState } from "react";
import { Bot, X, Sparkles, Send, User, Loader2 } from "lucide-react";
import { askAI } from "@/app/gateways/aichatcall";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

interface AiChatbotProps {
  analyticsData: any;
}

export default function AiChatbot({ analyticsData }: AiChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  console.log("analictics data coming in chatbot ", analyticsData);

  const handleSend = async () => {
    const question = message.trim();

    if (!question || loading) return;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: question,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const data = await askAI(question);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
      console.error("CHAT ERROR:", error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Sorry, I couldn't process your request.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ================================================= */}
      {/* FLOATING AI BUTTON */}
      {/* ================================================= */}

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="
          fixed
          bottom-6
          right-6
          z-50
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          bg-gradient-to-br
          from-emerald-500
          to-green-600
          text-white
          shadow-xl
          shadow-emerald-500/30
          transition-all
          duration-300
          hover:scale-110
          hover:shadow-2xl
          active:scale-95
        "
      >
        <Bot size={28} />

        <span
          className="
            absolute
            right-0
            top-0
            h-4
            w-4
            rounded-full
            border-2
            border-white
            bg-green-400
          "
        />
      </button>

      {/* ================================================= */}
      {/* CHAT MODAL */}
      {/* ================================================= */}

      {isOpen && (
        <>
          {/* Backdrop */}

          <div
            className="
              fixed
              inset-0
              z-40
              bg-black/10
              backdrop-blur-[2px]
            "
            onClick={() => setIsOpen(false)}
          />

          {/* Chat Window */}

          <div
            className="
              fixed
              bottom-24
              right-6
              z-50
              flex
              w-[380px]
              flex-col
              overflow-hidden
              rounded-3xl
              border
              border-gray-200
              bg-white
              shadow-2xl
              animate-in
              slide-in-from-bottom-4
              fade-in
              duration-200
            "
          >
            {/* ================================================= */}
            {/* HEADER */}
            {/* ================================================= */}

            <div
              className="
                flex
                items-center
                justify-between
                bg-gradient-to-r
                from-emerald-500
                to-green-600
                px-5
                py-4
                text-white
              "
            >
              <div className="flex items-center gap-3">
                <div
                  className="
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-xl
                    bg-white/20
                    backdrop-blur
                  "
                >
                  <Sparkles size={20} />
                </div>

                <div>
                  <h3 className="font-semibold">AI Financial Assistant</h3>

                  <p className="text-xs text-white/80">
                    Ask me about your finances
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="
                  rounded-lg
                  p-2
                  transition
                  hover:bg-white/20
                "
              >
                <X size={20} />
              </button>
            </div>

            {/* ================================================= */}
            {/* CHAT MESSAGES */}
            {/* ================================================= */}

            <div
              className="
                flex
                h-[420px]
                flex-col
                gap-4
                overflow-y-auto
                bg-gray-50
                p-4
              "
            >
              {/* Empty State */}

              {messages.length === 0 && (
                <div className="flex h-full items-center justify-center">
                  <div className="max-w-[280px] text-center">
                    <div
                      className="
                        mx-auto
                        mb-4
                        flex
                        h-14
                        w-14
                        items-center
                        justify-center
                        rounded-2xl
                        bg-emerald-100
                        text-emerald-600
                      "
                    >
                      <Bot size={28} />
                    </div>

                    <h4 className="font-semibold text-gray-900">
                      Your AI Assistant
                    </h4>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Ask me about your spending, budget, financial score or
                      expenses.
                    </p>

                    <div className="mt-5 flex flex-wrap justify-center gap-2">
                      <button
                        onClick={() =>
                          setMessage("Where am I spending the most?")
                        }
                        className="
                          rounded-full
                          border
                          border-gray-200
                          bg-white
                          px-3
                          py-2
                          text-xs
                          text-gray-600
                          transition
                          hover:border-emerald-300
                          hover:text-emerald-600
                        "
                      >
                        Where am I spending most?
                      </button>

                      <button
                        onClick={() =>
                          setMessage("How can I improve my financial score?")
                        }
                        className="
                          rounded-full
                          border
                          border-gray-200
                          bg-white
                          px-3
                          py-2
                          text-xs
                          text-gray-600
                          transition
                          hover:border-emerald-300
                          hover:text-emerald-600
                        "
                      >
                        Improve my score
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Messages */}

              {messages.map((chat, index) => {
                const isUser = chat.role === "user";

                return (
                  <div
                    key={index}
                    className={`flex ${
                      isUser ? "justify-end" : "justify-start"
                    }`}
                  >
                    <div
                      className={`flex max-w-[82%] items-end gap-2 ${
                        isUser ? "flex-row-reverse" : "flex-row"
                      }`}
                    >
                      {/* Avatar */}

                      <div
                        className={`
                          flex
                          h-8
                          w-8
                          shrink-0
                          items-center
                          justify-center
                          rounded-full
                          ${
                            isUser
                              ? "bg-gray-200 text-gray-600"
                              : "bg-emerald-100 text-emerald-600"
                          }
                        `}
                      >
                        {isUser ? <User size={16} /> : <Bot size={16} />}
                      </div>

                      {/* Message */}

                      <div
                        className={`
                          rounded-2xl
                          px-4
                          py-3
                          text-sm
                          leading-6
                          shadow-sm
                          ${
                            isUser
                              ? "rounded-br-md bg-emerald-500 text-white"
                              : "rounded-bl-md border border-gray-200 bg-white text-gray-700"
                          }
                        `}
                      >
                        {chat.content}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* ================================================= */}
              {/* AI LOADING */}
              {/* ================================================= */}

              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-end gap-2">
                    <div
                      className="
                        flex
                        h-8
                        w-8
                        items-center
                        justify-center
                        rounded-full
                        bg-emerald-100
                        text-emerald-600
                      "
                    >
                      <Bot size={16} />
                    </div>

                    <div
                      className="
                        flex
                        items-center
                        gap-2
                        rounded-2xl
                        rounded-bl-md
                        border
                        border-gray-200
                        bg-white
                        px-4
                        py-3
                        text-sm
                        text-gray-500
                      "
                    >
                      <Loader2 size={16} className="animate-spin" />
                      Thinking...
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* ================================================= */}
            {/* INPUT */}
            {/* ================================================= */}

            <div className="border-t bg-white p-3">
              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-xl
                  border
                  border-gray-200
                  bg-gray-50
                  px-3
                  py-2
                  transition
                  focus-within:border-emerald-400
                  focus-within:ring-2
                  focus-within:ring-emerald-100
                "
              >
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleSend();
                    }
                  }}
                  disabled={loading}
                  placeholder="Ask AI about your finances..."
                  className="
                    min-w-0
                    flex-1
                    bg-transparent
                    px-1
                    py-2
                    text-sm
                    text-gray-900
                    outline-none
                    placeholder:text-gray-400
                  "
                />

                <button
                  type="button"
                  onClick={handleSend}
                  disabled={!message.trim() || loading}
                  className="
                    flex
                    h-9
                    w-9
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-emerald-500
                    text-white
                    transition
                    hover:bg-emerald-600
                    disabled:cursor-not-allowed
                    disabled:opacity-40
                  "
                >
                  {loading ? (
                    <Loader2 size={17} className="animate-spin" />
                  ) : (
                    <Send size={17} />
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
