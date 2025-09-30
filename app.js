/* ==========================
   app.js — Full (cursor, particles, carousel, i18n)
========================== */

/* ==========================
   Cursor Glow Effect
========================== */
const cursor = document.createElement("div");
cursor.classList.add("cursor-effect");
document.body.appendChild(cursor);

let cursorTimeout = null;
document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
  cursor.style.transform = "translate(-50%, -50%) scale(1.2)";
  if (cursorTimeout) clearTimeout(cursorTimeout);
  cursorTimeout = setTimeout(() => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  }, 100);
});

/* ==========================
   Particles Background
========================== */
if (typeof particlesJS === "function") {
  particlesJS("particles-js", {
    particles: {
      number: { value: 80, density: { enable: true, value_area: 800 } },
      color: { value: "#e50914" },
      shape: { type: "circle" },
      opacity: { value: 0.5, random: true },
      size: { value: 3, random: true },
      move: { enable: true, speed: 2, random: true }
    },
    interactivity: {
      events: {
        onhover: { enable: true, mode: "repulse" },
        onclick: { enable: true, mode: "push" }
      },
      modes: {
        repulse: { distance: 100, duration: 0.4 },
        push: { particles_nb: 4 }
      }
    },
    retina_detect: true
  });
}

/* ==========================
   DOM Ready
========================== */
document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Carousel Buttons ---------- */
  const track = document.querySelector(".carousel-track");
  const btnLeft = document.querySelector(".carousel-btn.left");
  const btnRight = document.querySelector(".carousel-btn.right");
  const scrollAmount = 300;

  const safeScroll = (amount) => {
    if (!track) return;
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  if (btnLeft && btnRight && track) {
    btnLeft.addEventListener("click", () => safeScroll(-scrollAmount));
    btnRight.addEventListener("click", () => safeScroll(scrollAmount));
  }

  /* ---------- Hero title split into word spans ---------- */
  const heroTitle = document.querySelector(".hero-title");
  if (heroTitle) {
    const raw = heroTitle.textContent.trim();
    heroTitle.textContent = "";
    const words = raw.split(" ");
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.textContent = w;
      heroTitle.appendChild(span);
      if (i < words.length - 1) {
        heroTitle.appendChild(document.createTextNode(" "));
      }
    });
  }

  /* ==========================
     Language Switching (i18n)
  =========================== */
  const translations = {
    en: {
      signin: "Sign In",
      hero_title: "Unlimited movies, TV shows and more",
      hero_sub: "Starts at ₹149. Cancel at any time.",
      hero_note: "Ready to watch? Enter your email to create or restart your membership.",
      email_placeholder: "Email address",
      get_started: "Get Started",
      trending: "Trending Now",
      feature_tv: "Enjoy on your TV",
      feature_tv_desc: "Watch on smart TVs, PlayStation, Xbox and more.",
      feature_download: "Download your shows",
      feature_download_desc: "Save shows to watch offline.",
      feature_everywhere: "Watch everywhere",
      feature_everywhere_desc: "Stream on phone, tablet, laptop and TV.",
      feature_kids: "Create profiles for kids",
      feature_kids_desc: "Give children their own safe space.",
      faq_title: "Frequently Asked Questions",
      faq_q1: "What is Rahul Kori Part1?",
      faq_a1: "My name is Rahul Kori, I made this website just to practice coding.",
      faq_q2: "How did you make this website?",
      faq_a2: "I made this website with the help of ChatGPT. Without it, I couldn’t have made it.",
      faq_q3: "Have you learned web development?",
      faq_a3: "I am still learning. This website is part of my practice.",
      footer_faq: "FAQ",
      footer_privacy: "Privacy",
      footer_help: "Help Centre",
      footer_jobs: "Jobs",
      all_rights: "All rights reserved.",
      arrow_left: "Scroll left",
      arrow_right: "Scroll right",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    hi: {
      signin: "साइन इन करें",
      hero_title: "अनलिमिटेड फिल्में, टीवी शो और बहुत कुछ",
      hero_sub: "₹149 से शुरू. कभी भी रद्द करें।",
      hero_note: "देखने के लिए तैयार हैं? अपना ईमेल दर्ज करें और सदस्यता शुरू या फिर से शुरू करें।",
      email_placeholder: "ईमेल पता",
      get_started: "शुरू करें",
      trending: "अभी ट्रेंडिंग",
      feature_tv: "अपने टीवी पर देखें",
      feature_tv_desc: "स्मार्ट टीवी, प्लेस्टेशन, एक्सबॉक्स और अधिक पर देखें।",
      feature_download: "अपने शो डाउनलोड करें",
      feature_download_desc: "ऑफ़लाइन देखने के लिए शो सेव करें।",
      feature_everywhere: "हर जगह देखें",
      feature_everywhere_desc: "फोन, टैबलेट, लैपटॉप और टीवी पर स्ट्रीम करें।",
      feature_kids: "बच्चों के लिए प्रोफ़ाइल बनाएं",
      feature_kids_desc: "बच्चों को अपना सुरक्षित स्थान दें।",
      faq_title: "अक्सर पूछे जाने वाले प्रश्न",
      faq_q1: "राहुल कोरी पार्ट1 क्या है?",
      faq_a1: "मेरा नाम राहुल कोरी है, मैंने यह वेबसाइट केवल कोडिंग अभ्यास के लिए बनाई है।",
      faq_q2: "आपने यह वेबसाइट कैसे बनाई?",
      faq_a2: "मैंने यह वेबसाइट ChatGPT की मदद से बनाई। इसके बिना, मैं इसे नहीं बना पाता।",
      faq_q3: "क्या आपने वेब डेवलपमेंट सीखी है?",
      faq_a3: "मैं अभी सीख रहा हूँ। यह वेबसाइट मेरे अभ्यास का हिस्सा है।",
      footer_faq: "सामान्य प्रश्न",
      footer_privacy: "गोपनीयता",
      footer_help: "सहायता केंद्र",
      footer_jobs: "नौकरियां",
      all_rights: "सर्वाधिकार सुरक्षित।",
      arrow_left: "बाएँ स्क्रॉल करें",
      arrow_right: "दाएँ स्क्रॉल करें",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    fr: {
      signin: "Se connecter",
      hero_title: "Films, séries TV et plus en illimité",
      hero_sub: "À partir de 149 ₹. Annulez à tout moment.",
      hero_note: "Prêt à regarder ? Entrez votre e-mail pour créer ou redémarrer votre abonnement.",
      email_placeholder: "Adresse e-mail",
      get_started: "Commencer",
      trending: "Tendances actuelles",
      feature_tv: "Profitez sur votre téléviseur",
      feature_tv_desc: "Regardez sur smart TVs, PlayStation, Xbox et plus.",
      feature_download: "Téléchargez vos séries",
      feature_download_desc: "Enregistrez-les pour les regarder hors ligne.",
      feature_everywhere: "Regardez partout",
      feature_everywhere_desc: "Diffusez sur téléphone, tablette, ordinateur portable et TV.",
      feature_kids: "Créez des profils pour enfants",
      feature_kids_desc: "Offrez-leur un espace sécurisé.",
      faq_title: "Questions fréquentes",
      faq_q1: "Qu'est-ce que Rahul Kori Part1 ?",
      faq_a1: "Je m'appelle Rahul Kori, j'ai créé ce site Web uniquement pour pratiquer le codage.",
      faq_q2: "Comment avez-vous créé ce site Web ?",
      faq_a2: "J'ai créé ce site Web avec l'aide de ChatGPT. Sans cela, je n'aurais pas pu le faire.",
      faq_q3: "Avez-vous appris le développement web ?",
      faq_a3: "J'apprends encore. Ce site fait partie de ma pratique.",
      footer_faq: "FAQ",
      footer_privacy: "Confidentialité",
      footer_help: "Centre d'aide",
      footer_jobs: "Emplois",
      all_rights: "Tous droits réservés.",
      arrow_left: "Faire défiler vers la gauche",
      arrow_right: "Faire défiler vers la droite",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    es: {
      signin: "Iniciar sesión",
      hero_title: "Películas, series y más sin límites",
      hero_sub: "Desde ₹149. Cancela en cualquier momento.",
      hero_note: "¿Listo para mirar? Ingresa tu correo para crear o reiniciar tu membresía.",
      email_placeholder: "Correo electrónico",
      get_started: "Comenzar",
      trending: "Tendencias ahora",
      feature_tv: "Disfruta en tu TV",
      feature_tv_desc: "Mira en televisores inteligentes, PlayStation, Xbox y más.",
      feature_download: "Descarga tus series",
      feature_download_desc: "Guarda para ver sin conexión.",
      feature_everywhere: "Mira en todas partes",
      feature_everywhere_desc: "Transmite en teléfono, tableta, laptop y TV.",
      feature_kids: "Perfiles para niños",
      feature_kids_desc: "Un espacio seguro para los pequeños.",
      faq_title: "Preguntas frecuentes",
      faq_q1: "¿Qué es Rahul Kori Part1?",
      faq_a1: "Me llamo Rahul Kori, hice este sitio web solo para practicar programación.",
      faq_q2: "¿Cómo hiciste este sitio web?",
      faq_a2: "Lo hice con la ayuda de ChatGPT. Sin él, no lo habría logrado.",
      faq_q3: "¿Has aprendido desarrollo web?",
      faq_a3: "Todavía estoy aprendiendo. Este sitio es parte de mi práctica.",
      footer_faq: "FAQ",
      footer_privacy: "Privacidad",
      footer_help: "Centro de ayuda",
      footer_jobs: "Trabajos",
      all_rights: "Todos los derechos reservados.",
      arrow_left: "Desplazar a la izquierda",
      arrow_right: "Desplazar a la derecha",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    de: {
      signin: "Anmelden",
      hero_title: "Unbegrenzte Filme, Serien und mehr",
      hero_sub: "Ab ₹149. Jederzeit kündbar.",
      hero_note: "Bereit zum Anschauen? Geben Sie Ihre E-Mail ein, um Ihr Abo zu starten oder fortzusetzen.",
      email_placeholder: "E-Mail-Adresse",
      get_started: "Loslegen",
      trending: "Aktuelle Trends",
      feature_tv: "Genießen Sie auf Ihrem Fernseher",
      feature_tv_desc: "Sehen Sie auf Smart-TVs, PlayStation, Xbox und mehr.",
      feature_download: "Laden Sie Ihre Serien herunter",
      feature_download_desc: "Speichern Sie sie zum Offline-Ansehen.",
      feature_everywhere: "Überall ansehen",
      feature_everywhere_desc: "Streamen Sie auf Handy, Tablet, Laptop und TV.",
      feature_kids: "Profile für Kinder erstellen",
      feature_kids_desc: "Ein sicherer Bereich für Kinder.",
      faq_title: "Häufig gestellte Fragen",
      faq_q1: "Was ist Rahul Kori Part1?",
      faq_a1: "Mein Name ist Rahul Kori, ich habe diese Website nur zum Üben von Programmierung erstellt.",
      faq_q2: "Wie haben Sie diese Website erstellt?",
      faq_a2: "Mit Hilfe von ChatGPT. Ohne es hätte ich es nicht geschafft.",
      faq_q3: "Haben Sie Webentwicklung gelernt?",
      faq_a3: "Ich lerne noch. Diese Website ist Teil meiner Übung.",
      footer_faq: "FAQ",
      footer_privacy: "Datenschutz",
      footer_help: "Hilfezentrum",
      footer_jobs: "Jobs",
      all_rights: "Alle Rechte vorbehalten.",
      arrow_left: "Nach links scrollen",
      arrow_right: "Nach rechts scrollen",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    pt: {
      signin: "Entrar",
      hero_title: "Filmes, séries e muito mais sem limites",
      hero_sub: "A partir de ₹149. Cancele a qualquer momento.",
      hero_note: "Pronto para assistir? Insira seu e-mail para criar ou reiniciar sua assinatura.",
      email_placeholder: "Endereço de e-mail",
      get_started: "Começar",
      trending: "Em alta agora",
      feature_tv: "Aproveite na sua TV",
      feature_tv_desc: "Assista em smart TVs, PlayStation, Xbox e muito mais.",
      feature_download: "Baixe seus programas",
      feature_download_desc: "Salve para assistir offline.",
      feature_everywhere: "Assista em qualquer lugar",
      feature_everywhere_desc: "Transmita no celular, tablet, laptop e TV.",
      feature_kids: "Perfis para crianças",
      feature_kids_desc: "Um espaço seguro para elas.",
      faq_title: "Perguntas frequentes",
      faq_q1: "O que é Rahul Kori Part1?",
      faq_a1: "Meu nome é Rahul Kori, fiz este site apenas para praticar programação.",
      faq_q2: "Como você fez este site?",
      faq_a2: "Fiz este site com a ajuda do ChatGPT. Sem ele, não teria conseguido.",
      faq_q3: "Você aprendeu desenvolvimento web?",
      faq_a3: "Ainda estou aprendendo. Este site é parte da minha prática.",
      footer_faq: "FAQ",
      footer_privacy: "Privacidade",
      footer_help: "Central de ajuda",
      footer_jobs: "Empregos",
      all_rights: "Todos os direitos reservados.",
      arrow_left: "Rolar para a esquerda",
      arrow_right: "Rolar para a direita",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    zh: {
      signin: "登录",
      hero_title: "无限量电影、电视剧等",
      hero_sub: "起价 ₹149。随时取消。",
      hero_note: "准备好观看了吗？输入您的邮箱以创建或重新开始会员。",
      email_placeholder: "电子邮件地址",
      get_started: "开始",
      trending: "热门",
      feature_tv: "在电视上观看",
      feature_tv_desc: "在智能电视、PlayStation、Xbox 等观看。",
      feature_download: "下载节目",
      feature_download_desc: "保存以便离线观看。",
      feature_everywhere: "随处可看",
      feature_everywhere_desc: "在手机、平板、笔记本和电视上观看。",
      feature_kids: "为儿童创建个人资料",
      feature_kids_desc: "为孩子提供安全的空间。",
      faq_title: "常见问题",
      faq_q1: "什么是 Rahul Kori Part1？",
      faq_a1: "我叫 Rahul Kori，我创建这个网站只是为了练习编程。",
      faq_q2: "你是如何制作这个网站的？",
      faq_a2: "我在 ChatGPT 的帮助下完成了这个网站。没有它我做不到。",
      faq_q3: "你学过网页开发吗？",
      faq_a3: "我还在学习。这网站是我练习的一部分。",
      footer_faq: "常见问题",
      footer_privacy: "隐私",
      footer_help: "帮助中心",
      footer_jobs: "工作",
      all_rights: "版权所有。",
      arrow_left: "向左滚动",
      arrow_right: "向右滚动",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    ja: {
      signin: "ログイン",
      hero_title: "映画やドラマを無制限で楽しもう",
      hero_sub: "₹149 から。いつでもキャンセル可能。",
      hero_note: "視聴準備はできましたか？メールを入力してメンバーシップを開始または再開しましょう。",
      email_placeholder: "メールアドレス",
      get_started: "開始する",
      trending: "今人気",
      feature_tv: "テレビで楽しむ",
      feature_tv_desc: "スマートTV、PlayStation、Xboxなどで視聴。",
      feature_download: "番組をダウンロード",
      feature_download_desc: "オフラインで視聴可能。",
      feature_everywhere: "どこでも視聴",
      feature_everywhere_desc: "スマホ、タブレット、PC、TVでストリーミング。",
      feature_kids: "子供用プロフィールを作成",
      feature_kids_desc: "子供専用の安全なスペース。",
      faq_title: "よくある質問",
      faq_q1: "Rahul Kori Part1とは？",
      faq_a1: "私はRahul Koriです。このサイトは練習のために作りました。",
      faq_q2: "このサイトはどうやって作ったのですか？",
      faq_a2: "ChatGPTの助けを借りて作成しました。なければ完成できませんでした。",
      faq_q3: "Web開発を学びましたか？",
      faq_a3: "まだ学習中です。このサイトは練習の一環です。",
      footer_faq: "FAQ",
      footer_privacy: "プライバシー",
      footer_help: "ヘルプセンター",
      footer_jobs: "採用情報",
      all_rights: "全著作権所有。",
      arrow_left: "左にスクロール",
      arrow_right: "右にスクロール",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    ru: {
      signin: "Войти",
      hero_title: "Фильмы, сериалы и многое другое без ограничений",
      hero_sub: "От ₹149. Отменить можно в любое время.",
      hero_note: "Готовы смотреть? Введите email, чтобы создать или возобновить подписку.",
      email_placeholder: "Электронная почта",
      get_started: "Начать",
      trending: "В тренде",
      feature_tv: "Смотрите на ТВ",
      feature_tv_desc: "Смотрите на смарт-ТВ, PlayStation, Xbox и др.",
      feature_download: "Скачивайте шоу",
      feature_download_desc: "Сохраняйте для просмотра офлайн.",
      feature_everywhere: "Смотрите везде",
      feature_everywhere_desc: "Смотрите на телефоне, планшете, ноутбуке и ТВ.",
      feature_kids: "Создавайте профили для детей",
      feature_kids_desc: "Дайте детям безопасное пространство.",
      faq_title: "Часто задаваемые вопросы",
      faq_q1: "Что такое Rahul Kori Part1?",
      faq_a1: "Меня зовут Rahul Kori, я сделал этот сайт только для практики программирования.",
      faq_q2: "Как вы сделали этот сайт?",
      faq_a2: "Я сделал этот сайт с помощью ChatGPT. Без него я бы не справился.",
      faq_q3: "Вы изучили веб-разработку?",
      faq_a3: "Я все еще учусь. Этот сайт — часть моей практики.",
      footer_faq: "FAQ",
      footer_privacy: "Конфиденциальность",
      footer_help: "Центр помощи",
      footer_jobs: "Работа",
      all_rights: "Все права защищены.",
      arrow_left: "Прокрутить влево",
      arrow_right: "Прокрутить вправо",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    },
    ar: {
      signin: "تسجيل الدخول",
      hero_title: "أفلام ومسلسلات وأكثر بلا حدود",
      hero_sub: "ابتداءً من 149 روبية. الإلغاء في أي وقت.",
      hero_note: "جاهز للمشاهدة؟ أدخل بريدك الإلكتروني لإنشاء عضويتك أو إعادة تفعيلها.",
      email_placeholder: "عنوان البريد الإلكتروني",
      get_started: "ابدأ",
      trending: "الرائج الآن",
      feature_tv: "استمتع على التلفاز",
      feature_tv_desc: "شاهد على أجهزة التلفاز الذكية، بلاي ستيشن، إكس بوكس وأكثر.",
      feature_download: "قم بتنزيل عروضك",
      feature_download_desc: "احفظها للمشاهدة دون اتصال.",
      feature_everywhere: "شاهد في كل مكان",
      feature_everywhere_desc: "شاهد على الهاتف، الجهاز اللوحي، الحاسوب المحمول والتلفاز.",
      feature_kids: "إنشاء ملفات للأطفال",
      feature_kids_desc: "امنح الأطفال مساحة آمنة.",
      faq_title: "الأسئلة الشائعة",
      faq_q1: "ما هو Rahul Kori Part1؟",
      faq_a1: "اسمي Rahul Kori، أنشأت هذا الموقع فقط لممارسة البرمجة.",
      faq_q2: "كيف أنشأت هذا الموقع؟",
      faq_a2: "أنشأت هذا الموقع بمساعدة ChatGPT. من دونه، لم أكن لأتمكن من إنشائه.",
      faq_q3: "هل تعلمت تطوير الويب؟",
      faq_a3: "ما زلت أتعلم. هذا الموقع جزء من ممارستي.",
      footer_faq: "الأسئلة الشائعة",
      footer_privacy: "الخصوصية",
      footer_help: "مركز المساعدة",
      footer_jobs: "وظائف",
      all_rights: "جميع الحقوق محفوظة.",
      arrow_left: "التمرير لليسار",
      arrow_right: "التمرير لليمين",
      arrow_left_glyph: "‹",
      arrow_right_glyph: "›"
    }
  };

  /* Apply translations */
  const langSelect = document.getElementById("lang");
  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      const lang = e.target.value;
      const dict = translations[lang] || translations["en"];
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (dict[key]) el.textContent = dict[key];
      });
      document.documentElement.setAttribute("lang", lang);
      document.dir = lang === "ar" ? "rtl" : "ltr";
    });
  }
});
