function waitForElement(selector, callback) {
  const observer = new MutationObserver(() => {
    const el = document.querySelector(selector);
    if (el) {
      observer.disconnect();
      callback(el);
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });
}

// ESTE É O SELETOR QUE BATEMOS JUNTOS
const ACTION_ROW_SELECTOR = "div.ytFlexibleActionsViewModelActionRow";

waitForElement(ACTION_ROW_SELECTOR, (actionRow) => {
 

  // evita criar duas vezes
  if (document.getElementById("reverse-playlist-button")) return;

  const btn = document.createElement("button");
  btn.id = "reverse-playlist-button";
  btn.className = "yt-spec-button-shape-next__button";
  btn.style.height = "36px";
  btn.style.width = "36px";
  btn.style.borderRadius = "50%";
  btn.style.display = "flex";
  btn.style.alignItems = "center";
  btn.style.justifyContent = "center";
  btn.style.cursor = "pointer";

  const buttonViewModel = document.createElement("button-view-model");
  const buttonShape = document.createElement("yt-spec-button-shape-next");

  const touchShape = document.createElement("yt-touch-feedback-shape");
  touchShape.className =
    "yt-spec-touch-feedback-shape yt-spec-touch-feedback-shape--overlay-touch-response";
  touchShape.innerHTML = `
<div class="yt-spec-touch-feedback-shape__stroke"></div>
<div class="yt-spec-touch-feedback-shape__fill"></div>
`;

const iconWrapper = document.createElement("div");
iconWrapper.className = "yt-spec-button-shape-next__button-text-content";

iconWrapper.innerHTML = `
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 7h14v2H7V7zm0 4h10v2H7v-2zm0 4h6v2H7v-2zM3 5l4 4-4 4V5zm0 8l4 4-4 4v-8z"/>
  </svg>
`;

btn.appendChild(touchShape);
btn.appendChild(iconWrapper);
buttonShape.appendChild(btn);
buttonViewModel.appendChild(buttonShape);
buttonViewModel.id = "reverse-playlist-button";

  btn.title = "Inverter ordem da playlist";

  function reversePlaylist() {
    const container = document.querySelector(
      "ytd-playlist-video-list-renderer #contents"
    );
    if (!container) {
      console.log("Container da playlist não encontrado.");
      return;
    }

    const videos = Array.from(container.children);

    if (videos.length === 0) {
      console.log("Nenhum vídeo encontrado.");
      return;
    }

    console.log("Invertendo playlist...");

    // Inverte a ordem
    videos.reverse();

    // Remove tudo e reinsere
    container.innerHTML = "";
    videos.forEach((v) => container.appendChild(v));

    console.log("Playlist invertida!");
  }

  btn.addEventListener("click", () => {
    reversePlaylist();
  });

  // insere o botão no lugar certo
  actionRow.appendChild(buttonViewModel);
});
