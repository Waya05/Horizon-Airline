/* For explore */

document.addEventListener("DOMContentLoaded", function () {
    const buttons = document.querySelectorAll(".category-btn");
    const sections = document.querySelectorAll(".explore-section");

    buttons.forEach(btn => {
        btn.addEventListener("click", () => {

            // REMOVE ACTIVE BUTTON STYLE
            buttons.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");

            const target = btn.getAttribute("data-target");

            // REMOVE HIGHLIGHT FROM ALL SECTIONS
            sections.forEach(sec => sec.classList.remove("active-section"));

            if (target === "all") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                return;
            }

            const section = document.getElementById(target);

            if (section) {
                section.scrollIntoView({ behavior: "smooth" });

                // ADD DARK/HIGHLIGHT EFFECT
                section.classList.add("active-section");
            }
        });
    });
});

/* For login */
