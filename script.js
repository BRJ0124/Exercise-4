function showRegister(){
  document.getElementById("registerPage").style.display="flex";
  document.getElementById("loginPage").style.display="none";
}

function showLogin(){
  document.getElementById("registerPage").style.display="none";
  document.getElementById("loginPage").style.display="flex";
}

function register(){
  let name = document.getElementById("regName").value;
  let user = document.getElementById("regUser").value;
  let pass = document.getElementById("regPass").value;

  if(!name || !user || !pass){ alert("Fill all fields!"); return;}

  localStorage.setItem("name",name);
  localStorage.setItem("user",user);
  localStorage.setItem("pass",pass);

  alert("Account created! Please login.");
  showLogin();
}

function login(){
  let u = document.getElementById("logUser").value;
  let p = document.getElementById("logPass").value;

  if(u === localStorage.getItem("user") && p === localStorage.getItem("pass")){
    document.getElementById("loginPage").style.display="none";
    document.getElementById("dashboardPage").style.display="flex";

    document.getElementById("dName").innerText = localStorage.getItem("name");
    document.getElementById("dUser").innerText = localStorage.getItem("user");
  } else {
    alert("Invalid username or password!");
  }
}

function logout(){ location.reload(); }

function showSection(section){
  document.querySelectorAll(".section").forEach(sec => sec.style.display="none");
  document.getElementById(section).style.display="block";
}
