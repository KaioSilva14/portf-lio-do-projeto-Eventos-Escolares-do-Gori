const menu = document.querySelector(".menu-button");
const navigation = document.getElementById("navegacao");
const narrowScreen = matchMedia("(max-width: 899px)");

function syncMenu() {
  menu.hidden = !narrowScreen.matches;
  navigation.hidden = narrowScreen.matches;
  menu.setAttribute("aria-expanded", "false");
}

syncMenu();
narrowScreen.addEventListener("change", syncMenu);

menu.addEventListener("click", () => {
  const open = navigation.hidden;
  navigation.hidden = !open;
  menu.setAttribute("aria-expanded", String(open));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    syncMenu();
    menu.focus();
  }
});

const demonstration = document.querySelector("[data-demo]");
if (demonstration) {
  const control = demonstration.querySelector("[data-toggle]");
  const picture = demonstration.querySelector("img");
  const still = picture.getAttribute("src");
  const stillDescription = picture.alt;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let playing = false;

  function stop() {
    playing = false;
    picture.src = still;
    picture.alt = stillDescription;
    control.textContent = "Reproduzir demonstração";
  }

  control.hidden = false;
  control.addEventListener("click", () => {
    if (playing) {
      stop();
      return;
    }

    playing = true;
    picture.src = "assets/img/demonstracao.gif";
    picture.alt = "Gravação da inscrição na última vaga e da confirmação de presença pela coordenação";
    control.textContent = "Parar demonstração";
  });

  reducedMotion.addEventListener("change", (event) => {
    if (event.matches && playing) stop();
  });

  picture.addEventListener("error", () => {
    if (playing) stop();
  });
}
