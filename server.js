const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Portfolio data
const portfolioData = {
  name: 'Anugerah Agung Dwi Putra',
  title: 'Instrumentation & IoT Specialist',
  email: 'anugerahagungd23@gmail.com',
  phone: '+6288217997199',
  linkedin: 'https://www.linkedin.com/in/anugerah-agung-dwi-putra-32573268',
  portfolio: 'https://bit.ly/Portofolio-AnugerahAgung',
  address: 'Dsn. Talun RT 01 RW 01 Ds. Sidogemul, Sukodadi, Lamongan',
  whatsapp: 'https://wa.me/6288217997199',
  maps: 'https://www.google.com/maps/place/-7.08778,112.34333/@-7.08778,112.34333,17z',
  summary: 'Physics graduate with independent study experience at Yayasan Bakti Achmad Zaky in Data Science and professional experience at CV. NexFormatics Gen as an Instrumentation and IoT Specialist. Experienced in IoT system design, manufacturing, electrical instrumentation, and UAV and USV manufacturing and electrical systems. Proficient in AutoCAD, Fusion 360, SolidWorks, IoT integration with remote communication, web development, and Microsoft Office.',
  tagline: 'Building the Future with IoT & Instrumentation',
  skills: [
    { name: 'IoT System Design', level: 95, icon: 'cpu' },
    { name: 'Electrical Instrumentation', level: 92, icon: 'zap' },
    { name: 'AutoCAD', level: 88, icon: 'pen-tool' },
    { name: 'Fusion 360', level: 85, icon: 'box' },
    { name: 'SolidWorks', level: 85, icon: 'settings' },
    { name: 'Microcontroller Programming', level: 90, icon: 'circuit-board' },
    { name: 'Sensor Integration', level: 93, icon: 'radio' },
    { name: 'Web Development', level: 78, icon: 'code' },
    { name: 'UAV & USV Systems', level: 82, icon: 'plane' },
    { name: 'Microsoft Office', level: 90, icon: 'file-text' },
    { name: 'Data Science', level: 75, icon: 'bar-chart-3' },
    { name: 'Remote Communication', level: 80, icon: 'wifi' }
  ],
  experiences: [
    {
      company: 'CV. NexFormatics Gen',
      location: 'Malang, Indonesia',
      role: 'Head of the Instrumentation Division',
      period: 'Aug 2024 — Jun 2026',
      field: 'Instrumentation, Electronics, and IoT-based systems',
      points: [
        'Led the development and implementation of 10 instrumentation, electronics, and IoT-based systems for research and industrial applications, improving project efficiency by 95%.',
        'Designed, integrated, and optimized 12 sensor systems with microcontrollers for automation and monitoring, increasing system reliability by 90% and reducing manual checks by 90%.',
        'Managed 4 cross-disciplinary projects and achieved 100% on-time completion.',
        'Conducted UAV and USV R&D for KRTI and KKI competitions, contributing to 4 integrated instrumentation and IoT prototypes.',
        'Collaborated with multidisciplinary teams of 9-15 members to accelerate prototype development and strengthen system integration.',
        'Tested, troubleshot, and validated 20+ electronic, sensor, and IoT modules, reducing technical errors by 85% during implementation.'
      ]
    },
    {
      company: 'Departemen Physics',
      location: 'Malang, Indonesia',
      role: 'Laboratory Assistant',
      period: 'Jan 2022 — Dec 2024',
      field: 'Computational Physics and Instrumentation, Basic and Digital Electronics',
      points: [
        'Assisted in the development and implementation of 6 instrumentation, electronics, and IoT-based systems for laboratory, research, and applied engineering projects.',
        'Supported the design, integration, and optimization of 20 sensor and microcontroller-based systems for automation, monitoring, and control applications.',
        'Contributed to 30 laboratory experiments, practicum sessions, and project-based activities in computational physics, instrumentation, and basic digital electronics.',
        'Assisted 80+ students in understanding experimental procedures, electronic circuits, sensor integration, and data acquisition systems.',
        'Supported 4 cross-disciplinary research and prototype development projects connecting laboratory concepts with practical industrial applications.'
      ]
    }
  ],
  education: [
    {
      school: 'Universitas Negeri Malang',
      location: 'Malang, Indonesia',
      degree: 'Bachelor of Sains',
      gpa: '3.80 / 4.00',
      period: 'Aug 2020 — Jun 2024',
      detail: 'Final Project: VITADEP Prototype as an Integrated Stress Measurement Instrument for Three Parameters Using MAX30102 and MLX90614 Sensors Based on an Android Application'
    },
    {
      school: 'SMA Negeri 2 Lamongan',
      location: 'Lamongan, Indonesia',
      degree: 'Senior High School — Mathematics and Science',
      gpa: '88.00 / 100.00',
      period: 'Jun 2017 — Jun 2020',
      detail: 'Eligible Student'
    }
  ],
  organizations: [
    {
      org: 'HMD Fisika Nucleon UM',
      location: 'Malang, Indonesia',
      role: 'Coordinator of the Entrepreneurship Division',
      period: 'Jan 2021 — Dec 2022',
      points: [
        'Member of the Entrepreneurship Division in the Physics Department Student Association, the highest student institution within the Physics Department of Universitas Negeri Malang.',
        'Responsible for supporting programs aimed at increasing the entrepreneurial spirit among Physics Department students.',
        'Assisted in coordinating student-based entrepreneurship events, programs, and collaborative activities within the department.',
        'Helped promote innovation, teamwork, and active student participation through entrepreneurship-oriented initiatives.',
        'Supported communication and coordination among division members to ensure the effective implementation of organizational activities.',
        'Participated in strengthening student engagement through collaborative and innovation-driven departmental programs.'
      ]
    }
  ]
};

// Routes
app.get('/', (req, res) => {
  res.render('index', { data: portfolioData });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Portfolio server running at http://localhost:${PORT}`);
});
