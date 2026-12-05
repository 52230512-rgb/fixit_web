import { useEffect, useRef } from "react";
import { useLanguage } from "../../Context/context";
import Message from "./Message";
import "./MessageList.css";

function MessageList({ messages, isTyping, onOption, level }) {
  const { t } = useLanguage();
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="messages" ref={listRef}>
      {messages.length === 0 ? (
        <div className="messages__empty">
          <h2 className="messages__empty-title">{t("emptyTitle")}</h2>
          <p className="messages__empty-sub">{t("emptySub")}</p>
        </div>
      ) : (
        messages.map((message, index) => {
          const isLast = index === messages.length - 1;
          return (
            <Message
              key={message.id}
              message={message}
              onOption={onOption}
              optionsDisabled={!isLast || isTyping}
              selectedId={messages[index + 1]?.answerId}
              level={level}
            />
          );
        })
      )}

      {isTyping && (
        <div className="typing" role="status" aria-label={t("typing")}>
          <span />
          <span />
          <span />
        </div>
      )}
    </div>
  );
}

export default MessageList;
