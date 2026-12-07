import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Trash2 } from "lucide-react";
import { useLanguage } from "../../Context/context";
import { useConversations } from "../../Context/ConversationsContext";
import { getConversationTitle } from "../../Services/conversationService";
import { getSavedSolutions, removeSaved } from "../../Services/storageServices";
import ConfirmDialog from "../../components/Common/ConfirmDialog";
import "./Library.css";

function library() {
  const { t, lang } = useLanguage();
  const navigate = useNavigate();
  const { conversations, selectConversation, deleteConversation } =
    useConversations();

  const [tab, setTab] = useState("saved");
  const [items, setItems] = useState(() => getSavedSolutions());
  const [query, setQuery] = useState("");
  const [chatToDelete, setChatToDelete] = useState(null);
  const [savedToDelete, setSavedToDelete] = useState(null);
  const q = query.trim().toLowerCase();

  const formatDate = (timestamp) =>
    new Date(timestamp).toLocaleDateString(lang, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const visibleSaved =
    q === ""
      ? items
      : items.filter((item) =>
          [item.cause, ...item.steps].join(" ").toLowerCase().includes(q),
        );

  const chats = conversations
    .filter((c) => c.messages.length > 0)
    .sort((a, b) => b.updatedAt - a.updatedAt);

  const visibleChats =
    q === ""
      ? chats
      : chats.filter((c) =>
          c.messages.some((m) => m.text.toLowerCase().includes(q)),
        );

  const total = tab === "saved" ? items.length : chats.length;
  const visible = tab === "saved" ? visibleSaved : visibleChats;

  const switchTab = (next) => {
    setTab(next);
    setQuery("");
  };

  const handleDeleteSaved = (id) => setSavedToDelete(id);

  const confirmDeleteSaved = () => {
    removeSaved(savedToDelete);
    setItems((current) => current.filter((item) => item.id !== savedToDelete));
    setSavedToDelete(null);
  };

  const handleOpenChat = (id) => {
    selectConversation(id);
    navigate("/assistant");
  };

  const handleDeleteChat = (id) => setChatToDelete(id);

  const confirmDeleteChat = () => {
    deleteConversation(chatToDelete);
    setChatToDelete(null);
  };

  return (
    <main className="container library">
      <header className="library__header">
        <h1 className="library__title">{t("libTitle")}</h1>
        <p className="library__sub">{t("libSub")}</p>
      </header>

      <div className="library__toolbar">
        <div className="library__tabs" role="tablist">
          <button
            role="tab"
            aria-selected={tab === "saved"}
            className={
              tab === "saved" ? "library__tab library__tab--on" : "library__tab"
            }
            onClick={() => switchTab("saved")}
          >
            {t("libTabSaved")}
          </button>
          <button
            role="tab"
            aria-selected={tab === "chats"}
            className={
              tab === "chats" ? "library__tab library__tab--on" : "library__tab"
            }
            onClick={() => switchTab("chats")}
          >
            {t("libTabChats")}
          </button>
        </div>

        {total > 0 && (
          <div className="library__search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                tab === "saved" ? t("libSearch") : t("libSearchChats")
              }
              aria-label={
                tab === "saved" ? t("libSearch") : t("libSearchChats")
              }
            />
          </div>
        )}
      </div>

      {total === 0 ? (
        <div className="library__empty">
          <h2 className="library__empty-title">
            {tab === "saved" ? t("libEmptyTitle") : t("libChatsEmptyTitle")}
          </h2>
          <p className="library__empty-sub">
            {tab === "saved" ? t("libEmptySub") : t("libChatsEmptySub")}
          </p>
          <Link to="/assistant" className="library__link">
            {t("libOpenAssistant")}
          </Link>
        </div>
      ) : visible.length === 0 ? (
        <p className="library__none">{t("libNoResults")}</p>
      ) : tab === "saved" ? (
        <div className="library__list">
          {visibleSaved.map((item) => (
            <article key={item.id} className="card library__item">
              <div className="library__main">
                <h3 className="card__title" dir="auto">
                  {item.cause}
                </h3>
                <ol className="library__steps">
                  {item.steps.map((step, index) => (
                    <li key={index} dir="auto">
                      {step}
                    </li>
                  ))}
                </ol>
              </div>

              <div className="library__side">
                <details className="library__advanced">
                  <summary>{t("advanced")}</summary>
                  <code dir="ltr">{item.cmd}</code>
                  <p dir="auto">{item.extra}</p>
                </details>

                <div className="library__footer">
                  <span>
                    {t("libSavedOn")} {formatDate(item.savedAt)}
                  </span>
                  <button
                    className="library__delete"
                    onClick={() => handleDeleteSaved(item.id)}
                  >
                    <Trash2 size={16} aria-hidden="true" />
                    <span>{t("libDelete")}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="library__list">
          {visibleChats.map((chat) => (
            <article key={chat.id} className="card library__chat">
              <div className="library__chat-main">
                <h3 className="card__title" dir="auto">
                  {getConversationTitle(chat, t("chatUntitled"))}
                </h3>
                <p className="library__chat-meta">
                  {chat.messages.length} {t("libMessages")} · {t("libUpdated")}{" "}
                  {formatDate(chat.updatedAt)}
                </p>
              </div>

              <div className="library__chat-actions">
                <button
                  className="library__open"
                  onClick={() => handleOpenChat(chat.id)}
                >
                  {t("libOpen")}
                </button>
                <button
                  className="library__delete"
                  onClick={() => handleDeleteChat(chat.id)}
                >
                  <Trash2 size={16} aria-hidden="true" />
                  <span>{t("libDelete")}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={chatToDelete !== null}
        title={t("libDeleteTitle")}
        message={t("libConfirmDelete")}
        confirmLabel={t("dialogDelete")}
        cancelLabel={t("dialogCancel")}
        onConfirm={confirmDeleteChat}
        onCancel={() => setChatToDelete(null)}
      />

      <ConfirmDialog
        open={savedToDelete !== null}
        title={t("Delete all my saved solutions")}
        message={t(
          "Delete all saved solutions from this browser? This cannot be undone.",
        )}
        confirmLabel={t("dialogDelete")}
        cancelLabel={t("dialogCancel")}
        onConfirm={confirmDeleteSaved}
        onCancel={() => setSavedToDelete(null)}
      />
    </main>
  );
}

export default library;
