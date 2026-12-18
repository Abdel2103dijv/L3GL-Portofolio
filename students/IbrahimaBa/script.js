const f = document.getElementById("form-contact");
if (f) {
  f.addEventListener("submit", function (e) {
    e.preventDefault();
    const nom = f.nom.value.trim();
    const mail = f.email.value.trim();
    const tel = f.tel.value.trim();
    const msg = f.message.value.trim();
    const texte = "Bonjour Ibrahima, je suis " + nom + (mail ? " (" + mail + ")" : "") + (tel ? ", tél. " + tel : "") + ".\n\n" + msg;
    const canal = e.submitter ? e.submitter.value : "email";
    const statut = document.getElementById("statut");
    if (canal === "whatsapp") {
      window.open("https://wa.me/221762704854?text=" + encodeURIComponent(texte), "_blank", "noopener");
      statut.textContent = "WhatsApp s’ouvre avec votre message prêt à envoyer.";
    } else {
      window.location.href = "mailto:iba2704854@gmail.com?subject=" + encodeURIComponent("Contact depuis votre portfolio") + "&body=" + encodeURIComponent(texte);
      statut.textContent = "Votre application de messagerie s’ouvre avec votre message prêt à envoyer.";
    }
  });
}
