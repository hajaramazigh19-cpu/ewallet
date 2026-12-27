


let input_email=document.querySelector("#email"); 
let input_mdp=document.querySelector("#mdp"); 
let btn_connexion=document.querySelector("#btn-connexion"); 





btn_connexion.addEventListener("click",callback); 

function callback() {
    let email = input_email.value.trim();
    let mdp = input_mdp.value;

    let client = JSON.parse(localStorage.getItem("client"));

    if (client && email === client.email && mdp === client.mdp) {
        window.location.href = "accueil.html";
    }
    else {
        let papa = document.querySelector("#message-erreur");
        papa.textContent = "Email ou mot de passe incorrect.";
    }
}
