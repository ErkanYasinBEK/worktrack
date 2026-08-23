import { useState } from "react";

const TITLE_LIMIT = 70;
const DESCRIPTION_LIMIT = 160;

const statusDetails = {
  pending: {
    label: "Bekleyen",
    className: "text-bg-secondary",
  },
  "in-progress": {
    label: "Devam Eden",
    className: "text-bg-primary",
  },
  completed: {
    label: "Tamamlanan",
    className: "text-bg-success",
  },
};

const priorityDetails = {
  low: {
    label: "Düşük Öncelik",
    className: "text-bg-light border text-secondary",
  },
  medium: {
    label: "Orta Öncelik",
    className: "text-bg-warning",
  },
  high: {
    label: "Yüksek Öncelik",
    className: "text-bg-danger",
  },
};

const statusActions = {
  pending: {
    label: "Görevi Başlat",
    icon: "bi-play-fill",
    nextStatus: "in-progress",
    className: "btn-outline-primary",
  },
  "in-progress": {
    label: "Tamamla",
    icon: "bi-check-lg",
    nextStatus: "completed",
    className: "btn-outline-success",
  },
  completed: {
    label: "Yeniden Aç",
    icon: "bi-arrow-counterclockwise",
    nextStatus: "pending",
    className: "btn-outline-secondary",
  },
};

function TaskCard({ task, onDeleteRequest, onUpdateStatus }) {
  const [isTitleExpanded, setIsTitleExpanded] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const status = statusDetails[task.status];
  const priority = priorityDetails[task.priority];
  const statusAction = statusActions[task.status];

  const hasLongTitle = task.title.length > TITLE_LIMIT;

  const displayedTitle =
    hasLongTitle && !isTitleExpanded
      ? `${task.title.slice(0, TITLE_LIMIT).trim()}...`
      : task.title;

  const hasLongDescription = task.description.length > DESCRIPTION_LIMIT;

  const displayedDescription =
    hasLongDescription && !isDescriptionExpanded
      ? `${task.description.slice(0, DESCRIPTION_LIMIT).trim()}...`
      : task.description;

  const formattedDate = new Date(`${task.dueDate}T00:00:00`).toLocaleDateString(
    "tr-TR",
  );

  function handleDelete() {
    onDeleteRequest(task);
  }

  function handleStatusUpdate() {
    onUpdateStatus(task.id, statusAction.nextStatus);
  }

  return (
    <article className="card border-0 shadow-sm">
      <div className="card-body p-4">
        <div className="d-flex flex-column flex-md-row justify-content-between gap-3">
          <div className="flex-grow-1">
            <h3
              className={`h5 fw-bold text-break ${
                hasLongTitle ? "mb-1" : "mb-2"
              }`}
            >
              {displayedTitle}
            </h3>

            {hasLongTitle && (
              <button
                className="btn btn-link btn-sm p-0 mb-2 text-decoration-none"
                type="button"
                aria-expanded={isTitleExpanded}
                onClick={() =>
                  setIsTitleExpanded((currentValue) => !currentValue)
                }
              >
                {isTitleExpanded ? "Başlığı kısalt" : "Başlığın devamını oku"}
              </button>
            )}

            <p
              className={`text-secondary text-break ${
                hasLongDescription ? "mb-1" : "mb-3"
              }`}
            >
              {displayedDescription}
            </p>

            {hasLongDescription && (
              <button
                className="btn btn-link btn-sm p-0 mb-3 text-decoration-none"
                type="button"
                aria-expanded={isDescriptionExpanded}
                onClick={() =>
                  setIsDescriptionExpanded((currentValue) => !currentValue)
                }
              >
                {isDescriptionExpanded
                  ? "Açıklamayı kısalt"
                  : "Açıklamanın devamını oku"}
              </button>
            )}

            <div>
              <small className="text-secondary">
                <i className="bi bi-calendar-event me-2"></i>
                Bitiş tarihi: {formattedDate}
              </small>
            </div>
          </div>

          <div className="d-flex flex-column align-items-start align-items-md-end gap-3">
            <div className="d-flex flex-wrap gap-2">
              <span className={`badge ${priority.className}`}>
                {priority.label}
              </span>

              <span className={`badge ${status.className}`}>
                {status.label}
              </span>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button
                className={`btn btn-sm ${statusAction.className}`}
                type="button"
                onClick={handleStatusUpdate}
              >
                <i className={`bi ${statusAction.icon} me-1`}></i>
                {statusAction.label}
              </button>

              <button
                className="btn btn-outline-danger btn-sm"
                type="button"
                onClick={handleDelete}
              >
                <i className="bi bi-trash me-1"></i>
                Sil
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
