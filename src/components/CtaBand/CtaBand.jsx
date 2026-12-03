import { Link } from 'react-router-dom'
import { useLanguage } from '../../Context/context'
import './CtaBand.css'

function CtaBand() {
  const { t } = useLanguage()

  return (
    <section className=" container cta-band">
        <div className="cta">
            <div className="cta__text">
                <h2 className="cta__title">{t("Got something acting up?")}</h2>
                <p className="cta__sub">{t("Start with one sentence. FixIt will take it from there")}</p>
            </div>
            <Link to="/assistant" className="cta__btn">{t("Describe a problem")}</Link>
        </div>
    </section>
  )
}
export default CtaBand