/* Keep portfolio content here so the site stays easy to update without a build step. */
/**
 * @typedef {{name: string, role: string, availability: string, introduction: string,
 * location: string, email: string, github: string, linkedin: string, resume: string}} Profile
 * @typedef {{name: string, categories: string[], label: string, problem: string,
 * architecture: string[], stack: string[], decisions: string[], evaluation: string[],
 * caseStudy: string, repo: string, demo: string}} PortfolioProject
 * @typedef {{group: string, items: string[]}} SkillGroup
 * @typedef {{type: string, date: string, title: string, organization: string,
 * summary: string, tags: string[]}} ExperienceItem
 * @typedef {{profile: Profile, projects: PortfolioProject[], skills: SkillGroup[],
 * experience: ExperienceItem[], education: {degree: string, detail: string}}} PortfolioData
 */

/** @type {PortfolioData} */
window.PORTFOLIO = {
    profile: {
        name: "Vishwarajsinh Kher",
        role: "Entry-Level AI Engineer",
        availability: "Open to entry-level AI Engineer opportunities",
        introduction: "I build generative AI, LLM, and RAG applications—from multi-turn conversational assistants to research-paper explainers—with Python, FastAPI, LangChain, LangGraph, Groq, and ChromaDB.",
        location: "", // TODO: Add your city/country and remote or relocation preferences.
        email: "vishwarajsinh.kher100@gmail.com",
        github: "https://github.com/VishwarajsinhKher100",
        linkedin: "https://www.linkedin.com/in/vishwaraj-kher/",
        resume: "resume/AI%20Engineer.pdf"
    },
    projects: [
        {
            name: "Verifiable Domain RAG",
            categories: ["rag-agents", "full-stack-ai"],
            label: "RETRIEVAL · EVALUATION",
            problem: "Help domain experts search PDF and CSV knowledge bases, receive page-level citations, and investigate retrieval or answer failures.",
            architecture: ["PDF / CSV sources", "Parse & chunk", "BM25 + vector search", "Optional rerank", "Cited answer / abstain", "43-question eval"],
            stack: ["Python", "Streamlit", "BM25", "Vector search", "Groq API", "JSONL evals"],
            decisions: [
                "Keep source and page lineage on chunks so answers can point back to inspectable evidence.",
                "Use hybrid lexical and vector retrieval, with reranking as an optional stage rather than a hidden default.",
                "Verify citations and allow abstention when the retrieved evidence is insufficient.",
                "Persist per-query diagnostics and failures so retrieval and generation issues can be investigated separately."
            ],
            evaluation: [
                "A 43-question evaluation set and per-query failure diagnostics are documented in the project README.",
                "Aggregate answer quality, faithfulness, retrieval recall, latency, and token/cost results are not published yet.",
                "TODO: Run the evaluation and add measured scores, latency methodology, and model/token cost."
            ],
            caseStudy: "The Streamlit console separates asking and inspecting from corpus/chunk inspection, evaluation failures, and historical experiment comparison. Ingestion creates page-indexed blocks and lineage-linked chunks; indexing builds BM25 and dense-vector search artifacts. Retrieval can run without an API key; Groq is used for answer generation and LLM-judged evaluation.",
            repo: "https://github.com/VishwarajsinhKher100/verifiable-domain-rag",
            demo: "https://vishwarajsinhkher100-verifiable-domain-rag-app-cwxqoh.streamlit.app/"
        },
        {
            name: "Guarded Workflow Agent",
            categories: ["rag-agents", "full-stack-ai"],
            label: "AGENT WORKFLOWS · HUMAN APPROVAL",
            problem: "Triage customer-support tickets and route proposed actions without letting sensitive operations run unchecked.",
            architecture: ["Support ticket", "Schema-validated triage", "Deterministic guardrails", "Approval checkpoint", "Audited action"],
            stack: ["Python", "Streamlit", "Pydantic", "JSON / SQLite", "CLI", "Local demo tools"],
            decisions: [
                "Keep policy checks deterministic: refunds above $25.00 require approval; missing billing data and full cancellations are guarded.",
                "Pause sensitive or low-confidence actions for human approve, edit-and-approve, or reject decisions.",
                "Persist workflow checkpoints and audit history in JSON or SQLite so paused work can be reviewed and resumed.",
                "Use schema validation and bounded repair retries for model-shaped decisions; demo model and tools are local and call no external LLM or billing service."
            ],
            evaluation: [
                "Documented scenarios cover automatic and approval-required refunds, missing billing data, and max-step escalation.",
                "The CLI demo uses a six-step limit; the UI allows the limit to be configured.",
                "No benchmark or production latency/cost results are published.",
                "TODO: Add measured test/evaluation results and latency if you have run a reproducible benchmark."
            ],
            caseStudy: "A ticket is validated into a structured triage decision, then deterministic guardrails decide whether a tool action can proceed or needs a human checkpoint. The approval queue supports editing action arguments before approval. Workflow state and audit records are stored locally using JSON files or SQLite.",
            repo: "https://github.com/VishwarajsinhKher100/guarded-workflow-agent",
            demo: "https://vishwarajsinhkher100-guarded-workflow-agent-app-ixrifq.streamlit.app/"
        }
    ],
    skills: [
        { group: "LLMs & orchestration", items: ["LangChain", "LangGraph", "Groq / ChatGroq", "Prompt engineering", "HuggingFace embeddings"] },
        { group: "RAG, vector search & data", items: ["ChromaDB", "Document ingestion", "Chunking & lineage", "BM25 + dense retrieval", "Session-scoped search", "Optional reranking"] },
        { group: "Model training & evaluation", items: ["Scikit-learn", "Regression", "Feature engineering", "Pandas · NumPy", "MAE · MSE · RMSE · R²", "R² 0.89 on demand forecast"] },
        { group: "Backend, APIs & security", items: ["Python", "FastAPI", "REST APIs", "Pydantic", "PostgreSQL · SQLAlchemy", "JWT · Argon2", "Uvicorn"] },
        { group: "Frontend & deployment", items: ["React", "Vite", "Tailwind CSS", "Streamlit", "Docker · Docker Compose", "uv", "Git"] }
    ],
    // TODO: Add hackathons, capstone/research, and open-source entries using this same timeline shape.
    experience: [
        {
            type: "MACHINE LEARNING · INTERNSHIP",
            date: "Jan 2026 — Apr 2026",
            title: "Machine Learning Engineer (Intern)",
            organization: "Enlighten Infosystems",
            summary: "Preprocessed 1.5M+ records with Pandas and Scikit-learn using feature engineering, missing-value imputation, and EDA; improved dataset completeness to 99% and cut data-preparation time by 30%. Developed and fine-tuned quarterly customer-demand regression models (R² 0.89, 14% above baseline), reducing inventory-forecasting errors by $60K. Evaluated with MAE, MSE, RMSE, and R².",
            tags: ["1.5M+ records", "99% data completeness", "30% faster preparation", "R² 0.89"]
        }
    ],
    education: {
        degree: "Computer Science & Engineering (AI) · Parul University",
        detail: "Vadodara · July 2023 to May 2026."
    }
};
