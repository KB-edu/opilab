// ========================================
// SETTINGS
// ========================================

const subjects = [
    {
        id: "matemaatika",
        name: "Matemaatika",
        grades: [5, 6, 8]
    }
];

const catalogPaths = {
    lesson: "tunniulesanded/catalog.json",
    homework: "kodused-ulesanded/catalog.json"
};

const modeFolders = {
    lesson: "tunniulesanded/",
    homework: "kodused-ulesanded/"
};

const TASK_LIMIT = 8;


// ========================================
// STATE
// ========================================

let selectedMode = "lesson";
let selectedSubject = "matemaatika";
let selectedGrade = 5;
let showAll = false;

const catalogs = {
    lesson: [],
    homework: []
};

const catalogStatus = {
    lesson: "loading",
    homework: "loading"
};


// ========================================
// ELEMENTS
// ========================================

const subjectButtons =
    document.getElementById("subject-buttons");

const gradeButtons =
    document.getElementById("grade-buttons");

const resultsTitle =
    document.getElementById("results-title");

const resultsCount =
    document.getElementById("results-count");

const taskList =
    document.getElementById("task-list");

const showAllButton =
    document.getElementById("show-all");

const categoryButtons =
    document.querySelectorAll(".category-card");


// ========================================
// LOAD CATALOGS
// ========================================

async function loadCatalog(mode) {

    catalogStatus[mode] = "loading";

    try {

        const response = await fetch(
            catalogPaths[mode],
            {
                cache: "no-cache"
            }
        );

        if (!response.ok) {
            throw new Error(
                `HTTP ${response.status}`
            );
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
            throw new Error("Invalid catalog");
        }

        catalogs[mode] = data.filter(task =>
            task &&
            typeof task.id === "string" &&
            typeof task.title === "string" &&
            typeof task.subject === "string" &&
            Number.isInteger(task.grade) &&
            getTaskUrl(task.url, mode)
        );

        catalogStatus[mode] = "ready";

    } catch (error) {

        console.error(
            `Catalog error: ${mode}`,
            error
        );

        catalogStatus[mode] = "error";
    }

    if (selectedMode === mode) {
        renderTasks();
    }
}


// ========================================
// SAFE TASK URL
// ========================================

function getTaskUrl(path, mode) {

    if (
        typeof path !== "string" ||
        !path.trim()
    ) {
        return null;
    }

    try {

        const url = new URL(
            path,
            document.baseURI
        );

        const folder = new URL(
            modeFolders[mode],
            document.baseURI
        );

        if (url.origin !== folder.origin) {
            return null;
        }

        if (
            !url.pathname.startsWith(
                folder.pathname
            )
        ) {
            return null;
        }

        return url.href;

    } catch {

        return null;

    }
}


// ========================================
// CATEGORIES
// ========================================

function renderCategories() {

    categoryButtons.forEach(button => {

        const active =
            button.dataset.mode === selectedMode;

        button.classList.toggle(
            "active",
            active
        );

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });
}


categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedMode = button.dataset.mode;
        showAll = false;

        renderCategories();
        renderTasks();

    });

});


// ========================================
// FILTER BUTTON
// ========================================

function createFilterButton(
    label,
    active,
    onClick
) {

    const button =
        document.createElement("button");

    button.type = "button";
    button.className = "filter-button";

    button.textContent = label;

    button.classList.toggle(
        "active",
        active
    );

    button.setAttribute(
        "aria-pressed",
        String(active)
    );

    button.addEventListener(
        "click",
        onClick
    );

    return button;
}


// ========================================
// SUBJECTS
// ========================================

function renderSubjects() {

    subjectButtons.replaceChildren();

    subjects.forEach(subject => {

        const button = createFilterButton(
            subject.name,
            subject.id === selectedSubject,
            () => {

                selectedSubject = subject.id;

                if (
                    !subject.grades.includes(
                        selectedGrade
                    )
                ) {
                    selectedGrade =
                        subject.grades[0];
                }

                showAll = false;

                renderSubjects();
                renderGrades();
                renderTasks();
            }
        );

        subjectButtons.appendChild(button);

    });

}


// ========================================
// GRADES
// ========================================

function renderGrades() {

    gradeButtons.replaceChildren();

    const subject = subjects.find(
        item => item.id === selectedSubject
    );

    if (!subject) return;

    subject.grades.forEach(grade => {

        const button = createFilterButton(
            `${grade}. klass`,
            grade === selectedGrade,
            () => {

                selectedGrade = grade;
                showAll = false;

                renderGrades();
                renderTasks();

            }
        );

        gradeButtons.appendChild(button);

    });

}


// ========================================
// EMPTY STATE
// ========================================

function showMessage(message) {

    const empty =
        document.createElement("div");

    empty.className = "empty-state";

    empty.textContent = message;

    taskList.appendChild(empty);
}


// ========================================
// TASK COVER
// ========================================

function createCover(task, mode, index) {

    const cover =
        document.createElement("div");

    cover.className = "task-cover";

    const symbols = [
        "π", "×", "%", "√",
        "÷", "x", "+", "="
    ];

    const symbol =
        document.createElement("span");

    symbol.className = "cover-symbol";

    symbol.setAttribute(
        "aria-hidden",
        "true"
    );

    symbol.textContent = symbols[
        index % symbols.length
    ];

    cover.appendChild(symbol);

    const imageUrl = getTaskUrl(
        task.cover,
        mode
    );

    if (imageUrl) {

        const image =
            document.createElement("img");

        image.alt = "";
        image.loading = "lazy";
        image.decoding = "async";

        image.addEventListener(
            "error",
            () => image.remove()
        );

        image.src = imageUrl;

        cover.appendChild(image);
    }

    return cover;
}


// ========================================
// TASK CARD
// ========================================

function createTaskCard(task, mode, index) {

    const card =
        document.createElement("a");

    card.className = "task-card";

    card.href = getTaskUrl(
        task.url,
        mode
    );

    const cover = createCover(
        task,
        mode,
        index
    );

    const content =
        document.createElement("div");

    content.className = "task-content";

    const title =
        document.createElement("h3");

    title.textContent = task.title;

    const description =
        document.createElement("p");

    description.textContent =
        task.description ||
        "Interaktiivne ülesanne";

    const meta =
        document.createElement("div");

    meta.className = "task-meta";

    const type =
        document.createElement("span");

    type.className = "task-type";

    type.textContent =
        mode === "lesson"
            ? "Harjutamine"
            : "Kodutöö";

    const arrow =
        document.createElement("span");

    arrow.className = "task-arrow";
    arrow.textContent = "→";

    arrow.setAttribute(
        "aria-hidden",
        "true"
    );

    meta.append(type, arrow);

    content.append(
        title,
        description,
        meta
    );

    card.append(
        cover,
        content
    );

    return card;
}


// ========================================
// SORTING
// ========================================

function getDate(value) {

    const date = Date.parse(value);

    return Number.isFinite(date)
        ? date
        : 0;
}


// ========================================
// RENDER TASKS
// ========================================

function renderTasks() {

    taskList.replaceChildren();

    showAllButton.hidden = true;

    const isLesson =
        selectedMode === "lesson";

    const subject = subjects.find(
        item => item.id === selectedSubject
    );

    if (showAll) {

        resultsTitle.textContent =
            isLesson
                ? "Kõik tunniülesanded"
                : "Kõik kodused ülesanded";

    } else {

        resultsTitle.textContent =
            isLesson
                ? "Viimased tunniülesanded"
                : "Viimased kodused ülesanded";

    }

    const context =
        `${subject.name} · ${selectedGrade}. klass`;

    resultsCount.textContent = context;

    const status =
        catalogStatus[selectedMode];

    if (status === "loading") {

        showMessage(
            "Ülesannete laadimine..."
        );

        return;
    }

    if (status === "error") {

        showMessage(
            "Ülesannete laadimine ebaõnnestus. " +
            "Palun värskenda lehte."
        );

        return;
    }

    const filteredTasks =
        catalogs[selectedMode]
            .map((task, index) => ({
                task,
                index
            }))
            .filter(({ task }) =>
                task.subject === selectedSubject &&
                task.grade === selectedGrade
            )
            .sort((a, b) =>
                getDate(b.task.createdAt) -
                getDate(a.task.createdAt) ||
                b.index - a.index
            )
            .map(({ task }) => task);

    const total = filteredTasks.length;

    const countText = total === 1
        ? "1 ülesanne"
        : `${total} ülesannet`;

    resultsCount.textContent =
        `${context} · ${countText}`;

    if (total === 0) {

        showMessage(
            "Selle klassi ülesanded lisatakse peagi."
        );

        return;
    }

    const visibleTasks = showAll
        ? filteredTasks
        : filteredTasks.slice(0, TASK_LIMIT);

    visibleTasks.forEach((task, index) => {

        const card = createTaskCard(
            task,
            selectedMode,
            index
        );

        taskList.appendChild(card);

    });

    showAllButton.hidden =
        total <= TASK_LIMIT;

    showAllButton.textContent = showAll
        ? "Näita vähem ↑"
        : "Vaata kõiki →";

    showAllButton.setAttribute(
        "aria-expanded",
        String(showAll)
    );

}


// ========================================
// SHOW ALL
// ========================================

showAllButton.addEventListener(
    "click",
    () => {

        showAll = !showAll;

        renderTasks();

    }
);


// ========================================
// INITIALIZATION
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

renderCategories();
renderSubjects();
renderGrades();
renderTasks();

loadCatalog("lesson");
loadCatalog("homework");
