# Vishwarajsinh Kher — AI Engineer Portfolio

A responsive, recruiter-focused portfolio for an entry-level AI/ML Engineer. It is built with plain HTML, CSS, and JavaScript, with no framework or build-time dependency.

## Highlights

- Hero positioning, resume access, email, GitHub, and LinkedIn links
- Filterable featured-project cards
- SVG architecture flows and expandable engineering case studies
- AI-oriented technical skills matrix
- Machine learning internship timeline and education section
- Dark/light theme and responsive mobile navigation
- Accessible semantic structure, keyboard focus styles, reduced-motion support, and SEO metadata
- FormSubmit-backed contact form with validation, status feedback, spam honeypot, and email fallback

## Featured projects

### Verifiable Domain RAG

Domain-focused RAG application for searching PDFs and CSVs, verifying evidence, and inspecting retrieval failures.

- Live demo: https://vishwarajsinhkher100-verifiable-domain-rag-app-cwxqoh.streamlit.app/
- GitHub: https://github.com/VishwarajsinhKher100/verifiable-domain-rag

### Guarded Workflow Agent

Human-in-the-loop support triage agent with deterministic guardrails, approval checkpoints, and persisted audit state.

- Live demo: https://vishwarajsinhkher100-guarded-workflow-agent-app-ixrifq.streamlit.app/
- GitHub: https://github.com/VishwarajsinhKher100/guarded-workflow-agent

## Project structure

```text
index.html                 Page structure and section markup
styles.css                 Theme, layout, components, and responsive styles
script.js                  Rendering, filters, case studies, contact form, and theme/menu behavior
data/portfolio.js          Central portfolio profile, projects, skills, experience, and education data
resume/AI Engineer.pdf     Resume opened by the hero CTA
images/                    Local image assets
```

## Run locally

The site has no build step. Open `index.html` directly, or serve the directory with a local HTTP server:

```powershell
python -m http.server 5500
```

Then open `http://localhost:5500`.

## Customize

Update portfolio content in `data/portfolio.js`:

- `profile` — name, availability, location, email, GitHub, LinkedIn, and resume path
- `projects` — project summaries, categories, architecture steps, stack, decisions, evaluations, repositories, and demos
- `skills` — grouped technical skills
- `experience` — internship and other experience entries
- `education` — degree, institution, dates, and relevant detail

Replace `resume/AI Engineer.pdf` to update the resume. Update visible page copy and section markup in `index.html`, and adjust styling in `styles.css`.

## Contact form

The form posts to FormSubmit from the browser and includes:

- Required name, email, and message fields
- A hidden honeypot spam field
- Sending, success, and failure states
- A prefilled `mailto:` fallback when the relay fails

The recipient is configured from `profile.email` in `data/portfolio.js`. FormSubmit requires a one-time confirmation for the recipient after the first real submission.

## Accessibility and SEO

The portfolio includes skip navigation, semantic sections, labeled controls, visible keyboard focus, alternate text conventions for images, reduced-motion handling, mobile navigation state, and page metadata for search/social sharing.

## TODO

- Add the preferred city/country and remote or relocation availability.
- Add measured RAG faithfulness, retrieval, latency, and cost results for Verifiable Domain RAG.
- Add measured test or benchmark results for Guarded Workflow Agent.
