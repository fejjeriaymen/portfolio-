const bouton = document.querySelector("#btn-theme");

bouton.addEventListener("click", function () {
  document.body.classList.toggle("sombre");

  if (bouton.textContent === "Mode sombre") {
    bouton.textContent = "Mode clair";
  } else {
    bouton.textContent = "Mode sombre";
  }
});