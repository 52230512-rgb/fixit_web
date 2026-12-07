import { useLanguage } from "../../Context/context";
import { useSettings } from "../../Context/SettingsContext";
import Segmented from "../../components/Common/Segmented";
import { clearAllData } from "../../Services/storageServices";
import "./settings.css";

function Row({ title, description, children }) {
  return (
    <div className="settings__row">
      <div className="settings__text">
        <h3 className="settings__row-title">{title}</h3>
        <p className="settings__row-desc">{description}</p>
      </div>
      <div className="settings__control">{children}</div>
    </div>
  );
}

function settings() {
  const { t, lang, setLang } = useLanguage();
  const { defaultLevel, updateSetting, resetSettings } = useSettings();

  const handleReset = () => {
    resetSettings();
    setLang("en");
  };

  const handleClear = () => {
    if (window.confirm(t("setClearConfirm"))) {
      clearAllData();
      window.location.reload();
    }
  };
  const DEFAULTS = { defaultLevel: "beginner", theme: "dark" };
  useEffect(() => {
    document.documentElement.dataset.theme = settings.theme;
  }, [settings.theme]);
  return (
    <main className="container settings">
      <header>
        <h1 className="settings__title">{t("navSettings")}</h1>
        <p className="settings__sub">{t("setSub")}</p>
      </header>

      <section className="card settings__card">
        <Row title={t("setLanguage")} description={t("setLanguageDesc")}>
          <Segmented
            label={t("setLanguage")}
            value={lang}
            onChange={setLang}
            options={[
              { value: "en", label: "English" },
              { value: "ar", label: "العربية" },
            ]}
          />
        </Row>
        <Row title={t("setTheme")} description={t("setThemeDesc")}>
          <Segmented
            label={t("setTheme")}
            value={theme}
            onChange={(value) => updateSetting("theme", value)}
            options={[
              { value: "dark", label: t("themeDark") },
              { value: "light", label: t("themeLight") },
            ]}
          />
        </Row>
        <Row title={t("setLevel")} description={t("setLevelDesc")}>
          <Segmented
            label={t("setLevel")}
            value={defaultLevel}
            onChange={(value) => updateSetting("defaultLevel", value)}
            options={[
              { value: "beginner", label: t("beginner") },
              { value: "advanced", label: t("advanced") },
            ]}
          />
        </Row>
      </section>

      <section className="card settings__card">
        <Row title={t("setData")} description={t("setDataDesc")} />

        <Row title={t("setReset")} description={t("setResetDesc")}>
          <button className="settings__btn" onClick={handleReset}>
            {t("setReset")}
          </button>
        </Row>

        <Row title={t("setClear")} description={t("setClearDesc")}>
          <button
            className="settings__btn settings__btn--danger"
            onClick={handleClear}
          >
            {t("setClear")}
          </button>
        </Row>
      </section>
    </main>
  );
}

export default settings;
