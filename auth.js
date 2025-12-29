document.querySelectorAll("input").forEach(i=>{
  i.addEventListener("focus",()=>i.style.background="#e0fff7");
  i.addEventListener("blur",()=>i.style.background="rgba(255,255,255,.6)");
});

function randAvatar(){
 const f=["🐼","🐸","🦊","🐵","🐯","🐧"];
 const c=["#00c9a7","#5dade2","#f4d03f","#f1948a"];
 return {face:f[Math.floor(Math.random()*f.length)],
         color:c[Math.floor(Math.random()*c.length)]};
}

function login(){
 const u=user.value,p=pass.value;
 const d=JSON.parse(localStorage.getItem(u));
 if(!d||d.pass!==p) return alert("Invalid credentials");

 localStorage.setItem("session",u);
 document.querySelector(".box").style.transform="scale(1.2)";
 setTimeout(()=>location.href="home.html",400);
}

function register(){
 if(pass.value!==repass.value) return alert("Passwords mismatch");

 localStorage.setItem(user.value,JSON.stringify({
  name:name.value,
  phone:phone.value,
  pass:pass.value,
  avatar:randAvatar(),
  posts:[],
  reacts:0
 }));

 localStorage.setItem("session",user.value);
 document.querySelector(".box").style.transform="scale(1.2)";
 setTimeout(()=>location.href="home.html",400);
}
document.getElementById("loginBtn").addEventListener("click",login);
document.getElementById("registerBtn").addEventListener("click",register);
document.getElementById("toggleBtn").addEventListener("click",()=>{
    document.querySelector(".box").classList.toggle("reg");
});
