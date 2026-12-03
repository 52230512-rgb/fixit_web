import { ShieldCheck } from "lucide-react";
import { useLanguage } from "../../Context/context";
import "./ChatPreview.css";

function ChatPreview() {
  const { t } = useLanguage();

  return (
    <div className="preview" aria-hidden="true">
      <div className="preview__frame">
        <div className="preview__screen">
          <div className="preview__header">
            <span className="preview__dot" />
            <span>{t("mockHeader")}</span>
          </div>

          <div className="preview__bubble preview__bubble--user">
            {t("mockUser")}
          </div>

          <div className="preview__bubble preview__bubble--bot">
            <div>{t("mockBot")}</div>
            <div className="preview__options">
              <div className="preview__option">{t("mockOpt1")}</div>
              <div className="preview__option preview__option--on">
                {t("mockOpt2")}
              </div>
              <div className="preview__option">{t("mockOpt3")}</div>
            </div>
          </div>

          <div className="preview__result">
            <ShieldCheck size={16} />
            <span>{t("mockResult")}</span>
          </div>
        </div>
      </div>
      <div className="preview__base" />
    </div>
  );
}

export default ChatPreview;
