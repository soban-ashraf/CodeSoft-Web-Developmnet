let currentIndex = 0;

let images = document.querySelectorAll(".gallery-item img");

let lightbox = document.getElementById("lightbox");

let lightboxImage = document.getElementById("lightboxImage");

let visibleImages = [];

// Open Lightbox

images.forEach(function(image) {

    image.addEventListener("click", function() {

        visibleImages = Array.from(
            document.querySelectorAll(".gallery-item:not([style*='display: none']) img")
        );

        currentIndex = visibleImages.indexOf(image);

        openLightbox();

    });

});

// Display Selected Image

function openLightbox() {

    lightbox.style.display = "flex";

    showImage();

}

// Show Image

function showImage() {

    lightboxImage.src = visibleImages[currentIndex].src;

}

// Next and Previous Navigation

function changeImage(direction) {

    currentIndex += direction;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    showImage();

}

// Close Lightbox

function closeLightbox() {

    lightbox.style.display = "none";

}

// Category Filtering

function filterImages(category, button) {

    let items = document.querySelectorAll(".gallery-item");

    let buttons = document.querySelectorAll(".filters button");

    buttons.forEach(function(btn) {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    items.forEach(function(item) {

        if (category === "all" || item.classList.contains(category)) {

            item.style.display = "block";

        } else {

            item.style.display = "none";

        }

    });

}

// Keyboard Navigation

document.addEventListener("keydown", function(event) {

    if (lightbox.style.display === "flex") {

        if (event.key === "ArrowRight") {
            changeImage(1);
        }

        if (event.key === "ArrowLeft") {
            changeImage(-1);
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

    }

});