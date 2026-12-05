import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../Context/context";
import Sidebar from "../../components/Sidebar/Sidebar";
import MessageList from "../../components/Chat/MessageList";
import LevelToggle from "../../components/Common/LeveLToggle";
import {
  createConversation,
  createMessage,
  getConversationTitle,
} from "../../services/conversationService";
import { getReply } from "../../Servicess/chatService";
import "./Assistant.css";

function Assistant() {
  const { t, lang } = useLanguage();
  const location = useLocation();
  const incoming = location.state;

  const [conversations, setConversations] = useState(() => {
    const first = incoming?.problem
      ? createMessage({
          role: "user",
          text: incoming.problem,
          image: incoming.image ?? null,
        })
      : null;
    return [createConversation(first)];
  });
  const [activeId, setActiveId] = useState(() => conversations[0].id);
  const [level, setLevel] = useState(incoming?.level ?? "beginner");
  const [typingId, setTypingId] = useState(null);
  const startedRef = useRef(false);

  const activeConversation = conversations.find((c) => c.id === activeId);
  const messages = activeConversation.messages;
  const sortedConversations = [...conversations].sort(
    (a, b) => b.updatedAt - a.updatedAt,
  );

  const addMessage = (conversationId, message) => {
    setConversations((current) =>
      current.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message], updatedAt: Date.now() }
          : c,
      ),
    );
  };

  const requestReply = async (conversationId, history) => {
    setTypingId(conversationId);
    try {
      const reply = await getReply({ messages: history, lang, level });
      addMessage(conversationId, createMessage({ role: "bot", ...reply }));
    } finally {
      setTypingId(null);
    }
  };

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    const first = conversations[0];
    if (first.messages.length > 0) requestReply(first.id, first.messages);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleOption = (option) => {
    const answer = createMessage({
      role: "user",
      text: option.text,
      answerId: option.id,
    });
    addMessage(activeId, answer);
    requestReply(activeId, [...messages, answer]);
  };

  const handleNewChat = () => {
    if (messages.length === 0) return;
    const fresh = createConversation();
    setConversations((current) => [fresh, ...current]);
    setActiveId(fresh.id);
  };

  return (
    <main className="assistant container">
      <div className="assistant__layout">
        <Sidebar
          conversations={sortedConversations}
          activeId={activeId}
          onSelect={setActiveId}
          onNew={handleNewChat}
        />

        <section className="assistant__chat">
          <header className="assistant__header">
            <div>
              <h1 className="assistant__title">
                {getConversationTitle(activeConversation, t("chatUntitled"))}
              </h1>
              <div className="assistant__note">{t("headerNote")}</div>
            </div>
            <LevelToggle value={level} onChange={setLevel} />
          </header>

          <MessageList
            messages={messages}
            isTyping={typingId === activeId}
            onOption={handleOption}
            level={level}
          />

          <div className="assistant__composer">...</div>
        </section>
      </div>
    </main>
  );
}

export default Assistant;
