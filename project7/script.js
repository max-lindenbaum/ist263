// Grid Guide - IST 263 project script (Max Lindenbaum)
// One file for every page. Each part first checks that its element is on the page.

// 1. Phone menu: the button opens and closes the navigation links
const menuBtn = document.querySelector(".menu-btn");
const menu = document.querySelector("#site-menu");

menuBtn.addEventListener("click", function () {
    const isOpen = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", isOpen);
});

// 2. Grid page: show only the teams that use the chosen engine
const chips = document.querySelectorAll(".chip");
const teams = document.querySelectorAll(".team-grid .card");
const teamCount = document.querySelector(".filter-count");

chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
        const engine = chip.dataset.engine;
        let shown = 0;

        teams.forEach(function (team) {
            const match = engine === "all" || team.dataset.engine === engine;
            team.hidden = !match;
            if (match) {
                shown++;
            }
        });

        chips.forEach(function (other) {
            other.setAttribute("aria-pressed", other === chip);
        });
        teamCount.textContent = "Showing " + shown + " of " + teams.length + " teams, A to Z";
    });
});

// 3. Grid page: flip a card. The animation itself is in styles.css (.flipped)
const flipBtns = document.querySelectorAll(".flip-btn");

flipBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        const isFlipped = btn.closest(".card").classList.toggle("flipped");
        btn.querySelector(".flip-text").textContent = isFlipped ? "Back to the car" : "Team history";
    });
});

// 4. Glossary page: filter the terms while the visitor types
const termFilter = document.querySelector("#term-filter");

if (termFilter) {
    const letters = document.querySelectorAll(".letter");
    const total = document.querySelectorAll(".term").length;
    const termCount = document.querySelector("#term-count");

    termFilter.addEventListener("input", function () {
        const search = termFilter.value.trim().toLowerCase();
        let shown = 0;

        letters.forEach(function (letter) {
            let shownInLetter = 0;
            letter.querySelectorAll(".term").forEach(function (term) {
                const match = term.textContent.toLowerCase().includes(search);
                term.hidden = !match;
                if (match) {
                    shownInLetter++;
                }
            });
            // Hide the letter heading when none of its terms match
            letter.hidden = shownInLetter === 0;
            shown += shownInLetter;
        });

        termCount.textContent = search === "" ? "Showing all " + total + " terms" : "Showing " + shown + " of " + total + " terms";
    });
}
