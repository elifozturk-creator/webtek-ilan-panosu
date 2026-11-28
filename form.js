const basvuruFormu = document.querySelector("#basvuru");
const basvuruIleti = document.querySelector("#basvuru-ileti");

basvuruFormu.addEventListener("submit", (event) => {
  event.preventDefault();
  basvuruIleti.textContent = "Başvurunuz alındı.";
  basvuruFormu.reset();
});