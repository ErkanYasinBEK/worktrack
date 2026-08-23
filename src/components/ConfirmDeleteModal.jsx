import { useEffect } from "react";

function ConfirmDeleteModal({ task, onConfirm, onCancel }) {
  useEffect(() => {
    if (!task) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [task]);

  if (!task) {
    return null;
  }

  return (
    <>
      <div
        className="modal fade show d-block"
        role="dialog"
        aria-modal="true"
        aria-labelledby="deleteModalTitle"
        tabIndex="-1"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow">
            <div className="modal-header">
              <h2 className="modal-title fs-5" id="deleteModalTitle">
                Görevi sil
              </h2>

              <button
                className="btn-close"
                type="button"
                aria-label="Kapat"
                onClick={onCancel}
              ></button>
            </div>

            <div className="modal-body">
              <p className="mb-2">
                Bu görevi silmek istediğine emin misin?
              </p>

              <strong className="text-break">{task.title}</strong>

              <div className="alert alert-warning small mt-3 mb-0">
                <i className="bi bi-exclamation-triangle me-2"></i>
                Silinen görev geri getirilemez.
              </div>
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-outline-secondary"
                type="button"
                onClick={onCancel}
              >
                Vazgeç
              </button>

              <button
                className="btn btn-danger"
                type="button"
                onClick={onConfirm}
              >
                <i className="bi bi-trash me-2"></i>
                Görevi Sil
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-backdrop fade show"></div>
    </>
  );
}

export default ConfirmDeleteModal;