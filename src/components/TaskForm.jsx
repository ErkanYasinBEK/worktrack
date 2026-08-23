import { useState } from "react";

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const initialFormData = {
  title: "",
  description: "",
  dueDate: "",
  priority: "medium",
  status: "pending",
};

function TaskForm({ onAddTask }) {
  const [formData, setFormData] = useState(initialFormData);
  const [error, setError] = useState("");
  const todayDate = getTodayDate();

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));

    setError("");
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (
      !formData.title.trim() ||
      !formData.description.trim() ||
      !formData.dueDate
    ) {
      setError("Başlık, açıklama ve bitiş tarihi zorunludur.");
      return;
    }

    if (formData.dueDate < todayDate) {
      setError("Bitiş tarihi bugünden önce olamaz.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate,
      priority: formData.priority,
      status: formData.status,
      createdAt: new Date().toISOString(),
    };

    onAddTask(newTask);
    setFormData({ ...initialFormData });
  }

  return (
    <section className="card border-0 shadow-sm mt-4">
      <div className="card-body p-4">
        <h2 className="h5 fw-bold mb-1">Yeni Görev Ekle</h2>
        <p className="text-secondary small mb-4">
          Yapılacak staj görevine ait bilgileri gir.
        </p>

        {error && (
          <div className="alert alert-danger py-2" role="alert">
            {error}
          </div>
        )}

        <form className="row g-3" onSubmit={handleSubmit}>
          <div className="col-md-6">
            <label className="form-label" htmlFor="title">
              Görev başlığı
            </label>

            <input
              id="title"
              name="title"
              type="text"
              className="form-control"
              value={formData.title}
              onChange={handleChange}
              placeholder="Örnek: Haftalık raporu hazırla"
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="dueDate">
              Bitiş tarihi
            </label>

            <input
              id="dueDate"
              name="dueDate"
              type="date"
              className="form-control"
              value={formData.dueDate}
              min={todayDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12">
            <label className="form-label" htmlFor="description">
              Açıklama
            </label>

            <textarea
              id="description"
              name="description"
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Görev hakkında kısa bir açıklama yaz..."
              required
            ></textarea>
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="priority">
              Öncelik
            </label>

            <select
              id="priority"
              name="priority"
              className="form-select"
              value={formData.priority}
              onChange={handleChange}
            >
              <option value="low">Düşük</option>
              <option value="medium">Orta</option>
              <option value="high">Yüksek</option>
            </select>
          </div>

          <div className="col-md-6">
            <label className="form-label" htmlFor="status">
              Durum
            </label>

            <select
              id="status"
              name="status"
              className="form-select"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="pending">Bekleyen</option>
              <option value="in-progress">Devam Eden</option>
              <option value="completed">Tamamlanan</option>
            </select>
          </div>

          <div className="col-12">
            <button className="btn btn-primary" type="submit">
              <i className="bi bi-plus-lg me-2"></i>
              Görev Ekle
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

export default TaskForm;
