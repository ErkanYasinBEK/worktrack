import { useEffect } from "react";

function ToastNotification({ message, onClose }) {
  useEffect(() => {
    if (!message) {
      return undefined;
    }

    const timeoutId = window.setTimeout(onClose, 2500);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [message, onClose]);

  if (!message) {
    return null;
  }

  return (
    <div
      className="toast-container position-fixed top-0 end-0 p-3"
      style={{ zIndex: 1090 }}
    >
      <div
        className="toast show text-bg-success border-0"
        role="status"
        aria-live="polite"
      >
        <div className="d-flex">
          <div className="toast-body">
            <i className="bi bi-check-circle-fill me-2"></i>
            {message}
          </div>

          <button
            className="btn-close btn-close-white me-2 m-auto"
            type="button"
            aria-label="Kapat"
            onClick={onClose}
          ></button>
        </div>
      </div>
    </div>
  );
}

export default ToastNotification;