const sparks = [
  "去拍下今天遇见的 7 种蓝色。",
  "用三句话写下此刻窗外正在发生什么。",
  "找一条没走过的小路，走十五分钟。",
  "向一个朋友请教他最近学会的新东西。",
  "把一个日常物品画下来，不追求画得像。",
  "关掉导航，在熟悉的地方随意转两个路口。",
  "记录今天听见的三个有趣句子。"
];

const sparkButton = document.querySelector("#spark-button");
const sparkResult = document.querySelector("#spark-result");
const doneButton = document.querySelector("#done-button");
const doneMessage = document.querySelector("#done-message");

sparkButton?.addEventListener("click", () => {
  const previous = sparkResult.textContent;
  let next = previous;
  while (next === previous) {
    next = sparks[Math.floor(Math.random() * sparks.length)];
  }
  sparkResult.textContent = `今日灵感：${next}`;
});

doneButton?.addEventListener("click", () => {
  doneButton.textContent = "已经接下挑战 ✓";
  doneButton.disabled = true;
  doneMessage.textContent = "不必完美，记得回来记录。";
});

const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();

const questions = [
  "如果今天没有任何待办，你会自然地走向哪里？",
  "你最近改变过的一个小看法是什么？",
  "有什么事情，你小时候比现在更擅长？",
  "如果可以向一年后的自己提一个问题，你会问什么？",
  "哪一种平常的声音，会让你觉得安心？",
  "你想认真了解、却一直没有开始的事是什么？",
  "最近有什么微小瞬间，让你觉得生活挺好？"
];

const questionTitle = document.querySelector("#question-title");
document.querySelector("#question-button")?.addEventListener("click", () => {
  let next = questionTitle.textContent;
  while (next === questionTitle.textContent) {
    next = questions[Math.floor(Math.random() * questions.length)];
  }
  questionTitle.textContent = next;
});

const checks = [...document.querySelectorAll("[data-check]")];
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");

function updateProgress() {
  const count = checks.filter((item) => item.checked).length;
  if (!progressLabel || !progressBar) return;
  progressLabel.textContent = `已经发现 ${count} / ${checks.length}`;
  progressBar.style.width = `${(count / checks.length) * 100}%`;
}

checks.forEach((item) => {
  item.checked = localStorage.getItem(`7lab-${item.dataset.check}`) === "true";
  item.addEventListener("change", () => {
    localStorage.setItem(`7lab-${item.dataset.check}`, item.checked);
    updateProgress();
  });
});
updateProgress();

document.querySelectorAll("[data-expand]").forEach((button) => {
  button.addEventListener("click", () => {
    const content = document.querySelector(`#${button.dataset.expand}`);
    const isOpen = content.classList.toggle("open");
    button.textContent = isOpen ? "收起这则手记 ↑" : "展开这则手记 →";
  });
});

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
menuButton?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.textContent = isOpen ? "关闭" : "菜单";
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    if (menuButton) menuButton.textContent = "菜单";
  });
});

const observedSections = [...document.querySelectorAll("[data-nav]")]
  .map((link) => document.querySelector(`#${link.dataset.nav}`))
  .filter(Boolean);

if (observedSections.length) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      link.classList.toggle("active", link.dataset.nav === visible.target.id);
    });
  }, { rootMargin: "-20% 0px -65%", threshold: [0, .25, .5] });
  observedSections.forEach((section) => observer.observe(section));
}
