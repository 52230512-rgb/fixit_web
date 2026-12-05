import { useEffect, useRef } from "react";
import { useLanguage } from "../../Context/context";
import Message from "./Message";
import { RotateCcw } from 'lucide-react'
import "./MessageList.css";

function MessageList({ messages, isTyping, onOption, level, hasError, onRetry }) {
  const { t } = useLanguage();
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="messages" ref={listRef} role="log" aria-live="polite">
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
                 {hasError && (
        <div className="messages__error" role="alert">
          <span>{t('errReply')}</span>
          <button className="messages__retry" onClick={onRetry}>
            <RotateCcw size={16} aria-hidden="true" />
            <span>{t('retry')}</span>
          </button>
        </div>
      )}
        </div>
      )}
    </div>
  );
}

export default MessageList;
