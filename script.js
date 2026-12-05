
/* Chandrawali Hardware - JavaScript */
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // WhatsApp Numbers
    const WHATSAPP_NUMBERS = {
        primary: "919837521294",
        secondary: "919837204028"
    };

    // WhatsApp Product Enquiry Function
    function openWhatsAppEnquiry(productName, phoneNumber) {

        const safeProductName = String(productName || "").trim();

        if (!safeProductName) {
            alert("Product name is missing. Please contact the shop directly.");
            return;
        }

        const message = [
            "Hello Chandrawali Hardware!",
            "",
            "I want to enquire about: " + safeProductName,
            "",
            "Please share product details, availability and price.",
            "",
            "Thank you!"
        ].join("\n");

        const url =
            "https://wa.me/" +
            phoneNumber +
            "?text=" +
            encodeURIComponent(message);

        // Open WhatsApp
        const newWindow = window.open(url, "_blank");

        if (newWindow) {
            newWindow.opener = null;
        } else {
            window.location.href = url;
        }
    }


    // Mobile Navigation Menu
    const menuButton = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    function setMenuState(isOpen) {

        if (!menuButton || !navLinks) return;

        navLinks.classList.toggle("open", isOpen);

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

        const icon = menuButton.querySelector(".menu-icon");

        if (icon) {
            icon.textContent = isOpen ? "✕" : "☰";
        }
    }


    // Toggle Mobile Menu
    if (menuButton && navLinks) {

        menuButton.addEventListener("click", function () {

            const isCurrentlyOpen =
                navLinks.classList.contains("open");

            setMenuState(!isCurrentlyOpen);
        });


        // Close menu after clicking a link
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                setMenuState(false);
            });

        });


        // Close menu using Escape key
        document.addEventListener("keydown", function (event) {

            if (event.key === "Escape") {
                setMenuState(false);
            }

        });


        // Close menu when clicking outside
        document.addEventListener("click", function (event) {

            const clickedInsideMenu =
                navLinks.contains(event.target) ||
                menuButton.contains(event.target);

            if (
                !clickedInsideMenu &&
                navLinks.classList.contains("open")
            ) {
                setMenuState(false);
            }

        });


        // Close mobile menu on desktop screen
        window.addEventListener("resize", function () {

            if (window.innerWidth > 720) {
                setMenuState(false);
            }

        });
    }


    // Product Enquiry Buttons
    document.querySelectorAll(".enquiry-button").forEach(function (button) {

        button.addEventListener("click", function () {

            const card = button.closest(".product-card");

            const heading = card
                ? card.querySelector("h3")
                : null;

            const productName =
                button.dataset.product ||
                (heading ? heading.textContent.trim() : "");

            openWhatsAppEnquiry(
                productName,
                WHATSAPP_NUMBERS.primary
            );

        });

    });


    // Automatically Update Copyright Year
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent =
            String(new Date().getFullYear());
    }


    // Handle Broken Images
    document.querySelectorAll("img").forEach(function (imageElement) {

        imageElement.addEventListener("error", function () {

            imageElement.classList.add("image-unavailable");

            imageElement.alt =
                imageElement.alt || "Image currently unavailable";

            imageElement.removeAttribute("src");

        }, { once: true });

    });

});
