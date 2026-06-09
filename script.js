// Image Popup / Lightbox

const popup = document.getElementById("imagePopup");
const popupImage = document.getElementById("popupImage");
const popupImages = document.querySelectorAll(".popup-image");
const closePopup = document.querySelector(".close-popup");

popupImages.forEach(image => {

    image.addEventListener("click", () => {

        popup.style.display = "flex";
        popupImage.src = image.src;

        document.body.style.overflow = "hidden";

    });

});

closePopup.addEventListener("click", () => {

    popup.style.display = "none";
    document.body.style.overflow = "auto";

});

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        popup.style.display = "none";
        document.body.style.overflow = "auto";

    }

});

// Scroll Animation

const cards = document.querySelectorAll(".product-card");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

},{
    threshold: 0.15
});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(50px)";
    card.style.transition = "all 0.8s ease";

    observer.observe(card);

});

// Navbar Active Link

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 200;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

// Smooth Fade In Hero

window.addEventListener("load", () => {

    const heroContent = document.querySelector(".hero-content");

    heroContent.style.opacity = "0";
    heroContent.style.transform = "translateY(30px)";
    heroContent.style.transition = "all 1.2s ease";

    setTimeout(() => {

        heroContent.style.opacity = "1";
        heroContent.style.transform = "translateY(0px)";

    }, 300);

});

// Back To Top Button

const topButton = document.createElement("button");

topButton.innerHTML = "↑";
topButton.id = "topButton";

document.body.appendChild(topButton);

topButton.style.position = "fixed";
topButton.style.bottom = "25px";
topButton.style.right = "25px";
topButton.style.width = "50px";
topButton.style.height = "50px";
topButton.style.border = "none";
topButton.style.borderRadius = "50%";
topButton.style.background = "#d4af37";
topButton.style.color = "#000";
topButton.style.fontSize = "22px";
topButton.style.fontWeight = "bold";
topButton.style.cursor = "pointer";
topButton.style.display = "none";
topButton.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topButton.style.display = "block";

    }else{

        topButton.style.display = "none";

    }

});

topButton.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});