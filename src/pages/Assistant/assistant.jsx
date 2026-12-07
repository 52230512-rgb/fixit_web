import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "../../Context/context";
import { useConversations } from "../../Context/ConversationsContext";
import { useSettings } from "../../Context/SettingsContext";
import Sidebar from "../../components/Sidebar/Sidebar";
import LevelToggle from "../../components/Common/LevelToggle";
import MessageList from "../../components/Chat/MessageList";
import ChatInput from "../../components/Chat/ChatInput";
import {
  createMessage,
  getConversationTitle,
} from "../../Services/conversationService";
import { getReply } from "../../Servicess/chatService";
import "./Assistant.css";

function Assistant() {
  const { t, lang } = useLanguage();
  const { defaultLevel } = useSettings();
  const location = useLocation();
  const navigate = useNavigate();
  const incoming = location.state;

  const {
    conversations,
    activeId,
    selectConversation,
    startConversation,
    newConversation,
    addMessage,
  } = useConversations();

  const [level, setLevel] = useState(incoming?.level ?? defaultLevel);
  const [typingId, setTypingId] = useState(null);
  const [failed, setFailed] = useState(null);
  const handledRef = useRef(false);

  const activeConversation = conversations.find((c) => c.id === activeId);
  const messages = activeConversation.messages;
  const isTyping = typingId === activeId;
  const sortedConversations = [...conversations].sort(
    (a, b) => b.updatedAt - a.updatedAt,
  );

  const requestReply = async (conversationId, history) => {
    setFailed(null);
    setTypingId(conversationId);
    try {
      const reply = await getReply({ messages: history, lang, level });
      addMessage(conversationId, createMessage({ role: "bot", ...reply }));
    } catch {
      setFailed({ conversationId, history });
    } finally {
      setTypingId(null);
    }
  };

  useEffect(() => {
    if (handledRef.current) return;
    handledRef.current = true;

    if (incoming?.problem) {
      const first = createMessage({
        role: "user",
        text: incoming.problem,
        image: incoming.image ?? null,
      });
      const conversation = startConversation(first);
      requestReply(conversation.id, conversation.messages);
      navigate(location.pathname, { replace: true, state: null });
    }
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

  const handleSend = ({ text, image }) => {
    const message = createMessage({
      role: "user",
      text: text || t("imgAlt"),
      image,
    });
    addMessage(activeId, message);
    requestReply(activeId, [...messages, message]);
  };

  const handleRetry = () => {
    if (failed) requestReply(failed.conversationId, failed.history);
  };

  return (
    <main className="assistant container">
      <div className="assistant__layout">
        <Sidebar
          conversations={sortedConversations}
          activeId={activeId}
          onSelect={selectConversation}
          onNew={newConversation}
        />

        <section className="assistant__chat">
          <header className="assistant__header">
            <div>
              <h1 className="assistant__title" dir="auto">
                {getConversationTitle(activeConversation, t("chatUntitled"))}
              </h1>
              <div className="assistant__note">{t("headerNote")}</div>
            </div>
            <LevelToggle value={level} onChange={setLevel} />
          </header>

          <MessageList
            messages={messages}
            isTyping={isTyping}
            onOption={handleOption}
            level={level}
            hasError={failed?.conversationId === activeId}
            onRetry={handleRetry}
          />

          <div className="assistant__composer">
            <ChatInput onSend={handleSend} disabled={isTyping} />
          </div>
        </section>
      </div>
    </main>
  );
}

export default Assistant;