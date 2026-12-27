
let nom = document.querySelector("#nom");
let prenom = document.querySelector("#prenom");
let date = document.querySelector("#date");
let email = document.querySelector("#email");
let telephone = document.querySelector("#telephone");
let mdp = document.querySelector("#mdp");
let confirmation = document.querySelector("#confirmation");

let btn_inscription = document.querySelector("#btn-inscription");

btn_inscription.addEventListener("click", function() {

    if (
        nom.value.trim() === "" ||
        prenom.value.trim() === "" ||
        date.value === "" ||
        email.value.trim() === "" ||
        telephone.value.trim() === "" ||
        mdp.value === "" ||
        confirmation.value === ""
    ) {
        alert("Veuillez remplir tous les champs.");
    }

    
    else if (mdp.value !== confirmation.value) {
        alert("Les mots de passe ne correspondent pas.");
    }

    else if (new Date(date.value) >= new Date()) {
        alert("Veuillez saisir une date de naissance valide.");
    }

    else {

        let client = {
            nom: nom.value.trim(),
            prenom: prenom.value.trim(),
            date: date.value,
            email: email.value.trim(),
            telephone: telephone.value.trim(),
            mdp: mdp.value
        };

        
        let ancienClient = JSON.parse(localStorage.getItem("client"));

        if (ancienClient && ancienClient.email === client.email) {
            alert("Cette adresse e-mail possède déjà un compte.");
        }

        else {

            localStorage.setItem("client", JSON.stringify(client));

            alert("Compte créé avec succès !");
            window.location.href = "index.html";
        }
    }

});
