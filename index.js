const btn = document.getElementById("startBtn");

btn.onclick = () => location.href="login.html";

// Hero animation
window.onload = () => {
 const hero=document.querySelector(".hero-content");
 hero.style.opacity=0;
 hero.style.transform="translateY(40px)";

 setTimeout(()=>{
  hero.style.transition="1s";
  hero.style.opacity=1;
  hero.style.transform="translateY(0)";
 },200);
};

// Review hover glow
document.querySelectorAll(".card").forEach(c=>{
 c.onmouseenter=()=>c.style.boxShadow="0 0 20px #7fffd4";
 c.onmouseleave=()=>c.style.boxShadow="0 8px 18px rgba(0,0,0,.4)";
});
