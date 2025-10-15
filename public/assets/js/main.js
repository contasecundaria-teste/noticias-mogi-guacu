document.addEventListener('DOMContentLoaded', () => {

    // Função para atualizar a data e hora
    function updateDateTime() {
        const dateTimeElement = document.getElementById('current-datetime');
        if (dateTimeElement) {
            const now = new Date();
            const day = String(now.getDate()).padStart(2, '0');
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const year = now.getFullYear();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const formattedDateTime = `${day}/${month}/${year} às ${hours}h${minutes}`;
            dateTimeElement.textContent = formattedDateTime;
        }
    }
    updateDateTime();

    // Lógica para o Menu Hambúrguer e Overlay
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const closeBtn = document.getElementById('close-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuOverlay = document.getElementById('menu-overlay');

    if (hamburgerBtn && closeBtn && mobileMenu && menuOverlay) {
        const openMenu = () => { mobileMenu.classList.add('active'); menuOverlay.classList.add('active'); };
        const closeMenu = () => { mobileMenu.classList.remove('active'); menuOverlay.classList.remove('active'); };
        hamburgerBtn.addEventListener('click', openMenu);
        closeBtn.addEventListener('click', closeMenu);
        menuOverlay.addEventListener('click', closeMenu);
    }

   // --- LÓGICA ATUALIZADA para o Player de Áudio ---
const playPauseBtn = document.getElementById('play-pause-btn');
const audio = document.getElementById('news-audio');
const scrollingText = document.getElementById('scrolling-text'); // Mantemos a referência, mas não a usamos

if (playPauseBtn && audio) { // Não precisamos mais do scrollingText aqui
    playPauseBtn.addEventListener('click', () => {
        const isPlaying = !audio.paused;

        if (isPlaying) {
            audio.pause();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
            // A LINHA ABAIXO FOI REMOVIDA
        } else {
            audio.play();
            playPauseBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
            // A LINHA ABAIXO FOI REMOVIDA
        }
    });

    // Quando o áudio terminar, volta ao estado inicial
    audio.addEventListener('ended', () => {
        playPauseBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    });
}
});