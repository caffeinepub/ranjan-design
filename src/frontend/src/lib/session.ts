import type { Message, Session, backendInterface } from "../backend";

const SESSION_KEY = "ranjan_design_session_id";
const MESSAGES_CACHE_KEY = "ranjan_design_messages";
const LANGUAGE_CACHE_KEY = "ranjan_design_language";

export function getOrCreateSessionId(): string {
  let id = localStorage.getItem(SESSION_KEY);
  if (!id) {
    id = generateUUID();
    localStorage.setItem(SESSION_KEY, id);
  }
  return id;
}

function generateUUID(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function cacheMessages(messages: Message[]): void {
  try {
    localStorage.setItem(MESSAGES_CACHE_KEY, JSON.stringify(messages));
  } catch {
    // ignore storage errors
  }
}

export function getCachedMessages(): Message[] {
  try {
    const raw = localStorage.getItem(MESSAGES_CACHE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as Message[];
  } catch {
    return [];
  }
}

export function getCachedLanguage(): string {
  return localStorage.getItem(LANGUAGE_CACHE_KEY) ?? "English";
}

export function setCachedLanguage(lang: string): void {
  localStorage.setItem(LANGUAGE_CACHE_KEY, lang);
}

export async function initSession(
  actor: backendInterface,
  sessionId: string,
  language: string,
): Promise<Session> {
  try {
    return await actor.getSession(sessionId);
  } catch {
    try {
      return await actor.createSession(sessionId, language);
    } catch {
      // Return a minimal session object for offline use
      return {
        id: sessionId,
        messages: [],
        language,
        timestamp: BigInt(Date.now()),
      };
    }
  }
}

export async function persistMessage(
  actor: backendInterface | null,
  sessionId: string,
  role: string,
  content: string,
): Promise<Message[]> {
  if (!actor) {
    const cached = getCachedMessages();
    const newMsg: Message = {
      content,
      role,
      timestamp: BigInt(Date.now()),
    };
    const updated = [...cached, newMsg];
    cacheMessages(updated);
    return updated;
  }
  try {
    const msgs = await actor.addMessage(sessionId, role, content);
    cacheMessages(msgs);
    return msgs;
  } catch {
    const cached = getCachedMessages();
    const newMsg: Message = {
      content,
      role,
      timestamp: BigInt(Date.now()),
    };
    const updated = [...cached, newMsg];
    cacheMessages(updated);
    return updated;
  }
}

export async function changeLanguage(
  actor: backendInterface | null,
  sessionId: string,
  language: string,
): Promise<void> {
  setCachedLanguage(language);
  if (!actor) return;
  try {
    await actor.updateLanguage(sessionId, language);
  } catch {
    // silent fail, language is cached locally
  }
}
