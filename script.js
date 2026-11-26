
// ===================================
// BKN AIR TRAVELS JAVASCRIPT
// ===================================


// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

menuToggle.addEventListener("click", () => {

    const isOpen = menu.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", isOpen);

});


// CLOSE MOBILE MENU AFTER CLICKING LINK

document.querySelectorAll(".menu a").forEach(link => {

    link.addEventListener("click", () => {

        menu.classList.remove("active");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// AUTOMATIC CURRENT YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();


// BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// BOOKING FORM - WHATSAPP INTEGRATION

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("name").value.trim();

    const phone =
        document.getElementById("phone").value.trim();

    const tripType =
        document.getElementById("tripType").value;

    const from =
        document.getElementById("from").value.trim();

    const to =
        document.getElementById("to").value.trim();

    const departure =
        document.getElementById("departure").value;

    const travellers =
        document.getElementById("travellers").value;

    const message =
        document.getElementById("message").value.trim();

    const status =
        document.getElementById("formStatus");


    // PHONE VALIDATION

    if (!/^[0-9+()\-\s]{7,20}$/.test(phone)) {

        status.textContent =
            "Please enter a valid mobile number.";

        return;

    }


    // SAME CITY VALIDATION

    if (from.toLowerCase() === to.toLowerCase()) {

        status.textContent =
            "Departure city and destination must be different.";

        return;

    }


    // TRAVELLER VALIDATION

    if (!Number.isInteger(Number(travellers)) ||
        Number(travellers) < 1 ||
        Number(travellers) > 100) {

        status.textContent =
            "Please enter a valid number of travellers.";

        return;

    }


    // PREVENT PAST DEPARTURE DATE

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    if (departure < localToday) {

        status.textContent =
            "Please select today or a future departure date.";

        return;

    }


    // CREATE WHATSAPP MESSAGE

    const bookingDetails = `
*BKN AIR TRAVELS*
*NEW BOOKING ENQUIRY*

--------------------------------

*Customer Details*

Name: ${name}
Customer Phone: ${phone}

*Travel Information*

Trip Type: ${tripType}
Departure City: ${from}
Destination: ${to}
Departure Date: ${departure}
Number of Travellers: ${travellers}

*Additional Requirements*

${message || "Not specified"}

--------------------------------

Business: BKN Air Travels
Location: Kallal, Sivagangai District
Business Contact: 9444194266

Thank you!
`;


    // BKN AIR TRAVELS WHATSAPP NUMBER

    const businessNumber = "919444194266";

    const whatsappURL =
        "https://wa.me/" +
        businessNumber +
        "?text=" +
        encodeURIComponent(bookingDetails);


    status.textContent =
        "Your enquiry is ready. Opening WhatsApp...";


    // OPEN WHATSAPP

    const newWindow = window.open(
        whatsappURL,
        "_blank",
        "noopener,noreferrer"
    );

    if (!newWindow) {

        status.textContent =
            "WhatsApp could not open. Please allow pop-ups or contact 9444194266 directly.";

    }

});

