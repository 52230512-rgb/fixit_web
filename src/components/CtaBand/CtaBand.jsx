import { Link } from 'react-router-dom'
import { useLanguage } from '../../Context/context'
import './CtaBand.css'

function CtaBand() {
  const { t } = useLanguage()

  return (
    <section className=" container cta-band">
        <div className="cta">
            <div className="cta__text">
                <h2 className="cta__title">{t("cta.title")}</h2>
                <p className="cta__sub">{t("cta.Sub")}</p>
            </div>
            <Link to="/assistant" className="cta__btn">{t("cta.btn")}</Link>
        </div>
    </section>
  )
}
export default CtaBand