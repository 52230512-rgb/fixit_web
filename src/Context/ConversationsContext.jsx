import { createContext, useContext, useEffect, useState } from "react";
import { createConversation } from "../Services/conversationService";
import {
  loadConversations,
  saveConversations,
} from "../Services/storageServices";

const ConversationsContext = createContext(null);

function mostRecent(list) {
  return [...list].sort((a, b) => b.updatedAt - a.updatedAt)[0];
}
export function ConversationsProvider({ children }) {
  const [conversations, setConversations] = useState(() => {
    const saved = loadConversations();
    return saved.length > 0 ? saved : [createConversation()];
  });
  const [activeId, setActiveId] = useState(() => mostRecent(conversations).id);

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  const startConversation = (firstMessage = null) => {
    const conversation = createConversation(firstMessage);
    setConversations((current) => [conversation, ...current]);
    setActiveId(conversation.id);
    return conversation;
  };

  const newConversation = () => {
    const active = conversations.find((c) => c.id === activeId);
    if (active && active.messages.length === 0) return;
    startConversation();
  };

  const addMessage = (conversationId, message) => {
    setConversations((current) =>
      current.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message], updatedAt: Date.now() }
          : c,
      ),
    );
  };

  const deleteConversation = (id) => {
    const remaining = conversations.filter((c) => c.id !== id);
    if (remaining.length === 0) {
      const fresh = createConversation();
      setConversations([fresh]);
      setActiveId(fresh.id);
      return;
    }
    setConversations(remaining);
    if (id === activeId) setActiveId(mostRecent(remaining).id);
  };

  return (
    <ConversationsContext.Provider
      value={{
        conversations,
        activeId,
        selectConversation: setActiveId,
        startConversation,
        newConversation,
        addMessage,
        deleteConversation,
      }}
    >
      {children}
    </ConversationsContext.Provider>
  );
}

export function useConversations() {
  const context = useContext(ConversationsContext);
  if (!context) {
    throw new Error(
      "useConversations must be used inside ConversationsProvider",
    );
  }
  return context;
}
