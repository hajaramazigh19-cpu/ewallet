// ILISI Wallet - page d'accueil

const user= JSON.parse(sessionStorage.getItem("clientcourant"));
console.log(user.nom);
// recuperation des elements dom 
const titulaire=document.querySelector("#titulaire"); 
titulaire.textContent=user.nom+ " " + user.prenom;
const avatar=document.querySelector(".avatar");
avatar.textContent=user.nom.charAt(0).toUpperCase();
const solde=document.querySelector("#solde"); 
solde.textContent=user.solde;
