
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Send } from "lucide-react";
import { useLanguage } from "../../Context/context.jsx";
import ChatPreview from "../ChatPreview/ChatPreview";
import ImageUpload from "../ImageUpload/ImageUpload";
import "./Hero.css";

const promptKeys = [
  "prompt1",
  "prompt2",
  "prompt3",
  "prompt4",
  "prompt5"
];

function Hero() {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [problem, setProblem] = useState("");
  const [level, setLevel] = useState("beginner");
  const [showError, setShowError] = useState(false);
  const [image, setImage] = useState(null);

  const handleChange = (event) => {
    setProblem(event.target.value);
    setShowError(false);
  };

  const handlePrompt = (text) => {
    setProblem(text);
    setShowError(false);
  };

  const handleStart = () => {
    if (problem.trim() === "") {
      setShowError(true);
      return;
    }

    navigate("/assistant", {
      state: { problem, level, image }
    });
  };

  return (
    <section className="hero">
      <div className="hero__content">

        <div className="hero__main">

          <div className="hero__badge">
            <span className="hero__badge-dot" />
            <span>{t("Bilingual AI tech assistant")}</span>
          </div>

          <h1 className="hero__title">{t("Describe it.Understand it. Fix it.")}</h1>

          <p className="hero__subtitle">{t("Tell FixIt what is going wrong in your own words. It asks the right questions and walks you to a fix at your level.")}</p>

          <div className="hero__card">

            <label htmlFor="problem" className="hero__label">
              {t("inputLabel")}
            </label>

            <textarea
              id="problem"
              className="hero__textarea"
              rows={3}
              value={problem}
              onChange={handleChange}
              placeholder={t("Describe your problem")}
            />

            {showError && (
              <div className="hero__error" role="alert">
                {t("errorMessage")}
              </div>
            )}

            <div className="hero__actions">

              <ImageUpload
                image={image}
                onChange={setImage}
              />

              <div
                className="hero__level"
                role="group"
                aria-label={t("levelAria")}
              >
                <button
                  className={
                    level === "beginner"
                      ? "hero__level-btn hero__level-btn--on"
                      : "hero__level-btn"
                  }
                  aria-pressed={level === "beginner"}
                  onClick={() => setLevel("beginner")}
                >
                  {t("beginner")}
                </button>

                <button
                  className={
                    level === "advanced"
                      ? "hero__level-btn hero__level-btn--on"
                      : "hero__level-btn"
                  }
                  aria-pressed={level === "advanced"}
                  onClick={() => setLevel("advanced")}
                >
                  {t("advanced")}
                </button>
              </div>

              <button
                className="hero__start"
                onClick={handleStart}
              >
                <span>{t("start")}</span>
                <Send size={18} aria-hidden="true" />
              </button>

            </div>

            <p className="hero__hint">
              {t("imageFormats")}
            </p>

          </div>

          <div className="hero__prompts">

            <div className="hero__prompts-label">
              {t("tryLabel")}
            </div>

            <div className="hero__prompts-list">
              {promptKeys.map((key) => (
                <button
                  key={key}
                  className="hero__prompt"
                  onClick={() => handlePrompt(t(key))}
                >
                  {t(key)}
                </button>
              ))}
            </div>

          </div>

        </div>

        <div className="hero__preview">
          <ChatPreview />
        </div>

      </div>
    </section>
  );
}

export default Hero;
