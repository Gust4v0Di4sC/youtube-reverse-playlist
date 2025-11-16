YouTube Playlist Reverser

Extensão simples que injeta um botão no cabeçalho da página de playlists do YouTube. Ao clicar, ela inverte a ordem dos itens da playlist no DOM (visual), sem alterar nada no servidor do YouTube.

📌 Recursos

Insere um botão nativo (ícone + tooltip) no bloco de ações da playlist.

Mantém o botão presente mesmo quando o YouTube reconstrói o header (usa MutationObserver).

Reordena os elementos ytd-playlist-video-renderer dentro de ytd-playlist-video-list-renderer #contents.

Não precisa de popup — a extensão atua apenas com content_scripts.