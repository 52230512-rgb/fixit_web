import { useLanguage } from '../../Context/context'
import Section from '../Common/Section'

const steps = [1, 2, 3]

function HowItWorks() {
    const { t } = useLanguage()

    return (
        <Section title={t('howTitle')} subtitle={t('howSub')}>
            <div className="cards">
                {steps.map((n) => (
                    <div key={n} className="card">
                        <div className="card__number">{n}</div>
                        <h3 className="card__title">{t(`step${n}Title`)}</h3>
                        <p className="card__desc">{t(`step${n}Desc`)}</p>
                    </div>
                ))}
            </div>
        </Section>
    )
}
export default HowItWorks