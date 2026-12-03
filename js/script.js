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

const weightLabel = weightGroup
    ? weightGroup.querySelector("label")
    : null;


// Weight categories for dogs and cats

const petWeightOptions = {

    Dog: [
        {
            value: "Small (up to 10 kg)",
            label: "Small (up to 10 kg)"
        },
        {
            value: "Medium (11–20 kg)",
            label: "Medium (11–20 kg)"
        },
        {
            value: "Large (21–40 kg)",
            label: "Large (21–40 kg)"
        }
    ],

    Cat: [
        {
            value: "Small (up to 3 kg)",
            label: "Small (up to 3 kg)"
        },
        {
            value: "Medium (3.1–5.5 kg)",
            label: "Medium (3.1–5.5 kg)"
        },
        {
            value: "Large (5.6–10 kg)",
            label: "Large (5.6–10 kg)"
        }
    ]

};


function updatePetFields(resetWeight = true) {

    if (!petType || !petWeight) return;

    const selectedPet = petType.value;

    // Keep the weight field visible for both dogs and cats

    if (weightGroup) {
        weightGroup.style.display = selectedPet ? "block" : "none";
    }

    if (weightLabel) {
        weightLabel.textContent = selectedPet
            ? `${selectedPet} Weight Category`
            : "Pet Weight Category";
    }

    // Clear and rebuild the weight options

    if (resetWeight) {
        petWeight.innerHTML = '<option value="">Select weight</option>';
    }

    if (!selectedPet || !petWeightOptions[selectedPet]) {

        petWeight.required = false;

        return;

    }

    petWeight.required = true;

    const options = petWeightOptions[selectedPet];

    options.forEach(option => {

        const optionElement = document.createElement("option");

        optionElement.value = option.value;
        optionElement.textContent = option.label;

        petWeight.appendChild(optionElement);

    });

}


if (petType && petWeight) {

    petType.addEventListener("change", () => {

        updatePetFields(true);

    });

    updatePetFields(true);

}


/* 4. PACKAGE PRICING */

const packagePrices = {

    Dog: {
        "Small (up to 10 kg)": 3700,
        "Medium (11–20 kg)": 4200,
        "Large (21–40 kg)": 5000
    },

    Cat: {
        "Small (up to 3 kg)": 3650,
        "Medium (3.1–5.5 kg)": 4500,
        "Large (5.6–10 kg)": 5000
    }

};


function getPackagePrice(selectedPet, selectedWeight) {

    if (
        packagePrices[selectedPet] &&
        packagePrices[selectedPet][selectedWeight]
    ) {

        return packagePrices[selectedPet][selectedWeight];

    }

    return null;

}


/* 5. PACKAGE BUTTONS */

const packageButtons = document.querySelectorAll(".package-button");
const serviceSelect = document.getElementById("service");

packageButtons.forEach(button => {

    button.addEventListener("click", () => {

        const packageGroup = button.closest(".package-group");

        if (!packageGroup || !petType || !petWeight) return;

        // Identify whether the selected package belongs to dogs or cats

        const selectedPet = packageGroup.classList.contains("cat-package-group")
            ? "Cat"
            : "Dog";

        // Find the package position within its own group

        const packageCards = Array.from(
            packageGroup.querySelectorAll(".package-card")
        );

        const packageCard = button.closest(".package-card");

        const packageIndex = packageCards.indexOf(packageCard);

        const selectedWeights = petWeightOptions[selectedPet];

        if (!selectedWeights || !selectedWeights[packageIndex]) return;

        // Select the correct pet

        if (petType) {

            petType.value = selectedPet;

            updatePetFields(true);

        }

        // Select the appropriate weight category

        petWeight.value = selectedWeights[packageIndex].value;

        // Select the full grooming package

        if (serviceSelect) {

            serviceSelect.value = "Full Grooming Package";

        }

    });

});


/* 6. APPOINTMENT DATE VALIDATION */

const preferredDate = document.getElementById("preferredDate");

if (preferredDate) {

    const today = new Date();

    const localToday = new Date(
        today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    preferredDate.min = localToday;

}


/* 7. WHATSAPP BOOKING FORM */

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
            !weight ||
            !service ||
            !location ||
            !date
        ) {

            alert("Please complete all required fields.");

            return;

        }


        // Validate the selected pet's weight category

        if (
            !petWeightOptions[selectedPet] ||
            !petWeightOptions[selectedPet].some(
                option => option.value === weight
            )
        ) {

            alert("Please select the correct weight category for your pet.");

            return;

        }


        // Determine package price

        let selectedPrice = null;

        if (service === "Full Grooming Package") {

            selectedPrice = getPackagePrice(selectedPet, weight);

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
Breed: ${breed}
Weight Category: ${weight}

*BOOKING DETAILS*
Preferred Service: ${service}
Preferred Date: ${formattedDate}`;


        // Add package price for full grooming bookings

        if (service === "Full Grooming Package" && selectedPrice !== null) {

            message += `

Package Price: KSh ${selectedPrice.toLocaleString("en-KE")}
Package Includes: All listed grooming services`;

        }


        // Add individual service pricing information

        if (service === "Individual Grooming Service") {

            message += `

Individual Service Rate: KSh 1,500 per service
Haircut Rate: KSh 2,500

Please confirm the price for my requested individual service.`;

        }


        // Add additional notes if provided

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


/* 8. COPYRIGHT YEAR */

const currentYear = document.getElementById("currentYear");

if (currentYear) {

    currentYear.textContent = new Date().getFullYear();

}


/* 9. SMOOTH SCROLL FOR INTERNAL LINKS */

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