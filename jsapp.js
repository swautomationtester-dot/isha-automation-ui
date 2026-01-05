const body=document.body;
const themeIcon=document.getElementById("themeIcon");
const darkSwitch=document.getElementById("darkSwitch");
const toastTop=document.getElementById("toastTop");
const toastCenter=document.getElementById("toastCenter");
const country=document.getElementById("country");
const suggestions=document.getElementById("suggestions");
const displayedText=document.getElementById("displayedText");

/* DARK MODE */
function toggleDark(){
  body.classList.toggle("dark");
  const isDark=body.classList.contains("dark");
  themeIcon.textContent=isDark?"☀️":"🌙";
  darkSwitch.checked=isDark;
}
themeIcon.onclick=toggleDark;
darkSwitch.onchange=toggleDark;

/* TOASTS */
function showTopToast(msg){
  toastTop.textContent=msg;
  toastTop.style.display="block";
  setTimeout(()=>toastTop.style.display="none",2500);
}
function showFailPopup(msg){
  toastCenter.textContent=msg;
  toastCenter.style.display="block";
  setTimeout(()=>toastCenter.style.display="none",3000);
}

/* ALERTS */
nativeAlert.onclick=()=>alert("Native JavaScript Alert");
nativeConfirm.onclick=()=>confirm("Proceed?")
 ?showTopToast("Native Confirm OK")
 :showFailPopup("Native Confirm Cancel");
nativePrompt.onclick=()=>{
 const v=prompt("Enter value");
 v?.trim()?showTopToast("Entered: "+v):showFailPopup("Invalid input");
};

/* MODAL */
let modalCallback=null;
modernAlert.onclick=()=>openModal("Modern Alert","This is a modern alert");
modernConfirm.onclick=()=>openModal("Modern Confirm","Proceed?",()=>showTopToast("Modern OK"));

function openModal(t,m,cb){
 modalTitle.textContent=t;
 modalMessage.textContent=m;
 modalCallback=cb||null;
 modalBackdrop.classList.add("show");
}
function closeModal(){modalBackdrop.classList.remove("show")}
modalOk.onclick=()=>{closeModal();modalCallback?.()}
modalCancel.onclick=modalClose.onclick=closeModal;

/* SHOW/HIDE */
toggleTextbox.onclick=()=>displayedText.classList.toggle("hidden");

/* AUTOSUGGEST */
const countries=[ "India","Indonesia","Japan","China","South Korea","Singapore","Malaysia","Thailand",
"Vietnam","Philippines","Sri Lanka","Nepal","Bangladesh","Pakistan","Ireland","Italy",
"United Kingdom","France","Germany","Spain","Portugal","Netherlands","Belgium",
"Sweden","Norway","Denmark","Finland","Switzerland","Poland","Austria","Czech Republic",
"United States","Canada","Mexico","Brazil","Argentina","Chile","Colombia","Peru",
"United Arab Emirates","Saudi Arabia","Qatar","Kuwait","Oman","Israel","Turkey",
"South Africa","Nigeria","Kenya","Egypt","Morocco","Australia","New Zealand" ];

country.oninput=e=>{
 const val=e.target.value.toLowerCase();
 suggestions.innerHTML="";
 if(!val){suggestions.style.display="none";return;}
 const matches=countries.filter(c=>c.toLowerCase().includes(val));
 if(!matches.length){
  suggestions.innerHTML="<div class='no-results'>No results found</div>";
 }else{
  matches.forEach(c=>{
   const d=document.createElement("div");
   d.innerHTML=c.replace(new RegExp(val,"ig"),m=>`<mark>${m}</mark>`);
   d.onclick=()=>{country.value=c;suggestions.style.display="none"};
   suggestions.appendChild(d);
  });
 }
 suggestions.style.display="block";
};

/* MULTI SELECT */
let selected=[];
multiDisplay.onclick=()=>multiOptions.style.display="block";
closeMulti.onclick=()=>multiOptions.style.display="none";
multiOptions.onclick=e=>{
 const skill=e.target.dataset.skill;
 if(!skill||selected.includes(skill))return;
 selected.push(skill);
 e.target.classList.add("disabled");
 renderTags();
};
function renderTags(){
 multiTags.innerHTML="";
 selected.forEach(s=>{
  const t=document.createElement("span");
  t.innerHTML=`${s} <i>✖</i>`;
  t.querySelector("i").onclick=()=>{
   selected=selected.filter(x=>x!==s);
   document.querySelector(`[data-skill="${s}"]`).classList.remove("disabled");
   renderTags();
  };
  multiTags.appendChild(t);
 });
}

validateInputs.onclick = () => {
  usernameError.classList.toggle(
    "hidden", username.value.trim()
  );
  passwordError.classList.toggle(
    "hidden", password.value.trim()
  );
};

/* SHADOW DOM */
customElements.define("shadow-login",class extends HTMLElement{
 constructor(){
  super();
  const s=this.attachShadow({mode:"open"});
  s.innerHTML="<button>Shadow Login</button>";
  s.querySelector("button").onclick=()=>showTopToast("Shadow DOM Clicked");
 }
});

let fieldCount = 0;
const dynamicContainer = document.getElementById("dynamicContainer");
const addFieldBtn = document.getElementById("addFieldBtn");

addFieldBtn.onclick = () => {
  fieldCount++;

  const wrapper = document.createElement("div");
  wrapper.className = "inline";
  wrapper.dataset.index = fieldCount;

  wrapper.innerHTML = `
    <input type="text"
           data-testid="dynamic-input-${fieldCount}"
           placeholder="Dynamic Field ${fieldCount}">
    <button type="button">❌</button>
  `;

  wrapper.querySelector("button").onclick = () => wrapper.remove();
  dynamicContainer.appendChild(wrapper);
};

const generateInputsBtn = document.getElementById("generateInputs");
const autoInputContainer = document.getElementById("autoInputContainer");
const inputCount = document.getElementById("inputCount");

generateInputsBtn.onclick = () => {
  autoInputContainer.innerHTML = "";

  const count = Number(inputCount.value);
  if (!count || count < 1) {
    showFailPopup("Enter valid number");
    return;
  }

  for (let i = 1; i <= count; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = `Auto Field ${i}`;
    input.dataset.testid = `auto-input-${i}`;
    autoInputContainer.appendChild(input);
  }

  showTopToast(`${count} inputs generated`);
};


const automationForm = document.getElementById("automationForm");
const formResult = document.getElementById("formResult");

automationForm.onsubmit = e => {
  e.preventDefault();

  const name = formName.value.trim();
  const email = formEmail.value.trim();

  if (!name || !email) {
    formResult.textContent = "All fields required";
    formResult.className = "error";
    formResult.classList.remove("hidden");
    showFailPopup("Form validation failed");
    return;
  }

  formResult.textContent = "Form submitted successfully";
  formResult.className = "success";
  formResult.classList.remove("hidden");
  showTopToast("Form Submitted");
};

