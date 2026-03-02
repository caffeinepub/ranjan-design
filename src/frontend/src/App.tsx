import { Toaster } from "@/components/ui/sonner";
import { ChevronDown, Globe, Menu, Send } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { toast } from "sonner";

import { ChatWindow } from "./components/ChatWindow";
import { QuickActions } from "./components/QuickActions";
import { Sidebar } from "./components/Sidebar";

import type { Message } from "./backend";
import {
  useAddMessage,
  useMessages,
  useSession,
  useUpdateLanguage,
} from "./hooks/useQueries";
import type { AppMode } from "./lib/responses";
import { generateResponse } from "./lib/responses";
import { modeNames } from "./lib/responses";
import {
  getCachedLanguage,
  getOrCreateSessionId,
  setCachedLanguage,
} from "./lib/session";

const LANGUAGES = ["English", "Tamil", "Tanglish"];

export default function App() {
  const sessionId = getOrCreateSessionId();
  const [activeMode, setActiveMode] = useState<AppMode>("building-planning");
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState(getCachedLanguage);
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [localMessages, setLocalMessages] = useState<Message[]>([]);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useSession();
  const { data: backendMessages = [] } = useMessages(sessionId);
  const addMessageMutation = useAddMessage(sessionId);
  const updateLanguageMutation = useUpdateLanguage(sessionId);

  // Merge backend messages with local optimistic messages
  const allMessages =
    backendMessages.length > 0 ? backendMessages : localMessages;

  const handleSend = useCallback(
    async (text?: string) => {
      const content = (text ?? inputValue).trim();
      if (!content || isTyping) return;

      setInputValue("");

      // Optimistically add user message to local state
      const userMsg: Message = {
        content,
        role: "user",
        timestamp: BigInt(Date.now()),
      };
      setLocalMessages((prev) => [...prev, userMsg]);

      // Persist user message
      try {
        await addMessageMutation.mutateAsync({ role: "user", content });
      } catch {
        // Keep in local state
      }

      // Simulate AI typing delay
      setIsTyping(true);
      const delay = 800 + Math.random() * 700;

      setTimeout(async () => {
        const response = generateResponse(activeMode, content);

        const assistantMsg: Message = {
          content: response,
          role: "assistant",
          timestamp: BigInt(Date.now()),
        };
        setLocalMessages((prev) => [...prev, assistantMsg]);

        try {
          await addMessageMutation.mutateAsync({
            role: "assistant",
            content: response,
          });
        } catch {
          // Keep in local state
        }

        setIsTyping(false);
        inputRef.current?.focus();
      }, delay);
    },
    [inputValue, isTyping, activeMode, addMessageMutation],
  );

  const handleImageAnalysis = useCallback(
    async (file: File) => {
      const content = `[Image uploaded: ${file.name}]`;

      const userMsg: Message = {
        content: `📎 Uploaded: **${file.name}** (${(file.size / 1024).toFixed(0)} KB)\n\nPlease analyze this ${file.name.toLowerCase().includes("plan") ? "floor plan" : "site photo"} from a civil engineering perspective.`,
        role: "user",
        timestamp: BigInt(Date.now()),
      };
      setLocalMessages((prev) => [...prev, userMsg]);

      try {
        await addMessageMutation.mutateAsync({
          role: "user",
          content: userMsg.content,
        });
      } catch {
        // Keep local
      }

      setIsTyping(true);
      setTimeout(async () => {
        const response = generateResponse(activeMode, content, true);
        const assistantMsg: Message = {
          content: response,
          role: "assistant",
          timestamp: BigInt(Date.now()),
        };
        setLocalMessages((prev) => [...prev, assistantMsg]);

        try {
          await addMessageMutation.mutateAsync({
            role: "assistant",
            content: response,
          });
        } catch {
          // Keep local
        }

        setIsTyping(false);
      }, 1500);
    },
    [activeMode, addMessageMutation],
  );

  const handleLanguageChange = useCallback(
    async (lang: string) => {
      setSelectedLanguage(lang);
      setCachedLanguage(lang);
      setShowLangDropdown(false);

      try {
        await updateLanguageMutation.mutateAsync(lang);
      } catch {
        // Ignore
      }

      toast.success(`Language changed to ${lang}`);
    },
    [updateLanguageMutation],
  );

  const handleModeChange = useCallback((mode: AppMode) => {
    setActiveMode(mode);
    setLocalMessages([]);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      void handleSend();
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="h-screen flex flex-col overflow-hidden blueprint-bg-subtle">
      {/* Header */}
      <header className="flex-shrink-0 bg-card border-b border-border px-4 py-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-3">
          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setSidebarOpen((prev) => !prev)}
            className="lg:hidden w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg overflow-hidden bg-secondary flex items-center justify-center">
              <img
                src="/assets/generated/ranjan-design-logo-transparent.dim_80x80.png"
                alt="Ranjan Design"
                className="w-7 h-7 object-contain"
              />
            </div>
            <div>
              <h1 className="font-display text-base font-bold text-foreground leading-tight tracking-tight">
                Ranjan Design
              </h1>
              <p className="text-xs text-muted-foreground leading-none hidden sm:block">
                Civil Engineering Assistant
              </p>
            </div>
          </div>
        </div>

        {/* Center: Active mode badge */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-secondary border border-border rounded-lg">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs font-semibold text-muted-foreground">
            {modeNames[activeMode]}
          </span>
        </div>

        {/* Right: Language selector */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowLangDropdown((prev) => !prev)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-secondary border border-border rounded-lg hover:border-primary/40 transition-colors text-sm font-medium text-foreground"
          >
            <Globe className="w-3.5 h-3.5 text-primary" />
            <span className="hidden sm:inline">{selectedLanguage}</span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
          </button>

          {showLangDropdown && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute right-0 top-full mt-1 w-36 bg-popover border border-border rounded-lg shadow-lg py-1 z-50"
            >
              {LANGUAGES.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => handleLanguageChange(lang)}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-accent transition-colors ${
                    selectedLanguage === lang
                      ? "text-primary font-semibold"
                      : "text-foreground"
                  }`}
                >
                  {lang}
                  {selectedLanguage === lang && (
                    <span className="ml-2 text-primary">✓</span>
                  )}
                </button>
              ))}
            </motion.div>
          )}
        </div>
      </header>

      {/* Main layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          activeMode={activeMode}
          onModeChange={handleModeChange}
          isOpen={sidebarOpen}
          onToggle={() => setSidebarOpen((prev) => !prev)}
        />

        {/* Chat area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <ChatWindow
            messages={allMessages}
            isTyping={isTyping}
            onLanguageSelect={handleLanguageChange}
            selectedLanguage={selectedLanguage}
            onImageAnalysis={handleImageAnalysis}
            activeMode={activeMode}
          />

          {/* Quick actions */}
          {allMessages.length > 0 && (
            <QuickActions
              mode={activeMode}
              onAction={(text) => handleSend(text)}
              disabled={isTyping}
            />
          )}

          {/* Input area */}
          <div className="flex-shrink-0 bg-card border-t border-border px-4 py-3">
            <div className="flex gap-2 items-end">
              {/* Image upload button (visible in image analysis mode) */}
              {activeMode === "image-analysis" && (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary border border-border flex items-center justify-center hover:border-primary/40 hover:bg-secondary/80 transition-colors text-muted-foreground hover:text-primary"
                    title="Upload image"
                    disabled={isTyping}
                  >
                    <svg
                      aria-label="Upload image"
                      role="img"
                      className="w-[18px] h-[18px]"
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
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageAnalysis(file);
                    }}
                  />
                </>
              )}

              {/* Text input */}
              <div className="flex-1 relative">
                <textarea
                  ref={inputRef}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={
                    activeMode === "image-analysis"
                      ? "Describe your floor plan or site, or upload an image..."
                      : `Ask about ${modeNames[activeMode].toLowerCase()}...`
                  }
                  disabled={isTyping}
                  rows={1}
                  className="w-full resize-none bg-secondary border border-border rounded-xl px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary/50 transition-all disabled:opacity-50 max-h-32 overflow-y-auto"
                  style={{ minHeight: "44px" }}
                  onInput={(e) => {
                    const el = e.currentTarget;
                    el.style.height = "auto";
                    el.style.height = `${Math.min(el.scrollHeight, 128)}px`;
                  }}
                />
              </div>

              {/* Send button */}
              <button
                type="button"
                onClick={() => void handleSend()}
                disabled={!inputValue.trim() || isTyping}
                className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-sm hover:shadow-md"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            {/* Footer */}
            <p className="text-center text-xs text-muted-foreground mt-2">
              Educational use only · Always consult a licensed engineer ·{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
              >
                © {currentYear} Built with ♥ using caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Click outside to close language dropdown */}
      {showLangDropdown && (
        <button
          type="button"
          aria-label="Close language selector"
          className="fixed inset-0 z-40 w-full h-full cursor-default"
          onClick={() => setShowLangDropdown(false)}
        />
      )}

      <Toaster theme="dark" />
    </div>
  );
}
