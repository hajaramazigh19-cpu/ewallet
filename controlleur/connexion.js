import { verifier } from "../Model/data.js";
let input_email = document.querySelector("#email");
let input_mdp = document.querySelector("#mdp");
let btn_connexion = document.querySelector("#btn-connexion");

// compte de test
let client = { nom: "", prenom: "Zakaria", email: "zakaria@ilsi.ma", mdp: "123456" };

btn_connexion.addEventListener("click", callback);

function callback() {
  let email = input_email.value.trim().toLowerCase();
  let mdp = input_mdp.value;
  let currentUser=verifier(email,mdp);
  if(currentUser){
    sessionStorage.setItem("clientcourant",JSON.stringify(currentUser));
    window.location.href="../view/acceuil.html";
  }else{
    let error=document.querySelector("#message-erreur");
    error.textContent="email or password incorrect";
  }
  
}