import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../Context/context";
import Sidebar from "../../components/Sidebar/Sidebar";
import {
    createConversation,
    createMessage,
    getConversation,
}from '../services'
import "./Assistant.css";
function assistant() {
  const { t } = useLanguage();
  const location = useLocation();
  const incoming = location.state;

  const [messages, setMessages] = useState(() =>
    incoming?.problem
      ? [
          {
            id: 1,
            role: "user",
            text: incoming.problem,
            image: incoming.image ?? null,
          },
        ]
      : [],
  );
  const [level, setLevel] = useState(incoming?.level ?? "beginner");

  return (
    <main className="assistant container">
      <div className="assistant__layout">
        <aside className="assistant__sidebar">
          <button className="assistant__new">{t("newChat")}</button>
          <div className="assistant__recent">{t("recent")}</div>
        </aside>

        <section className="assistant__chat">
          <header className="assistant__header">
            <div>
              <h1 className="assistant__title">{t("chatUntitled")}</h1>
              <div className="assistant__note">{t("headerNote")}</div>
            </div>
            <div className="assintant__level-debug">{level}</div>
          </header>

          <div className="assistant__messages">
            {messages.map((message) => (
              <div key={message.id}>
                {message.role}: {message.text}
              </div>
            ))}
          </div>

          <div className="assistant__composer">...</div>
        </section>
      </div>
    </main>
  );
}
export default assistant;
