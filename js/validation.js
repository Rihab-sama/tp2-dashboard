function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const formConnexion = document.querySelector("#connexion");
if (formConnexion) {
  formConnexion.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = document.querySelector("#email");
    const motDePasse = document.querySelector("#mot-de-passe");

    const emailValide = verifier(
      email,
      regexEmail.test(email.value.trim()) ? "" : "Adresse e-mail invalide"
    );

    const mdpValide = verifier(
      motDePasse,
      motDePasse.value.length >= 8 && /\d/.test(motDePasse.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );

    if (emailValide && mdpValide) {
      window.location.href = "dashboard.html";
    }
  });
}

const formInscription = document.querySelector("#inscription");
if (formInscription) {
  formInscription.addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = document.querySelector("#nom");
    const email = document.querySelector("#email");
    const motDePasse = document.querySelector("#mot-de-passe");
    const confirmation = document.querySelector("#confirmation");

    const nomValide = verifier(
      nom,
      nom.value.trim().length >= 2
        ? ""
        : "Le nom doit contenir au moins 2 caractères"
    );

    const emailValide = verifier(
      email,
      regexEmail.test(email.value.trim()) ? "" : "Adresse e-mail invalide"
    );

    const mdpValide = verifier(
      motDePasse,
      motDePasse.value.length >= 8 && /\d/.test(motDePasse.value)
        ? ""
        : "8 caractères minimum, dont un chiffre"
    );

    const confirmationValide = verifier(
      confirmation,
      confirmation.value === motDePasse.value
        ? ""
        : "Les mots de passe ne correspondent pas"
    );

    if (nomValide && emailValide && mdpValide && confirmationValide) {
      window.location.href = "dashboard.html";
    }
  });
}
