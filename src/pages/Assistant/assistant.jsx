import { useState } from "react";
import { useLocation } from "react-router-dom";
import { useLanguage } from "../../Context/context";
import Sidebar from "../../components/Sidebar/Sidebar";
import {
    createConversation,
    createMessage,
    getConversation,
}from '../Services/conversationService'
import "./Assistant.css";
import { getConversationTitle } from "../../Services/conversationService";

function assistant() {
  const { t } = useLanguage();
  const location = useLocation();
  const incoming = location.state;

  const [conversations, setConversation] = useState (() => {
    const first = incoming?.problem
    ? createMessage ({role:'user', text:incoming.problem, image : incoming.image})
    : null
    return [createConversation(first)]
  })
  const [activeId, setActiveId] = useState(() => conversations[0].id)
  const [level] = useState (incoming?.level ?? 'beginner')

  const activeConversation = conversations.find ((c) => c.id === activeId)
  const messages = activeConversation.messages

  const handleNewChat = () => {
    if (messages.length === 0)return
    const fresh = createConversation()
    setConversation([fresh, ...conversations])
    setActiveId(fresh.id)
  }

  return (
    <main className="assistant container">
        <div className="assistant__layout">
            <Sidebar
            converation={conversations}
            activeID={activeId}
            onSelect={setActiveId}
            onNew={handleNewChat}
            />
            <section className="assistant__chat">
                <header className="assistant__header">
                    <div>
                        <h1 className="assistant__title">
                            {getConversationTitle(activeConversation, t('chatUntitled'))}
                        </h1>
                       <div className="assistant__note">{t('headderNote')}</div>
                    </div>
                    <div className="assistant__level-debug">{level}</div>
                </header>
                <div className="assistant__messages">
                    {messages.map((message) => (<div key={message.id}>
                        {message.role} : {message.text} </div>
                        ))}
                </div>

                <div className="assistant__composer">...</div>
            </section>
        </div>
    </main>
  )
}
export default assistant