
// Hard-coded projects — no external JSON.
const projects = [
    {
      title: "Chess App (No Libraries / No Engine)",
      description:
        "Pure JavaScript implementation of full chess logic including legal move generation, check/checkmate detection, piece interactions, and custom board rendering without third-party chess engines or libraries.",
      tech: ["JavaScript", "HTML", "CSS"],
      live: "https://chess-with-omni-barry.vercel.app/",
      repo: "https://github.com/AndreOmniBarry/Chess-with-OmniBarry",
      embed: true
    },
    {
      title: "Movie Search App",
      description:
        "React-based movie discovery UI with debounced search, REST API integration, pagination, and accessible component design.",
      tech: ["React", "REST API", "JavaScript"],
      repo: "https://github.com/AndreOmniBarry/movies",
      embed: true // Will only embed if 'live' exists (it doesn't yet)
    },
    {
      title: "Top Girl Artist Page",
      description:
        "Responsive landing page built from a Figma design with emphasis on layout, typography, and mobile-first styling for an upcoming artist.",
      tech: ["Figma", "HTML", "CSS"],
      live: "https://grand-cucurucho-114ef0.netlify.app/",
      embed: true
    }
  ];
  
  const text = (v) => (v ?? "").toString();
  
  function createBadge(label) {
    const span = document.createElement("span");
    span.className = "badge";
    span.textContent = label;
    return span;
  }
  
  function createButton({ href, label, className = "btn", rel = "noopener noreferrer", target = "_blank" }) {
    const a = document.createElement("a");
    a.className = className;
    a.href = href;
    a.target = target;
    a.rel = rel;
    a.textContent = label;
    return a;
  }
  
  function createCard(project) {
    const { title, description, tech = [], live, repo, embed } = project;
  
    const card = document.createElement("article");
    card.className = "card";
    card.setAttribute("aria-label", text(title));
  
    const inner = document.createElement("div");
    inner.className = "card-inner";
  
    const h2 = document.createElement("h2");
    h2.textContent = text(title);
  
    const p = document.createElement("p");
    p.textContent = text(description);
  
    const badges = document.createElement("div");
    badges.className = "badges";
    tech.forEach((t) => badges.appendChild(createBadge(t)));
  
    const actions = document.createElement("div");
    actions.className = "actions";
  
    if (live && typeof live === "string" && live.trim() && live !== "#") {
      actions.appendChild(createButton({ href: live, label: "Live Demo", className: "btn primary" }));
    }
  
    if (repo && typeof repo === "string" && repo.trim()) {
      actions.appendChild(createButton({ href: repo, label: "GitHub Repo", className: "btn" }));
    }
  
    inner.append(h2, p, badges, actions);
    card.appendChild(inner);
  
    if (embed && live && live !== "#") {
      const embedWrap = document.createElement("div");
      embedWrap.className = "embed";
      const iframe = document.createElement("iframe");
      iframe.loading = "lazy";
      iframe.referrerPolicy = "no-referrer";
      iframe.src = live;
  
      iframe.addEventListener("error", () => {
        embedWrap.innerHTML = `
          <div style="padding:14px;color:#b7c1cc">
            Preview blocked by site policy.
            ${live}Open Live Demo</a>
          </div>
        `;
      });
  
      embedWrap.appendChild(iframe);
      card.appendChild(embedWrap);
    }
  
    return card;
  }
  
  (function render() {
    const container = document.getElementById("projects");
    const loading = document.getElementById("loading");
  
    if (loading) loading.remove();
    container.innerHTML = "";
  
    if (!projects.length) {
      container.innerHTML = `<p class="loading">No projects found.</p>`;
      return;
    }
  
    projects.forEach((proj) => container.appendChild(createCard(proj)));
  
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  })();
  