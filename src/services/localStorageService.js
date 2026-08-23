const STORAGE_KEY = "worktrack_tasks";

function getFutureDate(daysToAdd) {
  const date = new Date();
  date.setDate(date.getDate() + daysToAdd);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const defaultTasks = [
  {
    id: "demo-1",
    title: "Haftalık staj faaliyet raporunu hazırla",
    description:
      "Hafta boyunca tamamlanan çalışmaların, karşılaşılan sorunların ve öğrenilen teknik konuların kısa bir özetini hazırla.",
    dueDate: getFutureDate(2),
    priority: "high",
    status: "pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-2",
    title: "Şirket web sitesindeki hataları kontrol et",
    description:
      "Web sitesini masaüstü ve mobil ekranlarda incele. Bozuk bağlantıları, görsel hataları ve kullanıcı deneyimini etkileyen problemleri not al.",
    dueDate: getFutureDate(4),
    priority: "high",
    status: "in-progress",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-3",
    title: "IT envanter listesini güncelle",
    description:
      "Şirkette kullanılan bilgisayar, monitör ve çevre birimlerinin bilgilerini kontrol ederek eksik veya güncel olmayan kayıtları düzenle.",
    dueDate: getFutureDate(7),
    priority: "medium",
    status: "pending",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-4",
    title: "Kullanıcı geri bildirimlerini değerlendir",
    description:
      "Uygulama hakkında iletilen kullanıcı geri bildirimlerini incele, benzer talepleri gruplandır ve geliştirilebilecek özellikleri belirle.",
    dueDate: getFutureDate(10),
    priority: "medium",
    status: "in-progress",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-5",
    title: "Veritabanı yedeğini doğrula",
    description:
      "Oluşturulan veritabanı yedek dosyasının doğru klasörde bulunduğunu ve gerektiğinde sorunsuz şekilde kullanılabildiğini kontrol et.",
    dueDate: getFutureDate(14),
    priority: "high",
    status: "completed",
    createdAt: new Date().toISOString(),
  },
  {
    id: "demo-6",
    title: "Proje dokümantasyonunu düzenle",
    description:
      "Projenin kurulum adımlarını, kullanılan teknolojileri ve temel özelliklerini açıklayan dokümantasyonu gözden geçirerek gerekli düzenlemeleri tamamla.",
    dueDate: getFutureDate(21),
    priority: "low",
    status: "completed",
    createdAt: new Date().toISOString(),
  },
];

export function getStoredTasks() {
  try {
    const storedTasks = localStorage.getItem(STORAGE_KEY);

    if (storedTasks === null) {
      return defaultTasks.map((task) => ({ ...task }));
    }

    const parsedTasks = JSON.parse(storedTasks);

    return Array.isArray(parsedTasks) ? parsedTasks : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    return true;
  } catch {
    return false;
  }
}