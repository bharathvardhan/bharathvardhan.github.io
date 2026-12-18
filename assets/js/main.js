(function () {
  document.documentElement.dataset.siteJs = "ready";
  const tabs = Array.from(document.querySelectorAll("[data-tab]"));
  const panels = Array.from(document.querySelectorAll("[data-panel]"));
  const valid = new Set(panels.map((panel) => panel.dataset.panel));
  const sidebar = document.querySelector(".sidebar");
  const sidebarToggle = document.querySelector(".sidebar-toggle");
  const dialog = document.querySelector("#project-dialog");
  const dialogBody = document.querySelector("#dialog-body");

  function currentId() {
    const id = location.hash.replace("#", "");
    return valid.has(id) ? id : "about";
  }

  function show(id, updateHistory) {
    const next = valid.has(id) ? id : "about";
    tabs.forEach((tab) => {
      const on = tab.dataset.tab === next;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel) => {
      const on = panel.dataset.panel === next;
      panel.classList.toggle("active", on);
      panel.hidden = !on;
    });
    if (updateHistory && location.hash !== "#" + next) {
      history.pushState(null, "", "#" + next);
    }
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => show(tab.dataset.tab, true));
  });

  const tablist = document.querySelector("[role='tablist']");
  if (tablist) {
    tablist.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      const index = tabs.indexOf(document.activeElement);
      if (index < 0) return;
      event.preventDefault();
      const next =
        event.key === "ArrowRight"
          ? (index + 1) % tabs.length
          : (index - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      show(tabs[next].dataset.tab, true);
    });
  }

  window.addEventListener("popstate", () => show(currentId(), false));
  show(currentId(), false);

  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener("click", () => {
      const open = sidebar.classList.toggle("open");
      sidebarToggle.setAttribute("aria-expanded", open ? "true" : "false");
      sidebarToggle.querySelector(".toggle-label").textContent = open
        ? "Hide contacts"
        : "Show contacts";
    });
  }

  document.querySelectorAll(".filter").forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.filter;
      document.querySelectorAll(".filter").forEach((item) => {
        const on = item === button;
        item.classList.toggle("active", on);
        item.setAttribute("aria-pressed", on ? "true" : "false");
      });
      document.querySelectorAll(".project").forEach((project) => {
        const cats = (project.dataset.cat || "").split(/\s+/).filter(Boolean);
        project.hidden = category !== "all" && !cats.includes(category);
      });
    });
  });

  document.querySelectorAll(".project-open").forEach((button) => {
    button.addEventListener("click", () => {
      const more = button.parentElement.querySelector(".project-more");
      if (!dialog || !dialogBody || !more) return;
      dialogBody.innerHTML = more.innerHTML;
      dialog.showModal();
    });
  });

  if (dialog) {
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    const closeButton = dialog.querySelector(".dialog-close");
    if (closeButton) closeButton.addEventListener("click", () => dialog.close());
  }

  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const message = form.message.value.trim();
      const note = form.querySelector(".form-note");
      if (!name || !email || !message) {
        if (note) note.textContent = "Add your name, email, and a message.";
        return;
      }
      const subject = encodeURIComponent("Portfolio inquiry from " + name);
      const body = encodeURIComponent(message + "\n\n— " + name + "\n" + email);
      window.location.href =
        "mailto:ravulabharathvardhanreddy@gmail.com?subject=" + subject + "&body=" + body;
      if (note) {
        note.textContent =
          "Your email app should open with this message. If it does not, write directly to ravulabharathvardhanreddy@gmail.com.";
      }
    });
  }
})();
