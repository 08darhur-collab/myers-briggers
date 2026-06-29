/* ═══════════════════════════════════════════════════════════════════
   THE SPECTRUM ENGINE — Complete Application Script
   Scoring: Weighted Likert (1.5 / 1.0 / 0.4 / 0.1·both / 0.4 / 1.0 / 1.5)
   Navigation: Section-gated, with full back-button support
═══════════════════════════════════════════════════════════════════ */

'use strict';

/* ─────────────────────────────────────────────────────────────
   SECTION METADATA
───────────────────────────────────────────────────────────── */
const SECTIONS = [
    {
        id: 'EI', idx: 0,
        title: 'Social Energy',
        axis: 'Extraversion · Introversion',
        color: '#5b90d8',
        count: 14,
        desc: 'This section examines where you direct your mental energy — outward toward people and activity, or inward toward solitude and reflection. There is no correct answer; both orientations carry distinct strengths.',
        sigil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="50" cy="50" r="42" stroke="currentColor" stroke-width="0.8" opacity="0.3"/>
            <circle cx="50" cy="50" r="28" stroke="currentColor" stroke-width="1" opacity="0.55"/>
            <circle cx="50" cy="50" r="14" stroke="currentColor" stroke-width="1.4" opacity="0.85"/>
            <line x1="8" y1="50" x2="92" y2="50" stroke="currentColor" stroke-width="0.7" opacity="0.4"/>
            <line x1="50" y1="8" x2="50" y2="92" stroke="currentColor" stroke-width="0.7" opacity="0.4"/>
            <circle cx="50" cy="50" r="4" fill="currentColor"/>
            <circle cx="22" cy="50" r="2.5" fill="currentColor" opacity="0.5"/>
            <circle cx="78" cy="50" r="2.5" fill="currentColor" opacity="0.5"/>
        </svg>`
    },
    {
        id: 'SN', idx: 1,
        title: 'Perception',
        axis: 'Sensing · Intuition',
        color: '#9b74d4',
        count: 14,
        desc: 'This section reveals how you take in information — through concrete details, tangible facts, and direct experience, or through patterns, hidden meanings, and abstract possibilities.',
        sigil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="50,8 92,74 8,74" stroke="currentColor" stroke-width="0.9" opacity="0.3" fill="none"/>
            <polygon points="50,22 78,66 22,66" stroke="currentColor" stroke-width="1" opacity="0.55" fill="none"/>
            <polygon points="50,36 64,58 36,58" stroke="currentColor" stroke-width="1.4" opacity="0.85" fill="none"/>
            <circle cx="50" cy="50" r="3.5" fill="currentColor"/>
            <line x1="50" y1="8" x2="50" y2="36" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
        </svg>`
    },
    {
        id: 'TF', idx: 2,
        title: 'Judgment',
        axis: 'Thinking · Feeling',
        color: '#d4724e',
        count: 13,
        desc: 'This section explores how you make decisions and form judgments — through objective logic, principle, and impartial analysis, or through empathy, personal values, and consideration for people.',
        sigil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" stroke-width="1" opacity="0.5"/>
            <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" stroke-width="0.7" opacity="0.3"/>
            <rect x="18" y="18" width="28" height="28" rx="4" stroke="currentColor" stroke-width="1" opacity="0.6" fill="none"/>
            <circle cx="72" cy="32" r="14" stroke="currentColor" stroke-width="1" opacity="0.6" fill="none"/>
            <rect x="18" y="60" width="64" height="4" rx="2" fill="currentColor" opacity="0.15"/>
            <circle cx="50" cy="50" r="4" fill="currentColor" opacity="0.9"/>
        </svg>`
    },
    {
        id: 'JP', idx: 3,
        title: 'Orientation',
        axis: 'Judging · Perceiving',
        color: '#4daf86',
        count: 13,
        desc: 'This section identifies how you structure your outer world — whether you prefer the security of plans, closure, and order, or the freedom of flexibility, spontaneity, and open options.',
        sigil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="14" width="72" height="72" rx="6" stroke="currentColor" stroke-width="0.8" opacity="0.3" fill="none"/>
            <rect x="26" y="26" width="48" height="48" rx="4" stroke="currentColor" stroke-width="1" opacity="0.55" fill="none"/>
            <line x1="14" y1="38" x2="86" y2="38" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
            <line x1="14" y1="62" x2="86" y2="62" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
            <line x1="38" y1="14" x2="38" y2="86" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
            <line x1="62" y1="14" x2="62" y2="86" stroke="currentColor" stroke-width="0.6" opacity="0.3"/>
            <circle cx="50" cy="50" r="5" fill="currentColor" opacity="0.85"/>
        </svg>`
    },
    {
        id: 'AT', idx: 4,
        title: 'Identity',
        axis: 'Assertive · Turbulent',
        color: '#c49a3c',
        count: 13,
        desc: 'The final dimension measures your emotional baseline and self-image — how secure you feel in your identity, how you respond to stress and criticism, and what drives you to act or improve.',
        sigil: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 10 L90 80 L10 80 Z" stroke="currentColor" stroke-width="0.8" opacity="0.25" fill="none"/>
            <path d="M50 24 L78 72 L22 72 Z" stroke="currentColor" stroke-width="1" opacity="0.5" fill="none"/>
            <path d="M50 38 L66 64 L34 64 Z" stroke="currentColor" stroke-width="1.3" opacity="0.8" fill="none"/>
            <line x1="50" y1="10" x2="50" y2="38" stroke="currentColor" stroke-width="0.8" opacity="0.4"/>
            <circle cx="50" cy="52" r="4" fill="currentColor"/>
        </svg>`
    }
];

/* ─────────────────────────────────────────────────────────────
   67 PARAMETERS — grouped by axis
   dir:  1 → "agree" maps to first letter of axis  (E, S, T, J, A)
   dir: -1 → "agree" maps to second letter of axis (I, N, F, P, T_var)
───────────────────────────────────────────────────────────── */
const ALL_QUESTIONS = [
    // ── SECTION 1: SOCIAL ENERGY (EI) — 14 questions ──
    { q: "Meeting and introducing yourself to new people comes naturally to you.", ax: 'EI', dir:  1 },
    { q: "After a full day of socializing, you need time alone to genuinely recover.", ax: 'EI', dir: -1 },
    { q: "You tend to think through problems by talking them out with others.", ax: 'EI', dir:  1 },
    { q: "You usually prefer to reflect privately before sharing an opinion.", ax: 'EI', dir: -1 },
    { q: "Being in a lively, social atmosphere tends to energize rather than drain you.", ax: 'EI', dir:  1 },
    { q: "You prefer a small circle of deep friendships over a wide network of acquaintances.", ax: 'EI', dir: -1 },
    { q: "You are comfortable being the person who speaks up in group settings.", ax: 'EI', dir:  1 },
    { q: "Uninterrupted solitude is genuinely restorative for you, not isolating.", ax: 'EI', dir: -1 },
    { q: "You regularly take initiative to plan or organize social events.", ax: 'EI', dir:  1 },
    { q: "You feel most productive in a calm, low-stimulation environment.", ax: 'EI', dir: -1 },
    { q: "You enjoy meeting many different people across a variety of social contexts.", ax: 'EI', dir:  1 },
    { q: "You tend to express yourself more clearly in writing than in conversation.", ax: 'EI', dir: -1 },
    { q: "You would describe yourself as outgoing in most social situations.", ax: 'EI', dir:  1 },
    { q: "You are selective about what you share, even with people you trust.", ax: 'EI', dir: -1 },

    // ── SECTION 2: PERCEPTION (SN) — 14 questions ──
    { q: "You trust concrete, proven methods over untested new approaches.", ax: 'SN', dir:  1 },
    { q: "You are drawn to exploring abstract theories and hypothetical ideas.", ax: 'SN', dir: -1 },
    { q: "You pay close attention to specific details in your immediate environment.", ax: 'SN', dir:  1 },
    { q: "You frequently look for underlying patterns or meaning beneath the surface.", ax: 'SN', dir: -1 },
    { q: "You prefer clear, step-by-step instructions over vague or open-ended directions.", ax: 'SN', dir:  1 },
    { q: "Future possibilities excite you more than present realities.", ax: 'SN', dir: -1 },
    { q: "You trust direct, hands-on experience more than someone else's theoretical model.", ax: 'SN', dir:  1 },
    { q: "You enjoy making connections between ideas from completely different fields.", ax: 'SN', dir: -1 },
    { q: "You prefer tasks with a clear, measurable, and tangible outcome.", ax: 'SN', dir:  1 },
    { q: "You focus more on how things could be than how they currently are.", ax: 'SN', dir: -1 },
    { q: "You are more likely to notice factual errors than logical or conceptual ones.", ax: 'SN', dir:  1 },
    { q: "You feel comfortable sitting with ambiguity and open-ended problems.", ax: 'SN', dir: -1 },
    { q: "You value practical usefulness and function above originality or novelty.", ax: 'SN', dir:  1 },
    { q: "Conversations that venture into the theoretical or philosophical energize you.", ax: 'SN', dir: -1 },

    // ── SECTION 3: JUDGMENT (TF) — 13 questions ──
    { q: "You tend to prioritize logical consistency over emotional comfort when making decisions.", ax: 'TF', dir:  1 },
    { q: "Other people's feelings play a significant role in shaping your own choices.", ax: 'TF', dir: -1 },
    { q: "You can give direct, critical feedback without worrying about how it will land.", ax: 'TF', dir:  1 },
    { q: "You give considerable weight to how your decisions will personally affect the people involved.", ax: 'TF', dir: -1 },
    { q: "When resolving a conflict, you focus on what is fair rather than what is compassionate.", ax: 'TF', dir:  1 },
    { q: "You are quickly aware of subtle shifts in the emotional atmosphere of a room.", ax: 'TF', dir: -1 },
    { q: "You believe an uncomfortable truth serves people better than a comforting half-truth.", ax: 'TF', dir:  1 },
    { q: "You often put others' needs ahead of your own preferences.", ax: 'TF', dir: -1 },
    { q: "You apply the same rules and standards to everyone, regardless of individual circumstances.", ax: 'TF', dir:  1 },
    { q: "You evaluate your own choices partly by how they affect those you care about.", ax: 'TF', dir: -1 },
    { q: "Given the choice, you would prefer to be respected rather than liked.", ax: 'TF', dir:  1 },
    { q: "When a friend is struggling, your first instinct is to listen and empathize before offering solutions.", ax: 'TF', dir: -1 },
    { q: "You tend to separate your emotions from your analysis when solving problems.", ax: 'TF', dir:  1 },

    // ── SECTION 4: ORIENTATION (JP) — 13 questions ──
    { q: "You feel more at ease when your day is planned out in advance.", ax: 'JP', dir:  1 },
    { q: "You prefer keeping plans loose and adapting as situations develop.", ax: 'JP', dir: -1 },
    { q: "You prefer to fully complete one task before starting on the next.", ax: 'JP', dir:  1 },
    { q: "You often juggle several projects simultaneously, switching based on your mood.", ax: 'JP', dir: -1 },
    { q: "An organized, tidy environment helps you think and function at your best.", ax: 'JP', dir:  1 },
    { q: "Unexpected changes to plans feel more like possibilities than disruptions.", ax: 'JP', dir: -1 },
    { q: "You prefer to reach a decision quickly and commit, rather than keep options open.", ax: 'JP', dir:  1 },
    { q: "You like keeping your options available as long as possible before committing.", ax: 'JP', dir: -1 },
    { q: "Completing a task and formally closing it off gives you genuine satisfaction.", ax: 'JP', dir:  1 },
    { q: "Some of your best ideas arrive spontaneously, not through deliberate planning.", ax: 'JP', dir: -1 },
    { q: "You prefer to arrive early and dislike being caught unprepared.", ax: 'JP', dir:  1 },
    { q: "You feel comfortable with open-ended processes that have no fixed or final outcome.", ax: 'JP', dir: -1 },
    { q: "A reliable routine and consistent structure helps you perform at your best.", ax: 'JP', dir:  1 },

    // ── SECTION 5: IDENTITY (AT) — 13 questions ──
    { q: "Once you make a decision, you rarely revisit or second-guess it.", ax: 'AT', dir:  1 },
    { q: "You sometimes replay past conversations, checking whether you said something wrong.", ax: 'AT', dir: -1 },
    { q: "You stay composed and grounded even when circumstances around you are going badly.", ax: 'AT', dir:  1 },
    { q: "You are noticeably affected by how others perceive or evaluate you.", ax: 'AT', dir: -1 },
    { q: "After a failure or rejection, you regain your equilibrium relatively quickly.", ax: 'AT', dir:  1 },
    { q: "You hold yourself to very high standards and feel uneasy when you fall short of them.", ax: 'AT', dir: -1 },
    { q: "You feel settled and secure in your sense of identity.", ax: 'AT', dir:  1 },
    { q: "You tend to worry about potential problems before they actually occur.", ax: 'AT', dir: -1 },
    { q: "You rarely feel a need to prove your worth or capabilities to other people.", ax: 'AT', dir:  1 },
    { q: "A critical comment can occupy your thoughts far longer than a positive one.", ax: 'AT', dir: -1 },
    { q: "You approach your overall life situation with contentment rather than restlessness.", ax: 'AT', dir:  1 },
    { q: "Minor setbacks or inconveniences can noticeably disrupt your mood or focus.", ax: 'AT', dir: -1 },
    { q: "You face new and unknown challenges with confidence rather than apprehension.", ax: 'AT', dir:  1 }
];

/* Map each question to its section index */
const AXIS_TO_SECTION = { EI: 0, SN: 1, TF: 2, JP: 3, AT: 4 };
const SECTION_QUESTIONS = [[], [], [], [], []];
ALL_QUESTIONS.forEach((q, gi) => {
    SECTION_QUESTIONS[AXIS_TO_SECTION[q.ax]].push({ ...q, gi });
});

/* ─────────────────────────────────────────────────────────────
   SCORING WEIGHTS
   val:  3 = strongly agree  → weight 1.5
         2 = agree            → weight 1.0
         1 = slightly agree   → weight 0.4
         0 = neutral          → 0.1 added to BOTH sides
        -1 = slightly disagree→ weight 0.4 (opposite)
        -2 = disagree         → weight 1.0 (opposite)
        -3 = strongly disagree→ weight 1.5 (opposite)
───────────────────────────────────────────────────────────── */
const WEIGHT_MAP = { 3: 1.5, 2: 1.0, 1: 0.4, 0: 0.1, '-1': 0.4, '-2': 1.0, '-3': 1.5 };

/* ─────────────────────────────────────────────────────────────
   ARCHETYPE DATA (16 types)
───────────────────────────────────────────────────────────── */
const ARCHETYPES = {
    "INTJ": {
        name: "The Architect",
        quote: "I don't need to be loud to be heard.",
        color: "#5b90d8",
        bio: "You are a rare configuration of relentless strategic vision and iron self-discipline. You see the world as a system of patterns to be understood, optimized, and transcended. Where others perceive complexity, you recognize structure waiting to be uncovered. You do not simply react to your environment — you design the conditions of your life with the same deliberateness a grandmaster applies to the board. You are simultaneously one of the most independent and most demanding people in any room.",
        pros: ["Long-range strategic thinking others rarely match", "Unwavering focus on goals even against social pressure", "Relentlessly self-improving and intellectually rigorous", "Independent — not easily swayed by consensus or popularity"],
        cons: ["Can appear cold, dismissive, or condescending about emotional concerns", "High internal standards become hypercritical standards for others", "Vulnerable to tunnel vision — executing a flawed plan with full conviction", "Struggles to ask for help or openly admit uncertainty"],
        functions: [
            { code: "Ni", name: "Introverted Intuition", role: "Dominant" },
            { code: "Te", name: "Extraverted Thinking", role: "Auxiliary" },
            { code: "Fi", name: "Introverted Feeling", role: "Tertiary" },
            { code: "Se", name: "Extraverted Sensing", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ni builds rich internal models of how the future will unfold. Te then deploys those models into the external world with ruthless efficiency. Your tertiary Fi gives you a private moral core that rarely surfaces, and your inferior Se — when triggered by stress — can manifest as uncharacteristic impulsiveness.",
        stressResponse: "Under acute stress, you grow sharply critical and biting — particularly toward perceived incompetence. In prolonged burnout, your inferior Se may emerge as sudden impulsiveness, sensory overindulgence, or an unexpected fixation on physical escape.",
        commStyle: "Precise and economical. You value accuracy over social lubrication and say exactly what you mean. You prefer substantive dialogue over pleasantries and can read as blunt to those who prefer warmer communication.",
        energyDrains: ["Extended social obligations with no intellectual substance", "Being micromanaged or having your competence doubted", "Environments where emotion routinely overrides logic", "Repetitive tasks with no room for structural improvement"],
        motivation: "To achieve mastery in your chosen domain and construct systems that operate with elegant, self-sustaining efficiency.",
        workplace: "You belong in roles requiring independent analysis, long-range strategy, and autonomous decision-making. You produce exceptional results when your competence is trusted and your time is your own. Micromanagement is not merely unpleasant — it is actively counterproductive to how you work.",
        parenting: "You raise independent thinkers. You encourage your children to question, analyze, and draw their own conclusions. You may struggle with the purely emotional demands of early parenting but grow deeply into the role as your children develop intellectually and can meet you on your level.",
        growth: "Emotional intelligence. You frequently mistake emotional expression for weakness or noise, but the feelings of others — and your own — carry real information. Learning to acknowledge, honor, and integrate the inner lives of people around you is your single most valuable area of development.",
        romanticMatches: "ENFP, ENTP. You need a partner who respects the sovereignty of your mind, challenges your thinking, and draws you out of your private world with genuine warmth rather than social pressure.",
        friendshipDynamics: "You form very few but very deep bonds, almost exclusively through shared intellectual passion or mutual respect earned over time. Small talk is tolerated; it is never genuinely enjoyed.",
        jobs: "Systems Architect, Neuroscientist, Corporate Strategist, Financial Engineer, Novelist, Intelligence Analyst",
        celebs: ["Christopher Nolan", "Nikola Tesla", "Friedrich Nietzsche", "Elon Musk", "Michelle Obama"]
    },
    "INTP": {
        name: "The Logician",
        quote: "Curiosity is my only compass.",
        color: "#9b74d4",
        bio: "You are deeply curious and relentlessly analytical. You love understanding the hidden mechanics beneath ideas — spotting logical inconsistencies others miss, mapping the invisible architecture of systems, and asking 'why?' until you reach bedrock. You live largely in your own mind, running parallel simulations of reality, and you are utterly open-minded — provided that what you're asked to accept makes logical sense.",
        pros: ["Brilliant at finding creative, non-obvious solutions", "Genuinely open-minded and intellectually adaptable", "Exceptional at spotting flaws in reasoning others accept", "Capable of deep, sustained focus on intellectually rich problems"],
        cons: ["Prone to analysis paralysis and perpetual revision", "Can be absent-minded about practical responsibilities", "Struggles to translate internal complexity into clear communication", "Tendency to abandon projects before reaching completion"],
        functions: [
            { code: "Ti", name: "Introverted Thinking", role: "Dominant" },
            { code: "Ne", name: "Extraverted Intuition", role: "Auxiliary" },
            { code: "Si", name: "Introverted Sensing", role: "Tertiary" },
            { code: "Fe", name: "Extraverted Feeling", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ti builds a precise, internally consistent logical framework for understanding everything. Ne then floods that framework with new possibilities and connections. Si anchors you to reliable past patterns, and your inferior Fe — often neglected — means you may struggle to communicate care in socially conventional ways.",
        stressResponse: "Under stress, you may become hypercritically dismissive of others' reasoning, or retreat so deeply into your head that you become functionally unavailable. Inferior Fe stress may surface as uncharacteristic emotional outbursts or an intense, anxious need for approval.",
        commStyle: "Precise and exploratory. You speak in conditionals, qualifications, and nested parentheses. You think out loud — frequently correcting yourself mid-sentence — and can be mistakenly perceived as indecisive when you are simply being thorough.",
        energyDrains: ["Social obligations requiring constant emotional performance", "Being rushed to a conclusion before analysis is complete", "Emotionally charged environments with no logical outlet", "Rigid structure that prevents independent exploration"],
        motivation: "To understand the underlying truth of things — to map the real mechanics of ideas, systems, and the universe — and to keep learning indefinitely.",
        workplace: "You need intellectual freedom and a relaxed atmosphere. You excel at generating novel ideas and identifying problems others can't see, but you strongly prefer handing execution off to someone else. Repetitive, structured work is draining; open-ended research is fuel.",
        parenting: "You are a curious, easy-going parent. You bond with your children through intellectual exploration, encourage them to ask 'why?' at every turn, and create an atmosphere where no question is too strange or too big.",
        growth: "Execution. A brilliant insight that never leaves your head changes nothing. Practice completing what you start — even imperfect completion is more valuable than perfect abandonment.",
        romanticMatches: "ENTJ, ENFJ. You do best with organized, warm partners who appreciate the depths of your mind but help keep you grounded and connected to the external world.",
        friendshipDynamics: "You are genuinely low-maintenance. You can go months without contact and then pick up exactly where you left off — usually mid-debate about something esoteric.",
        jobs: "Theoretical Physicist, Data Scientist, University Professor, Game Designer, Technical Philosopher",
        celebs: ["Albert Einstein", "Bill Gates", "Marie Curie", "Alan Turing", "Charles Darwin"]
    },
    "ENTJ": {
        name: "The Commander",
        quote: "Lead, follow, or step aside.",
        color: "#d4724e",
        bio: "You are a natural leader who sees the shortest path to a goal and will organize the world around you to reach it. You respect competence above almost everything else and have genuine zero tolerance for laziness, excuses, or inefficiency. You are decisive, direct, and relentlessly forward-moving — a force of nature in any organization or team that earns your investment.",
        pros: ["Commanding confidence and unshakeable forward momentum", "Exceptional at organizing complex systems and people", "Rapid, rational decision-making under pressure", "Long-term vision combined with tactical execution ability"],
        cons: ["Can be domineering, steamrolling people who disagree", "Struggles to tolerate what it perceives as incompetence or weakness", "Often neglects emotional health — their own and others'", "Impatience with process makes you a difficult collaborator"],
        functions: [
            { code: "Te", name: "Extraverted Thinking", role: "Dominant" },
            { code: "Ni", name: "Introverted Intuition", role: "Auxiliary" },
            { code: "Se", name: "Extraverted Sensing", role: "Tertiary" },
            { code: "Fi", name: "Introverted Feeling", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Te organizes the external world with ruthless efficiency, prioritizing measurable results. Ni provides the strategic foresight to see several moves ahead. Se gives you sharp situational awareness, and your inferior Fi — when triggered — can produce surprising emotional vulnerability or an intense, private crisis of values.",
        stressResponse: "Under stress, you become more controlling and less collaborative. You may grow cold and transactional. In deep burnout, inferior Fi can surface as dramatic emotional eruptions that seem wildly out of character to those who know you as unflappable.",
        commStyle: "Direct, decisive, and efficiency-focused. You have little patience for lengthy preambles or emotional hedging. You communicate in conclusions and next steps, which others may find inspiring or intimidating depending on their own style.",
        energyDrains: ["Indecision and excessive deliberation in others", "Emotional conversations that circle without resolution", "Environments where mediocrity is tolerated or rewarded", "Being under someone else's authority without genuine input"],
        motivation: "To achieve significant, measurable goals — to build organizations, solve large problems, and leave a visible mark on the systems and people you touch.",
        workplace: "You belong in leadership. You set the vision, delegate with clarity, and demand accountability. You elevate the people around you through the sheer force of your standards, but you must learn to pace yourself with those who need more than results.",
        parenting: "You are structured and high-expectation, but fiercely supportive of achievement. You push your children toward their highest potential and provide a model of what relentless effort looks like. Nurturing the purely emotional dimensions of parenting requires deliberate effort.",
        growth: "Patience and genuine empathy. People are not instruments. Slowing down to understand someone's inner experience — not just their outputs — is not weakness; it is the difference between a manager and a leader.",
        romanticMatches: "INTP, INFP. You seek a partnership built on mutual growth and authentic depth — someone who holds their own ground intellectually while offering you something your driven exterior rarely shows: genuine emotional softness.",
        friendshipDynamics: "You surround yourself with ambitious, capable people. You demonstrate care by helping them solve problems and advance their ambitions, not through emotional check-ins.",
        jobs: "CEO, Corporate Attorney, Management Consultant, Military General, Investment Banker",
        celebs: ["Steve Jobs", "Gordon Ramsay", "Margaret Thatcher", "Napoleon Bonaparte", "Franklin D. Roosevelt"]
    },
    "ENTP": {
        name: "The Debater",
        quote: "Every assumption is a debate waiting to happen.",
        color: "#5b90d8",
        bio: "You are a quick-fire thinker who lives at the intersection of ideas, challenges, and possibilities. You love arguing positions you don't even fully believe — not to be difficult, but because stress-testing ideas is how you discover which ones actually hold up. You are charismatic, endlessly curious, and constitutionally incapable of finding routine acceptable for long.",
        pros: ["Razor-sharp wit and genuine intellectual agility", "World-class brainstormer who generates ten ideas before others find one", "Fearless in the face of unconventional paths or controversy", "Highly adaptable — thrives in fast-changing, complex environments"],
        cons: ["Starts significantly more than it finishes", "Can debate for sport in ways that alienate sincere people", "Gets bored during implementation and abandons projects at critical stages", "May use intellectual superiority as armor against emotional intimacy"],
        functions: [
            { code: "Ne", name: "Extraverted Intuition", role: "Dominant" },
            { code: "Ti", name: "Introverted Thinking", role: "Auxiliary" },
            { code: "Fe", name: "Extraverted Feeling", role: "Tertiary" },
            { code: "Si", name: "Introverted Sensing", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ne constantly scans the world for new possibilities, patterns, and connections — it is never satisfied and always moving. Ti then stress-tests those ideas for internal logical consistency. Your tertiary Fe means you're more socially attuned than you often admit, and inferior Si means routine feels like a slow death.",
        stressResponse: "Under stress, you become more scattered, more contrarian, and harder to be around. In deep burnout, inferior Si surfaces as uncharacteristic rigid routine, obsession with physical health, or nostalgic fixation on the past.",
        commStyle: "Rapid, wide-ranging, and energetically associative. You speak in ideas and arguments that leap across topics. You play devil's advocate naturally, which requires people who know you to distinguish performance from genuine belief.",
        energyDrains: ["Routine, repetitive work with no intellectual novelty", "Being forced to implement without being able to iterate", "Social environments where conformity is demanded", "Having to justify your thinking to people who won't engage with it"],
        motivation: "To explore every possibility, challenge every assumption, and remain permanently at the frontier of what's interesting.",
        workplace: "You need a dynamic, fast-moving environment. You are the ultimate conceptual architect and pitch artist — someone else needs to own execution. You shine in startup culture, law, research, or any arena where rapid pivoting is an asset.",
        parenting: "You are a stimulating, unconventional parent. You teach your children to question authority, think independently, and delight in the strangeness of the world. Providing emotional constancy is your conscious challenge.",
        growth: "Finishing. Your challenge isn't starting — you start magnificently. It's pushing through the boring, technically demanding middle of a project to deliver something real. Every incomplete idea is a promise you broke to yourself.",
        romanticMatches: "INFJ, INTJ. You want a partner who can genuinely keep up with your mind, provides calm depth you rarely allow yourself, and calls you on your intellectual games with love rather than frustration.",
        friendshipDynamics: "You are the instigator. You keep friend groups alive with unexpected adventures, provocative ideas, and debates that go until 3am. You bond through sparring, not sentiment.",
        jobs: "Serial Entrepreneur, Trial Lawyer, Creative Director, Product Strategist, Science Journalist",
        celebs: ["Mark Twain", "Leonardo da Vinci", "Thomas Edison", "Jon Stewart", "Sacha Baron Cohen"]
    },
    "INFJ": {
        name: "The Advocate",
        quote: "Still waters run very, very deep.",
        color: "#9b74d4",
        bio: "You are the rarest of configurations: simultaneously deeply empathetic and highly systematic. You understand people at a level that often feels almost psychic, yet you organize your inner world with the precision of an architect. You are guided by a quiet, unshakeable moral compass — and when something violates your values, you will pursue your position with an intensity that surprises everyone who has only seen your gentle surface.",
        pros: ["Profoundly insightful about human motivation and behavior", "Rare combination of empathy and strategic thinking", "Fiercely principled and genuinely inspiring to those who know you", "Creative, visionary, and able to articulate complex human truths"],
        cons: ["Prone to severe burnout from absorbing others' emotional pain", "Perfectionism becomes paralysis under pressure", "Intensely private — genuine closeness is offered to very few", "The 'door slam' — when pushed past limits, can cut people off completely"],
        functions: [
            { code: "Ni", name: "Introverted Intuition", role: "Dominant" },
            { code: "Fe", name: "Extraverted Feeling", role: "Auxiliary" },
            { code: "Ti", name: "Introverted Thinking", role: "Tertiary" },
            { code: "Se", name: "Extraverted Sensing", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ni synthesizes experience into rich, symbolic insight about how things will unfold. Fe then channels that insight into genuine care for others. Tertiary Ti provides a critical inner voice that checks your conclusions, and inferior Se means you can neglect your physical needs for long periods when absorbed in a mission.",
        stressResponse: "Under stress, you can become uncharacteristically critical and cold, expressing frustration in sharp, unusually direct ways. In severe burnout, inferior Se may push you toward sensory overload, physical illness, or impulsive behaviors out of character with your usual careful deliberateness.",
        commStyle: "Warmly intentional and symbolically rich. You often communicate in metaphors, parable, and carefully chosen language. You listen with extraordinary depth and are often the first to identify what someone is really saying beneath what they actually said.",
        energyDrains: ["Environments of persistent conflict or emotional manipulation", "Being asked to perform socially without time to recover", "Work that feels meaningless or morally disconnected", "Having your insights dismissed or not taken seriously"],
        motivation: "To find deep meaning in existence and contribute something that helps other people reach their genuine potential — not just succeed, but become more fully themselves.",
        workplace: "You want your work to matter in a way you can feel. You thrive in quiet, mission-driven environments where your unusual combination of empathy and vision is recognized and used. You do not fare well in emotionally toxic organizations.",
        parenting: "You are a deeply attuned, intentional parent focused on your child's moral and emotional development. You create a home of warmth, safety, and meaning. Your struggle is giving your child freedom to make mistakes without absorbing their pain as your own.",
        growth: "Boundaries. Your gift for empathy becomes a liability without them. You cannot fix everyone, and the attempt will eventually hollow you out. Learning to love people from a sustainable distance is not abandonment — it is wisdom.",
        romanticMatches: "ENTP, ENFP. You are looking for a rare soulmate connection — someone who brings genuine joy and lightness into your often-serious inner world, but who also respects the depths you protect so carefully.",
        friendshipDynamics: "You are the friend people turn to with their real problems. You listen with extraordinary care, offer rare insight, and remember every significant detail. You are deeply loyal to a tiny number of people and deeply private about yourself to almost everyone.",
        jobs: "Clinical Psychologist, Non-profit Director, Author, Spiritual Director, Human Rights Attorney",
        celebs: ["Nelson Mandela", "Carl Jung", "Lady Gaga", "Fyodor Dostoevsky", "Martin Luther King Jr."]
    },
    "INFP": {
        name: "The Mediator",
        quote: "To thine own self be true.",
        color: "#4daf86",
        bio: "You are a creative, deeply compassionate idealist driven by an inner moral vision that never switches off. You are drawn to meaning, beauty, and authenticity in all things. While you appear quiet and reserved on the outside, your inner life is extraordinarily rich — filled with powerful emotion, vivid imagination, and a yearning for a life that truly means something. You are one of the few people genuinely motivated not by status or approval, but by the sense that you lived honestly.",
        pros: ["Deeply empathetic and capable of unconditional acceptance", "Exceptionally creative and powerfully imaginative", "Fiercely loyal to authentic values — cannot be bought or pressured into compromise", "Brings warmth, depth, and genuine care to every relationship"],
        cons: ["Takes criticism personally, even when it's clearly about work, not self", "Struggles with the mundane, practical, structural demands of life", "Tends toward isolation when emotionally overwhelmed", "Idealism can lead to avoidance of necessary conflict"],
        functions: [
            { code: "Fi", name: "Introverted Feeling", role: "Dominant" },
            { code: "Ne", name: "Extraverted Intuition", role: "Auxiliary" },
            { code: "Si", name: "Introverted Sensing", role: "Tertiary" },
            { code: "Te", name: "Extraverted Thinking", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Fi is an internal moral compass of extraordinary sensitivity — you feel the weight of every value-conflict as a physical reality. Ne gives you a constant stream of creative connections, possibilities, and imagined futures. Si anchors you to meaningful past experiences, and inferior Te means structured, goal-driven execution often feels foreign and draining.",
        stressResponse: "Under stress, you can become hypersensitive and withdraw completely. In severe stress, inferior Te may surface as harsh, sudden outbursts of criticism that feel alien to your usual gentleness — often followed by intense guilt.",
        commStyle: "Indirect, metaphorical, and emotionally resonant. You communicate through stories, imagery, and carefully chosen words that carry layers of meaning. You listen with profound attention and offer rare non-judgmental presence.",
        energyDrains: ["Conflict and interpersonal disharmony with no resolution in sight", "Environments that prioritize profit over people or purpose", "Being asked to compromise your core values for practical reasons", "Highly competitive, hierarchical social dynamics"],
        motivation: "To live a life that is entirely authentic and aligned with your deepest personal values — one that feels genuinely yours and leaves something real and meaningful behind.",
        workplace: "You need creative freedom, a sense of purpose, and alignment between your work and your values. Corporate environments that demand performance without meaning are draining. You thrive in roles where you can craft, counsel, or contribute to something that matters.",
        parenting: "You are a warm, deeply accepting parent who creates a home where your children feel entirely safe to be themselves. You actively encourage emotional authenticity and self-expression. Your challenge is maintaining necessary structure and consistency.",
        growth: "Confrontation. You avoid conflict so consistently that you allow people to treat you poorly rather than face a difficult conversation. Learning to advocate for yourself — to say the hard thing with love — is both your greatest challenge and your most liberating growth.",
        romanticMatches: "ENFJ, ENTJ. You are a devoted, deeply feeling partner who wants a relationship with genuine soulfulness — someone who provides both emotional resonance and the grounded stability your dreaming nature benefits from.",
        friendshipDynamics: "You are a profoundly loyal, non-judgmental companion. You prefer intimate one-on-one connection to large gatherings and offer a level of genuine acceptance that is genuinely rare.",
        jobs: "Author, Poet, Therapist, Art Director, Non-Profit Founder, Documentary Filmmaker",
        celebs: ["J.R.R. Tolkien", "Keanu Reeves", "William Shakespeare", "Virginia Woolf", "Princess Diana"]
    },
    "ENFJ": {
        name: "The Protagonist",
        quote: "The best thing I can do is help you become your best.",
        color: "#d4724e",
        bio: "You are a charismatic, warm natural leader who exists to bring out the best in the people around you. You read the emotional temperature of every room instantly and step in — often instinctively — to make sure people feel heard, included, and motivated. You don't just lead; you genuinely inspire, and you often see the potential in people before they see it themselves.",
        pros: ["Extraordinarily charismatic and naturally inspiring", "Exceptional at reading emotional undercurrents and responding skillfully", "Highly organized and reliable — you deliver on what you promise", "Deeply invested in the growth and wellbeing of those you lead"],
        cons: ["Struggles to maintain boundaries between your needs and others'", "Takes on too many responsibilities until you hit a wall", "Can be too optimistic about people, ignoring warning signs", "Difficulty receiving care — you give it far more naturally than you accept it"],
        functions: [
            { code: "Fe", name: "Extraverted Feeling", role: "Dominant" },
            { code: "Ni", name: "Introverted Intuition", role: "Auxiliary" },
            { code: "Se", name: "Extraverted Sensing", role: "Tertiary" },
            { code: "Ti", name: "Introverted Thinking", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Fe naturally harmonizes the emotional environment around you — you feel the group's needs almost automatically. Ni provides deep insight into where people and situations are heading. Se keeps you attuned to the present moment, and inferior Ti means extended analytical work done in isolation can be draining.",
        stressResponse: "Under stress, you may become uncharacteristically controlling or manipulative in your attempts to manage people's emotions. In burnout, inferior Ti surfaces as harsh, unusually critical internal self-judgment that contradicts your warm external presentation.",
        commStyle: "Warm, emotionally fluent, and motivating. You are a natural public speaker and one-on-one connector. You remember the personal details that matter to people and use them to build genuine rapport with almost everyone you meet.",
        energyDrains: ["Persistent interpersonal conflict without resolution", "Environments where people are treated as means rather than ends", "Having your genuine care mistaken for manipulation or performance", "Being unable to help someone who clearly needs it"],
        motivation: "To inspire and lead others toward something better than where they started — and to build deep, reciprocal relationships along the way.",
        workplace: "You belong in collaborative, people-facing leadership. You shine in mentoring, teaching, counseling, and any role where you can lift others. Public-facing roles that require genuine connection are where you generate your best work.",
        parenting: "You are your child's most devoted champion. You notice everything they feel, celebrate every step forward, and maintain a warm, structured home where they feel genuinely loved and seen. Your challenge is allowing them to struggle without rushing to fix everything.",
        growth: "Self-care that is not contingent on others' approval. You spend so much energy sustaining others that you can run empty without noticing. Your needs are not secondary to everyone else's — they are part of what makes you sustainable.",
        romanticMatches: "INFP, ISFP. You are a devoted, attentive partner who invests deeply in the shared life you build. You need a partner who actively reciprocates care rather than simply receiving it.",
        friendshipDynamics: "You are the gravitational center of your social world. You plan the celebrations, hold the difficult conversations, and give the most memorable words of encouragement. You are the friend everyone calls at 2am.",
        jobs: "Teacher, HR Director, Non-Profit CEO, Therapist, Sales Leader, Documentary Subject",
        celebs: ["Oprah Winfrey", "Barack Obama", "Jennifer Lawrence", "Ben Affleck", "Abraham Lincoln"]
    },
    "ENFP": {
        name: "The Campaigner",
        quote: "Every person is a universe worth exploring.",
        color: "#4daf86",
        bio: "You are energetic, enthusiastic, and constitutionally open to life. You see the world as a vast web of connections, people, and possibilities — and you find genuine delight in almost all of it. You make people feel genuinely seen and fascinating in your presence. While you have enormous warmth, your intellectual curiosity is equally fierce — you do not want to collect experiences alone; you want to understand them.",
        pros: ["Infectious enthusiasm and genuine warmth toward people", "Exceptional communicators who can move and motivate others", "Creatively agile and full of genuinely novel ideas", "Able to connect with an extraordinary range of personalities"],
        cons: ["Struggles with sustained focus on anything that stops being interesting", "Overcommits regularly and can burn people's trust with abandoned promises", "Highly reactive emotionally — can escalate situations unintentionally", "Has difficulty with the unglamorous mechanical work of seeing things through"],
        functions: [
            { code: "Ne", name: "Extraverted Intuition", role: "Dominant" },
            { code: "Fi", name: "Introverted Feeling", role: "Auxiliary" },
            { code: "Te", name: "Extraverted Thinking", role: "Tertiary" },
            { code: "Si", name: "Introverted Sensing", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ne generates a constant flow of ideas, possibilities, and human connections. Fi then filters these through a deeply personal value system. Tertiary Te helps you organize and act when motivation is high, and inferior Si means routine feels like restriction — though ignoring it entirely has real costs.",
        stressResponse: "Under acute stress, you can become scattered, emotionally reactive, and inconsistent. In deep burnout, inferior Si surfaces as rigid, obsessive routine — the very thing you normally flee — or intense physical anxiety and hypochondria.",
        commStyle: "Vivid, associative, and emotionally engaging. You speak in metaphors, leap between topics with surprising coherence, and have a remarkable gift for making people feel immediately interesting and understood.",
        energyDrains: ["Routine that never changes and demands nothing of your imagination", "Environments that punish emotional expression or creative deviation", "Being tied to a single task for extended periods without variety", "Social politics, hierarchy, or performative professionalism"],
        motivation: "To connect deeply with people, experience the full range of what life offers, and pursue ideas that feel genuinely alive and meaningful.",
        workplace: "You thrive in dynamic roles where you're talking to people, generating ideas, and moving between projects. Networking, storytelling, and creative strategy are where your natural gifts meet real-world value. Rigid administration will exhaust you.",
        parenting: "You are a playful, imaginative parent who turns ordinary life into adventure. Your children grow up feeling deeply loved and wonderfully free. Your challenge is maintaining the consistency and structure that children also genuinely need.",
        growth: "Discipline and sustained follow-through. You begin things magnificently. The work is to stay when it stops being exciting — because the best things in life are built in those unromantic middle chapters you tend to skip.",
        romanticMatches: "INTJ, INFJ. You experience love as an adventure and seek a partner who grounds your beautiful chaos without constraining your essential nature. Someone who takes you seriously intellectually as well as emotionally.",
        friendshipDynamics: "You are the ultimate hype person. You have friends from every walk of life, remember everyone's name, and make each person feel like the most interesting one in the room.",
        jobs: "Journalist, Actor, Advertising Creative, Startup Founder, Human Rights Advocate",
        celebs: ["Robin Williams", "Walt Disney", "Ellen DeGeneres", "Will Smith", "Quentin Tarantino"]
    },
    "ISTJ": {
        name: "The Logistician",
        quote: "If it's worth doing, it's worth doing right.",
        color: "#5b90d8",
        bio: "You are the backbone of every organization and relationship lucky enough to have you. You believe in hard work, personal responsibility, and doing things correctly — not because someone is watching, but because that is simply how things should be done. You are patient, precise, and intensely reliable in a world that increasingly commodifies reliability. You don't talk about what you'll do. You do it.",
        pros: ["The most dependable, trustworthy person in almost any group", "Meticulous attention to detail with rare accuracy and thoroughness", "Calm and practically brilliant during crises that paralyze others", "Deep loyalty to people and institutions that earn their trust"],
        cons: ["Resistant to change even when change is clearly necessary", "Can be rigid and judgmental toward those who break rules or structure", "Struggles with emotional expression and vulnerability", "Risk aversion can prevent necessary innovation or growth"],
        functions: [
            { code: "Si", name: "Introverted Sensing", role: "Dominant" },
            { code: "Te", name: "Extraverted Thinking", role: "Auxiliary" },
            { code: "Fi", name: "Introverted Feeling", role: "Tertiary" },
            { code: "Ne", name: "Extraverted Intuition", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Si stores a rich internal library of reliable past experiences and uses them as the gold standard for navigating the present. Te then applies that reference library to the external world with efficiency and organization. Your tertiary Fi gives you quiet but genuine personal values, and inferior Ne means open-ended uncertainty feels unsettling rather than exciting.",
        stressResponse: "Under stress, you become more rigid, rule-bound, and resistant. In deep burnout, inferior Ne can surface as catastrophic thinking — suddenly imagining every possible thing that could go wrong simultaneously.",
        commStyle: "Direct, factual, and unhurried. You communicate through specific examples, documented precedent, and clear expectations. You don't embellish and you don't appreciate when others do.",
        energyDrains: ["Sudden, unexplained changes to established plans or processes", "Being asked to operate without clear guidelines or precedent", "Environments where accountability is inconsistent or absent", "Emotional unpredictability in the people around you"],
        motivation: "To maintain order and reliability, fulfill every responsibility you've accepted, and create a stable, secure life for yourself and those who depend on you.",
        workplace: "You are the spine of any organization. You thrive with clear structure, defined responsibility, and metrics that actually measure real performance. You are the person who actually reads the manual — and usually finds the error no one else noticed.",
        parenting: "You provide a deeply stable, structured home with consistent expectations and real security. You teach your children that responsibility is not a burden — it is what gives life its backbone.",
        growth: "Flexibility. Not all rules apply equally to all circumstances, and not everyone who does things differently is wrong. Learning to adapt when the situation genuinely calls for it is both challenging and liberating.",
        romanticMatches: "ESTP, ESFP. You demonstrate love through steady, concrete action — fixing the problem, paying the bill, showing up. You are most compatible with partners who recognize this as the profound devotion it is.",
        friendshipDynamics: "You are the least flashy and most reliable friend anyone could have. If you say you'll be there, you will be there. If someone needs help at 5am on a Tuesday, you are already in the car.",
        jobs: "Accountant, Military Officer, Civil Engineer, Operations Manager, Insurance Actuary",
        celebs: ["George Washington", "Angela Merkel", "Queen Elizabeth II", "Natalie Portman", "Jeff Bezos"]
    },
    "ISFJ": {
        name: "The Defender",
        quote: "To protect and serve those I love.",
        color: "#4daf86",
        bio: "You are the quiet, tireless guardian of the people you love. You remember the details that matter — the food someone dislikes, the anniversary everyone else forgot, the thing they said once that revealed they were struggling. You work hard and consistently, rarely for recognition, mostly because it is simply what you believe good people do. You are the warm, steady presence that holds groups and families together without ever demanding credit for doing so.",
        pros: ["Deeply supportive and reliable in ways most people never are", "Exceptional memory for people's personal histories and preferences", "Patient, dedicated worker who consistently produces high-quality results", "Warm and genuinely caring — makes everyone around them feel safe"],
        cons: ["Takes on others' burdens until personal breakdown, then crashes quietly", "Extremely sensitive to criticism and internalizes it as identity-level failure", "Deep resistance to necessary change, particularly to beloved traditions", "Difficulty asserting needs — asks for nothing and then feels quietly depleted"],
        functions: [
            { code: "Si", name: "Introverted Sensing", role: "Dominant" },
            { code: "Fe", name: "Extraverted Feeling", role: "Auxiliary" },
            { code: "Ti", name: "Introverted Thinking", role: "Tertiary" },
            { code: "Ne", name: "Extraverted Intuition", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Si stores a rich internal archive of experience and memory, providing deep continuity between past and present. Fe attunes you to the emotional needs of others with striking sensitivity. Tertiary Ti gives you a quiet logical capacity that often goes unrecognized, and inferior Ne means uncertainty and open-ended change feel genuinely threatening rather than exciting.",
        stressResponse: "Under stress, you become more withdrawn, self-critical, and anxious. In deep burnout, inferior Ne can produce sudden, uncharacteristic pessimism about the future — catastrophizing scenarios you don't normally entertain.",
        commStyle: "Warm, attentive, and specific. You show up with the relevant detail, remember what matters, and communicate with genuine care. You avoid direct confrontation and may express dissatisfaction through changed behavior rather than direct words.",
        energyDrains: ["Conflict and persistent interpersonal tension", "Being asked to change established structures without adequate reason", "Feeling taken for granted by the people you consistently show up for", "Chaotic, unpredictable social environments"],
        motivation: "To care for the people you love, maintain the traditions and structures that create belonging, and ensure that the people around you feel genuinely safe.",
        workplace: "You are extraordinarily diligent and consistently reliable. You thrive in stable, structured environments with clearly defined expectations. You prefer working behind the scenes and are often the invisible foundation everyone else's success is built on.",
        parenting: "You are an intensely nurturing, protective parent who creates a home of genuine warmth, consistency, and safety. Your children know without question that they are loved and that you will always be there. Your challenge is allowing them the freedom to make their own mistakes.",
        growth: "Saying no. You accept too much because you want to help, but accepting everything eventually produces resentment — and then collapse. Protecting your own energy is not selfishness; it is the prerequisite for sustainable care.",
        romanticMatches: "ESTP, ESFP. You are a devoted, attentive partner who expresses love through steady care, remembered details, and quiet sacrifice. You need a partner who actively appreciates rather than passively receives.",
        friendshipDynamics: "You are the practical, caring parent of your friend group. You make sure everyone got home safely, you remember the birthday, and you have snacks. You are the one who actually follows through.",
        jobs: "Registered Nurse, Elementary School Teacher, Office Administrator, Medical Social Worker",
        celebs: ["Mother Teresa", "Beyoncé", "Kate Middleton", "Vin Diesel", "Rosa Parks"]
    },
    "ESTJ": {
        name: "The Executive",
        quote: "Get organized or get out of the way.",
        color: "#d4724e",
        bio: "You are structured, decisive, and intensely dedicated. You believe that success comes from following proven principles, maintaining high standards, and refusing to cut corners — even when it's inconvenient. You are a natural manager and enforcer of expectations, and you bring order to every space you inhabit. You don't lead by inspiration alone; you lead by showing everyone exactly what an organized, accountable person looks like in practice.",
        pros: ["Exceptionally reliable, organized, and consistently high-performing", "Direct and honest — people always know exactly where they stand with you", "Natural administrator who can take a chaotic system and impose structure", "Deeply committed to fair and consistent application of standards"],
        cons: ["Inflexible — deeply resistant to deviation from established procedures", "Can be overbearing when managing people who operate differently", "Lacks patience for emotional processing in professional settings", "Struggles to see the value of approaches that don't have proven precedents"],
        functions: [
            { code: "Te", name: "Extraverted Thinking", role: "Dominant" },
            { code: "Si", name: "Introverted Sensing", role: "Auxiliary" },
            { code: "Ne", name: "Extraverted Intuition", role: "Tertiary" },
            { code: "Fi", name: "Introverted Feeling", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Te organizes the external world according to clear standards and measurable results. Si reinforces this with reliable historical precedent. Tertiary Ne gives you occasional creative flashes, and inferior Fi means your private emotional life is substantial — but rarely acknowledged or expressed.",
        stressResponse: "Under severe stress, you may become controlling, harshly critical, and dismissive of anything that doesn't fit your framework. Inferior Fi burnout surfaces as sudden emotional vulnerability, self-doubt, and an unexpected collapse of the confident external structure.",
        commStyle: "Direct, organized, and results-focused. You communicate with clarity and expect others to do the same. Ambiguity in communication or instruction is something you find actively irritating.",
        energyDrains: ["Inconsistent application of rules or standards", "People who agree verbally but don't follow through on actions", "Poorly run meetings with no clear agenda or outcomes", "Emotional reasoning used to override practical logic"],
        motivation: "To organize the world around you, achieve measurable results, and maintain a standard of excellence and accountability in everything you touch.",
        workplace: "You belong in management. You set the standard, delegate clearly, track progress, and hold people accountable. You are the reason projects actually get completed on time and to spec.",
        parenting: "You run a structured household with high expectations and clear consequences. You teach your children that reliability, respect, and hard work are not optional — and you model all three.",
        growth: "Empathy as information. People's emotional states affect their performance and capacity — ignoring this doesn't make it false, it just means you're working with incomplete data. Learning to receive the emotional dimension of situations will make you a significantly more effective leader.",
        romanticMatches: "ISTP, ISFP. You value stability, honesty, and shared practical goals. You need a partner who respects your sense of order and offers the warmth and groundedness that complements your structure.",
        friendshipDynamics: "You are the planner and the organizer. The reservations are made, the itinerary exists, and everyone shows up on time because of you. You are the reason the group actually goes on the trip.",
        jobs: "COO, Project Manager, Judge, Financial Controller, Real Estate Developer",
        celebs: ["Frank Sinatra", "Judge Judy Sheindlin", "John D. Rockefeller", "Sonia Sotomayor", "Lyndon B. Johnson"]
    },
    "ESFJ": {
        name: "The Consul",
        quote: "Life is simply better when we do it together.",
        color: "#4daf86",
        bio: "You are warmth and social intelligence made animate. You are acutely tuned to the needs and feelings of the people around you, and you invest genuinely and consistently in the relationships that matter to you. You believe in community, belonging, and the importance of showing up — and you back that belief with real, consistent action. You make people feel seen and included in ways they carry with them long after the moment has passed.",
        pros: ["Exceptional warmth and genuine attentiveness to the people around you", "Highly organized and reliable — promises made are promises kept", "Natural connector who builds community effortlessly and generously", "Loyal, consistent, and deeply invested in shared wellbeing"],
        cons: ["Base self-worth on external validation to a problematic degree", "Difficulty handling disapproval, even from people whose opinion shouldn't matter", "Can prioritize harmony over honest communication", "Inflexible about established traditions, even when adaptation is needed"],
        functions: [
            { code: "Fe", name: "Extraverted Feeling", role: "Dominant" },
            { code: "Si", name: "Introverted Sensing", role: "Auxiliary" },
            { code: "Ne", name: "Extraverted Intuition", role: "Tertiary" },
            { code: "Ti", name: "Introverted Thinking", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Fe naturally harmonizes the emotional atmosphere of groups and attunes you to social expectation. Si anchors you to trusted tradition and reliable past experience. Tertiary Ne occasionally challenges the conventional, and inferior Ti means extended logical analysis done in emotional isolation is genuinely draining.",
        stressResponse: "Under stress, you become hypersensitive to perceived rejection or social exclusion, and may overextend yourself trying to manage everyone's emotional state. Inferior Ti burnout appears as uncharacteristic harsh self-criticism or a sudden confrontational, logically rigid position on something.",
        commStyle: "Warm, inclusive, and socially fluent. You communicate with consistent eye contact, remembered personal details, and genuine responsiveness. You are a natural host in conversation — making others feel welcome rather than evaluated.",
        energyDrains: ["Persistent conflict with someone in your social world", "Being criticized or rejected in a public context", "Environments without social warmth or community connection", "Feeling like your genuine care is being interpreted as performance"],
        motivation: "To be genuinely loved and connected, to build community wherever you go, and to ensure the people around you are happy and cared for.",
        workplace: "You are exceptional in roles requiring sustained human engagement — healthcare, education, human resources, events, and community management. You create team cultures where people actually want to show up.",
        parenting: "You are deeply involved, warm, and organized. You plan the birthday parties, attend every recital, and create a home full of real warmth. Your challenge is allowing your children the space to fail, disagree with you, and develop their own independent preferences.",
        growth: "Internal validation. Your wellbeing cannot be entirely contingent on the approval of others — some of whom will always find something to criticize. Learning to know your own worth independent of how you're currently being received is the foundation of everything.",
        romanticMatches: "ISFP, ISTP. You are an attentive, devoted partner who expresses love through consistent care, shared traditions, and a deeply maintained home. You need reciprocal verbal and emotional affirmation.",
        friendshipDynamics: "Your home is the gathering place. You organize the dinners, remember everyone's dietary restrictions, and are the first to notice if something is wrong. You are the social infrastructure the group quietly depends on.",
        jobs: "Events Director, Pediatric Nurse, HR Manager, School Counselor, Public Relations Director",
        celebs: ["Taylor Swift", "Jennifer Garner", "Bill Clinton", "Monica from Friends (fictional)", "Elton John"]
    },
    "ISTP": {
        name: "The Virtuoso",
        quote: "I'll figure it out when I get there.",
        color: "#5b90d8",
        bio: "You are a quiet, supremely competent problem-solver. You understand how things work through direct engagement — you take the machine apart to see what's inside, and you put it back together knowing exactly why each piece is where it is. You are unshakeable in a crisis because you respond to facts, not to the emotional charge facts carry. You possess a combination of pragmatic intelligence and physical capability that makes you indispensable when something actually needs to be fixed.",
        pros: ["Entirely calm and focused under pressure that paralyzes others", "Exceptional at improvisation and hands-on problem resolution", "Highly adaptable — thrives in rapidly changing, unpredictable situations", "Self-sufficient and privately resourceful in ways that rarely get announced"],
        cons: ["Emotionally distant — can seem indifferent to people who need warmth", "Gets bored in environments that demand sustained routine", "Commitment to long-term plans feels genuinely constraining", "Private to a fault — rarely communicates what they actually need"],
        functions: [
            { code: "Ti", name: "Introverted Thinking", role: "Dominant" },
            { code: "Se", name: "Extraverted Sensing", role: "Auxiliary" },
            { code: "Ni", name: "Introverted Intuition", role: "Tertiary" },
            { code: "Fe", name: "Extraverted Feeling", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Ti builds precise internal models of how systems — mechanical, logical, social — actually operate. Se gives you sharp, real-time awareness of your physical environment. Tertiary Ni occasionally produces flashes of insight about where things are heading, and inferior Fe means expressing emotional care in socially conventional ways requires genuine effort.",
        stressResponse: "Under significant stress, you may grow sharply critical and withdraw completely. In deep burnout, inferior Fe erupts unexpectedly — an emotional outburst completely at odds with your usual detached composure, followed by embarrassment and re-withdrawal.",
        commStyle: "Economical and concrete. You communicate what is necessary and nothing more. You are genuinely not performing stoicism — you simply have a very high threshold for what feels worth expressing verbally.",
        energyDrains: ["Mandatory social performance with no practical purpose", "Sitting in meetings discussing things that could be resolved by action", "Environments that demand emotional transparency on a schedule", "Extended commitment to a plan before you can see how it will actually unfold"],
        motivation: "To master your tools, understand your environment fully, and maintain the personal freedom to engage with the world entirely on your own terms.",
        workplace: "You need a hands-on, constantly variable environment. You solve problems as they emerge and you do it well. Being asked to sit still and follow a prescribed process all day is not inefficiency on your part — it is a category mismatch.",
        parenting: "You are a patient, calm parent who bonds with your children through shared activity — building things, playing games, fixing things together. You are less comfortable with the purely verbal-emotional dimensions of parenting but show up consistently through action.",
        growth: "Verbal communication of needs and feelings. Not everything can be shown through action. Telling the people who matter to you what you actually feel — even imperfectly — changes the quality of your relationships fundamentally.",
        romanticMatches: "ESTJ, ESFJ. You need a partner who understands your need for space and doesn't interpret your silence as absence of feeling. Someone who appreciates what you do without needing you to perform what you feel.",
        friendshipDynamics: "You have a small number of friends who share your interests. You connect through doing — gaming, building, sport, adventure. The relationship doesn't require constant maintenance and is more resilient because of it.",
        jobs: "Mechanical Engineer, Pilot, Forensic Specialist, Military EOD Technician, Software Tester",
        celebs: ["Clint Eastwood", "Michael Jordan", "Bruce Lee", "Scarlett Johansson", "Tom Cruise"]
    },
    "ISFP": {
        name: "The Adventurer",
        quote: "I live in the colors others walk past.",
        color: "#9b74d4",
        bio: "You are a quietly vibrant, deeply sensory artist of experience. You live in the present moment more completely than almost anyone else, and you express your authentic inner life not through words but through how you move, create, dress, and inhabit your environment. You are intensely private about what truly matters to you, yet you offer a level of non-judgmental warmth and acceptance in your personal relationships that is genuinely rare.",
        pros: ["Exquisitely attuned to beauty, aesthetics, and sensory experience", "Deeply empathetic — people feel instinctively accepted in your presence", "Genuinely open-minded and adaptable to changing situations", "Fiercely loyal and privately devoted to the people you love"],
        cons: ["Struggles significantly with long-term planning and future orientation", "Highly sensitive to criticism, which can feel like rejection of self", "Conflict avoidance leads to unexpressed resentment over time", "Can be unpredictable or withdraw without warning when overwhelmed"],
        functions: [
            { code: "Fi", name: "Introverted Feeling", role: "Dominant" },
            { code: "Se", name: "Extraverted Sensing", role: "Auxiliary" },
            { code: "Ni", name: "Introverted Intuition", role: "Tertiary" },
            { code: "Te", name: "Extraverted Thinking", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Fi is an exceptionally sensitive internal moral compass that experiences value-conflicts with genuine physical intensity. Se grounds you in the vivid, sensory present — you notice beauty others overlook. Tertiary Ni provides occasional quiet insight about trajectories, and inferior Te means structured, externally driven execution can feel genuinely alien.",
        stressResponse: "Under stress, you may withdraw without explanation, become hypersensitive to any perceived criticism, or lash out in ways that surprise you as much as anyone else. Inferior Te can surface as harsh, rigid, sudden outbursts of criticism that contradict your usual acceptance.",
        commStyle: "Gentle, non-verbal, and expressively physical. You communicate comfort, care, and connection through gesture, presence, and aesthetic creation more naturally than through words. Your verbal communication is intentional and often more powerful for its rarity.",
        energyDrains: ["Conflict without resolution or respect", "Highly structured, routine environments with no room for personal expression", "Being told how to feel or being judged for how you feel", "Long-range, abstract planning with no tangible creative output"],
        motivation: "To experience the full richness of life as it actually happens, and to express your authentic inner world in ways that feel genuinely true to who you are.",
        workplace: "You need creative latitude, flexibility, and an environment where your aesthetic sensibility is treated as an asset. Closely monitored, heavily structured environments suppress what makes you exceptional.",
        parenting: "You are a gentle, intensely devoted parent who gives your children the gift of feeling unconditionally accepted. You create space for emotional expression and sensory exploration. Your challenge is providing the consistent structure children also genuinely require.",
        growth: "Future orientation. Living in the present moment is not a flaw — it is a gift. But systematically avoiding the future creates real-world consequences that eventually arrive regardless. Learning to plan, even lightly, is an act of care toward your future self.",
        romanticMatches: "ESFJ, ESTJ. You are a passionately devoted partner who communicates love through shared experience, physical presence, and spontaneous gesture. You need a partner who can appreciate your depth without demanding you perform it.",
        friendshipDynamics: "You are a quietly loyal, deeply accepting companion. You avoid drama and prefer intimate settings — a great meal, a long walk, something beautiful. You don't maintain friendships through volume of contact; you maintain them through depth of presence.",
        jobs: "Fashion Designer, Fine Artist, Chef, Wildlife Photographer, Interior Designer",
        celebs: ["Frida Kahlo", "Prince", "Jimi Hendrix", "Lana Del Rey", "Keanu Reeves' energy"]
    },
    "ESTP": {
        name: "The Entrepreneur",
        quote: "While others are thinking, I'm already moving.",
        color: "#d4724e",
        bio: "You are bold, perceptive, and immediately action-oriented. You read situations faster than almost anyone, know instinctively how to work a room, and have a talent for negotiation, improvisation, and crisis response that is difficult to teach. You are at your best when the stakes are real, the timeline is compressed, and no one has yet figured out what to do — that is precisely when you come into your own.",
        pros: ["Razor-sharp situational awareness and people-reading ability", "Fearlessly decisive and action-oriented under genuine pressure", "Highly charismatic — commands attention without demanding it", "Practically gifted at finding immediate, workable solutions"],
        cons: ["Impulsivity can produce short-term wins at long-term cost", "Risk tolerance exceeds what is prudent with notable frequency", "Can be insensitive to how blunt directness affects others", "Boredom with routine leads to self-sabotage of stable situations"],
        functions: [
            { code: "Se", name: "Extraverted Sensing", role: "Dominant" },
            { code: "Ti", name: "Introverted Thinking", role: "Auxiliary" },
            { code: "Fe", name: "Extraverted Feeling", role: "Tertiary" },
            { code: "Ni", name: "Introverted Intuition", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Se gives you extraordinary real-time awareness of your physical and social environment — you see and respond to what is happening right now with exceptional speed. Ti then applies logical analysis to that information. Tertiary Fe makes you more socially aware than you often appear, and inferior Ni means long-term pattern recognition and future planning require deliberate effort.",
        stressResponse: "Under pressure, you may become increasingly impulsive and risk-prone. In deep stress, inferior Ni surfaces as sudden, uncharacteristic catastrophic thinking about the future — dark visions that feel more certain than they are.",
        commStyle: "Direct, high-energy, and highly contextual. You speak in concrete examples, read the room continuously, and adjust your approach in real time. You communicate best in person, where you can use your full social toolkit.",
        energyDrains: ["Sitting still when action is available", "Long theoretical discussions without practical application", "Paperwork, bureaucracy, and administrative process", "Environments where performance and risk-taking are penalized"],
        motivation: "To take immediate, decisive action, solve the problem that's actually in front of you right now, and experience the rush that comes from operating at full capacity.",
        workplace: "You need high stakes, real-time feedback, and freedom to move. You are a natural negotiator, troubleshooter, and salesperson. Any role that demands you sit still, be patient, and wait for a process to unfold is wasting your actual talent.",
        parenting: "You are an energetic, action-oriented parent. You bond with your children through physical activity, practical teaching, and adventure. You teach them to be tough, resourceful, and unafraid of the real world.",
        growth: "Long-term thinking. Your impulsivity gets results. But developing the habit of asking 'what does this cost me in six months?' before acting will save you from being repeatedly surprised by consequences you could have seen coming.",
        romanticMatches: "ISFJ, ISTJ. You want an exciting, dynamic relationship with genuine chemistry. You need a partner who can keep up with your energy and provides real-world grounding without suppressing your essential nature.",
        friendshipDynamics: "You are the person who makes sure nobody is bored. You organize the spontaneous trip, know everyone in the venue, and turn any situation into something worth having been there for.",
        jobs: "Sales Director, Paramedic, Entrepreneur, Stock Trader, Crisis Negotiator",
        celebs: ["Ernest Hemingway", "Madonna", "Samuel L. Jackson", "Donald Trump", "Mike Tyson"]
    },
    "ESFP": {
        name: "The Entertainer",
        quote: "If you're not having fun, you're not paying attention.",
        color: "#c49a3c",
        bio: "You are spontaneous, vibrant, and genuinely, infectiously alive. You love being in the center of a room full of people who are all having the time of their lives — and you have the rare gift of making that happen. You are not performing joy; you are genuinely experiencing it at a higher frequency than most people and you want to share every bit of it. You are also far more perceptive than you appear — you notice what people feel before they say it.",
        pros: ["Magnetic energy and social confidence that puts everyone at ease", "Highly perceptive of others' emotions and immediate needs", "Generous, spontaneous, and unfailingly enthusiastic", "Brings practical, cheerful problem-solving to everyday challenges"],
        cons: ["Avoids difficult emotions or serious conversations until they become crises", "Struggles to maintain focus on anything that stops being immediately engaging", "Can overextend financially or emotionally in pursuit of good experiences", "Impulsive decision-making — the mood matters too much to the outcome"],
        functions: [
            { code: "Se", name: "Extraverted Sensing", role: "Dominant" },
            { code: "Fi", name: "Introverted Feeling", role: "Auxiliary" },
            { code: "Te", name: "Extraverted Thinking", role: "Tertiary" },
            { code: "Ni", name: "Introverted Intuition", role: "Inferior" }
        ],
        functionsDesc: "Your dominant Se gives you extraordinary real-time awareness of everything happening in your environment — you are fully present in the way most people only aspire to be. Fi grounds this in genuine personal values and emotional authenticity. Tertiary Te helps you organize when the moment demands it, and inferior Ni means the long-term future feels abstract in ways the present never does.",
        stressResponse: "Under stress, you may escalate emotionally and seek escape through social distraction or sensory pleasure. In deep burnout, inferior Ni can produce sudden, uncharacteristic dark visions about the future — a nihilistic collapse that feels foreign to your usual brightness.",
        commStyle: "Warm, expressive, and physically present. You communicate with your whole body, respond to emotional cues instantly, and have a natural storytelling ability that makes even mundane events feel worth hearing about.",
        energyDrains: ["Isolation, silence, and prolonged absence of social stimulation", "Environments that require emotional suppression as a professional norm", "Long theoretical discussions with no practical payoff", "Being forced to confront problems you'd rather delay"],
        motivation: "To experience and share joy, connection, and the full, vivid spectacle of being alive — and to make sure no one around you misses it.",
        workplace: "You need a high-contact, high-energy environment. You are brilliant at customer experience, performance, hospitality, healthcare, and anywhere that your genuine warmth and energy can be directed at real people in real time.",
        parenting: "Your home is loud, warm, and full of laughter. You are a deeply affectionate parent who makes childhood feel like an adventure. Your challenge is providing the quiet consistency and long-range structure that children also genuinely need.",
        growth: "Facing difficulty head-on. You have a pattern of hoping problems will resolve themselves if you don't look directly at them. They don't. Learning to stay present with discomfort — instead of social-distancing from it — is where your real growth lives.",
        romanticMatches: "ISTJ, ISFJ. You are an expressive, affectionate partner who wants a relationship primarily defined by genuine joy, shared experience, and love freely expressed. You need a partner who grounds you without dimming you.",
        friendshipDynamics: "You are the hype person, the planner of unplanned evenings, and the reason the group has memories worth having. You are the most generous friend in the room and you make sure no one feels left out.",
        jobs: "Event Coordinator, Actor, Sales Executive, Emergency Nurse, Tour Guide",
        celebs: ["Marilyn Monroe", "Elton John", "Serena Williams", "Will Ferrell", "Lizzo"]
    }
};

/* ═══════════════════════════════════════════════════════════════
   APP STATE
═══════════════════════════════════════════════════════════════ */
let state = {
    phase: 'landing',       // landing | section-intro | question | section-complete | results
    section: 0,             // 0–4
    qIdx: 0,                // index within current section's questions
    answers: {},            // globalIdx → val (sparse map; supports back/re-answer)
    scores: { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0, A:0, T_var:0 }
};

/* ═══════════════════════════════════════════════════════════════
   SCORING ENGINE
═══════════════════════════════════════════════════════════════ */
function recalcScores() {
    const sc = { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0, A:0, T_var:0 };
    ALL_QUESTIONS.forEach((q, gi) => {
        if (!(gi in state.answers)) return;
        const val = state.answers[gi];
        const w = WEIGHT_MAP[Math.abs(val)] || 0;
        const ax = q.ax;

        if (val === 0) {
            // Neutral: add small equal weight to both sides
            const nw = WEIGHT_MAP[0];
            if (ax==='EI') { sc.E+=nw; sc.I+=nw; }
            if (ax==='SN') { sc.S+=nw; sc.N+=nw; }
            if (ax==='TF') { sc.T+=nw; sc.F+=nw; }
            if (ax==='JP') { sc.J+=nw; sc.P+=nw; }
            if (ax==='AT') { sc.A+=nw; sc.T_var+=nw; }
            return;
        }

        const goesLeft = (val > 0 && q.dir === 1) || (val < 0 && q.dir === -1);
        if (ax==='EI') { if(goesLeft) sc.E+=w; else sc.I+=w; }
        if (ax==='SN') { if(goesLeft) sc.S+=w; else sc.N+=w; }
        if (ax==='TF') { if(goesLeft) sc.T+=w; else sc.F+=w; }
        if (ax==='JP') { if(goesLeft) sc.J+=w; else sc.P+=w; }
        if (ax==='AT') { if(goesLeft) sc.A+=w; else sc.T_var+=w; }
    });
    state.scores = sc;
}

function pct(left, right) {
    const total = left + right;
    if (total === 0) return 50;
    // Apply mild sigmoid smoothing to prevent extreme 95-5 splits from small sample sizes
    const raw = left / total;
    const smoothed = 0.5 + (raw - 0.5) * 0.92;
    return Math.round(smoothed * 100);
}

function getTypeCode() {
    const sc = state.scores;
    let type = '';
    type += sc.E >= sc.I ? 'E' : 'I';
    type += sc.S >= sc.N ? 'S' : 'N';
    type += sc.T >= sc.F ? 'T' : 'F';
    type += sc.J >= sc.P ? 'J' : 'P';
    const variant = sc.A >= sc.T_var ? '-A' : '-T';
    return { type, variant, full: type + variant };
}

/* ═══════════════════════════════════════════════════════════════
   PAGE NAVIGATION
═══════════════════════════════════════════════════════════════ */
function showPage(id) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function setAmbient(color) {
    document.getElementById('ambient-glow').style.background =
        `radial-gradient(ellipse, ${color}18 0%, transparent 70%)`;
}

function setSectionColor(color) {
    document.documentElement.style.setProperty('--section-color', color);
    setAmbient(color);
}

/* ─── Landing ─── */
function goLanding() {
    state.phase = 'landing';
    setSectionColor('var(--gold)');
    showPage('page-landing');
}

/* ─── Section Intro ─── */
function goSectionIntro(sIdx) {
    state.section = sIdx;
    state.qIdx = 0;
    state.phase = 'section-intro';

    const sec = SECTIONS[sIdx];
    setSectionColor(sec.color);

    document.getElementById('intro-badge').textContent = `Section ${sIdx + 1} of 5`;
    document.getElementById('intro-sigil').innerHTML = sec.sigil;
    document.getElementById('intro-title').textContent = sec.title;
    document.getElementById('intro-axis').textContent = sec.axis;
    document.getElementById('intro-desc').textContent = sec.desc;
    document.getElementById('intro-count').textContent = sec.count;
    document.getElementById('btn-begin-label').textContent = sIdx === 0 ? 'Begin Section' : 'Continue';

    showPage('page-section-intro');
    window.scrollTo(0, 0);
}

/* ─── Question ─── */
function goQuestion(sIdx, qIdx) {
    state.section = sIdx;
    state.qIdx = qIdx;
    state.phase = 'question';

    const sec = SECTIONS[sIdx];
    const secQs = SECTION_QUESTIONS[sIdx];
    const q = secQs[qIdx];
    const total = secQs.length;

    setSectionColor(sec.color);

    document.getElementById('q-section-label').textContent = sec.title;
    document.getElementById('q-progress-label').textContent = `${qIdx + 1} / ${total}`;
    document.getElementById('q-number-display').textContent = String(qIdx + 1).padStart(2, '0');
    document.getElementById('q-text').textContent = `"${q.q}"`;

    const fill = ((qIdx) / total) * 100;
    document.getElementById('q-track-fill').style.width = `${fill}%`;

    renderScale(q.gi);
    showPage('page-question');
    window.scrollTo(0, 0);
}

function renderScale(gi) {
    const container = document.getElementById('scale-row');
    container.innerHTML = '';
    const currentVal = gi in state.answers ? state.answers[gi] : null;

    const btns = [
        { val: 3,  cls: 'a3', aria: 'Strongly agree' },
        { val: 2,  cls: 'a2', aria: 'Agree' },
        { val: 1,  cls: 'a1', aria: 'Slightly agree' },
        { val: 0,  cls: 'n0', aria: 'Neutral' },
        { val: -1, cls: 'd1', aria: 'Slightly disagree' },
        { val: -2, cls: 'd2', aria: 'Disagree' },
        { val: -3, cls: 'd3', aria: 'Strongly disagree' }
    ];

    btns.forEach(b => {
        const btn = document.createElement('button');
        btn.className = `sb ${b.cls}`;
        btn.setAttribute('aria-label', b.aria);
        if (currentVal !== null && currentVal === b.val) btn.classList.add('picked');

        btn.addEventListener('click', () => {
            container.querySelectorAll('.sb').forEach(el => el.classList.remove('picked'));
            btn.classList.add('picked');
            setTimeout(() => handleAnswer(gi, b.val), 200);
        });

        container.appendChild(btn);
    });
}

function handleAnswer(gi, val) {
    state.answers[gi] = val;
    recalcScores();

    const secQs = SECTION_QUESTIONS[state.section];

    if (state.qIdx < secQs.length - 1) {
        goQuestion(state.section, state.qIdx + 1);
    } else {
        goSectionComplete(state.section);
    }
}

/* ─── Back from question ─── */
function backFromQuestion() {
    if (state.qIdx > 0) {
        goQuestion(state.section, state.qIdx - 1);
    } else {
        goSectionIntro(state.section);
    }
}

/* ─── Back from section intro ─── */
function backFromSectionIntro() {
    if (state.section === 0) {
        goLanding();
    } else {
        // Go to last question of previous section
        const prevSec = state.section - 1;
        const prevSecQs = SECTION_QUESTIONS[prevSec];
        goQuestion(prevSec, prevSecQs.length - 1);
    }
}

/* ─── Section Complete ─── */
function goSectionComplete(sIdx) {
    state.phase = 'section-complete';
    const sec = SECTIONS[sIdx];
    setSectionColor(sec.color);

    document.getElementById('complete-title').textContent = sec.title;

    // Show section-specific bar
    const barArea = document.getElementById('complete-bar-area');
    barArea.innerHTML = '';

    const sc = state.scores;
    let L, R, LLabel, RLabel;
    if (sec.id === 'EI') { L=sc.E; R=sc.I; LLabel='Extraverted'; RLabel='Introverted'; }
    else if (sec.id === 'SN') { L=sc.S; R=sc.N; LLabel='Sensing'; RLabel='Intuitive'; }
    else if (sec.id === 'TF') { L=sc.T; R=sc.F; LLabel='Thinking'; RLabel='Feeling'; }
    else if (sec.id === 'JP') { L=sc.J; R=sc.P; LLabel='Judging'; RLabel='Perceiving'; }
    else { L=sc.A; R=sc.T_var; LLabel='Assertive'; RLabel='Turbulent'; }

    const lp = pct(L, R);
    const rp = 100 - lp;

    const row = document.createElement('div');
    row.className = 'complete-bar-row';
    row.innerHTML = `
        <span class="complete-bar-label">${LLabel}</span>
        <span class="complete-bar-pct">${lp}%</span>
        <div class="complete-bar-track">
            <div class="complete-bar-seg-l" style="width:0%"></div>
            <div class="complete-bar-seg-r" style="width:0%"></div>
        </div>
        <span class="complete-bar-pct">${rp}%</span>
        <span class="complete-bar-label right">${RLabel}</span>
    `;
    barArea.appendChild(row);

    // Animate bars after paint
    requestAnimationFrame(() => {
        setTimeout(() => {
            row.querySelector('.complete-bar-seg-l').style.width = `${lp}%`;
            row.querySelector('.complete-bar-seg-r').style.width = `${rp}%`;
        }, 80);
    });

    const isLast = sIdx === 4;
    document.getElementById('complete-next-hint').textContent = isLast
        ? 'Assessment complete — preparing results…'
        : `Next: ${SECTIONS[sIdx + 1].title}`;
    document.getElementById('btn-continue-label').textContent = isLast ? 'View Results' : 'Continue';

    showPage('page-section-complete');
    window.scrollTo(0, 0);
}

/* ─── Continue from section complete ─── */
function continueFromSectionComplete() {
    if (state.section < 4) {
        goSectionIntro(state.section + 1);
    } else {
        buildAndShowResults();
    }
}

/* ═══════════════════════════════════════════════════════════════
   RESULTS ENGINE
═══════════════════════════════════════════════════════════════ */
function buildAndShowResults() {
    recalcScores();
    const { type, variant, full } = getTypeCode();
    const arc = ARCHETYPES[type];

    setSectionColor(arc.color);
    document.documentElement.style.setProperty('--type-color', arc.color);

    // Hero
    document.getElementById('res-archetype-name').textContent = arc.name;
    document.getElementById('res-type-code').textContent = full;
    document.getElementById('res-quote').textContent = `"${arc.quote}"`;
    document.getElementById('hero-sigil-bg').innerHTML = SECTIONS[0].sigil; // decorative

    // Spectrum
    const sc = state.scores;
    const axesData = [
        { lScore: sc.E, rScore: sc.I, lName: 'Extraverted', rName: 'Introverted' },
        { lScore: sc.S, rScore: sc.N, lName: 'Sensing',     rName: 'Intuitive' },
        { lScore: sc.T, rScore: sc.F, lName: 'Thinking',    rName: 'Feeling' },
        { lScore: sc.J, rScore: sc.P, lName: 'Judging',     rName: 'Perceiving' },
        { lScore: sc.A, rScore: sc.T_var, lName: 'Assertive', rName: 'Turbulent' }
    ];

    const specRows = document.getElementById('spectrum-rows');
    specRows.innerHTML = '';
    axesData.forEach(ax => {
        const lp = pct(ax.lScore, ax.rScore);
        const rp = 100 - lp;
        const row = document.createElement('div');
        row.className = 'spectrum-row';
        row.innerHTML = `
            <span class="spec-lname">${ax.lName}</span>
            <span class="spec-lpct">${lp}%</span>
            <div class="spec-bar">
                <div class="spec-bar-l" style="width:0%"></div>
                <div class="spec-bar-r" style="width:0%"></div>
            </div>
            <span class="spec-rpct">${rp}%</span>
            <span class="spec-rname">${ax.rName}</span>
        `;
        specRows.appendChild(row);
    });

    // Text fields
    document.getElementById('res-bio').textContent = arc.bio;

    const prosList = document.getElementById('res-pros');
    prosList.innerHTML = '';
    arc.pros.forEach(p => { const li = document.createElement('li'); li.textContent = p; prosList.appendChild(li); });

    const consList = document.getElementById('res-cons');
    consList.innerHTML = '';
    arc.cons.forEach(c => { const li = document.createElement('li'); li.textContent = c; consList.appendChild(li); });

    // Functions
    document.getElementById('res-functions-desc').textContent = arc.functionsDesc;
    const fnStack = document.getElementById('res-functions');
    fnStack.innerHTML = '';
    arc.functions.forEach(fn => {
        const chip = document.createElement('div');
        chip.className = 'fn-chip';
        chip.innerHTML = `
            <span class="fn-code">${fn.code}</span>
            <span class="fn-name">${fn.name}</span>
            <span class="fn-role">${fn.role}</span>
        `;
        fnStack.appendChild(chip);
    });

    document.getElementById('res-stress').textContent = arc.stressResponse;
    document.getElementById('res-comm').textContent = arc.commStyle;

    const drainList = document.getElementById('res-drains');
    drainList.innerHTML = '';
    arc.energyDrains.forEach(d => { const li = document.createElement('li'); li.textContent = d; drainList.appendChild(li); });

    document.getElementById('res-motivation').textContent = arc.motivation;
    document.getElementById('res-jobs').textContent = arc.jobs;
    document.getElementById('res-workplace').textContent = arc.workplace;
    document.getElementById('res-parenting').textContent = arc.parenting;
    document.getElementById('res-romance').textContent = arc.romanticMatches;
    document.getElementById('res-friendship').textContent = arc.friendshipDynamics;
    document.getElementById('res-growth').textContent = arc.growth;

    const celebGrid = document.getElementById('res-celebs');
    celebGrid.innerHTML = '';
    arc.celebs.forEach(c => {
        const chip = document.createElement('div');
        chip.className = 'celeb-chip';
        chip.textContent = c;
        celebGrid.appendChild(chip);
    });

    state.phase = 'results';
    showPage('page-results');
    window.scrollTo(0, 0);

    // Animate spectrum bars after paint
    requestAnimationFrame(() => {
        setTimeout(() => {
            document.querySelectorAll('.spec-bar-l').forEach((el, i) => {
                const lp = pct(axesData[i].lScore, axesData[i].rScore);
                el.style.width = `${lp}%`;
            });
            document.querySelectorAll('.spec-bar-r').forEach((el, i) => {
                const rp = 100 - pct(axesData[i].lScore, axesData[i].rScore);
                el.style.width = `${rp}%`;
            });
        }, 120);
    });
}

/* ═══════════════════════════════════════════════════════════════
   CODEX
═══════════════════════════════════════════════════════════════ */
function buildCodex() {
    const list = document.getElementById('codex-list');
    const panel = document.getElementById('codex-panel');
    if (list.children.length > 0) return; // already built

    const typeOrder = ["INTJ","INTP","ENTJ","ENTP","INFJ","INFP","ENFJ","ENFP",
                        "ISTJ","ISFJ","ESTJ","ESFJ","ISTP","ISFP","ESTP","ESFP"];

    typeOrder.forEach((key, idx) => {
        const arc = ARCHETYPES[key];
        const item = document.createElement('div');
        item.className = 'codex-list-item';
        item.innerHTML = `<div class="c-code">${key}</div><div class="c-name">${arc.name}</div>`;

        const showDetail = () => {
            document.querySelectorAll('.codex-list-item').forEach(el => el.classList.remove('active'));
            item.classList.add('active');
            panel.innerHTML = `
                <h2>${key}</h2>
                <h4>${arc.name}</h4>
                <p><strong>Core Identity:</strong> ${arc.bio.substring(0, 320)}…</p>
                <p><strong>Core Drive:</strong> ${arc.motivation}</p>
                <p><strong>Strengths:</strong> ${arc.pros.join(' · ')}</p>
                <p><strong>Growth Edge:</strong> ${arc.growth}</p>
                <p><strong>Notable Entities:</strong> ${arc.celebs.join(', ')}</p>
            `;
        };

        item.addEventListener('mouseenter', showDetail);
        item.addEventListener('click', showDetail);
        list.appendChild(item);

        if (idx === 0) showDetail();
    });
}

/* ═══════════════════════════════════════════════════════════════
   INITIALISATION
═══════════════════════════════════════════════════════════════ */
function init() {
    /* Landing → Section 0 intro */
    document.getElementById('btn-start').addEventListener('click', () => goSectionIntro(0));

    /* Section intro: back */
    document.getElementById('btn-back-intro').addEventListener('click', backFromSectionIntro);

    /* Section intro: begin */
    document.getElementById('btn-begin-section').addEventListener('click', () => {
        goQuestion(state.section, state.qIdx);
    });

    /* Question: back */
    document.getElementById('btn-back-question').addEventListener('click', backFromQuestion);

    /* Section complete: continue */
    document.getElementById('btn-continue-section').addEventListener('click', continueFromSectionComplete);

    /* Results: restart */
    document.getElementById('btn-restart').addEventListener('click', () => {
        state = {
            phase: 'landing', section: 0, qIdx: 0,
            answers: {},
            scores: { E:0, I:0, S:0, N:0, T:0, F:0, J:0, P:0, A:0, T_var:0 }
        };
        document.documentElement.style.setProperty('--type-color', 'var(--gold)');
        goLanding();
    });

    /* Codex modal */
    document.getElementById('btn-codex').addEventListener('click', () => {
        buildCodex();
        document.getElementById('modal-codex').classList.add('open');
    });
    document.getElementById('btn-close-codex').addEventListener('click', () => {
        document.getElementById('modal-codex').classList.remove('open');
    });
    document.getElementById('modal-codex').addEventListener('click', (e) => {
        if (e.target === document.getElementById('modal-codex')) {
            document.getElementById('modal-codex').classList.remove('open');
        }
    });
}

document.addEventListener('DOMContentLoaded', init);