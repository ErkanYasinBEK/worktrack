function StatisticsCards({ tasks = [] }) {
  const statistics = [
    {
      title: 'Toplam Görev',
      value: tasks.length,
      icon: 'bi-list-task',
      variant: 'primary',
    },
    {
      title: 'Bekleyen',
      value: tasks.filter((task) => task.status === 'pending').length,
      icon: 'bi-hourglass-split',
      variant: 'warning',
    },
    {
      title: 'Devam Eden',
      value: tasks.filter((task) => task.status === 'in-progress').length,
      icon: 'bi-arrow-repeat',
      variant: 'info',
    },
    {
      title: 'Tamamlanan',
      value: tasks.filter((task) => task.status === 'completed').length,
      icon: 'bi-check-circle',
      variant: 'success',
    },
  ];

  return (
    <section className="statistics-section" aria-labelledby="statistics-title">

      <div className="row g-3">
        {statistics.map((statistic) => (
          <div className="col-6 col-xl-3" key={statistic.title}>
            <article className="stat-card h-100">
              <div className={`stat-icon stat-icon-${statistic.variant}`}>
                <i className={`bi ${statistic.icon}`}></i>
              </div>

              <div>
                <span className="stat-value">{statistic.value}</span>
                <span className="stat-title">{statistic.title}</span>
              </div>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export default StatisticsCards;