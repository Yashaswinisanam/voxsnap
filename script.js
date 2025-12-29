// Animate hero text on load
window.onload = () => {
 const hero = document.querySelector(".hero-content");
 hero.style.opacity = 0;
 hero.style.transform = "translateY(30px)";

 setTimeout(()=>{
  hero.style.transition = "1s";
  hero.style.opacity = 1;
  hero.style.transform = "translateY(0)";
 },200);
};

// Parallax scroll effect
window.addEventListener("scroll",()=>{
 const y = window.scrollY;
 document.querySelector(".overlay").style.background =
  `rgba(15,76,106,${0.75 + y/1500})`;
});

