/*!
* Start Bootstrap - Business Frontpage v5.0.9 (https://startbootstrap.com/template/business-frontpage)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-business-frontpage/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project


new Swiper(".holidaySwiper", {

    slidesPerView:1,
    spaceBetween:30,

    autoplay:{
        delay:3500,
        disableOnInteraction:false,
    },

    pagination:{
        el:".swiper-pagination",
        clickable:true
    },

    loop:true

});
// scroll Up Down //

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", function () {
    if (window.pageYOffset > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
});

scrollBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}); 
// scroll Up Down //