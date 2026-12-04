import { Plus } from "lucide-react";
import { useLanguage } from "../../Context/context";
import { getConversationTitle } from "../../services/conversationService";
import "./Sidebar.css";

function Sidebar({ converation, activeID, onSelect, onNew }) {
  const { t } = useLanguage();

  return (
    <aside className="sidebar">
      <button className="sidebar__new" onClick={onNew}>
        <Plus size={18} aria-hidden="true" />
        <span>{t("newChat")}</span>
      </button>
      <div className="sidebar__label">{t("recent")}</div>
      <ul className="sidebar__list">
        {converation.map((converation) => {
          const isActive = converation.id === activeID;
          return (
            <li key={converation.id}>
              <button
                className={
                  isActive
                    ? "sidebar__item sidebar__item--active"
                    : "sidebar__item"
                }
                onClick={() => onSelect(converation.id)}
                aria-current={isActive ? "true" : undefined}
              >
                {getConversationTitle(converation, t("chatUntitled"))}
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
export default Sidebar;
