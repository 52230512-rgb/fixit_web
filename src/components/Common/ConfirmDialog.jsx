import { useEffect, useRef } from 'react'
import './ConfirmDialog.css'

function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel,
  cancelLabel,
  onConfirm,
  onCancel,
}) {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="dialog"
      onCancel={onCancel}
      onClick={(event) => {
        if (event.target === ref.current) onCancel()
      }}
    >
      <div className="dialog__body">
        <h2 className="dialog__title">{title}</h2>
        <p className="dialog__message">{message}</p>

        <div className="dialog__actions">
          <button className="dialog__btn" onClick={onCancel}>
            {cancelLabel}
          </button>
          <button className="dialog__btn dialog__btn--danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}

export default ConfirmDialog