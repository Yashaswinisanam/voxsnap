const u = localStorage.getItem("session");
if(!u) location.href="login.html";

const user = JSON.parse(localStorage.getItem(u));
avatar.style.background = user.avatar.color;
avatar.innerText = user.avatar.face;

let polls = JSON.parse(localStorage.getItem("polls")||"[]");

function render(){
 feed.innerHTML="";
 polls.forEach(p=>{
  const d=document.createElement("div");
  d.className="post";
  d.innerHTML=`
   <span class="tools" onclick="edit(${p.id})">Edit</span>
   <span class="tools" onclick="del(${p.id})">Delete</span>
   <h3>${p.q}</h3>
   ${p.img?`<img src="${p.img}">`:""}
   ${p.opts.map((o,i)=>`<button onclick="vote(${p.id},${i})">${o} (${p.v[i]})</button>`).join("")}
  `;
  feed.append(d);
 });
}

function del(id){
 polls=polls.filter(p=>p.id!==id);
 localStorage.setItem("polls",JSON.stringify(polls));
 render();
}

function edit(id){
 const p=polls.find(x=>x.id===id);
 const nq=prompt("Edit Question",p.q);
 if(nq){p.q=nq;localStorage.setItem("polls",JSON.stringify(polls));render();}
}

function vote(id,i){
 const polls = JSON.parse(localStorage.getItem("polls"));
 const p = polls.find(x=>x.id===id);
 p.v[i]++;

 localStorage.setItem("polls", JSON.stringify(polls));

 const uname = localStorage.getItem("session");
 const user = JSON.parse(localStorage.getItem(uname));

 user.reacts = (user.reacts || 0) + 1;
 localStorage.setItem(uname, JSON.stringify(user));

 location.reload();
}
render();
