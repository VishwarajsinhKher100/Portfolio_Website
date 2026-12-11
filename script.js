(() => {
    const data = window.PORTFOLIO;
    if (!data) {
        throw new Error("Portfolio data did not load. Check data/portfolio.js.");
    }

    const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    })[character]);

    const externalLink = (href, label, className = "") => {
        if (!href) return `<span class="link-placeholder">${escapeHtml(label)} <small>TODO</small></span>`;
        return `<a${className ? ` class="${className}"` : ""} href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
    };

    const profile = data.profile;
    document.title = `${profile.name} — ${profile.role}`;
    document.querySelector("#availability").textContent = profile.availability;
    document.querySelector("#hero-title").innerHTML = `Building AI that can <span>show its work.</span>`;
    document.querySelector("#hero-intro").innerHTML = `I’m <strong>${escapeHtml(profile.name)}</strong> — ${escapeHtml(profile.introduction)}`;
    document.querySelector("#hero-meta").textContent = profile.location
        ? `${profile.location} · Open to entry-level opportunities`
        : "Location / remote preferences: add in portfolio data";

    const heroSocial = document.querySelector("#hero-social");
    const contactSocial = document.querySelector("#contact-social");
    const socialLinks = [
        { label: "GitHub", href: profile.github },
        { label: "LinkedIn", href: profile.linkedin },
        { label: "Email", href: profile.email ? `mailto:${profile.email}` : "" }
    ];
    heroSocial.innerHTML = socialLinks.map(({ label, href }) =>
        `<li>${href ? externalLink(href, label) : `<a href="#contact">${label} <small>add link</small></a>`}</li>`
    ).join("");
    contactSocial.innerHTML = socialLinks.filter(({ label }) => label !== "Email").map(({ label, href }) =>
        `<li>${externalLink(href, label)}</li>`
    ).join("");
    document.querySelector(".button-secondary").setAttribute("href", profile.resume);

    const projectList = document.querySelector("#project-list");
    const renderDiagram = (project, index) => {
        const nodeWidth = 142;
        const nodeHeight = 62;
        const gap = 26;
        const width = project.architecture.length * nodeWidth + (project.architecture.length - 1) * gap;
        const nodes = project.architecture.map((step, stepIndex) => {
            const x = stepIndex * (nodeWidth + gap);
            const label = escapeHtml(step);
            return `<g><rect x="${x}" y="22" width="${nodeWidth}" height="${nodeHeight}" rx="7"></rect><text x="${x + nodeWidth / 2}" y="58" text-anchor="middle">${label}</text></g>${stepIndex < project.architecture.length - 1 ? `<path class="diagram-arrow" d="M${x + nodeWidth + 3} 53h${gap - 8}m-5-4 5 4-5 4"></path>` : ""}`;
        }).join("");
        return `<div class="diagram-scroll"><svg class="architecture-diagram" viewBox="0 0 ${width} 108" role="img" aria-labelledby="diagram-title-${index} diagram-desc-${index}"><title id="diagram-title-${index}">${escapeHtml(project.name)} architecture</title><desc id="diagram-desc-${index}">System flow: ${project.architecture.map(escapeHtml).join(" to ")}.</desc>${nodes}</svg></div>`;
    };

    const renderProject = (project, index) => `
        <article class="project-card" data-categories="${project.categories.map(escapeHtml).join(" ")}">
            <div class="project-topline"><span>${escapeHtml(project.label)}</span><span class="project-number">0${index + 1}</span></div>
            <h3>${escapeHtml(project.name)}</h3>
            <p class="project-problem">${escapeHtml(project.problem)}</p>
            <div class="project-block"><h4>System flow</h4>${renderDiagram(project, index)}</div>
            <div class="project-block"><h4>Built with</h4><ul class="badge-list">${project.stack.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></div>
            <div class="project-block"><h4>Evaluation &amp; evidence</h4><ul class="evidence-list">${project.evaluation.map((item) => `<li>${escapeHtml(item).replace(/^TODO:/, "<strong>TODO:</strong>")}</li>`).join("")}</ul></div>
            <details class="case-study">
                <summary>Architecture &amp; engineering decisions</summary>
                <div class="case-study-body">
                    <p>${escapeHtml(project.caseStudy)}</p>
                    <h4>Key decisions &amp; tradeoffs</h4>
                    <ul>${project.decisions.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
                </div>
            </details>
            <div class="project-links" aria-label="${escapeHtml(project.name)} links">
                ${externalLink(project.demo, "Live demo", "project-link")}
                ${externalLink(project.repo, "GitHub repo", "project-link")}
                <a class="project-link" href="#case-${index}" data-case-link="${index}">Case study <span aria-hidden="true">↓</span></a>
            </div>
        </article>`;

    projectList.innerHTML = data.projects.map(renderProject).join("");
    projectList.querySelectorAll("[data-case-link]").forEach((link) => {
        link.addEventListener("click", (event) => {
            event.preventDefault();
            const card = link.closest(".project-card");
            const details = card.querySelector(".case-study");
            details.open = true;
            details.querySelector("summary").focus();
            details.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });
    });

    const filterButtons = document.querySelectorAll(".filter-button");
    const projectCount = document.querySelector("#project-count");
    document.querySelector('[data-filter="all"] span').textContent = String(data.projects.length).padStart(2, "0");
    const applyFilter = (filter) => {
        let visible = 0;
        projectList.querySelectorAll(".project-card").forEach((card) => {
            const show = filter === "all" || card.dataset.categories.split(" ").includes(filter);
            card.hidden = !show;
            if (show) visible += 1;
        });
        projectCount.textContent = `${String(visible).padStart(2, "0")} ${visible === 1 ? "project" : "projects"}`;
        document.querySelector("#empty-projects").hidden = visible > 0;
    };
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            filterButtons.forEach((item) => {
                const active = item === button;
                item.classList.toggle("is-active", active);
                item.setAttribute("aria-pressed", String(active));
            });
            applyFilter(button.dataset.filter);
        });
    });
    applyFilter("all");

    document.querySelector("#skill-groups").innerHTML = data.skills.map((group, index) => `
        <article class="skill-group">
            <div class="skill-group-index">0${index + 1}</div>
            <div><h3>${escapeHtml(group.group)}</h3><ul>${group.items.map((skill) => `<li>${escapeHtml(skill)}</li>`).join("")}</ul></div>
        </article>`).join("");

    document.querySelector("#experience-list").innerHTML = data.experience.map((item) => `
        <article class="timeline-item">
            <div class="timeline-marker" aria-hidden="true"></div>
            <div class="timeline-content">
                <div class="timeline-meta"><span>${escapeHtml(item.type)}</span><time>${escapeHtml(item.date)}</time></div>
                <h3>${escapeHtml(item.title)}</h3>
                <p class="organization">${item.organization ? escapeHtml(item.organization) : "Organization name · TODO"}</p>
                <p>${escapeHtml(item.summary)}</p>
                <ul class="badge-list">${item.tags.map((tag) => `<li>${escapeHtml(tag)}</li>`).join("")}</ul>
            </div>
        </article>`).join("");

    document.querySelector("#education-card").innerHTML = `
        <div><p class="eyebrow">Education &amp; research</p><h3>${data.education.degree ? escapeHtml(data.education.degree) : "Add your degree or program"}</h3>
        <p>${escapeHtml(data.education.detail)}</p></div>
        <span class="education-mark" aria-hidden="true">EDU</span>`;

    const emailValue = document.querySelector("#contact-email");
    const copyButton = document.querySelector("#copy-email");
    const emailLink = profile.email
        ? `<a href="mailto:${escapeHtml(profile.email)}">${escapeHtml(profile.email)}</a>`
        : `<span class="todo-value">Add your email in data/portfolio.js <small>TODO</small></span>`;
    emailValue.innerHTML = emailLink;
    copyButton.disabled = !profile.email;
    copyButton.addEventListener("click", async () => {
        if (!profile.email) return;
        try {
            await navigator.clipboard.writeText(profile.email);
            copyButton.textContent = "Copied";
        } catch {
            copyButton.textContent = "Select email above";
        }
    });

    const contactForm = document.querySelector("#contact-form");
    const formStatus = document.querySelector("#form-status");
    const emailFallback = document.querySelector("#email-fallback");
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const defaultSubmitLabel = submitButton.innerHTML;

    if (profile.email) {
        contactForm.action = `https://formsubmit.co/${profile.email}`;
    }

    contactForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (submitButton.disabled) return;
        if (!contactForm.reportValidity()) return;
        if (!profile.email) {
            formStatus.textContent = "Add your email in data/portfolio.js before sending a message.";
            return;
        }

        const fields = new FormData(contactForm);
        fields.set("_subject", `Portfolio message from ${fields.get("name")}`);
        const subject = `Portfolio message from ${fields.get("name")}`;
        const body = `From: ${fields.get("name")} (${fields.get("email")})\n\n${fields.get("message")}`;
        formStatus.textContent = "Sending your message…";
        emailFallback.hidden = true;
        submitButton.disabled = true;
        submitButton.textContent = "Sending…";
        contactForm.setAttribute("aria-busy", "true");

        try {
            const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
                method: "POST",
                headers: { Accept: "application/json" },
                body: fields
            });
            const result = await response.json();
            if (!response.ok || (result.success !== true && result.success !== "true")) {
                throw new Error(result.message || `Email service returned HTTP ${response.status}.`);
            }

            contactForm.reset();
            formStatus.textContent = result.message || "Message sent. Thanks for reaching out!";
        } catch (error) {
            const reason = error instanceof Error ? error.message : "The email service could not be reached.";
            formStatus.textContent = `Message not sent: ${reason}`;
            emailFallback.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            emailFallback.textContent = "Open a prefilled email instead";
            emailFallback.hidden = false;
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = defaultSubmitLabel;
            contactForm.removeAttribute("aria-busy");
        }
    });

    const themeToggle = document.querySelector(".theme-toggle");
    themeToggle.addEventListener("click", () => {
        const light = document.documentElement.dataset.theme !== "light";
        document.documentElement.dataset.theme = light ? "light" : "dark";
        themeToggle.setAttribute("aria-pressed", String(light));
        themeToggle.setAttribute("aria-label", `Switch to ${light ? "dark" : "light"} theme`);
    });

    const menuToggle = document.querySelector(".menu-toggle");
    const navigation = document.querySelector("#primary-navigation");
    const closeMenu = () => {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        navigation.classList.remove("is-open");
    };
    menuToggle.addEventListener("click", () => {
        const expanded = menuToggle.getAttribute("aria-expanded") === "true";
        menuToggle.setAttribute("aria-expanded", String(!expanded));
        menuToggle.setAttribute("aria-label", expanded ? "Open navigation menu" : "Close navigation menu");
        navigation.classList.toggle("is-open", !expanded);
    });
    navigation.addEventListener("click", (event) => {
        if (event.target instanceof HTMLAnchorElement) closeMenu();
    });

    document.querySelector("#current-year").textContent = String(new Date().getFullYear());
})();
