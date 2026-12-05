import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../Context/context";
import Sidebar from "../../components/Sidebar/Sidebar";
import LevelToggle from "../../components/Common/LeveLToggle";
import {
  createConversation,
  createMessage,
  getConversationTitle,
} from "../../services/conversationService";
import "./Assistant.css";

function Assistant() {
  const { t } = useLanguage();
  const location = useLocation();
  const incoming = location.state;

  const [conversations, setConversation] = useState(() => {
    const first = incoming?.problem
      ? createMessage({
          role: "user",
          text: incoming.problem,
          image: incoming.image,
        })
      : null;
    return [createConversation(first)];
  });
  const [activeId, setActiveId] = useState(() => conversations[0].id);
  const [level, setLevel] = useState(incoming?.level ?? "beginner");

  const activeConversation = conversations.find((c) => c.id === activeId);
  const messages = activeConversation.messages;

  const handleNewChat = () => {
    if (messages.length === 0) return;
    const fresh = createConversation();
    setConversation([fresh, ...conversations]);
    setActiveId(fresh.id);
  };

  return (
    <main className="assistant container">
      <div className="assistant__layout">
        <Sidebar
          conversations={conversations}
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
            <LevelToggle value={level} onChange={setLevel}/>
          </header>
          <div className="assistant__messages">
            {messages.map((message) => (
              <div key={message.id}>
                {message.role} : {message.text}{" "}
              </div>
            ))}
          </div>

          <div className="assistant__composer">...</div>
        </section>
      </div>
    </main>
  );
}
export default Assistant;
