// ================= بيانات التاسكات =================
const tasksData = [
  {
    id: 1,
    title: "كيف تنشئ وتربط ملف CSS خارجي؟",
    desc: "ما هي الخطوات الصحيحة لإنشاء ملف CSS داخل مجلد واستدعائه في HTML؟",
    code: '<link rel="stylesheet" href="CSS/master.css">',
  },
  {
    id: 2,
    title: "ما هو الـ Syntax الأساسي للـ CSS؟",
    desc: "اكتب الكود لتغيير لون جميع الفقرات p إلى الأحمر.",
    code: "p { color: red; }",
  },
  {
    id: 3,
    title: "استدعاء Class Selector",
    desc: "كيف نحدد عنصر في CSS باستخدام الـ Class؟ (مثال: كلاس اسمه box).",
    code: ".box { ... }",
  },
  {
    id: 4,
    title: "أولوية التنفيذ (Specificity)",
    desc: "لو عندي Inline Style وملف External، مين يكسب؟",
    code: "الـ Inline Style هو الأقوى دائماً.",
  },
  {
    id: 5,
    title: "قاعدة الترتيب (Cascading)",
    desc: "لو كتبت خاصية color مرتين لنفس العنصر، أي لون سيظهر؟",
    code: "الخاصية الأخيرة في الملف هي التي تُطبق.",
  },
  {
    id: 6,
    title: "تسمية الكلاسات (Naming)",
    desc: "هل ينفع أسمي كلاس بـ .2section؟ ولماذا؟",
    code: "لا، أسماء الكلاسات لا يجب أن تبدأ برقم.",
  },
  {
    id: 7,
    title: "أفضل طريقة للتسمية",
    desc: "ما هي الطريقة الأكثر احترافية للفصل بين الكلمات في اسم الكلاس؟",
    code: "Kebab-case (مثال: main-header)",
  },
  {
    id: 8,
    title: "كود الألوان (Hex)",
    desc: "كيف نكتب اللون الأبيض والأسود بنظام الـ Hex؟",
    code: "#ffffff (أبيض) | #000000 (أسود)",
  },
  {
    id: 9,
    title: "إضافة صورة خلفية",
    desc: "اكتب خاصية إضافة صورة مسارها img/bg.png كخلفية.",
    code: "background-image: url('img/bg.png');",
  },
  {
    id: 10,
    title: "مشكلة تكرار الخلفية",
    desc: "الصورة بتتكرر بشكل مزعج، إزاي أوقف التكرار؟",
    code: "background-repeat: no-repeat;",
  },
  {
    id: 11,
    title: "تثبيت الخلفية أثناء السكرول",
    desc: "إزاي أخلي الخلفية ثابتة وماتتحركش مع الصفحة؟",
    code: "background-attachment: fixed;",
  },
  {
    id: 12,
    title: "ملء الخلفية (Cover)",
    desc: "أفضل قيمة لـ background-size عشان تغطي العنصر بالكامل؟",
    code: "background-size: cover;",
  },
  {
    id: 13,
    title: "اختصار الـ Padding",
    desc: "لو كتبت padding: 10px 20px; .. الـ 10 دي بتاعة إيه؟",
    code: "10px للأعلى والأسفل، 20px لليمين واليسار.",
  },
  {
    id: 14,
    title: "الفرق بين Padding و Margin",
    desc: "ببساطة، إيه الفرق الجوهري بينهم؟",
    code: "Padding مسافة داخلية، Margin مسافة خارجية.",
  },
  {
    id: 15,
    title: "القيم السالبة",
    desc: "مين فيهم بيقبل قيم سالبة (Negative Values)؟",
    code: "الـ Margin فقط يقبل قيم سالبة.",
  },
  {
    id: 16,
    title: "توسيط العنصر (Centering)",
    desc: "إزاي أوسط Div في نص الشاشة باستخدام الـ Margin؟",
    code: "margin: 0 auto; (مع وجود width محدد)",
  },
  {
    id: 17,
    title: "اتجاهات البادينج",
    desc: "padding: 10px 20px 30px 40px; .. ماشية إزاي؟",
    code: "عقارب الساعة: فوق، يمين، تحت، شمال.",
  },
  {
    id: 18,
    title: "نظام الألوان RGBA",
    desc: "حرف الـ A في RGBA بيعمل إيه؟",
    code: "Alpha: بيتحكم في الشفافية (Opacity).",
  },
];

// ================= إعدادات التليجرام =================
// ⚠️ هام جداً: استبدل البيانات التالية ببيانات البوت الخاص بك
const BOT_TOKEN = "8286520958:AAGWvKfk2PRE4xsKH8PVgpsPJd3WqWXWXcE";
const CHAT_ID = "5495382960";

// ================= المنطق البرمجي =================
const tasksContainer = document.getElementById("tasks-container");
const progressText = document.getElementById("progress-text");
const progressBar = document.getElementById("progress-bar");
let completedCount = 0;

function renderTasks() {
  tasksContainer.innerHTML = "";
  tasksData.forEach((task) => {
    const taskCard = document.createElement("div");
    taskCard.classList.add("task-card");
    taskCard.id = `task-${task.id}`;

    taskCard.innerHTML = `
            <div class="task-header">
                <span class="task-number">تحدي #${task.id}</span>
                <i class="fas fa-question-circle" style="color:var(--text-secondary)"></i>
            </div>
            <h3 class="task-title">${task.title}</h3>
            <div class="task-question">
                <p>${task.desc}</p>
            </div>
            
            <div class="solution-area">
                <button class="reveal-btn" onclick="revealAnswer(${task.id})">
                    👁️ إظهار الحل
                </button>
                <div class="code-snippet" id="code-${task.id}">
                    ${task.code}
                </div>
                <button class="mark-done-btn" id="btn-${task.id}" onclick="markCompleted(this)">
                    تم الاستيعاب ✅
                </button>
            </div>
        `;
    tasksContainer.appendChild(taskCard);
  });
}

// كشف الحل
function revealAnswer(id) {
  const codeBox = document.getElementById(`code-${id}`);
  const doneBtn = document.getElementById(`btn-${id}`);
  const revealBtn = document.querySelector(`#task-${id} .reveal-btn`);

  // إظهار الكود وزر الإتمام
  codeBox.style.display = "block";
  doneBtn.style.display = "block";

  // إخفاء زر "إظهار الحل" عشان الزحمة
  revealBtn.style.display = "none";
}

// تحديد التاسك كمنجز
function markCompleted(btn) {
  const card = btn.closest(".task-card");

  if (!card.classList.contains("completed")) {
    card.classList.add("completed");
    btn.innerHTML = "ممتاز! 👌";
    btn.style.background = "var(--primary-color)";
    btn.style.color = "#000";
    completedCount++;
  }
  updateProgress();
}

function updateProgress() {
  progressText.innerText = completedCount;
  const percentage = (completedCount / tasksData.length) * 100;
  progressBar.style.width = percentage + "%";
}

// ================= إرسال الرسالة لتليجرام =================
function sendMessage(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;
  const statusText = document.getElementById("feedback-status");
  const btn = document.querySelector("#telegramForm button");

  if (!name || !message) return;

  btn.innerHTML = 'جاري الإرسال... <i class="fas fa-spinner fa-spin"></i>';

  // تجهيز نص الرسالة
  const text = `📬 *رسالة جديدة من الموقع noon-css-course2*\n\n👤 *الاسم:* ${name}\n💬 *الرسالة:* ${message}`;

  // رابط API تليجرام
  const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(
    text
  )}&parse_mode=Markdown`;

  fetch(url)
    .then((response) => {
      if (response.ok) {
        statusText.innerText = "تم الإرسال بنجاح! شكراً لمشاركتك 🚀";
        statusText.style.color = "#00ffa3";
        document.getElementById("telegramForm").reset();
        btn.innerHTML = 'إرسال للبوت <i class="fas fa-paper-plane"></i>';
      } else {
        statusText.innerText = "حدث خطأ في الإرسال، تأكد من إعدادات البوت.";
        statusText.style.color = "red";
        btn.innerHTML = "حاول مرة أخرى";
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      statusText.innerText = "فشل الاتصال بالخادم.";
      statusText.style.color = "red";
      btn.innerHTML = "حاول مرة أخرى";
    });
}

window.onload = renderTasks;
