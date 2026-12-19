
/* EMAILJS SETTINGS */

// Replace these with your EmailJS details

let publicKey = "YOUR_PUBLIC_KEY";

let serviceID = "YOUR_SERVICE_ID";

let templateID = "YOUR_TEMPLATE_ID";


// Connect to EmailJS

emailjs.init({
    publicKey: publicKey
});



/* 1. PAGE NAVIGATION */

function showPage(pageId) {

    // Get all pages

    let pages = document.querySelectorAll(".page");

    // Hide all pages

    pages.forEach(function(page) {

        page.classList.remove("active");

    });

    // Show selected page

    document.getElementById(pageId).classList.add("active");


    // Change active navigation link

    let links = document.querySelectorAll(".nav-links a");

    links.forEach(function(link) {

        link.classList.remove("active");

        if (link.getAttribute("data-page") === pageId) {

            link.classList.add("active");

        }

    });


    // Update browser address

    history.replaceState(null, "", "#" + pageId);


    // Close mobile menu

    navLinks.classList.remove("active");

    menuButton.textContent = "☰";

    menuButton.setAttribute("aria-expanded", "false");


    // Go to top

    window.scrollTo(0, 0);

}



// Get navigation links and buttons

let pageLinks = document.querySelectorAll("[data-page]");


// When a navigation item is clicked

pageLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let pageId = link.getAttribute("data-page");

        showPage(pageId);

    });

});



// Open the correct page when website loads

let firstPage = window.location.hash.replace("#", "");

let availablePages = [
    "home",
    "about",
    "skills",
    "projects",
    "education",
    "contact"
];

if (availablePages.includes(firstPage)) {

    showPage(firstPage);

} else {

    showPage("home");

}



/* 2. MOBILE NAVIGATION MENU */


// Get menu button and navigation links

let menuButton = document.getElementById("menu-toggle");

let navLinks = document.getElementById("nav-links");


// When menu button is clicked

menuButton.addEventListener("click", function() {

    // Open or close menu

    navLinks.classList.toggle("active");


    // Check menu status

    let menuOpen = navLinks.classList.contains("active");


    // Change menu icon

    if (menuOpen) {

        menuButton.textContent = "✕";

    } else {

        menuButton.textContent = "☰";

    }

    menuButton.setAttribute("aria-expanded", menuOpen);

});



/* 3. CONTACT FORM */


// Get contact form

let contactForm = document.getElementById("contact-form");

let formStatus = document.getElementById("form-status");

let sendButton = document.getElementById("send-button");


// When form is submitted

contactForm.addEventListener("submit", function(event) {

    // Stop page from refreshing

    event.preventDefault();


    // Check form information

    if (contactForm.checkValidity()) {


        // Check EmailJS settings

        if (
            publicKey === "YOUR_PUBLIC_KEY" ||
            serviceID === "YOUR_SERVICE_ID" ||
            templateID === "YOUR_TEMPLATE_ID"
        ) {

            formStatus.textContent =
                "Please configure your EmailJS settings first.";

            return;

        }


        // Show sending message

        formStatus.textContent = "Sending your message...";

        sendButton.disabled = true;

        sendButton.textContent = "Sending...";


        // Send email

        emailjs.sendForm(
            serviceID,
            templateID,
            contactForm
        )


        .then(function() {

            // Success message

            formStatus.textContent =
                "Your message has been sent successfully!";


            // Clear form

            contactForm.reset();

        })


        .catch(function(error) {

            // Error message

            formStatus.textContent =
                "Sorry! Message could not be sent. Please try again.";

            console.log("Email error:", error);

        })


        .finally(function() {

            sendButton.disabled = false;

            sendButton.textContent = "Send Message";

        });

    } else {

        // Show form errors

        contactForm.reportValidity();

    }

});
