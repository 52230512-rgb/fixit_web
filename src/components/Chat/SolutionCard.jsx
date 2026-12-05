import { useState } from "react";
import { Copy, Check, Bookmark, ThumbsUp, ThumbsDown } from "lucide-react";
import { useLanguage } from "../../Context/context";
import { isSaved, toggleSaved } from "../../Services/storageServices";
import "./SolutionCard.css";

function SolutionCard({ message, level }) {
  const { t } = useLanguage();
  const { solution } = message;

  const [saved, setSaved] = useState(() => isSaved(message.id));
  const [copied, setCopied] = useState(false);
  const [vote, setVote] = useState(null);

  const handleCopy = async () => {
    const text = [
      solution.cause,
      ...solution.steps.map((step, i) => `${i + 1}. ${step}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  };
  const handleSave = () => {
    setSaved(toggleSaved({ id: message.id, ...solution }));
  };
  return (
    <div className="solution">
      <span className="solution__tag">{t("nextStep")}</span>
      <h3 className="solution__cause" dir="auto">
        {solution.cause}
      </h3>

      <ol className="solution__steps">
        {solution.steps.map((step, index) => (
          <li key={index} className="solution__step">
            <span className="solution__num">{index + 1}</span>
            <span dir="auto">{step}</span>
          </li>
        ))}
      </ol>

      {level === "advanced" && (
        <div className="solution__advanced">
          <div className="solution__adv-label">{t("advanced")}</div>
          <code className="solution__cmd" dir="ltr">
            {solution.cmd}
          </code>
          <p className="solution__extra" dir="auto">
            {solution.extra}
          </p>
        </div>
      )}

      <p className="solution__note">{t("solDisclaimer")}</p>

      <div className="solution__actions">
        <button
          className={
            copied ? "solution__btn solution__btn--on" : "solution__btn"
          }
          onClick={handleCopy}
        >
          {copied ? (
            <Check size={16} aria-hidden="true" />
          ) : (
            <Copy size={16} aria-hidden="true" />
          )}
          <span>{copied ? t("copied") : t("copy")}</span>
        </button>

        <button
          className={
            saved ? "solution__btn solution__btn--on" : "solution__btn"
          }
          onClick={handleSave}
          aria-pressed={saved}
        >
          <Bookmark
            size={16}
            fill={saved ? "currentColor" : "none"}
            aria-hidden="true"
          />
          <span>{saved ? t("saved") : t("save")}</span>
        </button>

        <span className="solution__spacer" />

        <button
          className={
            vote === "up"
              ? "solution__btn solution__btn--icon solution__btn--vote"
              : "solution__btn solution__btn--icon"
          }
          onClick={() => setVote(vote === "up" ? null : "up")}
          aria-pressed={vote === "up"}
          aria-label={t("helpful")}
        >
          <ThumbsUp size={16} aria-hidden="true" />
        </button>

        <button
          className={
            vote === "down"
              ? "solution__btn solution__btn--icon solution__btn--vote"
              : "solution__btn solution__btn--icon"
          }
          onClick={() => setVote(vote === "down" ? null : "down")}
          aria-pressed={vote === "down"}
          aria-label={t("notHelpful")}
        >
          <ThumbsDown size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
export default SolutionCard;
