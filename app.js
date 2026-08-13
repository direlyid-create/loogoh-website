/**
 * LOOGOH - MAIN JAVASCRIPT FILE
 * Handlers for Navigation, Auth System, Pemula 5-Level Classroom, and 10-Question Quiz Evaluation
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // 1. SUPABASE INITIALIZATION & AUTH STATE
  // ==========================================
  const SUPABASE_URL = 'https://abtkmqwvsjqxpvwuqxjd.supabase.co';
  const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFidGttcXd2c2pxeHB2d3VxeGpkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODY2MjkyNjIsImV4cCI6MjEwMjIwNTI2Mn0.HeJ7jKADriFLb8vPjpNhMtzDtI0YmNXGDmnhxP1irdI';
  const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

  let currentLoggedInUser = null;

  function getCurrentUser() {
    return currentLoggedInUser;
  }

  // Pantau perubahan status login secara real-time
  supabaseClient.auth.onAuthStateChange((event, session) => {
    if (session && session.user) {
      currentLoggedInUser = {
        name: session.user.user_metadata?.name || session.user.email.split('@')[0],
        email: session.user.email
      };
    } else {
      currentLoggedInUser = null;
    }
    updateNavbarUserState();
  });

  // ==========================================
  // 2. DATA CONTENT KELAS PEMULA (5 LEVEL)
  // ==========================================
  const PEMULA_LEVELS = {
    1: {
      title: "Level 1: Kosakata Sehari-hari (Benda & Sekitar)",
      type: "vocab",
      items: [
        { ar: "كِتَابٌ", lat: "Kitaabun", id: "Buku", icon: "fa-book", exAr: "هَذَا كِتَابٌ", exId: "Ini adalah buku" },
        { ar: "قَلَمٌ", lat: "Qalamun", id: "Pena / Pulpen", icon: "fa-pen", exAr: "هَذَا قَلَمٌ جَمِيلٌ", exId: "Ini pulpen yang bagus" },
        { ar: "بَيْتٌ", lat: "Baitun", id: "Rumah", icon: "fa-house", exAr: "الْبَيْتُ كَبِيرٌ", exId: "Rumah itu besar" },
        { ar: "بَابٌ", lat: "Baabun", id: "Pintu", icon: "fa-door-open", exAr: "الْبَابُ مَفْتُوحٌ", exId: "Pintu itu terbuka" },
        { ar: "مَكْتَبٌ", lat: "Maktabun", id: "Meja Belajar", icon: "fa-table", exAr: "هَذَا مَكْتَبٌ", exId: "Ini meja belajar" },
        { ar: "كُرْسِيٌّ", lat: "Kursiyyun", id: "Kursi", icon: "fa-chair", exAr: "الْكُرْسِيُّ مُرِيحٌ", exId: "Kursi itu nyaman" }
      ]
    },
    2: {
      title: "Level 2: Hiwar (Percakapan Saling Mengenal)",
      type: "hiwar",
      topic: "Percakapan Perkenalan Diri (التَّعَارُف)",
      dialogue: [
        { name: "Ahmad", ar: "السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللهِ", trans: "Assalamu'alaikum warahmatullah (Semoga keselamatan atasmu)", side: "left" },
        { name: "Faisal", ar: "وَعَلَيْكُمُ السَّلَامُ وَرَحْمَةُ اللهِ", trans: "Wa'alaikumussalam warahmatullah (Dan atasmu keselamatan)", side: "right" },
        { name: "Ahmad", ar: "اسْمِي أَحْمَد، مَا اسْمُكَ؟", trans: "Namaku Ahmad, siapa namamu?", side: "left" },
        { name: "Faisal", ar: "اسْمِي فَيْصَل. كَيْفَ حَالُكَ؟", trans: "Namaku Faisal. Bagaimana kabarmu?", side: "right" },
        { name: "Ahmad", ar: "أَنَا بِخَيْرٍ، وَالْحَمْدُ لِلَّهِ. شُكْرًا!", trans: "Saya baik-baik saja, alhamdulillah. Terima kasih!", side: "left" },
        { name: "Faisal", ar: "عَفْوًا، أَهْلًا وَسَهْلًا بِكَ!", trans: "Sama-sama, selamat datang!", side: "right" }
      ]
    },
    3: {
      title: "Level 3: Kosakata Lanjutan 1 (Keluarga & Makanan)",
      type: "vocab",
      items: [
        { ar: "أَبٌ", lat: "Abun", id: "Ayah", icon: "fa-user-tie", exAr: "أَبِي طَبِيبٌ", exId: "Ayahku seorang dokter" },
        { ar: "أُمٌّ", lat: "Ummun", id: "Ibu", icon: "fa-user-nurse", exAr: "أُمِّي فِي الْمَطْبَخِ", exId: "Ibu ada di dapur" },
        { ar: "مَاءٌ", lat: "Maa-un", id: "Air Minum", icon: "fa-glass-water", exAr: "أَشْرَبُ مَاءً", exId: "Saya minum air" },
        { ar: "خُبْزٌ", lat: "Khubzun", id: "Roti", icon: "fa-bread-slice", exAr: "هَذَا خُبْزٌ لَذِيذٌ", exId: "Ini roti yang lezat" },
        { ar: "أَرُزٌّ", lat: "Aruzzun", id: "Nasi", icon: "fa-bowl-rice", exAr: "آكُلُ أَرُزًّا", exId: "Saya makan nasi" },
        { ar: "حَلِيبٌ", lat: "Haliibun", id: "Susu", icon: "fa-bottle-water", exAr: "الْحَلِيبُ مُفِيدٌ", exId: "Susu itu bermanfaat" }
      ]
    },
    4: {
      title: "Level 4: Hiwar (Percakapan Asal, Hobi & Umur)",
      type: "hiwar",
      topic: "Percakapan Asal Daerah, Hobi, dan Umur",
      dialogue: [
        { name: "Ahmad", ar: "مِنْ أَيْنَ أَنْتَ يَا فَيْصَل؟", trans: "Dari mana asalmu wahai Faisal?", side: "left" },
        { name: "Faisal", ar: "أَنَا مِنْ جَاكَرْتَا. وَأَنْتَ؟", trans: "Saya dari Jakarta. Dan kamu?", side: "right" },
        { name: "Ahmad", ar: "أَنَا مِنْ بَانْدُونْج. كَمْ عُمْرُكَ؟", trans: "Saya dari Bandung. Berapa umurmu?", side: "left" },
        { name: "Faisal", ar: "عُمْرِي عِشْرُونَ سَنَةً. مَا هِوَايَتُكَ؟", trans: "Umurku 20 tahun. Apa hobimu?", side: "right" },
        { name: "Ahmad", ar: "هِوَايَتِي الْقِرَاءَةُ وَكُرَةُ الْقَدَمِ", trans: "Hobiku membaca dan bermain sepak bola.", side: "left" }
      ]
    },
    5: {
      title: "Level 5: Kosakata Lanjutan 2 (Aktivitas & Tempat)",
      type: "vocab",
      items: [
        { ar: "مَسْجِدٌ", lat: "Masjidun", id: "Masjid", icon: "fa-mosque", exAr: "أُصَلِّي فِي الْمَسْجِدِ", exId: "Saya shalat di masjid" },
        { ar: "مَدْرَسَةٌ", lat: "Madrasatun", id: "Sekolah", icon: "fa-school", exAr: "أَذْهَبُ إِلَى الْمَدْرَسَةِ", exId: "Saya pergi ke sekolah" },
        { ar: "سُوقٌ", lat: "Suuqun", id: "Pasar", icon: "fa-store", exAr: "السُوقُ كَبِيرٌ", exId: "Pasar itu besar" },
        { ar: "يَقْرَأُ", lat: "Yaqra-u", id: "Membaca", icon: "fa-book-open-reader", exAr: "هُوَ يَقْرَأُ الْكِتَابَ", exId: "Dia sedang membaca buku" },
        { ar: "يَكْتُبُ", lat: "Yaktubu", id: "Menulis", icon: "fa-pen-to-square", exAr: "هُوَ يَكْتُبُ الدَّرْسَ", exId: "Dia sedang menulis pelajaran" },
        { ar: "يَأْكُلُ", lat: "Ya'kulu", id: "Makan", icon: "fa-utensils", exAr: "هُوَ يَأْكُلُ الطَّعَامَ", exId: "Dia sedang makan makanan" }
      ]
    }
  };

  // ==========================================
  // 3. BANK SOAL UJIAN EVALUASI (10 SOAL PG - 2 OPSI)
  // ==========================================
  const EXAM_QUESTIONS = [
    {
      id: 1,
      arQuestion: "كِتَابٌ",
      prompt: "Apa arti dari kata kosakata di atas?",
      options: [
        { text: "A. Buku", isCorrect: true },
        { text: "B. Pulpen / Pena", isCorrect: false }
      ]
    },
    {
      id: 2,
      arQuestion: "السَّلَامُ عَلَيْكُمْ",
      prompt: "Apa jawaban ucapan salam di atas?",
      options: [
        { text: "A. وَعَلَيْكُمُ السَّلَامُ", isCorrect: true },
        { text: "B. شُكْرًا جَزِيلًا", isCorrect: false }
      ]
    },
    {
      id: 3,
      arQuestion: "أَبٌ",
      prompt: "Apa arti kosakata anggota keluarga di atas?",
      options: [
        { text: "A. Ibu", isCorrect: false },
        { text: "B. Ayah", isCorrect: true }
      ]
    },
    {
      id: 4,
      arQuestion: "مَا اسْمُكَ؟",
      prompt: "Pertanyaan di atas digunakan untuk menanyakan...",
      options: [
        { text: "A. Siapa namamu?", isCorrect: true },
        { text: "B. Bagaimana kabarmu?", isCorrect: false }
      ]
    },
    {
      id: 5,
      arQuestion: "مَاءٌ",
      prompt: "Apa arti dari kosakata minuman di atas?",
      options: [
        { text: "A. Roti", isCorrect: false },
        { text: "B. Air Minum", isCorrect: true }
      ]
    },
    {
      id: 6,
      arQuestion: "مِنْ أَيْنَ أَنْتَ؟",
      prompt: "Ungkapan di atas bertujuan menanyakan...",
      options: [
        { text: "A. Dari mana asalmu?", isCorrect: true },
        { text: "B. Berapa umurmu?", isCorrect: false }
      ]
    },
    {
      id: 7,
      arQuestion: "مَسْجِدٌ",
      prompt: "Apa arti kosakata tempat di atas?",
      options: [
        { text: "A. Masjid", isCorrect: true },
        { text: "B. Pasar", isCorrect: false }
      ]
    },
    {
      id: 8,
      arQuestion: "يَكْتُبُ",
      prompt: "Apa arti dari kata kerja aktivitas di atas?",
      options: [
        { text: "A. Membaca", isCorrect: false },
        { text: "B. Menulis", isCorrect: true }
      ]
    },
    {
      id: 9,
      arQuestion: "كَمْ عُمْرُكَ؟",
      prompt: "Apa arti dari ungkapan pertanyaan di atas?",
      options: [
        { text: "A. Berapa umurmu?", isCorrect: true },
        { text: "B. Dimana sekolahmu?", isCorrect: false }
      ]
    },
    {
      id: 10,
      arQuestion: "قَلَمٌ",
      prompt: "Apa arti dari kosakata benda di atas?",
      options: [
        { text: "A. Pena / Pulpen", isCorrect: true },
        { text: "B. Meja", isCorrect: false }
      ]
    }
  ];

  // ==========================================
  // 4. NAVBAR & SCROLL EFFECTS
  // ==========================================
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.08)';
      navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    } else {
      navbar.style.boxShadow = 'none';
      navbar.style.backgroundColor = 'rgba(248, 250, 252, 0.85)';
    }
  });

  const hamburgerMenu = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');

  if (hamburgerMenu && navMenu) {
    hamburgerMenu.addEventListener('click', () => {
      const isOpen = navMenu.style.display === 'flex';
      if (isOpen) {
        navMenu.style.display = 'none';
        hamburgerMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
      } else {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '80px';
        navMenu.style.left = '0';
        navMenu.style.width = '100%';
        navMenu.style.backgroundColor = '#ffffff';
        navMenu.style.padding = '24px';
        navMenu.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
        navMenu.style.zIndex = '999';
        hamburgerMenu.innerHTML = '<i class="fa-solid fa-xmark"></i>';
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
          navMenu.style.display = 'none';
          hamburgerMenu.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
      });
    });
  }

  function updateNavbarUserState() {
    const userArea = document.getElementById('nav-user-area');
    const currentUser = getCurrentUser();
    if (!userArea) return;

    if (currentUser) {
      const initial = currentUser.name ? currentUser.name.charAt(0).toUpperCase() : 'U';
      userArea.innerHTML = `
        <div class="user-profile-badge">
          <div class="user-avatar">${initial}</div>
          <span class="user-name-text">Halo, ${currentUser.name}</span>
          <button class="btn-logout" id="btn-logout" title="Keluar Akun">
            <i class="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      `;

      document.getElementById('btn-logout').addEventListener('click', async () => {
        await supabaseClient.auth.signOut();
        alert('Anda telah berhasil keluar dari akun.');
      });
    } else {
      userArea.innerHTML = `
        <button class="btn btn-outline" id="btn-login-nav">
          <i class="fa-solid fa-right-to-bracket"></i> Masuk
        </button>
      `;

      document.getElementById('btn-login-nav').addEventListener('click', () => {
        openAuthModal('login');
      });
    }
  }

  // Cek sesi login saat halaman pertama kali dibuka
  supabaseClient.auth.getSession().then(({ data: { session } }) => {
    if (session && session.user) {
      currentLoggedInUser = {
        name: session.user.user_metadata?.name || session.user.email.split('@')[0],
        email: session.user.email
      };
    }
    updateNavbarUserState();
  });

  // ==========================================
  // 5. AUTH MODAL CONTROLS
  // ==========================================
  const authModal = document.getElementById('auth-modal');
  const btnCloseModal = document.getElementById('btn-close-modal');
  const tabBtnLogin = document.getElementById('tab-btn-login');
  const tabBtnRegister = document.getElementById('tab-btn-register');
  const formLogin = document.getElementById('form-login');
  const formRegister = document.getElementById('form-register');
  const authAlert = document.getElementById('auth-alert');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');

  function openAuthModal(mode = 'login', customNotice = null) {
    authModal.classList.add('active');
    authAlert.classList.add('hidden');
    if (customNotice) showAuthAlert(customNotice, 'error');
    if (mode === 'register') switchAuthTab('register');
    else switchAuthTab('login');
  }

  function closeAuthModal() { authModal.classList.remove('active'); }

  function switchAuthTab(tab) {
    authAlert.classList.add('hidden');
    if (tab === 'register') {
      tabBtnRegister.classList.add('active');
      tabBtnLogin.classList.remove('active');
      formRegister.classList.remove('hidden');
      formLogin.classList.add('hidden');
      modalTitle.innerText = 'Buat Akun Loogoh Baru';
      modalSubtitle.innerText = 'Daftar dengan nama apapun & password angka (maks 8 digit).';
    } else {
      tabBtnLogin.classList.add('active');
      tabBtnRegister.classList.remove('active');
      formLogin.classList.remove('hidden');
      formRegister.classList.add('hidden');
      modalTitle.innerText = 'Masuk ke Loogoh';
      modalSubtitle.innerText = 'Masukkan nama akun & password angka Anda untuk mulai belajar.';
    }
  }

  function showAuthAlert(message, type = 'error') {
    authAlert.innerText = message;
    authAlert.className = `auth-alert alert-${type}`;
    authAlert.classList.remove('hidden');
  }

  if (btnCloseModal) btnCloseModal.addEventListener('click', closeAuthModal);
  if (tabBtnLogin) tabBtnLogin.addEventListener('click', () => switchAuthTab('login'));
  if (tabBtnRegister) tabBtnRegister.addEventListener('click', () => switchAuthTab('register'));

  if (formRegister) {
    formRegister.addEventListener('submit', async (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('reg-name').value.trim();
      const emailInput = document.getElementById('reg-email').value.trim();
      const passwordInput = document.getElementById('reg-password').value.trim();

      if (!nameInput) { showAuthAlert('Nama tidak boleh kosong!', 'error'); return; }
      if (!emailInput) { showAuthAlert('Email tidak boleh kosong!', 'error'); return; }
      if (!/^\d+$/.test(passwordInput)) { showAuthAlert('Password harus berisi angka saja!', 'error'); return; }
      if (passwordInput.length < 6) { showAuthAlert('Password minimal 6 digit angka!', 'error'); return; }
      if (passwordInput.length > 8) { showAuthAlert('Password maksimal 8 digit angka!', 'error'); return; }

      showAuthAlert('Sedang membuat akun...', 'success');

      const { data, error } = await supabaseClient.auth.signUp({
        email: emailInput,
        password: passwordInput,
        options: { data: { name: nameInput } }
      });

      if (error) {
        showAuthAlert('Gagal: ' + error.message, 'error');
      } else {
        currentLoggedInUser = { name: nameInput, email: emailInput };
        showAuthAlert('Akun berhasil dibuat! Anda otomatis masuk.', 'success');
        setTimeout(() => {
          closeAuthModal();
          openClassroomModal('pemula');
        }, 1000);
      }
    });
  }

  if (formLogin) {
    formLogin.addEventListener('submit', async (e) => {
      e.preventDefault();
      const loginEmail = document.getElementById('login-email').value.trim();
      const loginPassword = document.getElementById('login-password').value.trim();

      showAuthAlert('Sedang masuk...', 'success');

      const { data, error } = await supabaseClient.auth.signInWithPassword({
        email: loginEmail,
        password: loginPassword,
      });

      if (error) {
        showAuthAlert('Email atau password salah!', 'error');
      } else {
        showAuthAlert('Login Berhasil!', 'success');
        setTimeout(() => {
          closeAuthModal();
          openClassroomModal('pemula');
        }, 800);
      }
    });
  }

  // ==========================================
  // 6. CLASSROOM MODAL & LEVEL CONTROLLER
  // ==========================================
  const classroomModal = document.getElementById('classroom-modal');
  const btnCloseClassroom = document.getElementById('btn-close-classroom');
  const materiDisplayArea = document.getElementById('materi-display-area');
  const examDisplayArea = document.getElementById('exam-display-area');
  const currentLevelHeading = document.getElementById('current-level-heading');

  function openClassroomModal(levelType = 'pemula', startDirectExam = false) {
    const currentUser = getCurrentUser();
    if (!currentUser) {
      openAuthModal('login', 'Silakan masuk atau buat akun terlebih dahulu untuk mulai belajar.');
      return;
    }

    classroomModal.classList.add('active');

    if (startDirectExam) {
      startQuizExam();
    } else {
      renderLevelContent(1);
    }
  }

  function closeClassroomModal() {
    classroomModal.classList.remove('active');
  }

  if (btnCloseClassroom) btnCloseClassroom.addEventListener('click', closeClassroomModal);

  // Level Menu Items Event Listeners
  document.querySelectorAll('.level-menu-item').forEach(item => {
    item.addEventListener('click', () => {
      const lvl = item.getAttribute('data-level');
      if (lvl === 'exam') {
        startQuizExam();
      } else {
        renderLevelContent(parseInt(lvl));
      }
    });
  });

  function renderLevelContent(levelNum) {
    materiDisplayArea.classList.remove('hidden');
    examDisplayArea.classList.add('hidden');

    document.querySelectorAll('.level-menu-item').forEach(i => {
      const itemLvl = i.getAttribute('data-level');
      if (itemLvl !== 'exam' && parseInt(itemLvl) === levelNum) {
        i.classList.add('active');
      } else {
        i.classList.remove('active');
      }
    });

    const levelData = PEMULA_LEVELS[levelNum];
    if (!levelData) return;

    currentLevelHeading.innerText = levelData.title;

    let html = '';

    if (levelData.type === 'vocab') {
      html += `
        <div class="materi-header mb-4">
          <h2>${levelData.title}</h2>
          <p class="text-neutral-600">Pelajari dan hafalkan kosakata berikut beserta artinya.</p>
        </div>
        <div class="vocab-grid-classroom">
      `;

      levelData.items.forEach(item => {
        html += `
          <div class="vocab-card-item">
            <div class="vocab-icon-box">
              <i class="fa-solid ${item.icon}"></i>
            </div>
            <div class="vocab-text-box">
              <h4>${item.ar}</h4>
              <div class="latin-word">${item.lat}</div>
              <div class="arti-word"><strong>Arti:</strong> ${item.id}</div>
              <div class="example-sentence-chip">
                <span class="ar">${item.exAr}</span> — <small>"${item.exId}"</small>
              </div>
            </div>
          </div>
        `;
      });

      html += `</div>`;
    } else if (levelData.type === 'hiwar') {
      html += `
        <div class="materi-header text-center mb-4">
          <h2>${levelData.title}</h2>
          <p class="text-neutral-600">${levelData.topic}</p>
        </div>
        <div class="dialogue-chat-container">
      `;

      levelData.dialogue.forEach(msg => {
        const bubbleClass = msg.side === 'left' ? 'bubble-left' : 'bubble-right';
        html += `
          <div class="bubble ${bubbleClass}">
            <div class="speaker-name">${msg.name}</div>
            <div class="arabic-text">${msg.ar}</div>
            <small class="trans">"${msg.trans}"</small>
          </div>
        `;
      });

      html += `</div>`;
    }

    html += `
      <div class="materi-footer-nav" style="margin-top: 32px; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid #E2E8F0; padding-top: 20px;">
        ${levelNum > 1 ? `<button class="btn btn-secondary btn-sm" id="btn-prev-lvl"><i class="fa-solid fa-arrow-left"></i> Level Sebelumnya</button>` : `<div></div>`}
        ${levelNum < 5 ? `<button class="btn btn-primary btn-sm" id="btn-next-lvl">Level Selanjutnya (${levelNum + 1}) <i class="fa-solid fa-arrow-right"></i></button>` : `<button class="btn btn-accent btn-sm" id="btn-finish-all-lvl"><i class="fa-solid fa-clipboard-question"></i> Ikuti Ujian Evaluasi (10 Soal)</button>`}
      </div>
    `;

    materiDisplayArea.innerHTML = html;

    const btnPrev = document.getElementById('btn-prev-lvl');
    const btnNext = document.getElementById('btn-next-lvl');
    const btnFinish = document.getElementById('btn-finish-all-lvl');

    if (btnPrev) btnPrev.addEventListener('click', () => renderLevelContent(levelNum - 1));
    if (btnNext) btnNext.addEventListener('click', () => renderLevelContent(levelNum + 1));
    if (btnFinish) btnFinish.addEventListener('click', startQuizExam);
  }

  // ==========================================
  // 7. QUIZ EVALUATION CONTROLLER (10 SOAL PG)
  // ==========================================
  let currentQuestionIndex = 0;
  let userAnswers = {};

  function startQuizExam() {
    materiDisplayArea.classList.add('hidden');
    examDisplayArea.classList.remove('hidden');
    currentLevelHeading.innerText = "Ujian Evaluasi Pemula (10 Soal PG)";

    document.querySelectorAll('.level-menu-item').forEach(i => {
      if (i.getAttribute('data-level') === 'exam') {
        i.classList.add('active');
      } else {
        i.classList.remove('active');
      }
    });

    currentQuestionIndex = 0;
    userAnswers = {};
    renderQuestion(0);
  }

  // Bind Exam Buttons
  document.querySelectorAll('.btn-trigger-exam-direct, .btn-exam-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openClassroomModal('pemula', true);
    });
  });

  function renderQuestion(index) {
    const qData = EXAM_QUESTIONS[index];
    if (!qData) return;

    const progressPercent = ((index + 1) / EXAM_QUESTIONS.length) * 100;

    let html = `
      <div class="quiz-container-box">
        <div class="quiz-header-status">
          <span class="question-counter">Soal ${index + 1} dari ${EXAM_QUESTIONS.length}</span>
          <span class="badge-pemula-small"><i class="fa-solid fa-star"></i> 10 Soal PG (2 Opsi)</span>
        </div>
        <div class="quiz-progress-bar-bg">
          <div class="quiz-progress-bar-fill" style="width: ${progressPercent}%;"></div>
        </div>

        <div class="question-card">
          <div class="question-text-arabic">${qData.arQuestion}</div>
          <p class="question-prompt">${qData.prompt}</p>
        </div>

        <div class="options-grid-2">
    `;

    qData.options.forEach((opt, optIndex) => {
      const isSelected = userAnswers[index] === optIndex ? 'selected-option' : '';
      html += `
        <button class="option-choice-btn ${isSelected}" data-opt-index="${optIndex}">
          <span>${opt.text}</span>
        </button>
      `;
    });

    html += `
        </div>

        <div class="quiz-footer-actions" style="display: flex; justify-content: space-between; align-items: center;">
          ${index > 0 ? `<button class="btn btn-secondary" id="btn-quiz-prev"><i class="fa-solid fa-arrow-left"></i> Soal Sebelumnya</button>` : `<div></div>`}
          ${index < EXAM_QUESTIONS.length - 1 ? `<button class="btn btn-primary" id="btn-quiz-next">Soal Selanjutnya <i class="fa-solid fa-arrow-right"></i></button>` : `<button class="btn btn-accent" id="btn-quiz-submit"><i class="fa-solid fa-check-double"></i> Selesai & Lihat Hasil</button>`}
        </div>
      </div>
    `;

    examDisplayArea.innerHTML = html;

    document.querySelectorAll('.option-choice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const selectedOpt = parseInt(btn.getAttribute('data-opt-index'));
        userAnswers[index] = selectedOpt;

        document.querySelectorAll('.option-choice-btn').forEach(b => b.classList.remove('selected-option'));
        btn.classList.add('selected-option');
      });
    });

    const btnQuizPrev = document.getElementById('btn-quiz-prev');
    const btnQuizNext = document.getElementById('btn-quiz-next');
    const btnQuizSubmit = document.getElementById('btn-quiz-submit');

    if (btnQuizPrev) btnQuizPrev.addEventListener('click', () => {
      currentQuestionIndex--;
      renderQuestion(currentQuestionIndex);
    });

    if (btnQuizNext) btnQuizNext.addEventListener('click', () => {
      if (userAnswers[index] === undefined) {
        alert('Silakan pilih salah satu jawaban terlebih dahulu!');
        return;
      }
      currentQuestionIndex++;
      renderQuestion(currentQuestionIndex);
    });

    if (btnQuizSubmit) btnQuizSubmit.addEventListener('click', () => {
      if (userAnswers[index] === undefined) {
        alert('Silakan pilih salah satu jawaban terlebih dahulu!');
        return;
      }
      calculateExamResult();
    });
  }

  function calculateExamResult() {
    let correctCount = 0;
    EXAM_QUESTIONS.forEach((q, idx) => {
      const selectedIndex = userAnswers[idx];
      if (selectedIndex !== undefined && q.options[selectedIndex].isCorrect) {
        correctCount++;
      }
    });

    const score = (correctCount / EXAM_QUESTIONS.length) * 100;
    let badgeText = "";
    let alertClass = "";

    if (score >= 80) {
      badgeText = "LULUS SANGAT MEMUASKAN! 🎉";
      alertClass = "alert-success";
    } else if (score >= 60) {
      badgeText = "LULUS DENGAN BAIK! 👍";
      alertClass = "alert-success";
    } else {
      badgeText = "PERLU MENGULANG MATERI 💪";
      alertClass = "alert-error";
    }

    const html = `
      <div class="quiz-result-card">
        <div class="score-circle">
          <span class="score-number">${score}</span>
          <span class="score-label">NILAI AKHIR</span>
        </div>

        <div class="auth-alert ${alertClass}" style="display: inline-block; padding: 8px 24px;">
          <strong>${badgeText}</strong>
        </div>

        <h3 style="font-size: 1.5rem; margin: 16px 0 8px 0; color: #0F172A;">Hasil Ujian Evaluasi Pemula</h3>
        <p style="color: #64748B; margin-bottom: 24px;">
          Anda berhasil menjawab <strong>${correctCount}</strong> dari <strong>${EXAM_QUESTIONS.length}</strong> soal dengan benar.
        </p>

        <div style="display: flex; gap: 16px; justify-content: center;">
          <button class="btn btn-secondary" id="btn-restart-exam"><i class="fa-solid fa-rotate-right"></i> Ulangi Ujian</button>
          <button class="btn btn-primary" id="btn-back-to-levels"><i class="fa-solid fa-book"></i> Kembali ke Materi Level</button>
        </div>
      </div>
    `;

    examDisplayArea.innerHTML = html;

    document.getElementById('btn-restart-exam').addEventListener('click', startQuizExam);
    document.getElementById('btn-back-to-levels').addEventListener('click', () => renderLevelContent(1));
  }

  // Handle CTA Start Class
  document.querySelectorAll('.btn-cta-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const currentUser = getCurrentUser();

      if (!currentUser) {
        openAuthModal('login', 'Silakan masuk atau buat akun terlebih dahulu untuk mulai belajar.');
      } else {
        openClassroomModal('pemula');
      }
    });
  });

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId !== '#' && !this.classList.contains('btn-cta-trigger') && !this.classList.contains('btn-exam-trigger')) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  });

  console.log('Loogoh Pemula Classroom & 10-Question Quiz System Ready.');
});
