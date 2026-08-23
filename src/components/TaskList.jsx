import TaskCard from "./TaskCard.jsx";

function TaskList({ tasks, hasAnyTasks, onDeleteRequest, onUpdateStatus }) {
  const emptyMessage = hasAnyTasks
    ? "Arama veya filtre kriterlerine uygun görev bulunamadı."
    : "Henüz görev eklenmedi.";

  return (
    <section className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="h5 fw-bold mb-0">Görevlerim</h2>

        {tasks.length > 0 && (
          <span className="text-secondary small">
            {tasks.length} görev gösteriliyor
          </span>
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="card border-0 shadow-sm">
          <div className="card-body py-5 text-center">
            <i className="bi bi-inbox fs-1 text-secondary"></i>
            <p className="text-secondary mt-3 mb-0">{emptyMessage}</p>
          </div>
        </div>
      ) : (
        <div className="d-grid gap-3">
          {tasks.map((task) => (
            <TaskCard
              task={task}
              onDeleteRequest={onDeleteRequest}
              onUpdateStatus={onUpdateStatus}
              key={task.id}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;
