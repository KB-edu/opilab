// ========================================
// ÕPPEAINED JA ÜLESANDED
// ========================================

const subjects = [
    {
        id: "matemaatika",
        name: "Matemaatika",
        grades: [5, 6, 8]
    }
];

const tasks = [

    // 5. KLASS

    {
        id: "geomeetrilised-kujundid",
        subject: "matemaatika",
        grade: 5,
        title: "Geomeetrilised kujundid",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "punkt-loik-murdjoon",
        subject: "matemaatika",
        grade: 5,
        title: "Punkt, lõik ja murdjoon",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "kiir-sirge-tasand",
        subject: "matemaatika",
        grade: 5,
        title: "Kiir, sirge ja tasand",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "arvkiir",
        subject: "matemaatika",
        grade: 5,
        title: "Arvkiir",
        description: "Interaktiivne ülesanne"
    },


    // 6. KLASS

    {
        id: "protsent",
        subject: "matemaatika",
        grade: 6,
        title: "Protsent",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "ringjoon-ja-ring",
        subject: "matemaatika",
        grade: 6,
        title: "Ringjoon ja ring",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "ringjoone-pikkus",
        subject: "matemaatika",
        grade: 6,
        title: "Ringjoone pikkus",
        description: "Interaktiivne ülesanne"
    },


    // 8. KLASS

    {
        id: "lineaarvorrandisusteemid",
        subject: "matemaatika",
        grade: 8,
        title: "Lineaarvõrrandisüsteemid",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "liitmisvote-asendusvote",
        subject: "matemaatika",
        grade: 8,
        title: "Liitmisvõte ja asendusvõte",
        description: "Interaktiivne ülesanne"
    },

    {
        id: "liikumisulesanded",
        subject: "matemaatika",
        grade: 8,
        title: "Liikumisülesanded",
        description: "Interaktiivne ülesanne"
    }

];


// ========================================
// STATE
// ========================================

let selectedSubject = "matemaatika";
let selectedGrade = null;
let selectedTask = null;


// ========================================
// ELEMENTS
// ========================================

const subjectButtons =
    document.getElementById("subject-buttons");

const subjectSelect =
    document.getElementById("subject-select");

const gradeButtons =
    document.getElementById("grade-buttons");

const gradeSelect =
    document.getElementById("grade-select");

const results =
    document.getElementById("results");

const resultsTitle =
    document.getElementById("results-title");

const resultsCount =
    document.getElementById("results-count");

const taskList =
    document.getElementById("task-list");

const dialog =
    document.getElementById("access-dialog");

const dialogTitle =
    document.getElementById("dialog-title");

const accessForm =
    document.getElementById("access-form");

const accessCode =
    document.getElementById("access-code");

const accessMessage =
    document.getElementById("access-message");


// ========================================
// ICONS
// ========================================

const icons = {

    book: `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="M12 7c-3-3-7-3-10-2v14c3-1 7-1 10 2"/>
            <path d="M12 7c3-3 7-3 10-2v14c-3-1-7-1-10 2"/>
            <path d="M12 7v14"/>

        </svg>
    `,

    lock: `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <rect x="4" y="10"
                  width="16" height="12" rx="3"/>

            <path d="M8 10V6a4 4 0 0 1 8 0v4M12 15v2"/>

        </svg>
    `,

    arrow: `
        <svg viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="1.7"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">

            <path d="m9 6 6 6-6 6"/>

        </svg>
    `

};


// ========================================
// SUBJECTS
// ========================================

function renderSubjects() {

    subjectButtons.replaceChildren();
    subjectSelect.replaceChildren();

    subjects.forEach(subject => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "filter-button";
        button.textContent = subject.name;

        const isActive = subject.id === selectedSubject;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));

        button.addEventListener("click", () => {
            changeSubject(subject.id);
        });

        subjectButtons.appendChild(button);

        const option = document.createElement("option");

        option.value = subject.id;
        option.textContent = subject.name;

        subjectSelect.appendChild(option);

    });

    subjectSelect.value = selectedSubject;

}


function changeSubject(subjectId) {

    selectedSubject = subjectId;
    selectedGrade = null;

    renderSubjects();
    renderGrades();
    renderTasks();

}


// ========================================
// GRADES
// ========================================

function renderGrades() {

    gradeButtons.replaceChildren();
    gradeSelect.replaceChildren();

    const placeholder = document.createElement("option");

    placeholder.value = "";
    placeholder.textContent = "Vali klass";

    gradeSelect.appendChild(placeholder);

    const subject = subjects.find(
        item => item.id === selectedSubject
    );

    if (!subject) return;

    subject.grades.forEach(grade => {

        const button = document.createElement("button");

        button.type = "button";
        button.className = "filter-button";
        button.textContent = `${grade}. klass`;

        const isActive = selectedGrade === grade;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));

        button.addEventListener("click", () => {
            changeGrade(grade);
        });

        gradeButtons.appendChild(button);

        const option = document.createElement("option");

        option.value = String(grade);
        option.textContent = `${grade}. klass`;

        gradeSelect.appendChild(option);

    });

    gradeSelect.value = selectedGrade === null
        ? ""
        : String(selectedGrade);

}


function changeGrade(grade) {

    selectedGrade = grade;

    renderGrades();
    renderTasks();

}


// ========================================
// TASK LIST
// ========================================

function renderTasks() {

    taskList.replaceChildren();

    if (selectedGrade === null) {

        results.hidden = true;
        return;

    }

    results.hidden = false;

    const subject = subjects.find(
        item => item.id === selectedSubject
    );

    const filteredTasks = tasks.filter(task =>
        task.subject === selectedSubject &&
        task.grade === selectedGrade
    );

    resultsTitle.textContent =
        `${subject.name} – ${selectedGrade}. klass`;

    resultsCount.textContent =
        filteredTasks.length === 1
            ? "1 ülesanne"
            : `${filteredTasks.length} ülesannet`;


    if (filteredTasks.length === 0) {

        const empty = document.createElement("div");

        empty.className = "empty-state";

        empty.textContent =
            "Selle klassi ülesanded lisatakse peagi.";

        taskList.appendChild(empty);

        return;

    }


    filteredTasks.forEach(task => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = "task-card";

        card.setAttribute(
            "aria-label",
            `${task.title}. Ava ülesanne koodiga.`
        );

        const icon = document.createElement("span");

        icon.className = "task-icon";
        icon.innerHTML = icons.book;

        const content = document.createElement("div");

        content.className = "task-content";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        content.append(title, description);

        const status = document.createElement("span");

        status.className = "task-status";
        status.innerHTML = icons.lock + icons.arrow;

        card.append(icon, content, status);

        card.addEventListener("click", () => {
            openTask(task);
        });

        taskList.appendChild(card);

    });

}


// ========================================
// ACCESS DIALOG
// ========================================

function openTask(task) {

    selectedTask = task;

    dialogTitle.textContent = task.title;

    accessForm.reset();
    accessMessage.textContent = "";

    dialog.showModal();

    accessCode.focus();

}


document.getElementById("close-dialog")
    .addEventListener("click", () => {

        dialog.close();

    });


dialog.addEventListener("click", event => {

    if (event.target === dialog) {
        dialog.close();
    }

});


accessForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!selectedTask) return;

    const code = accessCode.value.trim();

    if (!code) {

        accessMessage.textContent =
            "Palun sisesta ligipääsukood.";

        return;

    }

    // Supabase ühendatakse järgmises etapis.
    // Ligipääsukoode ei salvestata avalikku JavaScripti.

    accessMessage.textContent =
        "Ülesanne ei ole veel aktiveeritud. " +
        "Palun küsi õpetajalt lisainfot.";

});


// ========================================
// MOBILE SELECTS
// ========================================

subjectSelect.addEventListener("change", event => {

    changeSubject(event.target.value);

});


gradeSelect.addEventListener("change", event => {

    const grade = event.target.value;

    changeGrade(grade === "" ? null : Number(grade));

});


// ========================================
// INITIALIZATION
// ========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

renderSubjects();
renderGrades();
renderTasks();
