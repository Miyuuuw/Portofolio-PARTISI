/**
 * SITI AISYAH - EDITORIAL PORTFOLIO JAVASCRIPT
 * Handles Navigation, Tidal Arched Modals, Blog Filtering & Reading,
 * Interactive Pixel Cat Companion, and Contact Interactions.
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initHeaderScroll();
  initProjectFilters();
  initProjectModal();
  initBlogFeatures();
  initBlogModal();
  initContactForm();
  initFaqAccordion();
  initCopyButtons();
  initPixelCatCompanion();
  initSmoothScroll();
});

/* ==========================================================================
   Navigation & Mobile Menu
   ========================================================================== */
function initNavigation() {
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', isOpen);
    });

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !mobileToggle.contains(e.target) && navMenu.classList.contains('open')) {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      }
    });

    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  highlightActiveNav();
}

function highlightActiveNav() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const pageName = href.split('/').pop();
      const currentFile = currentPath.split('/').pop() || 'index.html';

      if (pageName === currentFile || (currentFile === '' && pageName === 'index.html')) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    }
  });
}

function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

/* ==========================================================================
   Project Data & Modal View (Tidal Editorial Style)
   ========================================================================== */
const projectDataStore = {
  'campus-habit': {
    title: 'UNTAN PORTAL STUDY',
    category: 'UI/UX Research',
    subtitle: 'Student Journey & Usability Research',
    image: 'assets/images/project-mobile.jpg',
    role: 'UI/UX Researcher & Usability Analyst',
    tools: 'Draw.io, In-depth Interview, Usability Testing',
    context: 'S1 Sistem Informasi UNTAN \'26',
    desc: 'Studi komprehensif mengenai pengalaman interaksi mahasiswa baru Universitas Tanjungpura saat mengakses portal akademik digital. Riset ini mengidentifikasi friksi navigasi, kebingungan terminologi menu, serta merumuskan rekomendasi antarmuka yang lebih ringkas, ramah pengguna, dan berpusat pada kebutuhan mahasiswa.'
  },
  'campus-hub': {
    title: 'SIM-BISNIS UMKM',
    category: 'Sistem Informasi Bisnis',
    subtitle: 'Analisis Proses & Inventaris Usaha',
    image: 'assets/images/project-system.jpg',
    role: 'Business Systems Analyst',
    tools: 'BPMN 2.0, ERD Database, Business Analysis',
    context: 'Riset Mandiri Pelaku UMKM Pontianak',
    desc: 'Analisis pemetaan proses bisnis pencatatan stok dan arus kas pada pelaku usaha mikro dan menengah di Pontianak. Membedah alur data operasional yang sebelumnya manual menjadi diagram BPMN terstandarisasi untuk meminimalisir kesalahan stok dan mempercepat proses pelaporan keuangan.'
  },
  'nemo-botanics': {
    title: 'RESOURCE ALLOCATOR',
    category: 'Strategic & Habit',
    subtitle: 'Strategic Milestone & Habit Planner',
    image: 'assets/images/project-brand.jpg',
    role: 'Product & UI Designer',
    tools: 'Wireframing, UI/UX Design, Calm Technology',
    context: 'Inisiatif Desain Sistem Produktivitas',
    desc: 'Konsep aplikasi manajemen sumber daya terukur dan habit tracker jangka panjang dengan filosofi calm design. Antarmuka dirancang dengan palet warna lembut untuk mengurangi kecemasan beban kerja (cognitive load), memfasilitasi forecasting alokasi waktu belajar, dan menjaga fokus eksekusi (deep work).'
  },
  'aurora-creative': {
    title: 'UNTAN CAMPUS HUB',
    category: 'Antarmuka Digital',
    subtitle: 'Monitoring Fasilitas & Ruang Perkuliahan',
    image: 'assets/images/project-web.jpg',
    role: 'Front-end Explorer & UI Designer',
    tools: 'HTML5, CSS3 Modern, Responsive Design',
    context: 'Proyek Eksplorasi Antarmuka Web UNTAN',
    desc: 'Prototipe dashboard web responsif untuk memantau ketersediaan ruang perkuliahan, laboratorium komputer, dan jadwal reservasi fasilitas kampus. Dirancang dengan pendekatan mobile-first agar memudahkan mahasiswa dan staf dalam mengecek ketersediaan fasilitas secara real-time.'
  },
  'library-rfid': {
    title: 'DIGITAL LIBRARY JOURNEY',
    category: 'UI/UX Research',
    subtitle: 'Optimalisasi Pencarian Literatur Digital',
    image: 'assets/images/project-system.jpg',
    role: 'User Experience Researcher',
    tools: 'User Journey Mapping, Canva, Problem Discovery',
    context: 'Studi Kasus Perpustakaan Mahasiswa',
    desc: 'Pemetaan perjalanan pengguna (user journey) saat menelusuri katalog digital e-library kampus. Memangkas friksi langkah pencarian buku digital, menyusun hierarki informasi yang intuitif, serta meningkatkan kenyamanan mahasiswa dalam menemukan referensi akademik secara cepat.'
  },
  'student-association': {
    title: 'STUDENT INSIGHT CIRCLE',
    category: 'Sistem Informasi Bisnis',
    subtitle: 'Evaluasi Kepuasan Fasilitas Mahasiswa',
    image: 'assets/images/project-brand1.jpg',
    role: 'Research Lead & Inisiator',
    tools: 'Survei Kualitatif, Analisis Data, Google Workspace',
    context: 'Studi Kolaborasi Mahasiswa UNTAN',
    desc: 'Inisiatif studi independen bersama rekan-rekan mahasiswa untuk mengevaluasi efektivitas platform pembelajaran daring (LMS) dan layanan akademik kampus. Hasil riset dirangkum menjadi rekomendasi strategis perbaikan sistem kepada pengelola program studi.'
  }
};

function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const projectCards = document.querySelectorAll('.arch-project-card[data-category]');

  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 30);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(12px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 200);
        }
      });
    });
  });
}

function initProjectModal() {
  const modal = document.getElementById('projectModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  const triggerCards = document.querySelectorAll('[data-project-id]');

  const openModal = (projectId) => {
    const data = projectDataStore[projectId];
    if (!data) return;

    const modalImg = modal.querySelector('.modal-hero-img');
    const modalBadge = modal.querySelector('.modal-badge');
    const modalTitle = modal.querySelector('.modal-title');
    const modalDesc = modal.querySelector('.modal-desc');
    const modalRole = modal.querySelector('.modal-role');
    const modalTools = modal.querySelector('.modal-tech');
    const modalContext = modal.querySelector('.modal-semester');

    if (modalImg) modalImg.src = data.image;
    if (modalBadge) modalBadge.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalDesc) modalDesc.textContent = data.desc;
    if (modalRole) modalRole.textContent = data.role;
    if (modalTools) modalTools.textContent = data.tools;
    if (modalContext) modalContext.textContent = data.context;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggerCards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Don't intercept if clicking an internal <a> button specifically
      if (e.target.closest('a')) return;
      const pid = card.getAttribute('data-project-id');
      if (pid) openModal(pid);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   Blog & Kaderisasi PARTISI Features (Total 5 Materi: 3 PARTISI 1 & 2 PARTISI 2)
   ========================================================================== */
const blogArticleDataStore = {
  // Sesi PARTISI 1 - Materi 1
  'partisi-1-materi-1': {
    title: 'Materi 1 PARTISI 1: Mengenal Organisasi HMSI FMIPA Universitas Tanjungpura',
    category: 'PARTISI 1',
    session: 'PARTISI 1 • Materi 1',
    speaker: 'Pemateri: Nabil Nur Fauzan',
    date: 'Sesi Kaderisasi PARTISI 1',
    author: 'Siti Aisyah (H1101261020)',
    readTime: '5 menit baca',
    image: 'assets/images/project-mobile.jpg',
    excerpt: 'Himpunan Mahasiswa Sistem Informasi (HMSI) FMIPA Universitas Tanjungpura merupakan wadah bagi mahasiswa SI untuk mengembangkan potensi, kreativitas, serta kemampuan berorganisasi yang didirikan pada 23 Juli 2016.',
    content: `
      <div class="partisi-speaker-pill">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="7" r="4"/>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        </svg>
        <span>Pemateri: Nabil Nur Fauzan</span>
      </div>

      <h3>Mengenal Organisasi HMSI FMIPA Universitas Tanjungpura</h3>
      <p>Himpunan Mahasiswa Sistem Informasi (HMSI) FMIPA Universitas Tanjungpura merupakan organisasi kemahasiswaan yang menjadi wadah bagi mahasiswa Program Studi Sistem Informasi untuk mengembangkan potensi, kreativitas, serta kemampuan berorganisasi. HMSI didirikan pada tanggal 23 Juli 2016 dan secara resmi diresmikan pada tanggal 22 September 2016.</p>
      
      <p>Keberadaan HMSI memiliki peran penting dalam mendukung kehidupan mahasiswa, tidak hanya dalam bidang akademik, tetapi juga dalam kegiatan non-akademik. Melalui organisasi ini, mahasiswa dapat mengembangkan kemampuan bekerja sama, berkomunikasi, menyampaikan pendapat, serta belajar menjadi pribadi yang memiliki rasa tanggung jawab dan jiwa kepemimpinan.</p>

      <h3>Visi dan Misi HMSI</h3>
      <p>HMSI memiliki visi untuk mewujudkan mahasiswa Sistem Informasi yang kreatif, inovatif, dan adaptif dalam membangun potensi akademik maupun non-akademik. Visi tersebut menunjukkan harapan agar mahasiswa Sistem Informasi mampu mengikuti perkembangan zaman, menghasilkan ide-ide baru, serta memiliki kemampuan untuk menghadapi berbagai tantangan.</p>
      
      <p>Untuk mewujudkan visi tersebut, HMSI memiliki misi menyediakan wadah bagi mahasiswa Sistem Informasi dalam menyalurkan minat dan bakat. Dengan demikian, mahasiswa memiliki kesempatan untuk mengembangkan kemampuan dan ketertarikan mereka melalui berbagai kegiatan serta program kerja organisasi.</p>

      <h3>Struktur Organisasi HMSI</h3>
      <p>Dalam menjalankan berbagai kegiatan dan tanggung jawabnya, HMSI memiliki struktur organisasi yang terdiri dari beberapa bagian, yaitu:</p>
      <ol style="margin-left: 20px; margin-bottom: 18px; line-height: 1.8;">
        <li><strong>Badan Pengawas:</strong> Berperan dalam mengawasi dan mengevaluasi jalannya organisasi agar tetap sesuai dengan aturan serta tujuan yang telah ditetapkan.</li>
        <li><strong>Ketua Umum:</strong> Memimpin organisasi, mengoordinasikan setiap bagian, serta mengambil keputusan yang berkaitan dengan keberlangsungan organisasi.</li>
        <li><strong>Sekretaris:</strong> Mengelola administrasi organisasi, menyusun surat-menyurat, mencatat hasil rapat, serta mengatur berbagai dokumen penting.</li>
        <li><strong>Bendahara Umum:</strong> Mengelola keuangan organisasi, mencatat pemasukan dan pengeluaran, serta memastikan penggunaan dana dilakukan secara transparan dan bertanggung jawab.</li>
        <li><strong>Staff Divisi:</strong> Membantu menjalankan berbagai program kerja sesuai dengan bidang dan tugas masing-masing divisi.</li>
        <li><strong>Dewan Pembimbing:</strong> Memberikan arahan, masukan, serta bimbingan agar kegiatan dan pengelolaan organisasi dapat berjalan dengan baik.</li>
      </ol>

      <div class="partisi-insight-box">
        "Melalui keberadaan HMSI, mahasiswa Sistem Informasi diharapkan tidak hanya memperoleh pengetahuan di dalam perkuliahan, tetapi juga pengalaman berorganisasi yang dapat menjadi bekal untuk kehidupan profesional di masa depan."
      </div>

      <div class="partisi-doc-container">
        <p class="partisi-doc-caption">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span>Dokumentasi: Sesi Pemaparan Pengenalan HMSI FMIPA Universitas Tanjungpura</span>
        </p>
      </div>
    `
  },

  // Sesi PARTISI 1 - Materi 2
  'partisi-1-materi-2': {
    title: 'Materi 2 PARTISI 1: Esensi Pengkaderan Mahasiswa Sistem Informasi',
    category: 'PARTISI 1',
    session: 'PARTISI 1 • Materi 2',
    speaker: 'Pemateri: Syukri Ma\'ram, S.Kom.',
    date: 'Sesi Kaderisasi PARTISI 1',
    author: 'Siti Aisyah (H1101261020)',
    readTime: '6 menit baca',
    image: 'assets/images/project-system.jpg',
    excerpt: 'Pengkaderan menjadi proses pembinaan pembentukan karakter, sikap, dan tanggung jawab mahasiswa, mencakup 5 alasan penting kaderisasi serta 4 alur tahapan PARTISI.',
    content: `
      <div class="partisi-speaker-pill">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="7" r="4"/>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        </svg>
        <span>Pemateri: Syukri Ma'ram, S.Kom.</span>
      </div>

      <h3>Esensi Pengkaderan Mahasiswa Sistem Informasi</h3>
      <p>Pengkaderan atau kaderisasi merupakan salah satu proses penting dalam kehidupan organisasi kemahasiswaan. Dalam lingkungan Program Studi Sistem Informasi, kaderisasi menjadi proses pembinaan yang bertujuan untuk membentuk mahasiswa agar memiliki pemahaman, sikap, serta tanggung jawab sebagai bagian dari lingkungan akademik dan organisasi.</p>
      
      <p>Kaderisasi bukan sekadar kegiatan pengenalan organisasi, tetapi juga menjadi sarana untuk membangun karakter, meningkatkan kemampuan diri, serta menanamkan nilai-nilai yang perlu dijaga oleh setiap mahasiswa. Melalui proses ini, mahasiswa diharapkan dapat mengenal lingkungan kampus dan organisasi lebih dalam, sekaligus mempersiapkan diri untuk berkontribusi secara aktif.</p>

      <h3>Mengapa Kaderisasi Diperlukan?</h3>
      <p>Kaderisasi memiliki beberapa tujuan dan alasan penting dalam kehidupan mahasiswa, di antaranya:</p>
      <ol style="margin-left: 20px; margin-bottom: 18px; line-height: 1.8;">
        <li><strong>Pengarahan dan Orientasi:</strong> Kaderisasi membantu mahasiswa mengenal lingkungan perkuliahan, organisasi, serta berbagai aturan dan nilai yang berlaku. Dengan adanya pengarahan, mahasiswa memiliki gambaran mengenai peran dan tanggung jawabnya sebagai mahasiswa Sistem Informasi.</li>
        <li><strong>Wadah untuk Tumbuh dan Berkembang:</strong> Melalui kaderisasi, mahasiswa mendapatkan kesempatan untuk mengembangkan kemampuan diri, baik dalam berkomunikasi, bekerja sama, berpikir kritis, maupun berorganisasi. Proses ini juga membantu mahasiswa membangun rasa percaya diri dan kepemimpinan.</li>
        <li><strong>Menjaga Nilai-Nilai yang Telah Dibangun:</strong> Kaderisasi berperan dalam meneruskan nilai, budaya, serta tujuan organisasi kepada generasi mahasiswa berikutnya. Dengan begitu, nilai-nilai positif yang telah dibangun dapat terus dipertahankan dan dikembangkan.</li>
        <li><strong>Memiliki Kedudukan dan Landasan Legalitas:</strong> Pelaksanaan kaderisasi memiliki dasar dan pedoman yang menjadi acuan dalam proses pembinaan mahasiswa. Beberapa pedoman yang berkaitan dengan hal ini antara lain pedoman FMIPA Universitas Tanjungpura, buku pedoman HMSI, serta gerbang PARTISI sebagai bagian dari proses kaderisasi mahasiswa Sistem Informasi.</li>
        <li><strong>Persyaratan Akademik:</strong> Kaderisasi juga memiliki keterkaitan dengan persyaratan akademik mahasiswa, salah satunya sebagai syarat untuk mendaftar seminar proposal. Hal ini menunjukkan bahwa proses kaderisasi tidak hanya berkaitan dengan pengembangan organisasi, tetapi juga memiliki hubungan dengan perjalanan akademik mahasiswa.</li>
      </ol>

      <h3>Alur Kaderisasi PARTISI</h3>
      <p>Dalam pelaksanaannya, proses kaderisasi PARTISI terdiri dari empat tahapan utama yang dilakukan secara bertahap, yaitu:</p>
      <ul style="margin-left: 20px; margin-bottom: 18px; line-height: 1.8;">
        <li><strong>Orientasi:</strong> Tahap awal untuk memperkenalkan mahasiswa pada lingkungan Sistem Informasi, organisasi HMSI, serta tujuan dan nilai-nilai yang menjadi dasar kaderisasi.</li>
        <li><strong>Pembinaan:</strong> Tahap pengembangan diri melalui pemberian materi, arahan, dan berbagai kegiatan yang bertujuan meningkatkan pengetahuan, sikap, serta kemampuan mahasiswa.</li>
        <li><strong>Evaluasi:</strong> Tahap untuk menilai pemahaman dan perkembangan mahasiswa selama mengikuti proses kaderisasi. Evaluasi juga menjadi sarana untuk mengetahui hal-hal yang perlu diperbaiki dan dikembangkan.</li>
        <li><strong>Pengukuhan:</strong> Tahap akhir sebagai bentuk pengesahan bahwa mahasiswa telah menyelesaikan rangkaian proses kaderisasi sesuai dengan ketentuan yang berlaku.</li>
      </ul>

      <div class="partisi-insight-box">
        "Kaderisasi PARTISI bukan hanya sebuah rangkaian kegiatan yang harus diselesaikan, melainkan juga proses pembelajaran dan pengembangan diri yang dapat memberikan bekal bagi mahasiswa selama menjalani kehidupan perkuliahan."
      </div>

      <div class="partisi-doc-container">
        <p class="partisi-doc-caption">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span>Dokumentasi: Sesi Pengkaderan Mahasiswa Sistem Informasi (PARTISI 1)</span>
        </p>
      </div>
    `
  },

  // Sesi PARTISI 1 - Materi 3
  'partisi-1-materi-3': {
    title: 'Materi 3 PARTISI 1: Budaya Kampus, Etika, dan Tanggung Jawab Akademik dalam Sistem Informasi',
    category: 'PARTISI 1',
    session: 'PARTISI 1 • Materi 3',
    speaker: 'Pemateri: Devi Gusmita, S.Kom., M.Kom.',
    date: 'Sesi Kaderisasi PARTISI 1',
    author: 'Siti Aisyah (H1101261020)',
    readTime: '6 menit baca',
    image: 'assets/images/project-brand.jpg',
    excerpt: 'Penerapan budaya kampus, etika profesi Sistem Informasi (menghindari tindakan merugikan, jujur, privasi, kerahasiaan), serta tanggung jawab akademik mahasiswa.',
    content: `
      <div class="partisi-speaker-pill">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="7" r="4"/>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        </svg>
        <span>Pemateri: Devi Gusmita, S.Kom., M.Kom.</span>
      </div>

      <h3>Budaya Kampus, Etika, dan Tanggung Jawab Akademik dalam Sistem Informasi</h3>
      <p>Budaya kampus merupakan salah satu aspek penting dalam membentuk karakter mahasiswa selama menjalani kehidupan perkuliahan. Budaya kampus tidak hanya berkaitan dengan kegiatan belajar mengajar, tetapi juga mencakup bagaimana mahasiswa menerapkan etika, sopan santun, kedisiplinan, serta tanggung jawab dalam lingkungan akademik.</p>
      
      <p>Sebagai mahasiswa Sistem Informasi, penerapan budaya kampus menjadi hal yang perlu diperhatikan karena bidang ini tidak hanya mempelajari teknologi, tetapi juga melibatkan manusia sebagai pengguna dan pengelola sistem. Oleh karena itu, mahasiswa perlu memahami bahwa kemampuan akademik dan keterampilan teknologi harus diimbangi dengan sikap yang baik serta rasa tanggung jawab.</p>

      <h3>Apa itu Sistem Informasi?</h3>
      <p>Sistem Informasi merupakan perpaduan antara manusia, data, teknologi, dan prosedur yang saling berhubungan untuk mengumpulkan, mengolah, menyimpan, serta menyebarkan informasi. Informasi yang dihasilkan kemudian dapat digunakan untuk membantu proses pengambilan keputusan dalam suatu organisasi maupun perusahaan.</p>
      
      <p>Dalam penerapannya, Sistem Informasi tidak hanya berfokus pada penggunaan komputer atau pembuatan aplikasi. Ada keterlibatan manusia, proses bisnis, dan pengelolaan data yang saling mendukung agar sistem dapat berjalan secara efektif dan memberikan manfaat bagi penggunanya.</p>

      <h3>Pentingnya Etika dalam Profesi Sistem Informasi</h3>
      <p>Etika merupakan salah satu aspek penting yang harus dimiliki oleh seseorang yang bekerja maupun berkarier di bidang Sistem Informasi. Hal ini dikarenakan seorang profesional SI dapat berhubungan langsung dengan berbagai informasi dan data yang dimiliki oleh individu maupun organisasi.</p>
      
      <p>Beberapa prinsip etika yang perlu diterapkan antara lain:</p>
      <ol style="margin-left: 20px; margin-bottom: 18px; line-height: 1.8;">
        <li><strong>Menghindari Tindakan yang Merugikan:</strong> Sistem atau teknologi yang dikembangkan harus memberikan manfaat bagi penggunanya dan tidak menimbulkan kerugian. Seorang pengembang sistem perlu mempertimbangkan keamanan, kenyamanan, serta dampak dari teknologi yang dibuat.</li>
        <li><strong>Jujur dan Dapat Dipercaya:</strong> Kejujuran merupakan dasar penting dalam mengelola informasi. Data yang digunakan maupun dihasilkan harus sesuai dengan keadaan sebenarnya dan tidak boleh dimanipulasi demi kepentingan pribadi atau pihak tertentu.</li>
        <li><strong>Menghormati Privasi:</strong> Setiap individu memiliki hak atas informasi pribadinya. Oleh karena itu, penggunaan data pengguna harus dilakukan dengan izin dan tujuan yang jelas. Data pribadi tidak boleh disalahgunakan untuk kepentingan yang tidak semestinya.</li>
        <li><strong>Menjaga Kerahasiaan:</strong> Seorang profesional Sistem Informasi harus mampu menjaga informasi yang bersifat rahasia agar tidak diketahui atau disebarluaskan kepada pihak yang tidak memiliki wewenang. Hal ini penting untuk mempertahankan kepercayaan pengguna maupun organisasi.</li>
      </ol>

      <h3>Penerapan Etika dalam Kehidupan Mahasiswa</h3>
      <p>Prinsip etika tersebut sebenarnya tidak hanya berlaku ketika seseorang sudah bekerja sebagai profesional Sistem Informasi, tetapi juga perlu diterapkan sejak masih menjadi mahasiswa.</p>
      
      <p>Contohnya adalah mengerjakan tugas secara jujur tanpa melakukan plagiarisme, tidak menyebarkan informasi pribadi milik orang lain, menghargai pendapat teman ketika berdiskusi, serta menggunakan teknologi secara bijak dan bertanggung jawab.</p>

      <div class="partisi-insight-box">
        "Dengan memahami dan menerapkan etika sejak dini, mahasiswa Sistem Informasi dapat membangun kebiasaan positif yang nantinya berguna dalam dunia kerja. Sebab, seorang profesional yang baik bukan hanya dinilai dari kemampuan teknisnya, tetapi juga dari integritas, tanggung jawab, dan cara mereka menggunakan teknologi untuk memberikan manfaat bagi orang lain."
      </div>

      <div class="partisi-doc-container">
        <p class="partisi-doc-caption">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span>Dokumentasi: Sesi Budaya Kampus, Etika, dan Tanggung Jawab Akademik</span>
        </p>
      </div>
    `
  },

  // Sesi PARTISI 2 - Materi 1
  'partisi-2-materi-1': {
    title: 'Materi 1 PARTISI 2: Public Speaking dan Teknik Komunikasi yang Efektif',
    category: 'PARTISI 2',
    session: 'PARTISI 2 • Materi 1',
    speaker: 'Narasumber: Irwansyah, S.Sos., CPSP',
    date: 'Sesi Kaderisasi PARTISI 2',
    author: 'Siti Aisyah (H1101261020)',
    readTime: '5 menit baca',
    image: 'assets/images/project-web.jpg',
    excerpt: 'Teknik dasar public speaking: pelafalan kata, memegang mikrofon, intonasi suara, dan gestur tubuh untuk menyampaikan pesan secara lisan dengan jelas dan terstruktur.',
    content: `
      <div class="partisi-speaker-pill">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="7" r="4"/>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        </svg>
        <span>Narasumber: Irwansyah, S.Sos., CPSP</span>
      </div>

      <h3>Public Speaking dan Teknik Komunikasi yang Efektif</h3>
      <p>Public speaking merupakan kemampuan seseorang dalam menyampaikan informasi, gagasan, maupun pendapat kepada orang lain secara lisan di hadapan audiens. Kemampuan ini menjadi salah satu keterampilan penting yang perlu dimiliki oleh mahasiswa, terutama dalam lingkungan perkuliahan dan organisasi.</p>
      
      <p>Sebagai mahasiswa, kemampuan public speaking dapat digunakan dalam berbagai situasi, seperti menyampaikan pendapat ketika berdiskusi, melakukan presentasi tugas, menjadi moderator, hingga berbicara di hadapan banyak orang dalam suatu kegiatan. Oleh karena itu, kemampuan berbicara di depan umum perlu dilatih agar seseorang dapat menyampaikan pesan dengan jelas, terstruktur, dan mudah dipahami oleh pendengar.</p>
      
      <p>Dalam materi ini, dijelaskan beberapa teknik dasar yang perlu diperhatikan ketika melakukan public speaking, mulai dari pelafalan kata, penggunaan mikrofon, intonasi suara, hingga gestur tubuh.</p>

      <h3>Teknik Dasar dalam Public Speaking</h3>
      <p>Terdapat beberapa aspek yang perlu diperhatikan untuk menunjang kemampuan berbicara di depan umum, di antaranya:</p>
      <ol style="margin-left: 20px; margin-bottom: 18px; line-height: 1.8;">
        <li><strong>Pelafalan Huruf dan Kata:</strong> Pelafalan merupakan cara seseorang mengucapkan huruf, kata, maupun kalimat ketika berbicara. Pengucapan yang jelas dan tepat dapat membantu audiens memahami informasi yang disampaikan. Oleh karena itu, seorang pembicara perlu memperhatikan artikulasi agar kata-kata yang diucapkan tidak terdengar samar atau sulit dimengerti.</li>
        <li><strong>Teknik Memegang Mikrofon:</strong> Penggunaan mikrofon juga menjadi hal penting dalam kegiatan public speaking. Mikrofon perlu dipegang dengan posisi dan jarak yang sesuai agar suara dapat terdengar dengan jelas oleh audiens. Selain itu, pembicara perlu menghindari kebiasaan menutup bagian kepala mikrofon atau memegangnya terlalu jauh dari mulut karena dapat memengaruhi kualitas suara yang dihasilkan.</li>
        <li><strong>Intonasi Suara:</strong> Intonasi merupakan tinggi rendahnya nada suara ketika seseorang berbicara. Penggunaan intonasi yang tepat dapat membuat penyampaian materi menjadi lebih menarik dan tidak monoton. Pembicara perlu menyesuaikan intonasi dengan isi pembicaraan agar bagian informasi yang penting dapat lebih mudah diperhatikan oleh audiens.</li>
        <li><strong>Gestur Tubuh:</strong> Gestur tubuh merupakan bentuk komunikasi nonverbal yang mendukung penyampaian pesan secara lisan. Gerakan tangan, posisi tubuh, ekspresi wajah, serta kontak mata dapat membantu pembicara menyampaikan informasi dengan lebih meyakinkan. Gestur yang tepat juga dapat menunjukkan rasa percaya diri dan membantu membangun interaksi dengan audiens.</li>
      </ol>

      <h3>Pentingnya Kemampuan Public Speaking bagi Mahasiswa</h3>
      <p>Kemampuan public speaking tidak hanya dibutuhkan oleh seseorang yang berprofesi sebagai pembicara atau pembawa acara, tetapi juga memiliki manfaat dalam kehidupan sehari-hari mahasiswa.</p>
      
      <p>Melalui kemampuan ini, mahasiswa dapat lebih percaya diri ketika menyampaikan pendapat, mengemukakan ide, serta berkomunikasi dengan orang lain. Selain itu, public speaking juga membantu mahasiswa dalam mengembangkan kemampuan berpikir secara terstruktur karena informasi yang disampaikan perlu disusun agar mudah dipahami oleh pendengar.</p>

      <div class="partisi-insight-box">
        "Dalam lingkungan organisasi, kemampuan public speaking menjadi salah satu keterampilan yang mendukung kelancaran koordinasi, penyampaian informasi, dan pelaksanaan berbagai kegiatan. Dengan demikian, kemampuan berbicara di depan umum perlu terus dilatih dan dikembangkan agar mahasiswa mampu berkomunikasi secara efektif dalam berbagai situasi."
      </div>

      <div class="partisi-doc-container">
        <p class="partisi-doc-caption">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span>Dokumentasi: Sesi Pelatihan Public Speaking &amp; Teknik Komunikasi PARTISI 2</span>
        </p>
      </div>
    `
  },

  // Sesi PARTISI 2 - Materi 2 (WITH SPECIAL DOCUMENTATION PHOTO)
  'partisi-2-materi-2': {
    title: 'Materi 2 PARTISI 2: Kompas Diri : Memetakan - Menentukan - Menjelajah',
    category: 'PARTISI 2',
    session: 'PARTISI 2 • Materi 2',
    speaker: 'Narasumber: Fitri Fazrika Sari, M.Psi.',
    date: 'Sesi Kaderisasi PARTISI 2',
    author: 'Siti Aisyah (H1101261020)',
    readTime: '6 menit baca',
    image: 'assets/images/materi-2-partisi-2-doc.jpg',
    excerpt: 'Pengembangan diri, pengenalan potensi, dan kesehatan mental melalui refleksi pengisian Kompas Pemetaan Potensi Diri (Titik Balik, Modal Utama, Ruang Bertumbuh, Menembus Batas, Arah Tujuan).',
    content: `
      <div class="partisi-speaker-pill">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <circle cx="12" cy="7" r="4"/>
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        </svg>
        <span>Narasumber: Fitri Fazrika Sari, M.Psi.</span>
      </div>

      <h3>Pengembangan Diri, Pengenalan Potensi, dan Kesehatan Mental</h3>
      <p>Pengembangan diri merupakan proses mengenali, memahami, serta meningkatkan kemampuan dan potensi yang dimiliki oleh setiap individu. Dalam kehidupan mahasiswa, pengembangan diri menjadi hal penting karena masa perkuliahan merupakan salah satu tahap untuk membentuk karakter, meningkatkan kemampuan, serta mempersiapkan diri dalam menghadapi berbagai tantangan.</p>
      
      <p>Selain kemampuan akademik, mahasiswa juga perlu memiliki pemahaman terhadap kondisi diri sendiri, termasuk kelebihan, kekurangan, ketakutan, serta hal-hal yang dapat memengaruhi perkembangan pribadi. Dengan mengenali diri sendiri, seseorang dapat mengetahui hal-hal yang perlu dipertahankan maupun diperbaiki agar dapat berkembang menjadi pribadi yang lebih baik.</p>

      <h3>Mengenali Diri Sendiri melalui Refleksi Diri (Kompas Diri)</h3>
      <p>Salah satu kegiatan yang dilakukan dalam materi ini adalah pengisian kompas diri. Kegiatan tersebut merupakan bentuk refleksi diri yang bertujuan membantu peserta mengenali kondisi psikologis, hambatan, serta potensi yang dimiliki.</p>
      
      <p>Melalui kegiatan ini, peserta diajak untuk memahami berbagai aspek dalam dirinya, seperti ketakutan terbesar, rasa tidak percaya diri, cara menghadapi permasalahan, serta langkah-langkah yang dapat dilakukan untuk mengatasi hambatan tersebut.</p>
      
      <p>Refleksi diri juga membantu seseorang dalam mengenali hal-hal yang selama ini mungkin belum disadari. Dengan memahami kondisi diri sendiri, seseorang dapat menentukan langkah pengembangan yang lebih sesuai dengan kebutuhan dan kemampuannya.</p>

      <h3>Pentingnya Mengenali Kondisi Psikologis</h3>
      <p>Mengenali kondisi psikologis merupakan salah satu langkah penting dalam proses pengembangan diri. Setiap individu memiliki pengalaman, ketakutan, dan tantangan yang berbeda-beda. Oleh karena itu, seseorang perlu memahami kondisi dirinya sendiri tanpa harus selalu membandingkan kemampuan atau pencapaiannya dengan orang lain.</p>
      
      <p>Rasa takut dan tidak percaya diri merupakan hal yang dapat dialami oleh siapa saja. Namun, hal tersebut tidak seharusnya menjadi alasan untuk berhenti mencoba atau menghambat perkembangan diri. Dengan memahami sumber permasalahan dan mencari cara untuk mengatasinya, seseorang dapat belajar menghadapi tantangan dengan lebih baik.</p>
      
      <p>Selain itu, kemampuan mengenali diri sendiri juga membantu seseorang dalam menentukan keputusan, membangun hubungan dengan orang lain, serta memahami batas kemampuan yang dimiliki.</p>

      <h3>Pentingnya Pengembangan Diri bagi Mahasiswa</h3>
      <p>Sebagai mahasiswa, pengembangan diri tidak hanya berkaitan dengan peningkatan kemampuan akademik, tetapi juga mencakup perkembangan mental, emosional, dan sosial. Mahasiswa akan menghadapi berbagai situasi baru, seperti lingkungan pertemanan yang berbeda, tuntutan perkuliahan, kegiatan organisasi, serta tanggung jawab yang semakin besar.</p>
      
      <p>Melalui pengenalan diri, mahasiswa diharapkan mampu memahami potensi dan kekurangan yang dimiliki, mengelola rasa tidak percaya diri, serta menentukan langkah yang tepat untuk menghadapi berbagai tantangan.</p>

      <div class="partisi-insight-box">
        "Dengan demikian, kegiatan refleksi diri dapat menjadi salah satu sarana untuk membantu mahasiswa lebih memahami dirinya sendiri. Pemahaman tersebut diharapkan menjadi dasar dalam membangun kepercayaan diri, mengembangkan potensi, serta menjalani kehidupan perkuliahan dengan lebih terarah."
      </div>

      <!-- DOKUMENTASI MATERI 2 PARTISI 2 -->
      <div class="partisi-doc-container">
        <h4 style="font-family: var(--font-sans); font-size: 0.95rem; font-weight: 700; color: var(--color-purple-deep); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em;">
          Dokumentasi Kegiatan: Lembar Kerja Kompas Pemetaan Potensi Diri
        </h4>
        <img src="assets/images/materi-2-partisi-2-doc.jpg" alt="Dokumentasi Lembar Kerja Kompas Pemetaan Potensi Diri - PARTISI 2" class="partisi-doc-img">
        <p class="partisi-doc-caption">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
          <span>MATERI 2 PARTISI 2 DOCUMENTATION — Lembar Kompas Pemetaan Potensi Diri</span>
        </p>
      </div>
    `
  }
};

function initBlogFeatures() {
  const searchInput = document.querySelector('.blog-search-input');
  const filterBtns = document.querySelectorAll('.filter-btn[data-blog-filter]');
  const blogCards = document.querySelectorAll('.blog-card-item');

  if (!blogCards.length) return;

  const applyFilters = () => {
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const activeBtn = document.querySelector('.filter-btn[data-blog-filter].active');
    const activeCategory = activeBtn ? activeBtn.getAttribute('data-blog-filter') : 'all';

    blogCards.forEach(card => {
      const cardCategory = card.getAttribute('data-category') || '';
      const cardTitle = card.querySelector('.blog-card-title')?.textContent.toLowerCase() || '';
      const cardExcerpt = card.querySelector('.blog-card-excerpt')?.textContent.toLowerCase() || '';
      const cardSpeaker = card.querySelector('.partisi-speaker-pill')?.textContent.toLowerCase() || '';

      const matchesCategory = (activeCategory === 'all' || cardCategory === activeCategory);
      const matchesSearch = (
        searchTerm === '' || 
        cardTitle.includes(searchTerm) || 
        cardExcerpt.includes(searchTerm) || 
        cardSpeaker.includes(searchTerm)
      );

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        card.style.opacity = '1';
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
      }
    });

    // Also toggle section dividers if all cards in a section are hidden
    document.querySelectorAll('.partisi-section-group').forEach(group => {
      const visibleCards = group.querySelectorAll('.blog-card-item[style*="display: flex"]');
      if (activeCategory !== 'all') {
        const groupCat = group.getAttribute('data-group-category');
        group.style.display = (groupCat === activeCategory) ? 'block' : 'none';
      } else {
        group.style.display = 'block';
      }
    });
  };

  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }
}

function initBlogModal() {
  const modal = document.getElementById('blogModal');
  if (!modal) return;

  const closeBtn = modal.querySelector('.modal-close-btn');
  const triggerButtons = document.querySelectorAll('[data-article-id]');

  const openArticleModal = (articleId) => {
    const data = blogArticleDataStore[articleId];
    if (!data) return;

    const modalImg = modal.querySelector('.modal-hero-img');
    const modalBadge = modal.querySelector('.modal-badge');
    const modalTitle = modal.querySelector('.modal-title');
    const modalMeta = modal.querySelector('.modal-article-meta');
    const modalContent = modal.querySelector('.modal-article-content');

    if (modalImg) modalImg.src = data.image;
    if (modalBadge) modalBadge.textContent = data.category;
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalMeta) {
      modalMeta.textContent = `${data.session} • Oleh ${data.author} • ${data.readTime}`;
    }
    if (modalContent) modalContent.innerHTML = data.content;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeArticleModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  triggerButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const aid = btn.getAttribute('data-article-id');
      if (aid) openArticleModal(aid);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeArticleModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeArticleModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeArticleModal();
    }
  });
}

/* ==========================================================================
   Interactive Pixel Cat Companion
   ========================================================================== */
function initPixelCatCompanion() {
  const companion = document.getElementById('pixelCatCompanion');
  if (!companion) return;

  const bubble = companion.querySelector('.cat-bubble');
  const avatarBtn = companion.querySelector('.cat-avatar-btn');

  const catMessages = [
    'Meow! Halo, aku Kucing Pixel Aisyah 🐾✦',
    'Aisyah sangat berfokus pada UI/UX Research lho! ✨',
    'Kamu sudah cek bagian Proyek dan Blog materi? 📚',
    'Purr purr... (kucing pixel senang mengantuk) ♡',
    '✦ Tetap semangat dan salam hangat dari UNTAN! ✦',
    'Ingin berdiskusi atau kolaborasi? Kontak Aisyah ya! 💌'
  ];

  let currentMsgIndex = 0;
  let bubbleTimeout;

  const showBubble = (text) => {
    if (!bubble) return;
    bubble.textContent = text;
    bubble.classList.add('show');

    clearTimeout(bubbleTimeout);
    bubbleTimeout = setTimeout(() => {
      bubble.classList.remove('show');
    }, 4500);
  };

  // Welcome message after small delay
  setTimeout(() => {
    showBubble(catMessages[0]);
  }, 1600);

  if (avatarBtn) {
    avatarBtn.addEventListener('click', () => {
      currentMsgIndex = (currentMsgIndex + 1) % catMessages.length;
      showBubble(catMessages[currentMsgIndex]);

      // Playful bounce effect
      avatarBtn.style.transform = 'scale(1.25) rotate(15deg)';
      setTimeout(() => {
        avatarBtn.style.transform = '';
      }, 300);
    });
  }
}

/* ==========================================================================
   Copy to Clipboard Buttons
   ========================================================================== */
function initCopyButtons() {
  const copyElements = document.querySelectorAll('[data-copy]');

  copyElements.forEach(el => {
    el.addEventListener('click', async (e) => {
      e.preventDefault();
      const textToCopy = el.getAttribute('data-copy');
      if (!textToCopy) return;

      try {
        await navigator.clipboard.writeText(textToCopy);
        const originalText = el.textContent;
        el.textContent = '✓ Tersalin!';
        el.style.borderColor = 'var(--color-purple-deep)';
        el.style.backgroundColor = 'var(--color-pastel-purple)';

        setTimeout(() => {
          el.textContent = originalText;
          el.style.borderColor = '';
          el.style.backgroundColor = '';
        }, 2000);
      } catch (err) {
        console.error('Failed to copy: ', err);
      }
    });
  });
}

/* ==========================================================================
   Contact Form Handler
   ========================================================================== */
function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('senderName');
    const emailInput = document.getElementById('senderEmail');
    const subjectInput = document.getElementById('senderSubject');
    const messageInput = document.getElementById('senderMessage');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const subject = subjectInput ? subjectInput.value.trim() : 'Pesan dari Pengunjung Portofolio';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !email || !message) {
      alert('Mohon lengkapi nama, email, dan pesan Anda sebelum mengirim.');
      return;
    }

    // Open direct mailto client
    const mailtoLink = `mailto:sitiaisyah0711415@gmail.com?subject=${encodeURIComponent(subject + ' - dari ' + name)}&body=${encodeURIComponent('Halo Siti Aisyah,\n\n' + message + '\n\nDari: ' + name + '\nEmail: ' + email)}`;

    window.location.href = mailtoLink;

    // Show temporary confirmation
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    if (submitBtn) {
      const origText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Pesan Disiapkan ✓</span>';
      submitBtn.style.backgroundColor = '#10b981';
      submitBtn.style.borderColor = '#10b981';

      setTimeout(() => {
        submitBtn.innerHTML = origText;
        submitBtn.style.backgroundColor = '';
        submitBtn.style.borderColor = '';
      }, 3500);
    }
  });
}

/* ==========================================================================
   FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionBtn = item.querySelector('.faq-question');
    if (questionBtn) {
      questionBtn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(other => other.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });
}
