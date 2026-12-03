function showKeywordGroup(group = "pumps") {
  document.querySelectorAll(".keyword-group").forEach((panel) => {
    panel.hidden = panel.dataset.group !== group;
  });
}

const activeTab = document.querySelector(".tab.active");
showKeywordGroup(activeTab ? activeTab.dataset.tab : "pumps");

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");
    showKeywordGroup(tab.dataset.tab);
  });
});

function rfqValue(form, name) {
  const field = form.elements.namedItem(name);
  if (!field || !("value" in field)) return "";
  return String(field.value).trim();
}

function rfqMessage(form) {
  const lines = [
    "Запрос КП",
    "Модель: " + rfqValue(form, "Модель"),
    "Количество: " + rfqValue(form, "Количество"),
    "Порт или город назначения: " + rfqValue(form, "Порт или город назначения"),
  ];
  const category = rfqValue(form, "Категория");
  const note = rfqValue(form, "Примечание");
  if (category) lines.push("Категория: " + category);
  if (note) lines.push("Примечание: " + note);
  lines.push("");
  lines.push("Summer, summer@yucore.ltd, +86 150 1848 5957");
  lines.push("https://yucore.ru/");
  return lines.join("\n");
}

function rfqMailto(form) {
  const model = rfqValue(form, "Модель") || "модель не указана";
  const subject = "Запрос КП: " + model;
  return "mailto:summer@yucore.ltd?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(rfqMessage(form));
}

function rfqWhatsApp(form) {
  return "https://wa.me/8615018485957?text=" + encodeURIComponent(rfqMessage(form));
}

document.querySelectorAll(".rfq-form").forEach((form) => {
  const wa = form.querySelector(".rfq-whatsapp");
  const status = form.querySelector(".rfq-status");
  const sync = () => {
    if (wa) wa.href = rfqWhatsApp(form);
  };
  form.addEventListener("input", sync);
  if (wa) {
    wa.addEventListener("click", sync);
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    sync();
    window.location.href = rfqMailto(form);
    if (status) {
      status.hidden = false;
      status.textContent = "Открыто письмо для Summer. Если почтовая программа не запустилась, отправьте тот же текст на summer@yucore.ltd или в WhatsApp +86 150 1848 5957.";
    }
  });
  sync();
});
