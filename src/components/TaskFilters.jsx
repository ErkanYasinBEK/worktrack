function TaskFilters({
  searchTerm,
  statusFilter,
  sortOrder,
  onSearchChange,
  onStatusChange,
  onSortChange,
  onClearFilters,
}) {
  const hasActiveFilters =
    searchTerm.trim() !== '' ||
    statusFilter !== 'all' ||
    sortOrder !== 'default';

  return (
    <section className="card border-0 shadow-sm mt-4">
      <div className="card-body p-4">
        <div className="row g-3 align-items-end">
          <div className="col-lg-5">
            <label className="form-label" htmlFor="taskSearch">
              Görev ara
            </label>

            <div className="input-group">
              <span className="input-group-text bg-white">
                <i className="bi bi-search"></i>
              </span>

              <input
                id="taskSearch"
                className="form-control"
                type="search"
                value={searchTerm}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Başlık veya açıklama ara..."
              />
            </div>
          </div>

          <div className="col-md-4 col-lg-2">
            <label className="form-label" htmlFor="statusFilter">
              Durum
            </label>

            <select
              id="statusFilter"
              className="form-select"
              value={statusFilter}
              onChange={(event) => onStatusChange(event.target.value)}
            >
              <option value="all">Tümü</option>
              <option value="pending">Bekleyen</option>
              <option value="in-progress">Devam Eden</option>
              <option value="completed">Tamamlanan</option>
            </select>
          </div>

          <div className="col-md-5 col-lg-3">
            <label className="form-label" htmlFor="sortOrder">
              Sıralama
            </label>

            <select
              id="sortOrder"
              className="form-select"
              value={sortOrder}
              onChange={(event) => onSortChange(event.target.value)}
            >
              <option value="default">Eklenme sırası</option>
              <option value="date-asc">Tarih: Yakından uzağa</option>
              <option value="date-desc">Tarih: Uzaktan yakına</option>
              <option value="priority-desc">
                Öncelik: Yüksekten düşüğe
              </option>
              <option value="priority-asc">
                Öncelik: Düşükten yükseğe
              </option>
            </select>
          </div>

          <div className="col-md-3 col-lg-2 d-grid">
            <button
              className="btn btn-outline-secondary"
              type="button"
              disabled={!hasActiveFilters}
              onClick={onClearFilters}
            >
              Temizle
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TaskFilters;