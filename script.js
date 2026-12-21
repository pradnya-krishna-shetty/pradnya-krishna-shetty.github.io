document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. ScrollSpy: highlight active navigation link while scrolling
  const navLinks = document.querySelectorAll(".navlinks a");
  const sections = document.querySelectorAll("main section[id]");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((section) => spyObserver.observe(section));

  // 3. Subtle scroll-reveal animations
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  // 4. One-click email copy with feedback
  const copyButtons = document.querySelectorAll(".copy-email-btn");
  const copyEmail = async (email, btn) => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    if (btn) {
      const original = btn.textContent;
      btn.textContent = "Copied!";
      btn.classList.add("copied");
      setTimeout(() => {
        btn.textContent = original;
        btn.classList.remove("copied");
      }, 1800);
    }
  };

  copyButtons.forEach((btn) => {
    btn.addEventListener("click", () => copyEmail(btn.dataset.email, btn));
  });

  // 5. Interactive terminal tabs (Java / JS / JSON)
  const snippets = {
    java: `<span class="code-muted">public record</span> Engineer(
  String name,
  String focus,
  List&lt;String&gt; stack,
  String mindset
) {}

<span class="code-muted">var</span> pradnya = <span class="code-muted">new</span> Engineer(
  <span class="code-green">"Pradnya Shetty"</span>,
  <span class="code-green">"Backend engineering"</span>,
  List.of(<span class="code-green">"Java"</span>, <span class="code-green">"Spring Boot"</span>, <span class="code-green">"Kafka"</span>, <span class="code-green">"GCP"</span>),
  <span class="code-green">"Own it. Improve it."</span>
);`,
    js: `<span class="code-muted">const</span> engineer = {
  name: <span class="code-green">"Pradnya Shetty"</span>,
  focus: <span class="code-green">"Backend engineering"</span>,
  stack: [
    <span class="code-green">"Java"</span>, <span class="code-green">"Spring Boot"</span>,
    <span class="code-green">"Microservices"</span>, <span class="code-green">"Kafka"</span>,
    <span class="code-green">"GCP"</span>
  ],
  mindset: <span class="code-green">"Own it. Improve it."</span>
};`,
    json: `{
  <span class="code-muted">"name"</span>: <span class="code-green">"Pradnya Shetty"</span>,
  <span class="code-muted">"role"</span>: <span class="code-green">"Java Backend Engineer"</span>,
  <span class="code-muted">"location"</span>: <span class="code-green">"Bengaluru, India"</span>,
  <span class="code-muted">"stack"</span>: [
    <span class="code-green">"Java"</span>, <span class="code-green">"Spring Boot"</span>,
    <span class="code-green">"Microservices"</span>, <span class="code-green">"Kafka"</span>, <span class="code-green">"GCP"</span>
  ],
  <span class="code-muted">"mindset"</span>: <span class="code-green">"Own it. Improve it."</span>
}`
  };

  const terminalCode = document.getElementById("terminal-code");
  const termTabs = document.querySelectorAll(".term-tab");

  const renderTerminal = (lang) => {
    if (!terminalCode) return;
    terminalCode.innerHTML = snippets[lang] || snippets.java;
    termTabs.forEach((tab) => {
      const isActive = tab.dataset.lang === lang;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });
  };

  termTabs.forEach((tab) => {
    tab.addEventListener("click", () => renderTerminal(tab.dataset.lang));
  });
  renderTerminal("java");

  // 6. Light / dark theme toggle (saved in localStorage)
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const root = document.documentElement;

  const applyTheme = (theme) => {
    if (theme === "light") {
      root.setAttribute("data-theme", "light");
      themeIcon.textContent = "☾";
    } else {
      root.removeAttribute("data-theme");
      themeIcon.textContent = "☀";
    }
    localStorage.setItem("theme", theme);
  };

  const savedTheme = localStorage.getItem("theme");
  applyTheme(savedTheme === "light" ? "light" : "dark");

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
  });

  // 7. Expandable project deep-dive modals
  const projectData = {
    audit: {
      label: "Platform modernization",
      title: "Unified audit microservice",
      summary: "Consolidated four legacy audit applications into one streamlined microservice to improve reliability, scalability, and cost efficiency.",
      points: [
        "Unified fragmented audit flows into a single maintainable Spring Boot service.",
        "Reduced infrastructure footprint and simplified ongoing support and deployments.",
        "Recognized with a Spot Award for high-impact modernization delivery."
      ],
      stack: ["Java", "Spring Boot", "Microservices", "REST APIs", "GCP", "Jenkins", "Spinnaker"]
    },
    shopping: {
      label: "Customer experience",
      title: "Shopping List & Event/Workshop",
      summary: "Led end-to-end backend delivery of key customer-facing retail applications from initial concept through production release.",
      points: [
        "Designed scalable REST APIs supporting customer lists and in-store event bookings.",
        "Collaborated across product and engineering teams to ship reliable releases.",
        "Contributed to a 25% reduction in production bug-related tickets via cleaner, testable code."
      ],
      stack: ["Java", "Spring Boot", "REST APIs", "Couchbase", "MongoDB", "Swagger", "JUnit"]
    },
    kafka: {
      label: "Data & event streaming",
      title: "Kafka data integrity",
      summary: "Strengthened event-driven reliability by introducing schema governance and cleaning up millions of historical records.",
      points: [
        "Implemented Kafka Schema Registry on existing production topics.",
        "Executed large-scale data cleanup covering millions of records with minimal disruption.",
        "Improved contract compatibility between upstream producers and downstream consumers."
      ],
      stack: ["Java", "Spring Boot", "Kafka", "Schema Registry", "Microservices", "GCP"]
    },
    observability: {
      label: "Observability",
      title: "Production dashboards",
      summary: "Built Grafana dashboards and resolved static/security analysis findings to raise production visibility and code health.",
      points: [
        "Monitored key application health, latency, and error metrics in real time.",
        "Proactively addressed Snyk and SonarQube findings before releases.",
        "Supported faster root-cause analysis during production incidents."
      ],
      stack: ["Grafana", "SonarQube", "Snyk", "JMeter", "GCP"]
    }
  };

  const projectModal = document.getElementById("project-modal");
  const modalClose = document.getElementById("modal-close");
  const modalLabel = document.getElementById("modal-label");
  const modalTitle = document.getElementById("modal-title");
  const modalSummary = document.getElementById("modal-summary");
  const modalPoints = document.getElementById("modal-points");
  const modalTags = document.getElementById("modal-tags");

  const openProjectModal = (key) => {
    const data = projectData[key];
    if (!data || !projectModal) return;
    modalLabel.textContent = data.label;
    modalTitle.textContent = data.title;
    modalSummary.textContent = data.summary;
    modalPoints.innerHTML = data.points.map((p) => `<li>${p}</li>`).join("");
    modalTags.innerHTML = data.stack.map((t) => `<span class="tag">${t}</span>`).join("");
    projectModal.showModal();
  };

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openProjectModal(card.dataset.project));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card.dataset.project);
      }
    });
  });

  modalClose?.addEventListener("click", () => projectModal.close());
  projectModal?.addEventListener("click", (e) => {
    if (e.target === projectModal) projectModal.close();
  });

  // 8. Mobile hamburger menu
  const menuToggle = document.getElementById("menu-toggle");
  const navlinksContainer = document.getElementById("navlinks");

  menuToggle?.addEventListener("click", () => {
    const isOpen = navlinksContainer.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navlinksContainer.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
      if (menuToggle) menuToggle.textContent = "☰";
    });
  });

  // 9. Command palette (Ctrl/Cmd + K)
  const cmdModal = document.getElementById("cmd-modal");
  const cmdOpenBtn = document.getElementById("cmd-open");
  const cmdInput = document.getElementById("cmd-input");
  const cmdList = document.getElementById("cmd-list");

  const commands = [
    { label: "Jump to About", hint: "Section", action: () => (location.hash = "#about") },
    { label: "Jump to Skills", hint: "Section", action: () => (location.hash = "#skills") },
    { label: "Jump to Experience", hint: "Section", action: () => (location.hash = "#experience") },
    { label: "Jump to Highlights", hint: "Section", action: () => (location.hash = "#work") },
    { label: "Jump to Education", hint: "Section", action: () => (location.hash = "#education") },
    { label: "Jump to Contact", hint: "Section", action: () => (location.hash = "#contact") },
    { label: "Copy email address", hint: "Action", action: () => copyEmail("pradnyashetty96@gmail.com") },
    { label: "Toggle light / dark theme", hint: "Theme", action: () => themeToggle?.click() },
    { label: "Open LinkedIn profile", hint: "External", action: () => window.open("https://www.linkedin.com/in/pradnya-shetty/", "_blank", "noopener") }
  ];

  let filteredCmds = [...commands];
  let selectedIdx = 0;

  const renderCmdList = () => {
    cmdList.innerHTML = filteredCmds
      .map(
        (cmd, i) =>
          `<li role="option" class="${i === selectedIdx ? "selected" : ""}" data-idx="${i}">
            <span>${cmd.label}</span>
            <span class="code-muted">${cmd.hint}</span>
          </li>`
      )
      .join("");
  };

  const openCmdPalette = () => {
    cmdInput.value = "";
    filteredCmds = [...commands];
    selectedIdx = 0;
    renderCmdList();
    cmdModal.showModal();
    cmdInput.focus();
  };

  const runSelectedCmd = () => {
    const cmd = filteredCmds[selectedIdx];
    if (cmd) {
      cmdModal.close();
      cmd.action();
    }
  };

  cmdOpenBtn?.addEventListener("click", openCmdPalette);
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdModal.open) {
        cmdModal.close();
      } else {
        openCmdPalette();
      }
    }
  });

  cmdInput?.addEventListener("input", () => {
    const q = cmdInput.value.toLowerCase().trim();
    filteredCmds = commands.filter((c) => c.label.toLowerCase().includes(q));
    selectedIdx = 0;
    renderCmdList();
  });

  cmdInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % Math.max(filteredCmds.length, 1);
      renderCmdList();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + Math.max(filteredCmds.length, 1)) % Math.max(filteredCmds.length, 1);
      renderCmdList();
    } else if (e.key === "Enter") {
      e.preventDefault();
      runSelectedCmd();
    }
  });

  cmdList?.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
    selectedIdx = Number(li.dataset.idx);
    runSelectedCmd();
  });

  cmdModal?.addEventListener("click", (e) => {
    if (e.target === cmdModal) cmdModal.close();
  });
});
