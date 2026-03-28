const menuBtn = document.getElementById("menu-btn");
const navlinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click",(e)=> {
    navlinks.classList.toggle("open");

  const isOpen =navlinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-3-line"
  );


});

navlinks.addEventListener("click",(e)=>
{
navlinks.classList.remove("open");
menuBtnIcon.setAttribute("class","ri-menu-3-line");


})

const scrollRevealOption = {
  distance:"50px",
  origin:"bottom",
  duration: 1000,
  reset:true,
}

ScrollReveal().reveal(".header__container h1", {
...scrollRevealOption,
});
ScrollReveal().reveal(".header__container p", {
...scrollRevealOption,
delay: 500,
});
ScrollReveal().reveal(".header__btns", {
...scrollRevealOption,
delay: 1000,
});

ScrollReveal().reveal(".about__image img", {
...scrollRevealOption,
origin:"right",
});
ScrollReveal().reveal(".about__content .section__header", {
...scrollRevealOption,
delay: 500,
});
ScrollReveal().reveal(".about__content> div", {
...scrollRevealOption,
delay: 1000,
});
