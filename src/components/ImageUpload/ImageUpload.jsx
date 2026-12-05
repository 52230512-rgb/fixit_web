import { useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { useLanguage } from '../../Context/context'
import './ImageUpload.css'

const ALLOWED_TYPES = ['image/png', 'image/jpeg', 'image/webp']
const MAX_SIZE_MB = 5

function ImageUpload({ image, onChange, iconOnly = false}) {
  const { t } = useLanguage()
  const inputRef = useRef(null)
  const [error, setError] = useState('')

  const handleFile = (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError('errImageType')
      event.target.value = ''
      return
    }

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setError('errImageSize')
      event.target.value = ''
      return
    }

    if (image) URL.revokeObjectURL(image.url)

    setError('')
    onChange({ file, url: URL.createObjectURL(file), name: file.name })
    event.target.value = ''
  }

  const handleRemove = () => {
    if (image) URL.revokeObjectURL(image.url)
    setError('')
    onChange(null)
  }

  return (
    <>
      {image && (
        <div className="upload__preview">
          <img
            className="upload__thumb"
            src={image.url}
            alt={t('imagePreviewAlt')}
          />
          <div className="upload__info">
            <div className="upload__name">{image.name}</div>
            <div className="upload__hint">{t('imageReady')}</div>
          </div>
          <button
            className="upload__remove"
            onClick={handleRemove}
            aria-label={t('imageRemove')}
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {error && (
        <div className="upload__error" role="alert">
          {t(error)}
        </div>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleFile}
        hidden
      />

       <button
        className={iconOnly ? 'upload__add upload__add--icon' : 'upload__add'}
        onClick={() => inputRef.current.click()}
        aria-label={image ? t('imageReplace') : t('imageAdd')}
      >
        <ImagePlus size={iconOnly ? 20 : 18} aria-hidden="true" />
        {!iconOnly && <span>{image ? t('imageReplace') : t('imageAdd')}</span>}
      </button>
    </>
  )
}

export default ImageUpload