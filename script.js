
// ÕpiLab – õppeainete ja klasside seadistused

const subjects = {
    matemaatika: {
        name: "Matemaatika",

        classes: [
            {
                number: 5,
                color: "mint",
                available: false,
                url: "matemaatika/5-klass/"
            },
            {
                number: 6,
                color: "blue",
                available: false,
                url: "matemaatika/6-klass/"
            },
            {
                number: 8,
                color: "lilac",
                available: false,
                url: "matemaatika/8-klass/"
            }
        ]
    }
};

let selectedSubject = "matemaatika";

const classGrid = document.getElementById("class-grid");
const dialog = document.getElementById("class-dialog");
const dialogTitle = document.getElementById("dialog-title");

const arrowIcon = `
    <svg viewBox="0 0 24 24"
         fill="none"
         stroke="currentColor"
         stroke-width="1.8"
         stroke-linecap="round"
         stroke-linejoin="round">

        <path d="M5 12h14"/>
        <path d="m13 6 6 6-6 6"/>

    </svg>
`;


// Kuva valitud õppeaine klassid

function renderClasses() {

    classGrid.innerHTML = "";

    const subject = subjects[selectedSubject];

    if (!subject) return;

    subject.classes.forEach(item => {

        const card = document.createElement("button");

        card.type = "button";
        card.className = `class-card ${item.color}`;

        card.setAttribute(
            "aria-label",
            `${subject.name}, ${item.number}. klass`
        );

        card.innerHTML = `
            <div class="class-number">
                ${item.number}
            </div>

            <h3>${item.number}. klass</h3>

            <p>Ülesanded</p>

            <span class="class-arrow">
                ${arrowIcon}
            </span>
        `;

        card.addEventListener("click", () => {

            if (item.available) {

                window.location.href = item.url;

            } else {

                dialogTitle.textContent =
                    `${subject.name} – ${item.number}. klass`;

                dialog.showModal();
            }
        });

        classGrid.appendChild(card);
    });
}


// Õppeaine valimine

document.querySelectorAll(".subject-card").forEach(button => {

    button.addEventListener("click", () => {

        const subjectId = button.dataset.subject;

        if (!subjects[subjectId]) return;

        selectedSubject = subjectId;

        document.querySelectorAll(".subject-card").forEach(item => {

            const isSelected = item === button;

            item.classList.toggle("active", isSelected);

            item.setAttribute(
                "aria-pressed",
                String(isSelected)
            );
        });

        renderClasses();
    });
});


// Dialoogi sulgemine

document.getElementById("close-dialog")
    .addEventListener("click", () => {
        dialog.close();
    });

document.getElementById("back-button")
    .addEventListener("click", () => {
        dialog.close();
    });

dialog.addEventListener("click", event => {

    if (event.target === dialog) {
        dialog.close();
    }
});


// Autoriõiguste aasta

document.getElementById("year").textContent =
    new Date().getFullYear();


// Esmane laadimine

renderClasses();
