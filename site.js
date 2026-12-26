// 添加完整的个人主页网址，留空则隐藏。
const profiles = {
  twitter: "",
  rednote: "",
  bilibili: "",
};

// 将照片放在 photos/，取消下面的注释并填写文件名与图注。
const photos = [
  // { file: "01.jpg", zh: "宜兴，竹海", en: "Bamboo forest, Yixing" },
  // { file: "02.jpg", zh: "上海，龙华寺", en: "Longhua Temple, Shanghai" },
];

for (const [id, url] of Object.entries(profiles)) {
  if (!url) continue;
  const link = document.getElementById(id + "-link");
  link.href = url;
  link.hidden = false;
}

const gallery = document.querySelector(".gallery");
for (const photo of photos) {
  const figure = document.createElement("figure");
  const img = new Image();
  img.alt = ""; // 图注已提供文字说明
  img.loading = "lazy";
  img.addEventListener("error", () => {
    figure.remove();
    if (!gallery.childElementCount) showPhotos(false);
  });
  img.src = "photos/" + photo.file;
  const caption = document.createElement("figcaption");
  caption.textContent = photo.zh;
  caption.dataset.en = photo.en || photo.zh;
  figure.append(img, caption);
  gallery.append(figure);
}

function showPhotos(visible) {
  document.querySelector("#photos").hidden = !visible;
  document.querySelector("#photos-link").hidden = !visible;
}
showPhotos(photos.length > 0);

const story = document.querySelector("dialog");
document.querySelector("#about").addEventListener("click", () => story.showModal());
story.addEventListener("click", event => {
  if (event.target !== story) return;
  const rect = story.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) story.close();
});

const languages = document.querySelectorAll("[data-lang]");
const translations = [];
for (const [attribute, property] of [["data-en", "textContent"], ["data-en-alt", "alt"], ["data-en-label", "ariaLabel"]]) {
  document.querySelectorAll("[" + attribute + "]").forEach(element => {
    translations.push({ element, property, zh: element[property], en: element.getAttribute(attribute) });
  });
}

function setLanguage(lang) {
  document.documentElement.lang = lang;
  for (const { element, property, zh, en } of translations) {
    element[property] = lang === "en" ? en : zh;
  }
  languages.forEach(button => button.setAttribute("aria-pressed", button.dataset.lang === lang));
}

languages.forEach(button => button.addEventListener("click", () => {
  const lang = button.dataset.lang;
  setLanguage(lang);
  try { localStorage.setItem("roambrook.lang", lang); } catch {}
}));
try {
  if (localStorage.getItem("roambrook.lang") === "en") setLanguage("en");
} catch {}
