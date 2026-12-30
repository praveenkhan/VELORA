import { CloseIcon } from '../icons/Icons'
import './StatusNotice.css'

function StatusNotice({ message, onDismiss }) {
  if (!message) {
    return null
  }

  return (
    <div
      className="status-notice"
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="status-notice__dot" aria-hidden="true" />
      <p className="status-notice__text">{message}</p>
      <button
        type="button"
        className="status-notice__close"
        aria-label="Dismiss notification"
        onClick={onDismiss}
      >
        <CloseIcon className="status-notice__close-icon" />
      </button>
    </div>
  )
}

export default StatusNotice
