CREATE TABLE IF NOT EXISTS courses (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  duration TEXT NOT NULL DEFAULT '',
  level TEXT NOT NULL DEFAULT 'مبتدئ',
  active INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS registrations (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  ref TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  course TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'جديد',
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT NOT NULL
);
INSERT INTO courses(title,description,duration,level) VALUES
('اللغة الإنجليزية','ابدأ من الأساسيات وطوّر مهارات المحادثة والاستماع.','8 أسابيع','مبتدئ'),
('الحاسوب وتقنية المعلومات','مهارات الحاسوب والتطبيقات المكتبية الأساسية.','6 أسابيع','مبتدئ'),
('التصميم الرقمي','أساسيات التصميم والإبداع باستخدام الأدوات الحديثة.','6 أسابيع','متوسط');
