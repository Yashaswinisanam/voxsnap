let imageData = "";

imgFile.onchange = () => {
 const file = imgFile.files[0];
 const reader = new FileReader();
 reader.onload = e=>{
  preview.src = e.target.result;
  preview.style.display="block";
  imageData = e.target.result;
 };
 reader.readAsDataURL(file);
};

function post(){
 const polls = JSON.parse(localStorage.getItem("polls")||"[]");
 const u = localStorage.getItem("session");

 const poll={
  id:Date.now(),
  q:q.value,
  img:imageData,
  opts:[o1.value,o2.value],
  v:[0,0],
  owner:u
 };

 polls.push(poll);
 localStorage.setItem("polls",JSON.stringify(polls));

 const user=JSON.parse(localStorage.getItem(u));
 user.posts.push(poll.id);
 localStorage.setItem(u,JSON.stringify(user));

 location.href="home.html";
}
document.getElementById("postBtn").
addEventListener("click",post);
document.getElementById("cancelBtn").
addEventListener("click",()=>location.href="home.html");
document.getElementById("logoutBtn").
addEventListener("click",()=>{
    localStorage.removeItem("session");
    location.href="login.html";
});