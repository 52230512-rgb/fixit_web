import { Wrench } from 'lucide-react'
import { useLanguage } from '../../Context/context'
import './Message.css'
import SolutionCard from './SolutionCard'

function Message({ message, onOption, optionsDisabled, selectedId, level }) {
  const { t } = useLanguage()

  if (message.role === 'user') {
    return (
      <div className="message message--user">
        <div className="message__bubble message__bubble--user">
          {message.image &&
            (message.image.url ? (
              <img
                className="message__image"
                src={message.image.url}
                alt={t('imgAlt')}
              />
            ) : (
              <div className="message__image-missing">
                {t('imgNotKept')}: {message.image.name}
              </div>
            ))}
          <div className="message__text" dir="auto">{message.text}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="message message--bot">
      <div className="message__avatar" aria-hidden="true">
        <Wrench size={18} />
      </div>

      {message.type === 'solution' ? (
        <SolutionCard message={message} level={level} />
      ) : (
        <div className="message__bubble message__bubble--bot">
          <div className="message__text" dir="auto">{message.text}</div>

          {message.type === 'question' && (
            <div className="message__options">
              {message.options.map((option) => (
                <button
                  key={option.id}
                  dir="auto"
                  className={
                    selectedId === option.id
                      ? 'message__option message__option--selected'
                      : 'message__option'
                  }
                  disabled={optionsDisabled}
                  aria-pressed={selectedId === option.id}
                  onClick={() => onOption(option)}
                >
                  {option.text}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default Message