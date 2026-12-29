/* =========================================================
   ScholarPath — portfolio prototype
   Vanilla JavaScript | localStorage | no backend required

   IMPORTANT:
   - Catalogue entries are examples, not verified live calls.
   - Check every requirement and deadline on the official page.
   - "Profile alignment" is not an admission probability.
   - Admin/review controls are local to this browser only.
   ========================================================= */

"use strict";

const STORAGE = {
    profile: "scholarpath_profile_v2",
    tracker: "scholarpath_tracker_v2",
    compare: "scholarpath_compare_v2",
    theme: "scholarpath_theme_v2",
    reviews: "scholarpath_local_reviews_v1"
};

const EXPERIENCE_OPTIONS = [
    "Volunteering",
    "Leadership",
    "Olympiads",
    "Research",
    "Internship",
    "Programming projects",
    "Entrepreneurship",
    "Publications",
    "Awards"
];

const TRACKER_STATUSES = [
    "Interested",
    "Saved",
    "Preparing documents",
    "In progress",
    "Submitted",
    "Interview",
    "Accepted",
    "Rejected"
];

const DOCUMENTS = [
    "Passport / ID",
    "Academic transcripts",
    "Motivation letter",
    "CV",
    "Recommendation letters",
    "Language certificate"
];

const APPLICATION_STEPS = [
    "Open the official website and read the current call for applications.",
    "Check nationality, degree level, age, language and subject requirements.",
    "Check whether a separate university admission application is required.",
    "Create an account on the official application platform, if required.",
    "Prepare academic transcripts and identification documents.",
    "Draft a motivation letter or personal statement for the exact prompt.",
    "Request recommendation letters well before the deadline.",
    "Prepare any required language certificate or test results.",
    "Review every field and attachment before submitting.",
    "Save confirmation details and monitor the official application portal."
];

/*
 * This is a demonstration catalogue.
 * Programme names and official homepages are included as starting points.
 * Eligibility, funding details, deadlines and country-specific rules must
 * be checked on the relevant official page before publication as verified.
 */
const SCHOLARSHIPS = [
    {
        id: "chevening",
        name: "Chevening Scholarships",
        provider: "UK Government",
        country: "United Kingdom",
        levels: ["Master's"],
        fields: ["Any field"],
        funding: "Full",
        experienceFriendly: false,
        language: "English",
        summary: "A UK government scholarship programme for eligible one-year master's study. Check the current country-specific call and work-experience rules.",
        officialUrl: "https://www.chevening.org/",
        sourceNote: "Country-specific eligibility and application windows apply."
    },
    {
        id: "daad",
        name: "DAAD Scholarships",
        provider: "German Academic Exchange Service",
        country: "Germany",
        levels: ["Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Varies",
        experienceFriendly: false,
        language: "English / German",
        summary: "DAAD offers multiple scholarship schemes. Requirements, funding and deadlines differ by programme and applicant country.",
        officialUrl: "https://www.daad.de/en/studying-in-germany/scholarships/",
        sourceNote: "Search the official DAAD scholarship database for the exact programme."
    },
    {
        id: "fulbright",
        name: "Fulbright Foreign Student Program",
        provider: "U.S. Government",
        country: "United States",
        levels: ["Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Varies",
        experienceFriendly: false,
        language: "English",
        summary: "A programme supporting eligible international graduate students. Availability and application rules depend on the applicant's home country.",
        officialUrl: "https://foreign.fulbrightonline.org/",
        sourceNote: "Check the relevant U.S. Embassy or Fulbright Commission in your country."
    },
    {
        id: "gks",
        name: "Global Korea Scholarship (GKS)",
        provider: "Government of the Republic of Korea",
        country: "South Korea",
        levels: ["Bachelor's", "Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: true,
        language: "Korean / English",
        summary: "A Korean government scholarship programme with undergraduate and graduate tracks. The annual guidelines explain participating universities and eligibility.",
        officialUrl: "https://www.studyinkorea.go.kr/",
        sourceNote: "Embassy-track and university-track procedures may differ."
    },
    {
        id: "mext",
        name: "MEXT Scholarship",
        provider: "Government of Japan",
        country: "Japan",
        levels: ["Bachelor's", "Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: true,
        language: "Japanese / English",
        summary: "Japanese government scholarships offered through different categories and application routes.",
        officialUrl: "https://www.studyinjapan.go.jp/en/",
        sourceNote: "Check the category, embassy instructions and current recruitment schedule."
    },
    {
        id: "turkiye",
        name: "Türkiye Scholarships",
        provider: "Government of Türkiye",
        country: "Türkiye",
        levels: ["Bachelor's", "Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: true,
        language: "Turkish / English",
        summary: "A government-funded scholarship programme for international students. Application requirements depend on degree level and the annual call.",
        officialUrl: "https://www.turkiyeburslari.gov.tr/",
        sourceNote: "Confirm age, academic achievement and programme-specific conditions in the current call."
    },
    {
        id: "csc",
        name: "Chinese Government Scholarship",
        provider: "China Scholarship Council",
        country: "China",
        levels: ["Bachelor's", "Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Varies",
        experienceFriendly: false,
        language: "Chinese / English",
        summary: "A group of scholarship routes for study in China. Application channels and available programmes vary by university and country.",
        officialUrl: "https://www.campuschina.org/",
        sourceNote: "Confirm the scholarship category and language of instruction with the host university."
    },
    {
        id: "erasmus",
        name: "Erasmus Mundus Joint Masters",
        provider: "European Union",
        country: "Multiple European countries",
        levels: ["Master's"],
        fields: ["Various fields"],
        funding: "Varies",
        experienceFriendly: false,
        language: "Usually English; varies",
        summary: "International joint master's programmes delivered by consortia of higher education institutions. Scholarship availability and deadlines are programme-specific.",
        officialUrl: "https://erasmus-plus.ec.europa.eu/opportunities/opportunities-for-individuals/students/erasmus-mundus-joint-masters",
        sourceNote: "Search the official catalogue and check each consortium's application page."
    },
    {
        id: "hungaricum",
        name: "Stipendium Hungaricum",
        provider: "Government of Hungary",
        country: "Hungary",
        levels: ["Bachelor's", "Master's", "PhD"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: true,
        language: "English / Hungarian",
        summary: "A Hungarian government scholarship scheme with participating study programmes and sending-partner procedures.",
        officialUrl: "https://stipendiumhungaricum.hu/",
        sourceNote: "The sending partner may set additional steps or an earlier deadline."
    },
    {
        id: "swedish",
        name: "Swedish Institute Scholarships",
        provider: "Swedish Institute",
        country: "Sweden",
        levels: ["Master's"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: false,
        language: "English",
        summary: "Scholarships for eligible master's applicants from selected countries. Country eligibility and professional/leadership criteria must be checked.",
        officialUrl: "https://si.se/en/apply/scholarships/",
        sourceNote: "Check the current eligible-country list and application sequence."
    },
    {
        id: "australia-awards",
        name: "Australia Awards Scholarships",
        provider: "Australian Government (DFAT)",
        country: "Australia",
        levels: ["Master's"],
        fields: ["Various fields"],
        funding: "Full",
        experienceFriendly: false,
        language: "English",
        summary: "Australian government awards for eligible partner countries and priority fields. Country profiles define the applicable conditions.",
        officialUrl: "https://www.dfat.gov.au/people-to-people/australia-awards",
        sourceNote: "Check whether your country participates and review its country-specific profile."
    }
];

/* -------------------- Safe storage -------------------- */

function readStorage(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : JSON.parse(value);
    } catch (error) {
        console.warn("ScholarPath could not read local data:", key, error);
        return fallback;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.warn("ScholarPath could not save local data:", key, error);
        showToast("Your browser could not save this change. Check storage settings.");
        return false;
    }
}

function migrateLegacyData() {
    const oldProfile = readStorage("pr", null);
    const oldTracker = readStorage("tr", null);
    const oldCompare = readStorage("cmp", null);

    if (!localStorage.getItem(STORAGE.profile) && oldProfile) {
        writeStorage(STORAGE.profile, {
            nationality: oldProfile.nat || "",
            gpa: oldProfile.gpa || "",
            degree: oldProfile.lv || "Bachelor's",
            field: oldProfile.field || "",
            ielts: oldProfile.ielts || "",
            experience: Array.isArray(oldProfile.ex) ? oldProfile.ex : []
        });
    }

    if (!localStorage.getItem(STORAGE.tracker) && oldTracker && typeof oldTracker === "object") {
        const migrated = {};
        Object.entries(oldTracker).forEach(([id, item]) => {
            if (!SCHOLARSHIPS.some(s => s.id === id)) return;
            migrated[id] = {
                status: item?.st || "Saved",
                documents: Array.isArray(item?.docs) ? item.docs : [],
                notes: item?.nt || "",
                link: item?.lk || ""
            };
        });
        writeStorage(STORAGE.tracker, migrated);
    }

    if (!localStorage.getItem(STORAGE.compare) && Array.isArray(oldCompare)) {
        writeStorage(STORAGE.compare, oldCompare.filter(id => SCHOLARSHIPS.some(s => s.id === id)).slice(0, 4));
    }
}

migrateLegacyData();

let profile = readStorage(STORAGE.profile, {
    nationality: "",
    gpa: "",
    degree: "Bachelor's",
    field: "",
    ielts: "",
    experience: []
});

if (!profile || typeof profile !== "object" || Array.isArray(profile)) {
    profile = { nationality: "", gpa: "", degree: "Bachelor's", field: "", ielts: "", experience: [] };
}
if (!Array.isArray(profile.experience)) profile.experience = [];

let tracker = readStorage(STORAGE.tracker, {});
if (!tracker || typeof tracker !== "object" || Array.isArray(tracker)) tracker = {};

let compareList = readStorage(STORAGE.compare, []);
if (!Array.isArray(compareList)) compareList = [];
compareList = compareList.filter(id => SCHOLARSHIPS.some(item => item.id === id)).slice(0, 4);

let localReviews = readStorage(STORAGE.reviews, {});
if (!localReviews || typeof localReviews !== "object" || Array.isArray(localReviews)) localReviews = {};

let eligibilityResult = null;

let filters = {
    query: "",
    country: "",
    degree: "",
    funding: "",
    experienceFriendly: false,
    language: "",
    deadline: ""
};

let toastTimer = null;

/* -------------------- Helpers -------------------- */

const $ = selector => document.querySelector(selector);

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}

function safeExternalURL(value) {
    try {
        const url = new URL(String(value));
        return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch {
        return "";
    }
}

function getScholarship(id) {
    return SCHOLARSHIPS.find(item => item.id === id);
}

function ensureTrackerEntry(id) {
    if (!tracker[id]) {
        tracker[id] = {
            status: "Saved",
            documents: [],
            notes: "",
            link: ""
        };
    }

    if (!Array.isArray(tracker[id].documents)) tracker[id].documents = [];
    if (!TRACKER_STATUSES.includes(tracker[id].status)) tracker[id].status = "Saved";
    if (typeof tracker[id].notes !== "string") tracker[id].notes = "";
    if (typeof tracker[id].link !== "string") tracker[id].link = "";

    return tracker[id];
}

function showToast(message) {
    let toast = $("#sp-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "sp-toast";
        toast.setAttribute("role", "status");
        toast.setAttribute("aria-live", "polite");
        toast.style.cssText = [
            "position:fixed",
            "bottom:20px",
            "left:50%",
            "transform:translateX(-50%)",
            "z-index:1000",
            "max-width:calc(100% - 32px)",
            "padding:11px 16px",
            "border-radius:10px",
            "background:var(--nv)",
            "color:white",
            "box-shadow:0 8px 24px rgba(0,0,0,.18)",
            "font-size:14px"
        ].join(";");
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.hidden = false;

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 2800);
}

function officialLink(item, label = "Official website") {
    const url = safeExternalURL(item.officialUrl);
    if (!url) return '<span class="mu">Official link unavailable</span>';

    return `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} ↗</a>`;
}

function isSaved(id) {
    return Object.prototype.hasOwnProperty.call(tracker, id);
}

function isCompared(id) {
    return compareList.includes(id);
}

function saveTracker() {
    writeStorage(STORAGE.tracker, tracker);
}

function saveCompare() {
    writeStorage(STORAGE.compare, compareList);
}

/* -------------------- Theme -------------------- */

function applyTheme(theme) {
    const root = document.documentElement;

    if (theme === "light" || theme === "dark") {
        root.dataset.theme = theme;
    } else {
        delete root.dataset.theme;
    }

    const button = $("#th");
    if (button) {
        const activeTheme = theme || (
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches
                ? "dark"
                : "light"
        );

        button.textContent = activeTheme === "dark" ? "Light mode" : "Dark mode";
        button.setAttribute("aria-pressed", String(activeTheme === "dark"));
    }
}

function toggleTheme() {
    const current = document.documentElement.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

    const next = current === "dark" ? "light" : "dark";
    writeStorage(STORAGE.theme, next);
    applyTheme(next);
}

/* -------------------- Scholarship labels -------------------- */

function statusTags(item) {
    const tags = [
        `<span class="tag">${escapeHTML(item.levels.join(" / "))}</span>`,
        `<span class="tag">${escapeHTML(item.funding)} funding</span>`,
        `<span class="tag s">Demo entry · verify details</span>`
    ];

    if (item.experienceFriendly) {
        tags.push('<span class="tag v">No extensive experience indicated</span>');
    }

    return tags.join("");
}

function scholarshipCard(item) {
    return `
        <article class="card">
            <h3><a href="#s/${encodeURIComponent(item.id)}">${escapeHTML(item.name)}</a></h3>
            <p class="mu">${escapeHTML(item.provider)} · ${escapeHTML(item.country)}</p>
            <div>${statusTags(item)}</div>
            <p>${escapeHTML(item.summary)}</p>
            <p class="mu"><b>Deadline:</b> Not verified in this demonstration catalogue.</p>
            <div class="row" style="margin-top:12px">
                <button type="button" data-save="${escapeHTML(item.id)}">
                    ${isSaved(item.id) ? "Saved ✓" : "Save"}
                </button>
                <button type="button" data-compare="${escapeHTML(item.id)}">
                    ${isCompared(item.id) ? "Remove comparison" : "Compare"}
                </button>
            </div>
            <p style="margin:12px 0 0">${officialLink(item)}</p>
        </article>
    `;
}

function demoNotice() {
    return `
        <div class="notice" role="note">
            <b>Demonstration catalogue:</b>
            These programme names and official links are starting points for research.
            Current deadlines, eligibility rules, funding amounts, language requirements
            and available degree programmes have not been verified by ScholarPath.
            Always use the official provider's current call for applications.
        </div>
    `;
}

/* -------------------- Profile matching -------------------- */

/*
 * This is deliberately a qualitative profile-alignment guide, not a score.
 * Programme-specific eligibility cannot be inferred from this limited data.
 */
function assessProfile(item) {
    const strengths = [];
    const checks = [];

    if (item.levels.includes(profile.degree)) {
        strengths.push("The listed degree level includes your intended level.");
    } else {
        checks.push("The listed degree levels do not include your selected level.");
    }

    if (item.fields.includes("Any field") || item.fields.includes("Various fields")) {
        checks.push("Subject availability must be checked in the current programme list.");
    } else if (profile.field) {
        checks.push("Check whether your exact subject is eligible.");
    } else {
        checks.push("Add your intended subject and check the programme catalogue.");
    }

    if (profile.nationality) {
        checks.push("Confirm that applicants with your nationality are eligible.");
    } else {
        checks.push("Add your nationality and check the country-specific rules.");
    }

    if (profile.gpa !== "") {
        checks.push("Compare your GPA with the current official academic requirements.");
    } else {
        checks.push("Add your GPA and compare it with the official requirements.");
    }

    if (profile.ielts !== "") {
        checks.push("Compare your language results with the programme's accepted tests and scores.");
    } else {
        checks.push("Check whether an English or other language certificate is required.");
    }

    if (item.experienceFriendly) {
        strengths.push("The programme may be worth exploring if you have limited work experience; verify its current criteria.");
    } else {
        checks.push("Check whether professional experience, leadership or other activities are required.");
    }

    return { strengths, checks };
}

/* -------------------- Pages -------------------- */

const PAGES = {
    home() {
        const destinations = new Set(SCHOLARSHIPS.map(item => item.country)).size;

        return `
            <section class="hero">
                <span class="tag v">A student-built discovery project</span>
                <h1>Find opportunities. Plan your next step.</h1>
                <p>
                    Explore international scholarship programmes, review their official
                    information and organise your application preparation in one place.
                </p>

                <form class="row" id="home-search">
                    <input
                        name="query"
                        aria-label="Search scholarships"
                        placeholder="Try Germany, engineering or a scholarship name">
                    <button class="p" type="submit">Explore scholarships</button>
                </form>

                <div class="row" style="margin-top:14px">
                    ${["Germany", "United Kingdom", "Japan", "South Korea", "United States"].map(country =>
                        `<button type="button" data-country-shortcut="${escapeHTML(country)}">${escapeHTML(country)}</button>`
                    ).join("")}
                </div>

                <div class="stats" aria-label="Catalogue overview">
                    <div><b>${SCHOLARSHIPS.length}</b>demonstration entries</div>
                    <div><b>${destinations}</b>destinations / regions</div>
                    <div><b>0</b>currently verified deadlines</div>
                </div>
            </section>

            ${demoNotice()}

            <h2>Explore programmes</h2>
            <div class="grid">
                ${SCHOLARSHIPS.slice(0, 3).map(scholarshipCard).join("")}
            </div>

            <h2>How ScholarPath works</h2>
            <div class="grid">
                <article class="card">
                    <h3>1. Build your profile</h3>
                    <p>Add your intended degree, subject, academic information and experience.</p>
                </article>
                <article class="card">
                    <h3>2. Explore potential matches</h3>
                    <p>Review degree-level alignment and identify requirements you still need to check.</p>
                </article>
                <article class="card">
                    <h3>3. Organise your applications</h3>
                    <p>Save opportunities, track preparation tasks and keep document checklists.</p>
                </article>
            </div>

            <h2>Why ScholarPath?</h2>
            <div class="grid">
                <article class="card"><h3>Centralised discovery</h3><p>Find official programme pages from one catalogue.</p></article>
                <article class="card"><h3>Transparent information</h3><p>Unverified information is labelled rather than presented as confirmed fact.</p></article>
                <article class="card"><h3>Application organisation</h3><p>Keep track of saved opportunities, documents and notes in your browser.</p></article>
                <article class="card"><h3>Student-focused design</h3><p>Use a clear interface to plan the next steps in your research.</p></article>
            </div>

            <section class="hero" style="margin-top:30px">
                <h2>Start with your applicant profile</h2>
                <p>Build a profile to see which programme details you should investigate first.</p>
                <p><a href="#matches">Build my profile →</a></p>
            </section>
        `;
    },

    search() {
        const query = filters.query.trim().toLowerCase();

        const results = SCHOLARSHIPS.filter(item => {
            const searchable = [
                item.name,
                item.provider,
                item.country,
                item.levels.join(" "),
                item.fields.join(" "),
                item.summary
            ].join(" ").toLowerCase();

            const matchesQuery = !query || searchable.includes(query);
            const matchesCountry = !filters.country || item.country === filters.country;
            const matchesDegree = !filters.degree || item.levels.includes(filters.degree);
            const matchesFunding = !filters.funding || item.funding === filters.funding;
            const matchesExperience = !filters.experienceFriendly || item.experienceFriendly;
            const matchesLanguage = !filters.language || item.language.toLowerCase().includes(filters.language.toLowerCase());

            // No current deadlines are verified in this demonstration dataset.
            const matchesDeadline = !filters.deadline;

            return matchesQuery && matchesCountry && matchesDegree &&
                matchesFunding && matchesExperience && matchesLanguage && matchesDeadline;
        });

        const countries = [...new Set(SCHOLARSHIPS.map(item => item.country))].sort();

        return `
            <h1>Search scholarships</h1>
            ${demoNotice()}

            <div class="lay">
                <aside class="card" aria-label="Scholarship filters">
                    <label for="filter-query">Name, provider or keyword</label>
                    <input id="filter-query" value="${escapeHTML(filters.query)}" placeholder="Search catalogue">

                    <label for="filter-country">Destination</label>
                    <select id="filter-country">
                        <option value="">Any destination</option>
                        ${countries.map(value => `<option value="${escapeHTML(value)}" ${filters.country === value ? "selected" : ""}>${escapeHTML(value)}</option>`).join("")}
                    </select>

                    <label for="filter-degree">Degree level</label>
                    <select id="filter-degree">
                        <option value="">Any degree</option>
                        ${["Bachelor's", "Master's", "PhD"].map(value => `<option ${filters.degree === value ? "selected" : ""}>${value}</option>`).join("")}
                    </select>

                    <label for="filter-funding">Funding category</label>
                    <select id="filter-funding">
                        <option value="">Any funding</option>
                        ${["Full", "Partial", "Varies"].map(value => `<option ${filters.funding === value ? "selected" : ""}>${value}</option>`).join("")}
                    </select>

                    <label for="filter-language">Language</label>
                    <select id="filter-language">
                        <option value="">Any language</option>
                        ${["English", "German", "Korean", "Japanese", "Chinese", "Turkish"].map(value => `<option ${filters.language === value ? "selected" : ""}>${value}</option>`).join("")}
                    </select>

                    <label class="c">
                        <input type="checkbox" id="filter-experience" ${filters.experienceFriendly ? "checked" : ""}>
                        Programmes to explore if I have limited experience
                    </label>

                    <label for="filter-deadline">Deadline</label>
                    <select id="filter-deadline" disabled>
                        <option value="">No verified deadlines available</option>
                    </select>

                    <button type="button" id="reset-filters" style="margin-top:14px">Reset filters</button>
                </aside>

                <section>
                    <p class="mu" role="status">${results.length} programme${results.length === 1 ? "" : "s"} found</p>
                    ${results.length
                        ? `<div class="grid">${results.map(scholarshipCard).join("")}</div>`
                        : `<div class="card">No entries match these filters. Try removing one or more filters.</div>`
                    }
                    <p class="mu" style="margin-top:16px;font-size:.85rem">
                        Deadline filtering will become available after current calls have been independently verified.
                    </p>
                </section>
            </div>
        `;
    },

    detail(id) {
        const item = getScholarship(id);
        if (!item) {
            return `<h1>Programme not found</h1><p><a href="#search">Return to search</a></p>`;
        }

        return `
            <p><a href="#search">← Back to search</a></p>
            <h1>${escapeHTML(item.name)}</h1>
            <p class="mu">${escapeHTML(item.provider)} · ${escapeHTML(item.country)}</p>
            <div>${statusTags(item)}</div>

            ${demoNotice()}

            <div class="grid">
                <article class="card">
                    <h3>Programme overview</h3>
                    <p><b>Degree levels:</b> ${escapeHTML(item.levels.join(", "))}</p>
                    <p><b>Fields:</b> ${escapeHTML(item.fields.join(", "))}</p>
                    <p><b>Funding category:</b> ${escapeHTML(item.funding)}</p>
                    <p><b>Language information:</b> ${escapeHTML(item.language)}</p>
                    <p><b>Current deadline:</b> Not verified. Check the current official call.</p>
                </article>

                <article class="card">
                    <h3>Official information</h3>
                    <p>${escapeHTML(item.summary)}</p>
                    <p>${officialLink(item, "Visit official programme website")}</p>
                    <p class="mu">${escapeHTML(item.sourceNote)}</p>
                </article>
            </div>

            <article class="card" style="margin-top:20px">
                <h3>Eligibility: what to verify</h3>
                <ul>
                    <li>Whether your nationality is eligible.</li>
                    <li>Whether your intended degree level and subject are available.</li>
                    <li>Academic grade, age and language requirements.</li>
                    <li>Work experience, leadership or other additional criteria.</li>
                    <li>Whether a university admission application is also required.</li>
                    <li>The current application opening date and deadline.</li>
                </ul>
            </article>

            <h2>General application preparation</h2>
            <p class="mu">These are general planning steps, not confirmed instructions for this particular programme.</p>
            <ol class="st">${APPLICATION_STEPS.map(step => `<li>${escapeHTML(step)}</li>`).join("")}</ol>

            <div class="row">
                <button type="button" class="p" data-save="${escapeHTML(item.id)}">
                    ${isSaved(item.id) ? "Saved in tracker ✓" : "Add to tracker"}
                </button>
                <button type="button" data-compare="${escapeHTML(item.id)}">
                    ${isCompared(item.id) ? "Remove comparison" : "Compare"}
                </button>
            </div>
        `;
    },

    matches() {
        const sorted = SCHOLARSHIPS.map(item => ({
            item,
            assessment: assessProfile(item)
        })).sort((a, b) => {
            const aDegree = a.assessment.strengths.some(x => x.includes("degree level")) ? 1 : 0;
            const bDegree = b.assessment.strengths.some(x => x.includes("degree level")) ? 1 : 0;
            return bDegree - aDegree || a.item.name.localeCompare(b.item.name);
        });

        return `
            <h1>My profile & programme alignment</h1>
            <form class="card" id="profile-form">
                <div class="grid">
                    <div>
                        <label for="profile-nationality">Nationality</label>
                        <input id="profile-nationality" name="nationality" value="${escapeHTML(profile.nationality)}" placeholder="e.g. Uzbekistan">
                    </div>
                    <div>
                        <label for="profile-gpa">GPA (if applicable)</label>
                        <input id="profile-gpa" name="gpa" type="number" min="0" max="4" step="0.01" value="${escapeHTML(profile.gpa)}" placeholder="e.g. 3.6">
                    </div>
                    <div>
                        <label for="profile-degree">Intended degree</label>
                        <select id="profile-degree" name="degree">
                            ${["Bachelor's", "Master's", "PhD"].map(value => `<option ${profile.degree === value ? "selected" : ""}>${value}</option>`).join("")}
                        </select>
                    </div>
                    <div>
                        <label for="profile-field">Intended subject</label>
                        <input id="profile-field" name="field" value="${escapeHTML(profile.field)}" placeholder="e.g. Computer Science">
                    </div>
                    <div>
                        <label for="profile-ielts">IELTS score (if applicable)</label>
                        <input id="profile-ielts" name="ielts" type="number" min="0" max="9" step="0.5" value="${escapeHTML(profile.ielts)}" placeholder="e.g. 6.5">
                    </div>
                </div>

                <label>Experience and activities</label>
                <div class="row">
                    ${EXPERIENCE_OPTIONS.map(value => `
                        <label class="c">
                            <input type="checkbox" name="experience" value="${escapeHTML(value)}" ${profile.experience.includes(value) ? "checked" : ""}>
                            ${escapeHTML(value)}
                        </label>
                    `).join("")}
                </div>

                <button class="p" type="submit" style="margin-top:14px">Save profile and review</button>
            </form>

            <div class="notice">
                <b>Important:</b> These results are a research checklist, not an eligibility decision,
                acceptance prediction or scholarship probability. Programme-specific criteria must be
                checked on the official provider website.
            </div>

            <h2>Programmes to investigate</h2>
            <div class="grid">
                ${sorted.map(({ item, assessment }) => `
                    <article class="card">
                        <h3><a href="#s/${encodeURIComponent(item.id)}">${escapeHTML(item.name)}</a></h3>
                        <p class="mu">${escapeHTML(item.country)} · ${escapeHTML(item.levels.join(" / "))}</p>
                        ${assessment.strengths.length ? `
                            <p><b>Potential alignment</b></p>
                            <ul>${assessment.strengths.map(text => `<li>${escapeHTML(text)}</li>`).join("")}</ul>
                        ` : ""}
                        <p><b>Checks still needed</b></p>
                        <ul>${assessment.checks.map(text => `<li>${escapeHTML(text)}</li>`).join("")}</ul>
                        <p>${officialLink(item)}</p>
                    </article>
                `).join("")}
            </div>
        `;
    },

    tracker() {
        const ids = Object.keys(tracker).filter(id => getScholarship(id));

        if (!ids.length) {
            return `
                <h1>Application tracker</h1>
                <div class="card">
                    <p>You have not saved any programmes yet.</p>
                    <a href="#search">Explore the scholarship catalogue</a> and select Save to start your tracker.
                </div>
            `;
        }

        return `
            <h1>Application tracker</h1>
            <p class="mu">Your tracker is saved in this browser only. It is not synchronised across devices.</p>

            <div class="grid">
                ${ids.map(id => {
                    const item = getScholarship(id);
                    const entry = ensureTrackerEntry(id);
                    const completed = entry.documents.length;

                    return `
                        <article class="card">
                            <h3><a href="#s/${encodeURIComponent(id)}">${escapeHTML(item.name)}</a></h3>
                            <p class="mu">${escapeHTML(item.country)}</p>
                            <p class="tag s">Deadline not verified</p>

                            <label for="status-${escapeHTML(id)}">Application status</label>
                            <select id="status-${escapeHTML(id)}" data-status="${escapeHTML(id)}">
                                ${TRACKER_STATUSES.map(value => `<option ${entry.status === value ? "selected" : ""}>${escapeHTML(value)}</option>`).join("")}
                            </select>

                            <label>Document checklist (${completed}/${DOCUMENTS.length})</label>
                            ${DOCUMENTS.map((document, index) => `
                                <label class="c">
                                    <input type="checkbox"
                                        data-document="${escapeHTML(id)}"
                                        data-document-index="${index}"
                                        ${entry.documents.includes(document) ? "checked" : ""}>
                                    ${escapeHTML(document)}
                                </label>
                            `).join("")}

                            <div class="bar" role="img" aria-label="${completed} of ${DOCUMENTS.length} documents checked">
                                <i style="width:${Math.round(completed / DOCUMENTS.length * 100)}%"></i>
                            </div>

                            <label for="link-${escapeHTML(id)}">Your document folder link (optional)</label>
                            <input id="link-${escapeHTML(id)}" type="url" data-link="${escapeHTML(id)}"
                                value="${escapeHTML(entry.link)}" placeholder="https://...">

                            ${safeExternalURL(entry.link)
                                ? `<p><a href="${escapeHTML(safeExternalURL(entry.link))}" target="_blank" rel="noopener noreferrer">Open saved folder ↗</a></p>`
                                : ""
                            }

                            <label for="notes-${escapeHTML(id)}">Private notes on this device</label>
                            <textarea id="notes-${escapeHTML(id)}" rows="3" data-notes="${escapeHTML(id)}">${escapeHTML(entry.notes)}</textarea>

                            <div class="row" style="margin-top:10px">
                                <button type="button" data-remove="${escapeHTML(id)}">Remove from tracker</button>
                            </div>
                        </article>
                    `;
                }).join("")}
            </div>
        `;
    },

    compare() {
        const items = compareList.map(getScholarship).filter(Boolean);

        if (items.length < 2) {
            return `
                <h1>Compare programmes</h1>
                <div class="card">
                    <p>Select at least two programmes using the Compare button.</p>
                    <p>Selected: ${items.length} of 4 maximum.</p>
                    <a href="#search">Browse programmes</a>
                </div>
            `;
        }

        const rows = [
            ["Provider", item => item.provider],
            ["Destination", item => item.country],
            ["Degree levels", item => item.levels.join(", ")],
            ["Fields", item => item.fields.join(", ")],
            ["Funding category", item => item.funding],
            ["Language information", item => item.language],
            ["Current deadline", () => "Not verified"],
            ["Eligibility information", () => "Must be checked on the official call"]
        ];

        return `
            <h1>Compare programmes</h1>
            ${demoNotice()}
            <p class="mu">Compare the catalogue categories, then open official pages to confirm the details.</p>
            <div class="scroll">
                <table>
                    <thead>
                        <tr><th scope="col">Category</th>${items.map(item => `<th scope="col">${escapeHTML(item.name)}</th>`).join("")}</tr>
                    </thead>
                    <tbody>
                        ${rows.map(([label, getter]) => `
                            <tr>
                                <th scope="row">${escapeHTML(label)}</th>
                                ${items.map(item => `<td>${escapeHTML(getter(item))}</td>`).join("")}
                            </tr>
                        `).join("")}
                        <tr>
                            <th scope="row">Official source</th>
                            ${items.map(item => `<td>${officialLink(item, "Open source ↗")}</td>`).join("")}
                        </tr>
                    </tbody>
                </table>
            </div>
            <p style="margin-top:14px"><button type="button" id="clear-comparison">Clear comparison</button></p>
        `;
    },

    map() {
        const grouped = {};

        SCHOLARSHIPS.forEach(item => {
            if (!grouped[item.country]) grouped[item.country] = [];
            grouped[item.country].push(item);
        });

        return `
            <h1>Browse by destination</h1>
            <p class="mu">This page groups catalogue entries by destination; it is not a geographic map.</p>
            ${demoNotice()}
            <div class="grid">
                ${Object.entries(grouped).sort(([a], [b]) => a.localeCompare(b)).map(([country, items]) => `
                    <article class="card">
                        <h3>${escapeHTML(country)}</h3>
                        <p class="mu">${items.length} catalogue entr${items.length === 1 ? "y" : "ies"}</p>
                        <ul>${items.map(item => `<li><a href="#s/${encodeURIComponent(item.id)}">${escapeHTML(item.name)}</a></li>`).join("")}</ul>
                    </article>
                `).join("")}
            </div>
        `;
    },

    elig() {
        const selected = eligibilityResult ? getScholarship(eligibilityResult.id) : null;

        let resultHTML = "";
        if (selected && eligibilityResult) {
            const degreeMatches = selected.levels.includes(eligibilityResult.degree);

            resultHTML = `
                <article class="card" style="margin-top:20px">
                    <h3>${escapeHTML(selected.name)}</h3>
                    <p>${degreeMatches
                        ? '<span class="tag g">Degree level appears in catalogue</span>'
                        : '<span class="tag s">Degree level not listed in this catalogue entry</span>'
                    }</p>
                    <p><b>Nationality:</b> Must be checked in the current official call.</p>
                    <p><b>Subject:</b> Must be checked in the current programme list.</p>
                    <p><b>Academic grades:</b> Must be checked in the current official requirements.</p>
                    <p><b>Language:</b> Must be checked against the accepted tests and scores.</p>
                    <p><b>Deadline:</b> Not verified in this demonstration catalogue.</p>
                    <p>${officialLink(selected, "Check official eligibility rules")}</p>
                    <div class="notice">
                        This is not an eligibility decision. The degree-level comparison is only a
                        basic catalogue check and does not account for nationality, age, prior study,
                        subject restrictions or other programme-specific conditions.
                    </div>
                </article>
            `;
        }

        return `
            <h1>Eligibility research checklist</h1>
            <p class="mu">Use this tool to identify what to verify. It cannot confirm eligibility.</p>

            <form class="card" id="eligibility-form">
                <label for="eligibility-programme">Programme</label>
                <select id="eligibility-programme" name="id">
                    ${SCHOLARSHIPS.map(item => `<option value="${escapeHTML(item.id)}" ${eligibilityResult?.id === item.id ? "selected" : ""}>${escapeHTML(item.name)}</option>`).join("")}
                </select>

                <label for="eligibility-degree">Intended degree</label>
                <select id="eligibility-degree" name="degree">
                    ${["Bachelor's", "Master's", "PhD"].map(value => `<option ${eligibilityResult?.degree === value ? "selected" : ""}>${value}</option>`).join("")}
                </select>

                <button type="submit" class="p" style="margin-top:14px">Review requirements</button>
            </form>

            ${resultHTML}
        `;
    },

    docs() {
        const guides = [
            ["Motivation letter", "Explain why this programme, why you are prepared for it and what you intend to do afterwards.", "Your goal; two specific examples; programme fit; realistic future contribution."],
            ["Statement of purpose", "Focus on your academic development, interests and fit with the department.", "Academic background; relevant project or experience; study interests; programme fit."],
            ["Personal statement", "Use a genuine experience to show your motivation, growth and character.", "A specific moment; challenge; action; what you learned; connection to your goals."],
            ["CV / academic résumé", "Present relevant education, projects, activities, awards and skills clearly.", "Education; projects; experience; awards; volunteering; technical skills; languages."],
            ["Recommendation letters", "Ask suitable teachers or supervisors early and provide context about the programme.", "Your relationship; relevant work; examples of your strengths; submission deadline."],
            ["Study plan", "Connect your intended courses and projects with your longer-term academic goals.", "Study objectives; relevant courses; planned projects; career direction."],
            ["Research proposal", "For programmes that require it, define a focused question and a feasible method.", "Research question; context; method; expected contribution; timeline; references."],
            ["Scholarship essay", "Answer the exact prompt and respect the required word or character limit.", "Direct answer; evidence; reflection; connection to the scholarship's aims."]
        ];

        return `
            <h1>Document preparation centre</h1>
            <p class="mu">General guidance only. Always follow the instructions and word limits of the specific university or scholarship.</p>
            <div class="grid">
                ${guides.map(([title, description, outline]) => `
                    <details class="card">
                        <summary>${escapeHTML(title)}</summary>
                        <p style="margin-top:12px">${escapeHTML(description)}</p>
                        <p><b>Suggested outline:</b> ${escapeHTML(outline)}</p>
                    </details>
                `).join("")}
            </div>
        `;
    },

    admin() {
        return `
            <h1>Catalogue review workspace</h1>
            <div class="notice">
                <b>Local prototype only:</b> this page has no administrator authentication, shared database
                or server-side permissions. A review checkbox on this device must never be described as
                independent verification or shown to other users as proof.
            </div>
            <p class="mu">Use this page as a research checklist while preparing the catalogue.</p>

            <div class="scroll">
                <table>
                    <thead><tr><th>Programme</th><th>Official source</th><th>Research checklist</th></tr></thead>
                    <tbody>
                        ${SCHOLARSHIPS.map(item => `
                            <tr>
                                <td><b>${escapeHTML(item.name)}</b><br><span class="mu">${escapeHTML(item.country)}</span></td>
                                <td>${officialLink(item, "Open source ↗")}</td>
                                <td>
                                    <label class="c">
                                        <input type="checkbox" data-review="${escapeHTML(item.id)}"
                                            ${localReviews[item.id]?.source ? "checked" : ""}>
                                        Source opened and checked
                                    </label>
                                    <label class="c">
                                        <input type="checkbox" data-review-eligibility="${escapeHTML(item.id)}"
                                            ${localReviews[item.id]?.eligibility ? "checked" : ""}>
                                        Current eligibility checked
                                    </label>
                                    <label class="c">
                                        <input type="checkbox" data-review-deadline="${escapeHTML(item.id)}"
                                            ${localReviews[item.id]?.deadline ? "checked" : ""}>
                                        Current deadline checked
                                    </label>
                                    <p class="mu">Local research checklist only — not a public verification badge.</p>
                                </td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `;
    },

    about() {
        return `
            <h1>About ScholarPath</h1>
            <article class="card">
                <h3>The problem</h3>
                <p>
                    International scholarship information can be spread across university websites,
                    government portals and programme-specific application pages. Students may need
                    to visit many sources to understand requirements, funding and application steps.
                </p>
                <h3>Our approach</h3>
                <p>
                    ScholarPath is a student-built prototype that brings programme discovery,
                    profile-based research prompts, comparison, application tracking and document
                    preparation guidance into one interface.
                </p>
                <h3>Transparency</h3>
                <p>
                    The current catalogue is for demonstration. Programme information is not
                    independently verified, and current deadlines are not supplied. Users are
                    directed to official sources for authoritative details.
                </p>
            </article>

            <article class="card" style="margin-top:18px">
                <h3>Technology</h3>
                <ul>
                    <li>HTML for page structure.</li>
                    <li>CSS for responsive layout, visual design and theme styling.</li>
                    <li>Vanilla JavaScript for navigation, search, filtering and interactive features.</li>
                    <li>Browser localStorage for saving profile, tracker and comparison data on one device.</li>
                    <li>GitHub Pages for static website hosting.</li>
                </ul>
                <p class="mu">
                    This version does not include a backend, user accounts, cloud synchronisation,
                    a live scholarship feed or AI-powered eligibility decisions.
                </p>
            </article>

            <article class="card" style="margin-top:18px">
                <h3>Future development</h3>
                <ul>
                    <li>Independently verified catalogue records with source and review dates.</li>
                    <li>Structured data management and automated update checks.</li>
                    <li>Secure accounts and cloud synchronisation.</li>
                    <li>More detailed eligibility rules based on official calls.</li>
                    <li>User testing and accessibility improvements.</li>
                </ul>
            </article>
        `;
    }
};

/* -------------------- Routing -------------------- */

function getRoute() {
    const raw = decodeURIComponent(location.hash.slice(1) || "home");
    const [page, ...rest] = raw.split("/");
    return { page, id: rest.join("/") };
}

function updateNavigation(activePage) {
    document.querySelectorAll("nav a[data-v]").forEach(link => {
        const isActive = link.dataset.v === (activePage === "s" ? "search" : activePage);

        if (isActive) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    });
}

function render() {
    const { page, id } = getRoute();
    const root = $("#app");
    if (!root) return;

    let content;

    if (page === "s") {
        content = PAGES.detail(id);
    } else if (Object.prototype.hasOwnProperty.call(PAGES, page)) {
        content = PAGES[page]();
    } else {
        content = PAGES.home();
    }

    root.innerHTML = content;
    updateNavigation(page);

    if (page === "search") {
        const queryInput = $("#filter-query");
        if (queryInput && filters.query) {
            queryInput.focus();
            queryInput.setSelectionRange(filters.query.length, filters.query.length);
        }
    }
}

function navigateToSearch(query = "", country = "") {
    filters.query = query;
    filters.country = country;
    filters.degree = "";
    filters.funding = "";
    filters.experienceFriendly = false;
    filters.language = "";
    filters.deadline = "";
    location.hash = "search";
    render();
}

/* -------------------- Actions -------------------- */

function toggleSaved(id) {
    if (!getScholarship(id)) return;

    if (isSaved(id)) {
        delete tracker[id];
        showToast("Removed from your tracker.");
    } else {
        ensureTrackerEntry(id);
        showToast("Added to your tracker.");
    }

    saveTracker();
    render();
}

function toggleCompared(id) {
    if (!getScholarship(id)) return;

    if (isCompared(id)) {
        compareList = compareList.filter(value => value !== id);
        showToast("Removed from comparison.");
    } else if (compareList.length < 4) {
        compareList.push(id);
        showToast("Added to comparison.");
    } else {
        showToast("You can compare up to four programmes.");
        return;
    }

    saveCompare();
    render();
}

function resetFilters() {
    filters = {
        query: "",
        country: "",
        degree: "",
        funding: "",
        experienceFriendly: false,
        language: "",
        deadline: ""
    };
    render();
}

/* -------------------- Event handling -------------------- */

document.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;

    const data = button.dataset;

    if (button.id === "th") {
        toggleTheme();
        return;
    }

    if (data.save) {
        toggleSaved(data.save);
        return;
    }

    if (data.compare) {
        toggleCompared(data.compare);
        return;
    }

    if (data.countryShortcut) {
        navigateToSearch("", data.countryShortcut);
        return;
    }

    if (button.id === "reset-filters") {
        resetFilters();
        return;
    }

    if (button.id === "clear-comparison") {
        compareList = [];
        saveCompare();
        render();
        showToast("Comparison cleared.");
        return;
    }

    if (data.remove) {
        delete tracker[data.remove];
        saveTracker();
        render();
        showToast("Programme removed from tracker.");
    }
});

document.addEventListener("change", event => {
    const target = event.target;
    const data = target.dataset;

    if (target.id === "filter-country") {
        filters.country = target.value;
        render();
    } else if (target.id === "filter-degree") {
        filters.degree = target.value;
        render();
    } else if (target.id === "filter-funding") {
        filters.funding = target.value;
        render();
    } else if (target.id === "filter-language") {
        filters.language = target.value;
        render();
    } else if (target.id === "filter-experience") {
        filters.experienceFriendly = target.checked;
        render();
    } else if (data.status) {
        const entry = ensureTrackerEntry(data.status);
        entry.status = TRACKER_STATUSES.includes(target.value) ? target.value : "Saved";
        saveTracker();
        showToast("Application status updated.");
    } else if (data.document) {
        const entry = ensureTrackerEntry(data.document);
        const documentName = DOCUMENTS[Number(data.documentIndex)];

        if (documentName) {
            if (target.checked && !entry.documents.includes(documentName)) {
                entry.documents.push(documentName);
            } else if (!target.checked) {
                entry.documents = entry.documents.filter(value => value !== documentName);
            }
            saveTracker();
            render();
        }
    } else if (data.link) {
        const entry = ensureTrackerEntry(data.link);
        const value = target.value.trim();

        if (value && !safeExternalURL(value)) {
            showToast("Please enter a valid http or https link.");
            return;
        }

        entry.link = value;
        saveTracker();
        render();
    } else if (data.review || data.reviewEligibility || data.reviewDeadline) {
        const id = data.review || data.reviewEligibility || data.reviewDeadline;
        if (!localReviews[id]) localReviews[id] = {};

        if (data.review) localReviews[id].source = target.checked;
        if (data.reviewEligibility) localReviews[id].eligibility = target.checked;
        if (data.reviewDeadline) localReviews[id].deadline = target.checked;

        writeStorage(STORAGE.reviews, localReviews);
    }
});

document.addEventListener("input", event => {
    if (event.target.id === "filter-query") {
        filters.query = event.target.value;
        const cursor = event.target.selectionStart;
        render();

        const updated = $("#filter-query");
        if (updated) {
            updated.focus();
            updated.setSelectionRange(cursor, cursor);
        }
    }
});

document.addEventListener("focusout", event => {
    const target = event.target;

    if (target.matches("[data-notes]")) {
        const id = target.dataset.notes;
        const entry = ensureTrackerEntry(id);
        entry.notes = target.value;
        saveTracker();
        showToast("Notes saved on this device.");
    }
});

document.addEventListener("submit", event => {
    const form = event.target;
    event.preventDefault();

    if (form.id === "home-search") {
        const data = new FormData(form);
        navigateToSearch(String(data.get("query") || "").trim());
        return;
    }

    if (form.id === "profile-form") {
        const data = new FormData(form);

        const gpaValue = String(data.get("gpa") || "").trim();
        const ieltsValue = String(data.get("ielts") || "").trim();

        if (gpaValue && (Number(gpaValue) < 0 || Number(gpaValue) > 4)) {
            showToast("Enter a GPA between 0 and 4, or leave it blank.");
            return;
        }

        if (ieltsValue && (Number(ieltsValue) < 0 || Number(ieltsValue) > 9)) {
            showToast("Enter an IELTS score between 0 and 9, or leave it blank.");
            return;
        }

        profile = {
            nationality: String(data.get("nationality") || "").trim(),
            gpa: gpaValue,
            degree: String(data.get("degree") || "Bachelor's"),
            field: String(data.get("field") || "").trim(),
            ielts: ieltsValue,
            experience: data.getAll("experience").map(String)
        };

        writeStorage(STORAGE.profile, profile);
        render();
        showToast("Your profile has been saved on this device.");
        return;
    }

    if (form.id === "eligibility-form") {
        const data = new FormData(form);
        eligibilityResult = {
            id: String(data.get("id") || ""),
            degree: String(data.get("degree") || "Bachelor's")
        };
        render();
    }
});

/* -------------------- Start application -------------------- */

const savedTheme = readStorage(STORAGE.theme, null);
applyTheme(savedTheme);

window.addEventListener("hashchange", render);

render();:d.get("lv"),gpa:d.get("gpa"),ielts:d.get("ielts")};R()}if(f.id==="pf"){const d=new FormData(f);pr={nat:d.get("nat"),gpa:d.get("gpa"),lv:d.get("lv"),field:d.get("field"),ielts:d.get("ielts"),ex:d.getAll("ex").concat(d.get("cx").split(",").map(x=>x.trim()).filter(Boolean)),cx:d.get("cx").split(",").map(x=>x.trim()).filter(Boolean)};sv("pr",pr);R()}});
addEventListener("hashchange",route);route();
