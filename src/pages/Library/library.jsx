import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Trash2 } from "lucide-react";
import { useLanguage } from "../../Context/context";
import Section from "../../components/Common/Section";
import { getSavedSolutions, removeSaved } from "../../Services/storageServices";
import "./Library.css";

function Library() {
  const { t, lang } = useLanguage();
  const [items, setItems] = useState(() => getSavedSolutions());
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const visible =
    q === ""
      ? items
      : items.filter((item) =>
          [item.cause, ...item.steps].join("").toLowerCase().includes(q),
        );

  const handleDelete = (id) => {
    removeSaved(id);
    setItems((current) => current.filter((item) => item.id !== id));
  };
  return (
    <main>
      <Section title={t("libTitle")} subtitle={t("libSub")}>
        {items.length === 0 ? (
          <div className="library__empty">
            <h2 className="library__empty-title">{t("libEmptyTitle")}</h2>
            <p className="library__empty-sub">{t("libEmptySub")}</p>
            <Link to="/assistant" className="library__link">
              {t("libOpenAssistant")}
            </Link>
          </div>
        ) : (
          <>
            <div className="library__search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t("libSearch")}
                aria-label={t("libSearch")}
              />
            </div>

            {visible.length === 0 ? (
              <p className="library__none">{t("libNoResults")}</p>
            ) : (
              <div className="library__grid">
                {visible.map((item) => (
                  <article key={item.id} className="card library__item">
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

                    <details className="library__advanced">
                      <summary>{t("advanced")}</summary>
                      <code dir="ltr">{item.cmd}</code>
                      <p dir="auto">{item.extra}</p>
                    </details>

                    <div className="library__footer">
                      <span>
                        {t("libSavedOn")}{" "}
                        {new Date(item.savedAt).toLocaleDateString(lang, {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                      <button
                        className="library__delete"
                        onClick={() => handleDelete(item.id)}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                        <span>{t("libDelete")}</span>
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </Section>
    </main>
  );
}

export default Library;
