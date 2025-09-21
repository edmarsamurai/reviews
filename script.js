
document.addEventListener('DOMContentLoaded', () => {
    // Dynamic year for footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

document.addEventListener('DOMContentLoaded', (event) => {
    // Definir o tempo em segundos (15 minutos = 15 * 60 = 900 segundos)
    let totalSeconds = 900;
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownTextEl = document.getElementById('countdown-text');
    const buyNowBtn = document.querySelector('.buy-now-btn');

    function updateCountdown() {
        if (totalSeconds <= 0) {
            // Se o tempo acabar, limpa o intervalo e atualiza a mensagem
            clearInterval(timerInterval);
            countdownTextEl.textContent = 'Offer Expired!';
            minutesEl.textContent = '00';
            secondsEl.textContent = '00';
            buyNowBtn.style.display = 'none'; // Esconde o botão
            return;
        }

        const minutes = Math.floor(totalSeconds / 60);
        const seconds = totalSeconds % 60;

        // Adiciona um zero à esquerda se o número for menor que 10
        minutesEl.textContent = String(minutes).padStart(2, '0');
        secondsEl.textContent = String(seconds).padStart(2, '0');

        totalSeconds--;
    }

    // Chama a função de contagem regressiva a cada segundo (1000 milissegundos)
    const timerInterval = setInterval(updateCountdown, 1000);

    // Chama a função uma vez no início para exibir o tempo imediatamente
    updateCountdown();
});