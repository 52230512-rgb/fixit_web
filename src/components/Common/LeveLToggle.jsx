import { useLanguage } from "../../Context/context";
import "./LevelToggle.css";

const levels = ["beginner", "advanced"];

function LevelToggle({ value, onChange }) {
  const { t } = useLanguage();

  return (
    <div className="level" role="group" aria-label={t("levelAria")}>
      {levels.map((level) => (
        <button
          key={level}
          className={
            value === level ? "level__btn level__btn--on" : "level__btn"
          }
          aria-pressed={value === level}
          onClick={() => onChange(level)}
        >
          {t(level)}
        </button>
      ))}
    </div>
  );
}

export default LevelToggle;
