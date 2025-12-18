let balance = 10000;
let cards = [];
let history = [];

function register(){
  localStorage.setItem("user", JSON.stringify({
    name:name.value,email:email.value,password:password.value
  }));
  location="login.html";
}

function login(){
  const u=JSON.parse(localStorage.getItem("user"));
  if(u && u.email===loginEmail.value && u.password===loginPassword.value){
    localStorage.setItem("auth","1");
    location="dashboard.html";
  } else alert("Ошибка входа");
}

if(location.pathname.includes("dashboard")){
  if(localStorage.getItem("auth")!=="1") location="login.html";
  const u=JSON.parse(localStorage.getItem("user"));
  welcome.innerText="Здравствуйте, "+u.name;
  cardHolder.innerText=u.name.toUpperCase();
  balanceUpdate();
}

function addCard(){
  cards.push(cardName.value+" • "+cardNum.value.slice(-4));
  cardNumber.innerText="**** **** **** "+cardNum.value.slice(-4);
  history.push("Добавлена карта");
  updateLists();
}

function transfer(){
  const a=+transferAmount.value;
  if(a>0 && a<=balance){
    balance-=a;
    history.push("Перевод −"+a+" ₽");
    balanceUpdate(); updateLists();
  }
}

function balanceUpdate(){ balance.innerText=balance+" ₽"; }

function updateLists(){
  cardsEl.innerHTML=cards.map(c=>"<li>"+c+"</li>").join("");
  historyEl.innerHTML=history.map(h=>"<li>"+h+"</li>").join("");
}

function logout(){
  localStorage.removeItem("auth");
  location="index.html";
}