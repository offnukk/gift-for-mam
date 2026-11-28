
// Переключение фотографий на странице воспоминаний
if (document.querySelector(".memory-photo")) {
    const photos = [
        "images/mom.jpg",
        "images/mom3.jpg",
        "images/mom4.jpg",
        "images/mom5.jpg"
    ];

    let currentPhoto = 0;

    const image = document.querySelector(".memory-photo");
    const nextButton = document.querySelector("#next");
    const prevButton = document.querySelector("#prev");

    function changePhoto(direction) {
        image.style.opacity = 0;

        setTimeout(function () {
            currentPhoto += direction;

            if (currentPhoto >= photos.length) {
                currentPhoto = 0;
            }

            if (currentPhoto < 0) {
                currentPhoto = photos.length - 1;
            }

            image.src = photos[currentPhoto];
            image.style.opacity = 1;
        }, 400);
    }

    nextButton.addEventListener("click", function () {
        changePhoto(1);
    });

    prevButton.addEventListener("click", function () {
        changePhoto(-1);
    });
}

// Плавное появление карточек на странице цитат
const cards = document.querySelectorAll(".card");

cards.forEach(function (card, index) {
    setTimeout(function () {
        card.style.opacity = 1;
        card.style.transform = "translateY(0)";
    }, index * 300);
});
// Плавное появление письма
const letter = document.querySelector(".letter");

if (letter) {
    setTimeout(function () {
        letter.style.opacity = 1;
        letter.style.transform = "translateY(0)";
    }, 300);
}