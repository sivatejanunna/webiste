// @ts-nocheck
// Ported verbatim from the original static site.
import { submitContact } from "./contact.functions";
import { getPortfolioPageTitle } from "./portfolio-pages";

/* Shared footer component. Add <div id="site-footer"></div> and include this file on each page. */
const footerHTML = `
<footer class="common-footer">
  <div class="footer-container">
    <div class="footer-column footer-profile">
      <h3>Nunna Sivateja</h3>
      <p>Full-Stack Developer and Applied AI Engineer based in Hyderabad, India. Building useful software and AI-powered applications.</p>
      <div class="footer-socials" aria-label="Social media links">
        <a href="https://www.instagram.com/shivaanunna/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
        <a href="https://www.linkedin.com/in/siva-teja-nunna-8a0b961a2" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">in</a>
        <a href="https://substack.com/@sivateja3" target="_blank" rel="noopener noreferrer" aria-label="Substack">S</a>
        <a href="https://www.quora.com/profile/Sivateja-Nunna" target="_blank" rel="noopener noreferrer" aria-label="Quora">Q</a>
        <a href="https://www.reddit.com/user/sivatejanunna/" target="_blank" rel="noopener noreferrer" aria-label="Reddit">r/</a>
      </div>
    </div>
    <div class="footer-column"><h4>EXPLORE</h4><a href="/about">Home</a><a href="/about">About</a><a href="/experience">Experience</a><a href="/projects">Projects</a><a href="/skills">Skills</a><a href="/contact">Contact</a></div>
    <div class="footer-column"><h4>WORK</h4><a href="https://github.com/Sivanunna/Projects" target="_blank" rel="noopener noreferrer">GitHub Projects ↗</a><a href="/projects">AI &amp; RAG Projects</a><a href="/experience">Experience</a><a href="/skills">Technical Skills</a></div>
    <div class="footer-column footer-newsletter"><h4>NEWSLETTER</h4><h3>Field notes, not newsletters.</h3><p>Thoughts on AI, software engineering and building things.</p><a class="footer-subscribe" href="https://substack.com/@sivateja3" target="_blank" rel="noopener noreferrer">Read my Substack ↗</a></div>
  </div>
  <div class="footer-bottom"><span>© ${new Date().getFullYear()} Nunna Sivateja · Hyderabad, India</span><div><a href="/about">Back to top ↑</a><a href="mailto:sivatejanunna@gmail.com">Contact</a></div></div>
</footer>`;

/* ==========================================================================
   Career Canvas Portfolio Data & Interactions — Nunna Sivateja
   ========================================================================== */

const GITHUB_NOTEBOOKS = [
  {
    index: "01",
    category: "classification",
    categoryLabel: "CLASSIFICATION · BOOSTING",
    filename: "boosting.ipynb",
    title: "Customer Churn Benchmarking & AdaBoost",
    description:
      "Benchmarked Logistic Regression (85.88%), Decision Tree (90.82%), AdaBoost (89.06%), and Random Forest (96.00%) on churn_data.csv using SMOTE and F1-tuned GridSearchCV.",
    tags: ["Scikit-learn", "AdaBoost", "SMOTE", "GridSearchCV"],
    url: "https://github.com/Sivanunna/Projects/blob/main/boosting.ipynb"
  },
  {
    index: "02",
    category: "classification",
    categoryLabel: "CLASSIFICATION · ENSEMBLE",
    filename: "Random_forest.ipynb",
    title: "Telco Customer Churn (Random Forest & Bagging)",
    description:
      "Compared Decision Tree, Bagging (OOB), and Random Forest on Telco churn data; tuned hyperparameters via GridSearchCV & RandomizedSearchCV (best: entropy, depth=5, 25 trees).",
    tags: ["RandomForest", "Bagging", "OOB Score", "RandomizedSearchCV"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Random_forest.ipynb"
  },
  {
    index: "03",
    category: "classification",
    categoryLabel: "CLASSIFICATION · KNN",
    filename: "KNN.ipynb",
    title: "Adult Income Classification (K-Nearest Neighbors)",
    description:
      "Predicted income brackets on adult.csv with StandardScaler, SMOTETomek class balancing, K-value train/test accuracy tuning, and Logistic Regression comparison.",
    tags: ["KNN", "SMOTETomek", "StandardScaler", "Scikit-learn"],
    url: "https://github.com/Sivanunna/Projects/blob/main/KNN.ipynb"
  },
  {
    index: "04",
    category: "classification",
    categoryLabel: "CLASSIFICATION · TREE",
    filename: "Decsion_tree.ipynb",
    title: "Multi-Class Drug Prescription Classification",
    description:
      "Trained a DecisionTreeClassifier on drug200.csv with 80/20 splitting, confusion matrix evaluation, and full tree structure visualization via Graphviz & pydot.",
    tags: ["DecisionTree", "Graphviz", "pydot", "Classification"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Decsion_tree.ipynb"
  },
  {
    index: "05",
    category: "classification",
    categoryLabel: "CLASSIFICATION · GLM",
    filename: "gradution_factors_logistic_regression.ipynb",
    title: "Graduate Admissions Classification (Logistic GLM)",
    description:
      "Binary admission prediction using statsmodels Binomial GLM and LogisticRegression—including VIF pruning, probability cutoff tuning, ROC/AUC, and precision-recall curves.",
    tags: ["LogisticRegression", "Statsmodels GLM", "ROC/AUC"],
    url: "https://github.com/Sivanunna/Projects/blob/main/gradution_factors_logistic_regression.ipynb"
  },
  {
    index: "06",
    category: "regression",
    categoryLabel: "REGRESSION · OLS",
    filename: "graduation_factors_Linear_Regression.ipynb",
    title: "Graduate Admissions Prediction (OLS Regression)",
    description:
      "Built an iterative statsmodels OLS pipeline on Admission_Predict.csv with MinMaxScaler and VIF multicollinearity elimination, reaching test RMSE ≈ 0.111 and R² ≈ 0.807.",
    tags: ["Statsmodels OLS", "VIF", "MinMaxScaler", "Regression"],
    url: "https://github.com/Sivanunna/Projects/blob/main/graduation_factors_Linear_Regression.ipynb"
  },
  {
    index: "07",
    category: "regression",
    categoryLabel: "REGRESSION · FORECASTING",
    filename: "linear_regression.ipynb",
    title: "Bike Sharing Demand Forecasting",
    description:
      "Modeled daily bike rental demand (day.csv) across weather, seasonality, and calendar features using 70/30 splitting, MinMaxScaler, OLS p-value pruning, and VIF checks.",
    tags: ["Multiple Regression", "Statsmodels", "Seaborn"],
    url: "https://github.com/Sivanunna/Projects/blob/main/linear_regression.ipynb"
  },
  {
    index: "08",
    category: "clustering",
    categoryLabel: "UNSUPERVISED · CLUSTERING",
    filename: "Kmeans_clustering.ipynb",
    title: "Country Socio-Economic Clustering",
    description:
      "Segmented countries in Country-data.csv using K-Means and Hierarchical clustering (linkage, dendrogram, cut_tree), validated via Hopkins statistic, Elbow SSD, and Silhouette scores.",
    tags: ["K-Means", "Hierarchical", "Hopkins Stat", "SciPy"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Kmeans_clustering.ipynb"
  },
  {
    index: "09",
    category: "clustering",
    categoryLabel: "UNSUPERVISED · CLUSTERING",
    filename: "Kmeans_&_hireachial.ipynb",
    title: "City Lifestyle & Sustainability Clustering",
    description:
      "Clustered global cities across income, rent, population density, air quality, and happiness index using StandardScaler, Elbow SSD, Silhouette score, K-Means (k=4), and linkage trees.",
    tags: ["K-Means", "Dendrogram", "Silhouette", "StandardScaler"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Kmeans_%26_hireachial.ipynb"
  },
  {
    index: "10",
    category: "eda",
    categoryLabel: "EDA · CREDIT RISK",
    filename: "Untitled5.ipynb",
    title: "Loan Application Default Risk Analysis",
    description:
      "Cleaned >40%-null columns in application_data.csv, engineered CREDIT_INCOME_RATIO, analyzed IQR outliers, and mapped borrower default drivers across income, occupation, and contract types.",
    tags: ["Pandas", "Feature Engineering", "Seaborn", "Risk EDA"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Untitled5.ipynb"
  },
  {
    index: "11",
    category: "eda",
    categoryLabel: "EDA · MEDIA ANALYTICS",
    filename: "Assignment1.ipynb",
    title: "IMDb Top 100 Movies & Demographic Heatmaps",
    description:
      "Analyzed IMDb movies (2010–2016) on profit vs. budget, MetaCritic vs. IMDb ratings, top actor trios by Facebook likes, R-rated trends, and age/gender voting heatmaps.",
    tags: ["Pandas", "Matplotlib", "Seaborn", "Heatmaps"],
    url: "https://github.com/Sivanunna/Projects/blob/main/Assignment1.ipynb"
  }
];

const PROJECT_DETAILS = {
  "rag-platform": {
    category: "APPLIED AI · RESEARCH",
    title: "AI-Powered Research & RAG Platform",
    summary:
      "An end-to-end research intelligence platform that automates academic paper discovery, deduplicates document ingestion, and delivers grounded, source-cited answers and structured summaries.",
    bullets: [
      "Orchestrated a CrewAI multi-agent search pipeline across ArXiv, Semantic Scholar, and OpenAlex with automated PDF downloads.",
      "Built a PDF ingestion service that chunks text, computes SHA-256 content hashes to prevent duplicate indexing, and stores OpenAI embeddings in ChromaDB.",
      "Implemented a RAG retrieval engine using GPT-4o-mini for grounded question answering with explicit source citations.",
      "Added structured academic summarization for user-uploaded PDFs alongside a React 19 + TypeScript (Vite) interface featuring dark mode and research history."
    ],
    stack: ["CrewAI", "ChromaDB", "OpenAI Embeddings", "GPT-4o-mini", "React 19", "TypeScript", "Vite"]
  },
  "pdf-rag": {
    category: "DOCUMENT INTELLIGENCE · LANGCHAIN",
    title: "RAG-Based PDF Data & Image Extraction",
    summary:
      "A multi-document Retrieval-Augmented Generation pipeline built to extract structured text, tables, and embedded visual assets across multiple PDFs simultaneously.",
    bullets: [
      "Integrated pdfplumber and PyMuPDF to parse complex multi-column layouts, tables, and embedded images from large PDF collections.",
      "Connected extracted document chunks into a LangChain + vector database pipeline for high-precision semantic search.",
      "Designed for reliable retrieval across dense technical and operational document sets."
    ],
    stack: ["Python", "LangChain", "Vector DB", "pdfplumber", "PyMuPDF"]
  }
};

let initialized = false;
export function initPortfolio() {
  if (initialized) return;
  initialized = true;
  const footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = footerHTML;
  initMobileNav();
  initPageNavigation();
  renderNotebooks("all");
  initNotebookFilters();
  initProjectModal();
  initCopyPills();
  initNotebookSearch();
  initScrollChrome();
  initReveal();
  initSpotlight();
  initContactForm();
}

let currentFilter = "all";
let currentQuery = "";

function initMobileNav() {
  const toggleBtn = document.getElementById("mobileMenuOpen");
  const panel = document.getElementById("mobileNavDrawer");
  const openIcon = document.getElementById("menuIconOpen");
  const closeIcon = document.getElementById("menuIconClose");
  const links = panel.querySelectorAll("a");

  const setOpen = (isOpen) => {
    panel.hidden = !isOpen;
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    openIcon.hidden = isOpen;
    closeIcon.hidden = !isOpen;
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen);
  });

  links.forEach((link) => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      setOpen(false);
    }
  });
}

function initPageNavigation() {
  const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id]"));
  if (!sections.length) return;

  const defaultSection = sections.find((section) => section.id === "about") || sections[0];

  if (window.location.hash) {
    const hashTarget = document.getElementById(window.location.hash.slice(1));
    const hashSection = hashTarget?.closest<HTMLElement>("main > section[id]");
    if (hashSection) {
      const section = hashSection.id === "top" ? defaultSection : hashSection;
      const nestedHash = hashSection.id !== "top" && hashTarget !== hashSection
        ? `#${hashTarget.id}`
        : "";
      const canonicalUrl = `/${section.id}${nestedHash}`;
      if (`${window.location.pathname}${window.location.hash}` !== canonicalUrl) {
        window.history.replaceState(null, "", canonicalUrl);
      }
    }
  }

  const navLinks = Array.from(document.querySelectorAll(".portfolio-nav-link, .mobile-nav-item"));
  const getCurrentSection = () => {
    const pathSectionId = window.location.pathname.split("/").filter(Boolean)[0];
    const pathSection = sections.find((section) => section.id === pathSectionId && section.id !== "top");
    if (pathSection) return pathSection;

    const target = document.getElementById(window.location.hash.slice(1));
    const hashSection = target?.closest<HTMLElement>("main > section[id]");
    return hashSection && hashSection.id !== "top" ? hashSection : defaultSection;
  };

  const showSection = (section, { updateHistory = false, scrollToTop = false } = {}) => {
    sections.forEach((item) => {
      item.hidden = item !== section;
    });

    document.title = getPortfolioPageTitle(section.id);

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.getAttribute("href") === `#${section.id}`);
    });

    if (
      updateHistory &&
      (window.location.pathname !== `/${section.id}` || window.location.hash)
    ) {
      window.history.pushState(null, "", `/${section.id}`);
    }

    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  showSection(getCurrentSection());

  if (window.location.hash) {
    const target = document.getElementById(window.location.hash.slice(1));
    const section = target?.closest<HTMLElement>("main > section[id]");
    if (target && section && target !== section) {
      requestAnimationFrame(() => target.scrollIntoView());
    }
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a[href^="/"]');
    if (!link) return;

    const pathSegments = link.getAttribute("href").split("/").filter(Boolean);
    if (pathSegments.length !== 1) return;

    const section = sections.find(
      (item) => item.id === pathSegments[0] && item.id !== "top",
    );
    if (!section) return;

    event.preventDefault();
    showSection(section, { updateHistory: true, scrollToTop: true });
  });

  window.addEventListener("popstate", () => {
    showSection(getCurrentSection(), { scrollToTop: true });
  });
}

function renderNotebooks(filterKey) {
  const grid = document.getElementById("notebooksGrid");
  currentFilter = filterKey;
  const q = currentQuery.trim().toLowerCase();
  const items = GITHUB_NOTEBOOKS.filter(
    (item) =>
      (filterKey === "all" || item.category === filterKey) &&
      (!q || [item.title, item.description, item.filename, ...item.tags].join(" ").toLowerCase().includes(q))
  );
  const countEl = document.getElementById("notebookCount");
  if (countEl) countEl.textContent = `${items.length} / ${GITHUB_NOTEBOOKS.length}`;
  const emptyEl = document.getElementById("notebookEmpty");
  if (emptyEl) emptyEl.hidden = items.length > 0;

  grid.innerHTML = items
    .map(
      (item) => `
      <article class="project-card is-visible">
        <div class="project-card-top">
          <span class="mono-accent">${item.index}</span>
          <svg class="icon-warm" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>
          </svg>
        </div>
        <p class="project-category">${item.categoryLabel}</p>
        <div class="notebook-filename">${item.filename}</div>
        <h4 class="project-title">${item.title}</h4>
        <p class="project-desc">${item.description}</p>
        <div class="project-card-bottom">
          <div class="project-tags">
            ${item.tags.map((tag) => `<span class="tech-tag">${tag}</span>`).join("")}
          </div>
          <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="card-action-link">
            View notebook <span aria-hidden="true">↗</span>
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

function initNotebookFilters() {
  const buttons = document.querySelectorAll(".filter-pill");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderNotebooks(btn.getAttribute("data-filter"));
    });
  });
}

function initProjectModal() {
  const backdrop = document.getElementById("projectModal");
  const closeBtn = document.getElementById("modalClose");
  const titleEl = document.getElementById("modalTitle");
  const categoryEl = document.getElementById("modalCategory");
  const bodyEl = document.getElementById("modalBody");

  const closeModal = () => {
    backdrop.classList.remove("is-open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".open-project-modal").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const key = trigger.getAttribute("data-project");
      const data = PROJECT_DETAILS[key];
      if (!data) return;

      categoryEl.textContent = data.category;
      titleEl.textContent = data.title;
      bodyEl.innerHTML = `
        <p>${data.summary}</p>
        <ul>${data.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}</ul>
        <div class="project-tags">
          ${data.stack.map((tech) => `<span class="tech-tag">${tech}</span>`).join("")}
        </div>
      `;

      backdrop.classList.add("is-open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn.addEventListener("click", closeModal);
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function initCopyPills() {
  document.querySelectorAll(".copy-pill").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(value);
        showToast(`Copied ${value}`);
      } catch {
        showToast(value);
      }
    });
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

function initNotebookSearch() {
  const input = document.getElementById("notebookSearch");
  if (!input) return;
  input.addEventListener("input", () => {
    currentQuery = input.value;
    renderNotebooks(currentFilter);
  });
}

function initScrollChrome() {
  const bar = document.getElementById("scrollProgress");
  const top = document.getElementById("backToTop");
  const header = document.getElementById("top-nav");
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? window.scrollY / max : 0;
    if (bar) bar.style.transform = `scaleX(${ratio})`;
    if (top) top.classList.toggle("is-visible", window.scrollY > 600);
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();
  top?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

function initReveal() {
  const targets = document.querySelectorAll(
    ".section-heading, .about-paragraph, .project-card, .toolkit-row, .credential-item, .contact-cta-block, .portfolio-workflow, .experience-bullet, li"
  );
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-visible");
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px" }
  );
  targets.forEach((el) => {
    if (el.closest(".modal-dialog") || el.closest(".common-footer")) return;
    el.classList.add("reveal");
    io.observe(el);
  });
}

function initSpotlight() {
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest?.(".project-card, .portfolio-workflow, .credential-item");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - r.left}px`);
    card.style.setProperty("--my", `${e.clientY - r.top}px`);
  });
}

function initContactForm() {
  const form = document.getElementById("contactForm");
  const err = document.getElementById("contactError");
  const success = document.getElementById("contactSuccess");
  if (!(form instanceof HTMLFormElement) || !err || !success) return;
  if (form.dataset.submitBound === "true") return;
  form.dataset.submitBound = "true";

  const fields = ["name", "email", "message"].map((name) => ({
    input: form.querySelector(`[name="${name}"]`),
    error: document.getElementById(`${name}Error`),
  }));
  const validateField = ({ input, error }) => {
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) || !error) {
      return false;
    }

    const value = input.value.trim();
    let message = "";
    if (input.name === "name" && !value) {
      message = "Please add your name.";
    } else if (input.name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      message = "Please enter a valid email address.";
    } else if (input.name === "message" && value.length < 10) {
      message = "Please write a short message (at least 10 characters).";
    } else if (value.length > Number(input.maxLength)) {
      message = `Please keep this field to ${input.maxLength} characters or fewer.`;
    }

    error.textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  };
  const clearFieldErrors = () => {
    fields.forEach(({ input, error }) => {
      if (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) {
        input.removeAttribute("aria-invalid");
      }
      if (error) error.textContent = "";
    });
  };

  fields.forEach((field) => {
    const { input } = field;
    if (!(input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement)) return;
    input.addEventListener("blur", () => validateField(field));
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") validateField(field);
    });
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const website = String(data.get("website") || "");
    const isValid = fields.map(validateField).every(Boolean);
    err.textContent = "";
    success.textContent = "";
    if (!isValid) return;

    const submitButton = form.querySelector('button[type="submit"]');
    if (!(submitButton instanceof HTMLButtonElement)) return;
    const originalButtonHtml = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";

    try {
      await submitContact({ data: { name, email, message, website } });
      success.textContent = "Thanks — your message has been received.";
      showToast("Message sent successfully");
      form.reset();
      clearFieldErrors();
    } catch (error) {
      err.textContent =
        error instanceof Error && error.message
          ? error.message
          : "Your message could not be sent right now. Please try again.";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHtml;
    }
  });
}
