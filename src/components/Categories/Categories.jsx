import { useNavigate } from 'react-router-dom'
import { Laptop, Wifi, Smartphone, TriangleAlert, AppWindow, Printer } from 'lucide-react'
import { useLanguage } from '../../context/LanguageContext'
import Section from '../Common/Section'
const categories = [
    { prefix: 'cat1', Icon: Laptop },
    { prefix: 'cat2', Icon: Wifi },
    { prefix: 'cat3', Icon: Smartphone },
    { prefix: 'cat4', Icon: TriangleAlert },
    { prefix: 'cat5', Icon: AppWindow },
    { prefix: 'cat6', Icon: Printer }
]

function Categories() {
    const { t } = useLanguage()
    const navigate = useNavigate()

    const handlePick = (prefix) => {
        navigate('/assistant', { state: { problem: t(`${prefix}Problem`) } })
    }
    return (
        <Section title={t('catTitle')} subtitle={t('catSub')}>
            <div className="cards">
                {categories.map(({ prefix, Icon }) => (
                    <button
                        key={prefix}
                        className="card card__button"
                        onClick={() => handlePick(prefix)}>
                            <span className="card__icon">
                                <Icon size={24} aria-hidden="true" />
                            </span>
                            <span className="card__title">{t(`${prefix}Title`)}</span>
                            <span className="card__desc" style={{display: 'block'}}>{t(`${prefix}Desc`)}</span>
                    </button>
                ))}
            </div>  
        </Section>
    )
}
export default Categories