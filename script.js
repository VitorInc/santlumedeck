const CAPA = "cartas/capa.png";
const instagramUrl = "https://instagram.com/seuperfil";

// A capa NÃO entra nessa lista.
// O deck principal tem 100 cartas: day_0 até night_99.
const deck = [
  'cartas/day_0.png',
  'cartas/day_1.png',
  'cartas/day_2.png',
  'cartas/day_3.png',
  'cartas/day_4.png',
  'cartas/day_5.png',
  'cartas/day_6.png',
  'cartas/day_7.png',
  'cartas/day_8.png',
  'cartas/day_9.png',
  'cartas/day_10.png',
  'cartas/day_11.png',
  'cartas/day_12.png',
  'cartas/day_13.png',
  'cartas/day_14.png',
  'cartas/day_15.png',
  'cartas/day_16.png',
  'cartas/day_17.png',
  'cartas/day_18.png',
  'cartas/day_19.png',
  'cartas/day_20.png',
  'cartas/day_21.png',
  'cartas/day_22.png',
  'cartas/day_23.png',
  'cartas/day_24.png',
  'cartas/day_25.png',
  'cartas/day_26.png',
  'cartas/day_27.png',
  'cartas/day_28.png',
  'cartas/day_29.png',
  'cartas/day_30.png',
  'cartas/day_31.png',
  'cartas/day_32.png',
  'cartas/day_33.png',
  'cartas/day_34.png',
  'cartas/day_35.png',
  'cartas/day_36.png',
  'cartas/day_37.png',
  'cartas/day_38.png',
  'cartas/day_39.png',
  'cartas/day_40.png',
  'cartas/day_41.png',
  'cartas/day_42.png',
  'cartas/day_43.png',
  'cartas/day_44.png',
  'cartas/day_45.png',
  'cartas/day_46.png',
  'cartas/day_47.png',
  'cartas/day_48.png',
  'cartas/day_49.png',
  'cartas/night_50.png',
  'cartas/night_51.png',
  'cartas/night_52.png',
  'cartas/night_53.png',
  'cartas/night_54.png',
  'cartas/night_55.png',
  'cartas/night_56.png',
  'cartas/night_57.png',
  'cartas/night_58.png',
  'cartas/night_59.png',
  'cartas/night_60.png',
  'cartas/night_61.png',
  'cartas/night_62.png',
  'cartas/night_63.png',
  'cartas/night_64.png',
  'cartas/night_65.png',
  'cartas/night_66.png',
  'cartas/night_67.png',
  'cartas/night_68.png',
  'cartas/night_69.png',
  'cartas/night_70.png',
  'cartas/night_71.png',
  'cartas/night_72.png',
  'cartas/night_73.png',
  'cartas/night_74.png',
  'cartas/night_75.png',
  'cartas/night_76.png',
  'cartas/night_77.png',
  'cartas/night_78.png',
  'cartas/night_79.png',
  'cartas/night_80.png',
  'cartas/night_81.png',
  'cartas/night_82.png',
  'cartas/night_83.png',
  'cartas/night_84.png',
  'cartas/night_85.png',
  'cartas/night_86.png',
  'cartas/night_87.png',
  'cartas/night_88.png',
  'cartas/night_89.png',
  'cartas/night_90.png',
  'cartas/night_91.png',
  'cartas/night_92.png',
  'cartas/night_93.png',
  'cartas/night_94.png',
  'cartas/night_95.png',
  'cartas/night_96.png',
  'cartas/night_97.png',
  'cartas/night_98.png',
  'cartas/night_99.png',
  'cartas/cupom.png',
  'cartas/cupom-2.png',
  'cartas/cupom-3.png',
  'cartas/cupom-4.png',
  'cartas/cupom-5.png',
  'cartas/cupom-6.png',
  'cartas/cupom-7.png',
  'cartas/cupom-8.png',
  'cartas/cupom-9.png',
  'cartas/cupom-10.png',
  'cartas/cupom-12.png',
  'cartas/cupom-13.png',
  'cartas/cupom-14.png',
  'cartas/cupom-15.png',
  'cartas/cupom-16.png',
  'cartas/cupom-17.png',
  'cartas/cupom-18.png',
  'cartas/cupom-19.png',
  'cartas/cupom-20.png'
];

const card = document.getElementById("card");
const hint = document.getElementById("hint");

const ageModal = document.getElementById("ageModal");
const ageConfirm = document.getElementById("ageConfirm");

const instagramModal = document.getElementById("instagramModal");
const openInstagram = document.getElementById("openInstagram");
const closeInstagram = document.getElementById("closeInstagram");

let deckEmbaralhado = [];
let posicaoNoDeck = 0;
let mostrandoCapa = true;
let podeClicar = false;
let bloqueado = false;
let ultimoToque = 0;

function embaralharDeck() {
  deckEmbaralhado = [...deck];

  for (let i = deckEmbaralhado.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deckEmbaralhado[i], deckEmbaralhado[j]] = [deckEmbaralhado[j], deckEmbaralhado[i]];
  }
}

function abrirModalMaioridade() {
  bloqueado = true;
  podeClicar = false;
  ageModal.classList.add("visible");
}

function fecharModalMaioridade() {
  ageModal.classList.remove("visible");
  bloqueado = false;
  podeClicar = true;
}

function mostrarCapa() {
  mostrandoCapa = true;
  posicaoNoDeck = 0;
  embaralharDeck();
  trocarImagem(CAPA);
  hint.textContent = "toque na tela";
}

function trocarImagem(src) {
  card.classList.add("changing");

  setTimeout(() => {
    card.src = src;
    card.classList.remove("changing");
  }, 140);
}

function abrirInstagramModalSeNecessario() {
  const caiuNoMultiploDe12 = posicaoNoDeck % 12 === 0;
  const aindaEstaDentroDoDeck = posicaoNoDeck > 0 && posicaoNoDeck < deck.length;

  if (caiuNoMultiploDe12 && aindaEstaDentroDoDeck) {
    bloqueado = true;
    instagramModal.classList.add("visible");
  }
}

function avancarFluxo() {
  if (!podeClicar || bloqueado) return;

  if (navigator.vibrate) {
    navigator.vibrate(18);
  }

  // Se está na capa, o próximo toque mostra a primeira carta real.
  // A capa não soma no posicaoNoDeck.
  if (mostrandoCapa) {
    mostrandoCapa = false;
  }

  // Quando chega no fim do deck, a próxima ação volta para capa + popup +18.
  if (posicaoNoDeck >= deck.length) {
    mostrarCapa();
    abrirModalMaioridade();
    return;
  }

  const proximaCarta = deckEmbaralhado[posicaoNoDeck];
  posicaoNoDeck++;

  trocarImagem(proximaCarta);
  hint.textContent = `${posicaoNoDeck} / ${deck.length}`;

  setTimeout(abrirInstagramModalSeNecessario, 260);
}

function handleTap(event) {
  const agora = Date.now();

  // Evita duplicar evento no celular quando touch e click disparam juntos.
  if (agora - ultimoToque < 350) return;
  ultimoToque = agora;

  avancarFluxo();
}

ageConfirm.addEventListener("click", (event) => {
  event.stopPropagation();
  fecharModalMaioridade();
});

openInstagram.addEventListener("click", (event) => {
  event.stopPropagation();
  window.open(instagramUrl, "_blank");
  instagramModal.classList.remove("visible");
  bloqueado = false;
});

closeInstagram.addEventListener("click", (event) => {
  event.stopPropagation();
  instagramModal.classList.remove("visible");
  bloqueado = false;
});

document.body.addEventListener("click", handleTap);
document.body.addEventListener("touchstart", handleTap, { passive: true });

mostrarCapa();
abrirModalMaioridade();
