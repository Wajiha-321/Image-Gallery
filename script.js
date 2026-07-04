// ==========================
// SELECT ELEMENTS
// ==========================

const filterButtons = document.querySelectorAll(".filters button");
const galleryItems = document.querySelectorAll(".gallery-item");

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.querySelector(".lightbox-img");

const closeBtn = document.querySelector(".close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentIndex = 0;
let visibleItems = [...galleryItems];

// ==========================
// FILTER
// ==========================

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        visibleItems = [];

        galleryItems.forEach(item => {

            if(filter === "all" || item.classList.contains(filter)){

                item.style.display = "block";

                visibleItems.push(item);

            }

            else{

                item.style.display = "none";

            }

        });

    });

});

// ==========================
// OPEN LIGHTBOX
// ==========================

galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        currentIndex = visibleItems.indexOf(item);

        if(currentIndex === -1) return;

        showImage();

        lightbox.classList.add("active");

    });

});

// ==========================
// SHOW IMAGE
// ==========================

function showImage(){

    lightboxImg.src =
    visibleItems[currentIndex]
    .querySelector("img").src;

}

// ==========================
// NEXT IMAGE
// ==========================

nextBtn.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex >= visibleItems.length){

        currentIndex = 0;

    }

    showImage();

});

// ==========================
// PREVIOUS IMAGE
// ==========================

prevBtn.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex < 0){

        currentIndex =
        visibleItems.length-1;

    }

    showImage();

});

// ==========================
// CLOSE LIGHTBOX
// ==========================

closeBtn.addEventListener("click",()=>{

    lightbox.classList.remove("active");

});

// ==========================
// CLICK OUTSIDE
// ==========================

lightbox.addEventListener("click",(e)=>{

    if(e.target === lightbox){

        lightbox.classList.remove("active");

    }

});

// ==========================
// KEYBOARD SUPPORT
// ==========================

document.addEventListener("keydown",(e)=>{

    if(!lightbox.classList.contains("active"))
    return;

    if(e.key==="Escape"){

        lightbox.classList.remove("active");

    }

    if(e.key==="ArrowRight"){

        nextBtn.click();

    }

    if(e.key==="ArrowLeft"){

        prevBtn.click();

    }

});

// ==========================
// SEARCH
// ==========================

const searchInput =
document.querySelector(".search-box input");

searchInput.addEventListener("keyup",()=>{

    const value =
    searchInput.value.toLowerCase();

    galleryItems.forEach(item=>{

        const title =
        item.querySelector("h3")
        .textContent
        .toLowerCase();

        if(title.includes(value)){

            item.style.display="block";

        }

        else{

            item.style.display="none";

        }

    });

});

// ==========================
// SCROLL ANIMATION
// ==========================

const observer = new IntersectionObserver(entries=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{
    threshold:0.2
});

document.querySelectorAll(".gallery-item,.stat-card,.about,.newsletter,.contact")
.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(50px)";
    el.style.transition=".7s";

    observer.observe(el);

});