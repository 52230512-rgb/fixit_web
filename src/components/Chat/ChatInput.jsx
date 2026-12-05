import { useState } from 'react'
import { Send } from 'lucide-react'
import { useLanguage } from '../../Context/context'
import ImageUpload from '../ImageUpload/ImageUpload'
import './ChatInput.css'

function ChatInput({ onSend, disabled }) {
  const { t } = useLanguage()
  const [text, setText] = useState('')
  const [image, setImage] = useState(null)

  const canSend = !disabled && (text.trim() !== '' || image !== null)

  const submit = () =>{
    if(!canSend)return
    onSend({text:text.trim(),image})
    setText('')
    setImage(null)
  }
  const handleKeyDown = (event) => {
    if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
      event.preventDefault()
      submit()
    }
  }
  return(
    <div className="composer">
      <ImageUpload image={image} onChange={setImage} iconOnly />

      <textarea
        className="composer__input"
        rows={1}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={t('composerPlaceholder')}
        aria-label={t('composerPlaceholder')}
      />

      <button
        className="composer__send"
        onClick={submit}
        disabled={!canSend}
        aria-label={t('send')}
      >
        <Send size={20} aria-hidden="true" />
      </button>
    </div>
  )
}
export default ChatInput
