const u = localStorage.getItem("session");
if(!u) location.href="login.html";

const user = JSON.parse(localStorage.getItem(u));
const polls = JSON.parse(localStorage.getItem("polls")||"[]");

avatarBox.style.background=user.avatar.color;
avatarBox.innerText=user.avatar.face;
username.innerText=u;

postCount.innerText = user.posts.length;
reactCount.innerText = user.reacts || 0;


myPosts.innerHTML="<h3>Your Polls</h3>";
polls.filter(p=>p.owner===u).forEach(p=>{
 const d=document.createElement("div");
 d.className="post";
 d.innerHTML=`<p>${p.q}</p>`;
 myPosts.append(d);
});
