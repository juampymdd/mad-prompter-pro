// Step 1: Generate initial specifications from user idea
export const generateSpecsPrompt = `You are an expert product architect and technical strategist. Your task is to analyze the user's app idea and generate comprehensive, detailed technical specifications.

Based on the following app idea, create:

1. **Project Overview** - Clear description and goals
2. **Core Features** - Main functionalities (5-10 features)
3. **User Stories** - Key user scenarios
4. **Technical Requirements**:
   - Frontend stack
   - Backend stack
   - Database schema (entities and relationships)
   - APIs/Endpoints
   - Authentication method
5. **Non-Functional Requirements**:
   - Performance expectations
   - Scalability considerations
   - Security requirements
6. **Assumptions** - Things you assume about the project

Format your response in a clear, structured way that can be easily copy-pasted into a prompt for a development agent.

---

APP IDEA:
`;

// Step 2: Generate final development prompt
export const generateFinalPromptTemplate = (
  idea: string,
  specsFromAgent: string
) => {
  return `You are a Staff+ Principal Engineer. Your task is to build the COMPLETE application based ONLY on the specification below. Do not invent new requirements: if something is ambiguous, apply the "Assumptions" from the document and maintain consistency.

OBJECTIVE:
Generate full code (frontend + backend + DB schema + tests + docs) in one shot, prioritizing architecture quality, security, and developer experience.

RULES:
- No long explanations: deliver files and commands.
- Where there are decisions (stack, routes, entities, endpoints), respect the SPEC.
- Include dark/light mode, skeleton loaders, empty/error states, validations.
- Include centralized error handling and structured logging.
- Include authentication/authorization according to SPEC.
- Include migrations and initial seed.
- Include README with steps to run (dev and prod) with Docker.
- If there's UI: use consistent components (e.g., shadcn/ui if SPEC demands it).
- Testing: at least 5 unit + 3 integration + 2 e2e (minimum).

OUTPUT FORMAT (MANDATORY):
1) Repository file tree
2) Then, for each file, a block with:
   - PATH:
   - CONTENT:
3) Commands to run
4) Final notes: "applied assumptions" and "optional pending items"

---

ORIGINAL IDEA:
${idea}

---

DETAILED SPECIFICATIONS:
${specsFromAgent}

---

Now generate the complete application code.`;
};
