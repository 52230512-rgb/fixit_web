import {useLanguage} from '../../Context/context'
import './Footer.css'

function Footer() {
  const { t } = useLanguage()

    return (
        <footer className="footer">
            <div className="container footer__inner">
                <div className="footer__col footer__col--wide">
                    <div className="footer__brand">FixIt</div>
                    <p className="footer__text">{t("footAbout")}</p>
                </div>
                <div className="footer__col">
                    <h3 className="footer__heading">{t("footContactTitle")}</h3>
                    <p className="footer__text">{t("footContact")}</p>
                </div>
                <div className="footer__col footer__col--wide">
                    <h3 className="footer__heading">{t("footNoteTitle")}</h3>
                    <p className="footer__text">{t("footNote")}</p>
                </div>
            </div>
        </footer>
    )   
}
export default Footer