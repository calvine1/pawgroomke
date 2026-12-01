/* =========================================
   PAWGROOMKE WEBSITE
   Main JavaScript
   ========================================= */


/* 1. CONFIGURATION */

const PAWGROOMKE_WHATSAPP = "254759777504";


/* 2. MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", () => {

        const isOpen = mainNav.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

    });

    // Close menu after clicking a navigation link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            mainNav.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}


/* 3. PET TYPE AND WEIGHT SELECTION */

const petType = document.getElementById("petType");
const weightGroup = document.getElementById("weightGroup");
const petWeight = document.getElementById("petWeight");

if (petType && weightGroup && petWeight) {

    function updatePetFields() {

        const selectedPet = petType.value;

        if (selectedPet === "Cat") {

            weightGroup.style.display = "none";

            petWeight.required = false;
            petWeight.value = "";

        } else {

            weightGroup.style.display = "block";

            petWeight.required = selectedPet === "Dog";

        }

    }

    petType.addEventListener("change", updatePetFields);

    updatePetFields();

}


/* 4. PACKAGE BUTTONS */

const packageButtons = document.querySelectorAll(".package-button");
const serviceSelect = document.getElementById("service");
const weightSelect = document.getElementById("petWeight");

packageButtons.forEach((button, index) => {

    button.addEventListener("click", () => {

        if (serviceSelect) {
            serviceSelect.value = "Full Grooming Package";
        }

        if (weightSelect) {

            const packageWeights = [
                "Small (up to 10 kg)",
                "Medium (11–20 kg)",
                "Large (21–40 kg)"
            ];

            weightSelect.value = packageWeights[index];

        }

    });

});


/* 5. APPOINTMENT DATE VALIDATION */

const preferredDate = document.getElementById("preferredDate");

if (preferredDate) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    preferredDate.min = localToday;

}


/* 6. WHATSAPP BOOKING FORM */

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const customerName =
            document.getElementById("customerName").value.trim();

        const selectedPet =
            document.getElementById("petType").value;

        const petName =
            document.getElementById("petName").value.trim();

        const breed =
            document.getElementById("breed").value.trim();

        const weight =
            document.getElementById("petWeight").value;

        const service =
            document.getElementById("service").value;

        const location =
            document.getElementById("location").value.trim();

        const date =
            document.getElementById("preferredDate").value;

        const notes =
            document.getElementById("notes").value.trim();


        // Check required information

        if (
            !customerName ||
            !selectedPet ||
            !petName ||
            !breed ||
            !service ||
            !location ||
            !date
        ) {

            alert("Please complete all required fields.");

            return;

        }


        // Dog-specific validation

        if (selectedPet === "Dog" && !weight) {

            alert("Please select your dog's weight category.");

            return;

        }


        // Format the date

        const formattedDate = new Date(
            date + "T00:00:00"
        ).toLocaleDateString("en-KE", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });


        // Build the WhatsApp message

        let message = `Hello PawGroomKe! 🐾

I would like to request a grooming appointment.

*CUSTOMER DETAILS*
Name: ${customerName}
Location: ${location}

*PET DETAILS*
Pet Type: ${selectedPet}
Pet Name: ${petName}
Breed: ${breed}`;

        if (selectedPet === "Dog") {

            message += `
Weight Category: ${weight}`;

        }

        message += `

*BOOKING DETAILS*
Preferred Service: ${service}
Preferred Date: ${formattedDate}`;

        if (notes) {

            message += `

Additional Information:
${notes}`;

        }

        message += `

Please confirm availability and advise on the next steps.

Thank you!`;


        // Encode message for WhatsApp

        const encodedMessage = encodeURIComponent(message);

        const whatsappURL =
            `https://wa.me/${PAWGROOMKE_WHATSAPP}?text=${encodedMessage}`;


        // Open WhatsApp

        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}


/* 7. COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* 8. SMOOTH SCROLL FOR INTERNAL LINKS */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});