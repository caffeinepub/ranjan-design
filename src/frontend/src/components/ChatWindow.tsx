import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef } from "react";
import type { Message } from "../backend";
import { MessageBubble, TypingIndicator } from "./MessageBubble";
import { WelcomePanel } from "./WelcomePanel";

interface Props {
  messages: Message[];
  isTyping: boolean;
  onLanguageSelect: (lang: string) => void;
  selectedLanguage: string;
  onImageAnalysis: (file: File) => void;
  activeMode: string;
}

export function ChatWindow({
  messages,
  isTyping,
  onLanguageSelect,
  selectedLanguage,
  onImageAnalysis,
  activeMode,
}: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: bottomRef is a stable ref object
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file?.type.startsWith("image/")) {
        onImageAnalysis(file);
      }
    },
    [onImageAnalysis],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const showWelcome = messages.length === 0 && !isTyping;
  const showImageUpload =
    activeMode === "image-analysis" && messages.length === 0;

  return (
    <div
      className="flex-1 flex flex-col overflow-hidden"
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      {showWelcome ? (
        <WelcomePanel
          onLanguageSelect={onLanguageSelect}
          selectedLanguage={selectedLanguage}
        />
      ) : (
        <div className="flex-1 overflow-y-auto py-4">
          {/* Image upload zone for image analysis mode */}
          {showImageUpload && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mx-4 mb-4"
            >
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed border-primary/30 rounded-xl p-8 text-center hover:border-primary/60 hover:bg-primary/5 transition-all group"
              >
                <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <svg
                    aria-label="Upload image"
                    role="img"
                    className="w-6 h-6 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <title>Upload image</title>
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-foreground mb-1">
                  Upload Floor Plan or Site Photo
                </p>
                <p className="text-xs text-muted-foreground">
                  Drag & drop or click to select — JPG, PNG, PDF
                </p>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) onImageAnalysis(file);
                }}
              />
            </motion.div>
          )}

          <AnimatePresence initial={false}>
            {messages.map((msg, idx) => (
              <motion.div
                key={`${msg.role}-${String(msg.timestamp)}-${idx}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                <MessageBubble message={msg} />
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <TypingIndicator />
            </motion.div>
          )}

          <div ref={bottomRef} />
        </div>
      )}
    </div>
  );
}
