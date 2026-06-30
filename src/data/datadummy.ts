// ==================== SCHEMES ====================
export const schemes = [
  {
    id: 'full-stack',
    name: 'Full Stack Web Development',
    description: 'Comprehensive training program covering frontend and backend development',
    duration: '6 months',
    level: 'Intermediate',
    participants: 156,
    status: 'active',
    available: true,
  },
  {
    id: 'data-science',
    name: 'Data Science & Machine Learning',
    description: 'Learn data analysis, visualization, and machine learning fundamentals',
    duration: '4 months',
    level: 'Advanced',
    participants: 89,
    status: 'active',
    available: true,
  },
  {
    id: 'cloud-devops',
    name: 'Cloud Computing & DevOps',
    description: 'Master cloud platforms and DevOps practices',
    duration: '3 months',
    level: 'Advanced',
    participants: 45,
    status: 'coming-soon',
    available: false,
  },
];

// ==================== LEARNING PATHS ====================
export const learningPaths: { [key: string]: any[] } = {
  'full-stack': [
    { id: 1, title: 'Pengenalan Web Development', modules: 2, order: 1 },
    { id: 2, title: 'HTML & CSS Fundamentals', modules: 3, order: 2 },
    { id: 3, title: 'JavaScript Basics', modules: 2, order: 3 },
    { id: 4, title: 'React Framework', modules: 3, order: 4 },
    { id: 5, title: 'Backend Development', modules: 2, order: 5 },
  ],
  'data-science': [
    { id: 6, title: 'Introduction to Data Science', modules: 2, order: 1 },
    { id: 7, title: 'Python Programming', modules: 3, order: 2 },
    { id: 8, title: 'Data Analysis with Pandas', modules: 3, order: 3 },
    { id: 9, title: 'Machine Learning Basics', modules: 4, order: 4 },
  ],
};

// ==================== MODULES ====================
export const modulesData: { [key: string]: any[] } = {
  'html-css': [
    { id: 1, title: 'HTML Basics', description: 'Belajar dasar HTML', duration: '30 min', status: 'published', hasQuiz: true, order: 1 },
    { id: 2, title: 'CSS Styling', description: 'Styling dengan CSS', duration: '45 min', status: 'published', hasQuiz: true, order: 2 },
    { id: 3, title: 'Responsive Design', description: 'Membuat layout responsif', duration: '40 min', status: 'draft', hasQuiz: false, order: 3 },
  ],
  'javascript': [
    { id: 4, title: 'JavaScript Fundamentals', description: 'Dasar JavaScript', duration: '50 min', status: 'published', hasQuiz: true, order: 1 },
    { id: 5, title: 'DOM Manipulation', description: 'Manipulasi DOM', duration: '35 min', status: 'published', hasQuiz: true, order: 2 },
  ],
  'react': [
    { id: 6, title: 'Introduction to React', description: 'Pengenalan React', duration: '40 min', status: 'published', hasQuiz: true, order: 1 },
    { id: 7, title: 'Components & Props', description: 'Komponen dan Props', duration: '45 min', status: 'published', hasQuiz: true, order: 2 },
    { id: 8, title: 'State & Hooks', description: 'State dan Hooks', duration: '50 min', status: 'draft', hasQuiz: false, order: 3 },
  ],
};

// ==================== MODULE MAPPING ====================
export const learningPathModules: { [key: string]: Array<{ id: string; name: string }> } = {
  'html-css': [
    { id: 'html-basics', name: 'HTML Basics' },
    { id: 'css-styling', name: 'CSS Styling' },
    { id: 'responsive-design', name: 'Responsive Design' },
  ],
  'javascript': [
    { id: 'js-fundamentals', name: 'JavaScript Fundamentals' },
    { id: 'dom-manipulation', name: 'DOM Manipulation' },
  ],
  'react': [
    { id: 'intro-react', name: 'Introduction to React' },
    { id: 'components-props', name: 'Components & Props' },
    { id: 'state-hooks', name: 'State & Hooks' },
  ],
};

// ==================== MATERIALS ====================
export const materials: { [key: string]: any[] } = {
  'html-basics': [
    { id: 1, name: 'Introduction to HTML.mp4', type: 'video', size: '45.2 MB', duration: '15:30', status: 'published', uploadDate: '2026-05-15' },
    { id: 2, name: 'HTML Tags Reference.pdf', type: 'pdf', size: '2.1 MB', pages: 12, status: 'published', uploadDate: '2026-05-15' },
    { id: 3, name: 'HTML Forms Tutorial.mp4', type: 'video', size: '38.7 MB', duration: '12:45', status: 'draft', uploadDate: '2026-05-20' },
  ],
  'css-styling': [
    { id: 4, name: 'CSS Fundamentals.mp4', type: 'video', size: '52.3 MB', duration: '18:20', status: 'published', uploadDate: '2026-05-16' },
    { id: 5, name: 'CSS Properties Guide.pdf', type: 'pdf', size: '3.5 MB', pages: 20, status: 'published', uploadDate: '2026-05-16' },
  ],
  'js-fundamentals': [
    { id: 6, name: 'JavaScript Basics.mp4', type: 'video', size: '67.8 MB', duration: '25:15', status: 'published', uploadDate: '2026-05-18' },
  ],
  'responsive-design': [],
  'dom-manipulation': [],
  'intro-react': [],
  'components-props': [],
  'state-hooks': [],
};

// ==================== MATERIALS MAPPING ====================
export const moduleMaterials: { [key: string]: Array<{ id: string; name: string; type: string }> } = {
  'html-basics': [
    { id: 'html-intro-video', name: 'Introduction to HTML.mp4', type: 'video' },
    { id: 'html-tags-pdf', name: 'HTML Tags Reference.pdf', type: 'pdf' },
    { id: 'html-forms-video', name: 'HTML Forms Tutorial.mp4', type: 'video' },
  ],
  'css-styling': [
    { id: 'css-fund-video', name: 'CSS Fundamentals.mp4', type: 'video' },
    { id: 'css-props-pdf', name: 'CSS Properties Guide.pdf', type: 'pdf' },
  ],
  'js-fundamentals': [
    { id: 'js-basics-video', name: 'JavaScript Basics.mp4', type: 'video' },
  ],
  'responsive-design': [],
  'dom-manipulation': [],
  'intro-react': [],
  'components-props': [],
  'state-hooks': [],
};

// ==================== QUIZZES ====================
export const quizzes: { [key: string]: any } = {
  'html-intro-video': {
    title: 'Quiz: Introduction to HTML',
    materialName: 'Introduction to HTML.mp4',
    questions: [
      { id: 1, question: 'Apa kepanjangan dari HTML?', options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks and Text Markup Language'], correctAnswer: 0 },
      { id: 2, question: 'Tag mana yang digunakan untuk membuat heading terbesar?', options: ['<h6>', '<h1>', '<heading>', '<head>'], correctAnswer: 1 },
      { id: 3, question: 'Tag mana yang digunakan untuk membuat link?', options: ['<link>', '<a>', '<href>', '<url>'], correctAnswer: 1 },
      { id: 4, question: 'Attribute apa yang menentukan URL tujuan link?', options: ['src', 'link', 'href', 'url'], correctAnswer: 2 },
      { id: 5, question: 'Tag mana yang digunakan untuk membuat list tidak berurut?', options: ['<ol>', '<li>', '<ul>', '<list>'], correctAnswer: 2 },
    ],
  },
  'css-fund-video': {
    title: 'Quiz: CSS Fundamentals',
    materialName: 'CSS Fundamentals.mp4',
    questions: [
      { id: 6, question: 'Apa kepanjangan dari CSS?', options: ['Cascading Style Sheets', 'Computer Style Sheets', 'Creative Style System', 'Colorful Style Sheets'], correctAnswer: 0 },
      { id: 7, question: 'Property apa yang digunakan untuk mengubah warna text?', options: ['text-color', 'font-color', 'color', 'fgcolor'], correctAnswer: 2 },
      { id: 8, question: 'Cara menambahkan CSS eksternal ke HTML?', options: ['<style>', '<css>', '<link>', '<stylesheet>'], correctAnswer: 2 },
      { id: 9, question: 'Selector mana yang memilih semua elemen?', options: ['*', 'all', 'every', '#all'], correctAnswer: 0 },
      { id: 10, question: 'Property untuk mengubah ukuran font?', options: ['text-size', 'font-size', 'text-style', 'font-style'], correctAnswer: 1 },
    ],
  },
};

// ==================== PARTICIPANTS ====================
export const participants = [
  {
    id: 1,
    name: 'Ahmad Sudirman',
    email: 'ahmad.sudirman@email.com',
    phone: '+62 812-3456-7890',
    scheme: 'Full Stack Web Development',
    status: 'active',
    progress: 75,
    joinDate: '2026-01-15',
    avatar: 'AS',
  },
  {
    id: 2,
    name: 'Siti Nurhaliza',
    email: 'siti.nurhaliza@email.com',
    phone: '+62 813-9876-5432',
    scheme: 'Data Science & ML',
    status: 'active',
    progress: 60,
    joinDate: '2026-01-20',
    avatar: 'SN',
  },
  {
    id: 3,
    name: 'Budi Santoso',
    email: 'budi.santoso@email.com',
    phone: '+62 821-4567-8901',
    scheme: 'Full Stack Web Development',
    status: 'completed',
    progress: 100,
    joinDate: '2025-12-01',
    avatar: 'BS',
  },
  {
    id: 4,
    name: 'Rina Kartika',
    email: 'rina.kartika@email.com',
    phone: '+62 822-2345-6789',
    scheme: 'Data Science & ML',
    status: 'active',
    progress: 45,
    joinDate: '2026-02-01',
    avatar: 'RK',
  },
];

// ==================== CERTIFICATES ====================
export const certificates = [
  {
    id: 1,
    participantName: 'Budi Santoso',
    scheme: 'Full Stack Web Development',
    issueDate: '2026-05-30',
    certificateNumber: 'CERT-FSW-2026-001',
    status: 'issued',
  },
  {
    id: 2,
    participantName: 'Ahmad Sudirman',
    scheme: 'Full Stack Web Development',
    issueDate: '2026-06-01',
    certificateNumber: 'CERT-FSW-2026-002',
    status: 'pending',
  },
];

// ==================== TRAINING ====================
export const trainings = [
  {
    id: 1,
    title: 'Workshop: Modern JavaScript',
    date: '2026-06-15',
    time: '09:00 - 12:00',
    instructor: 'John Doe',
    participants: 25,
    location: 'Online - Zoom',
    status: 'scheduled',
  },
  {
    id: 2,
    title: 'Bootcamp: React Development',
    date: '2026-06-20',
    time: '13:00 - 17:00',
    instructor: 'Jane Smith',
    participants: 30,
    location: 'Room 101',
    status: 'scheduled',
  },
];
