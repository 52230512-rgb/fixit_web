import { useLanguage } from '../../context/LanguageContext'

function Home() {
  const { t, toggleLang } = useLanguage()

  return (
    <div style={{ padding: 24 }}>
      <h1>{t('navHome')}</h1>
      <button onClick={toggleLang}>{t('langLabel')}</button>
    </div>
  )
}

export default Home