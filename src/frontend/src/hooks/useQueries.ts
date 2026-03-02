import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Message, Session } from "../backend";
import {
  changeLanguage,
  getCachedLanguage,
  getCachedMessages,
  getOrCreateSessionId,
  initSession,
  persistMessage,
} from "../lib/session";
import { useActor } from "./useActor";

const SESSION_QUERY_KEY = "session";
const MESSAGES_QUERY_KEY = "messages";

export function useSession() {
  const { actor, isFetching } = useActor();
  const sessionId = getOrCreateSessionId();
  const cachedLanguage = getCachedLanguage();

  return useQuery<Session>({
    queryKey: [SESSION_QUERY_KEY, sessionId],
    queryFn: async () => {
      if (!actor) {
        return {
          id: sessionId,
          messages: getCachedMessages(),
          language: cachedLanguage,
          timestamp: BigInt(Date.now()),
        };
      }
      return initSession(actor, sessionId, cachedLanguage);
    },
    enabled: !isFetching,
    staleTime: Number.POSITIVE_INFINITY,
  });
}

export function useMessages(sessionId: string) {
  const { actor, isFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: [MESSAGES_QUERY_KEY, sessionId],
    queryFn: async () => {
      if (!actor) return getCachedMessages();
      try {
        const msgs = await actor.getMessages(sessionId);
        return msgs;
      } catch {
        return getCachedMessages();
      }
    },
    enabled: !isFetching,
    initialData: getCachedMessages,
  });
}

export function useAddMessage(sessionId: string) {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      role,
      content,
    }: {
      role: string;
      content: string;
    }) => {
      return persistMessage(actor, sessionId, role, content);
    },
    onSuccess: (messages) => {
      queryClient.setQueryData([MESSAGES_QUERY_KEY, sessionId], messages);
    },
  });
}

export function useUpdateLanguage(sessionId: string) {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (language: string) => {
      return changeLanguage(actor, sessionId, language);
    },
  });
}
