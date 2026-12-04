// ===== SELECT FORM ELEMENTS =====

const form = document.querySelector("#admissionForm");
const studentNameInput = document.querySelector("#name");
const contactInput = document.querySelector("#contact");
const dobInput = document.querySelector("#dob");
const courseSelect = document.querySelector("#course");
const successMessage = document.querySelector("#successMessage");


// ===== DOB CANNOT BE A FUTURE DATE =====

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const day = String(today.getDate()).padStart(2, "0");

dobInput.max = `${year}-${month}-${day}`;


// ===== PRE-SELECT COURSE FROM THE URL =====
// courses.html links here like: admission-form.html?course=Economics

const courseFromUrl = new URLSearchParams(window.location.search).get("course");

if (courseFromUrl) {
    courseSelect.value = courseFromUrl; // ignored automatically if it is not in the list
}


// ===== CONTACT NUMBER: DIGITS ONLY =====

contactInput.addEventListener("input", () => {
    contactInput.value = contactInput.value.replace(/\D/g, "");
});


// ===== FORM SUBMIT =====

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const student = studentNameInput.value.trim();

    // TODO (backend step): send the form data to a server with fetch() and save it
    // in a database. For now the data is NOT stored anywhere.

    // textContent (not innerHTML) keeps the page safe if someone types HTML in the name
    successMessage.textContent =
        `Congratulations ${student}! Your admission form has been submitted successfully 🎉.`;

    successMessage.style.display = "block";
    form.style.display = "none";
});
