let login = true;

function toggle(){
 login = !login;
 document.getElementById("title").innerText = login?"Login":"Register";
 document.getElementById("toggle").innerText = login?
  "No account? Register":"Already have account? Login";

 document.querySelectorAll(".reg").forEach(i=>{
  i.style.display = login?"none":"block";
 });
}

function auth(){
 const u=user.value, p=pass.value;
 if(!u||!p) return alert("Fill required fields");

 if(!login){
  if(repass.value!==p) return alert("Passwords do not match");
  localStorage.setItem(u,JSON.stringify({
    name:name.value,
    phone:phone.value,
    email:email.value,
    pass:p,
    avatar:{face:"🐼",color:"#7fffd4"},
    posts:[],
    reacts:0
  }));
 }

 const d=JSON.parse(localStorage.getItem(u));
 if(!d||d.pass!==p) return alert("Invalid login");

 localStorage.setItem("session",u);
 location.href="home.html";
}
document.getElementById("toggleBtn").addEventListener("click",toggle);
document.getElementById("authBtn").addEventListener("click",auth);
