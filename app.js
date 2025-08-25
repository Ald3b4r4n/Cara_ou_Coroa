const coin = document.getElementById('coin');
const flipBtn = document.getElementById('flipBtn');
const result = document.getElementById('result');
const resetBtn = document.getElementById('resetBtn');
const choice1Input = document.getElementById('choice1');
const choice2Input = document.getElementById('choice2');
const headsElement = document.getElementById('heads');
const tailsElement = document.getElementById('tails');

let isFlipping = false;

function updateCoinLabels() {
    const choice1 = choice1Input.value.trim();
    const choice2 = choice2Input.value.trim();
    
    headsElement.textContent = choice1 || 'CARA';
    tailsElement.textContent = choice2 || 'COROA';
}

choice1Input.addEventListener('input', updateCoinLabels);
choice2Input.addEventListener('input', updateCoinLabels);

flipBtn.addEventListener('click', function() {
    const choice1 = choice1Input.value.trim();
    const choice2 = choice2Input.value.trim();
    
    if (!choice1 || !choice2) {
        result.textContent = 'Por favor, preencha as duas opções!';
        result.className = 'result neutral';
        return;
    }

    if (isFlipping) return;
    
    isFlipping = true;
    flipBtn.disabled = true;
    result.textContent = 'Girando...';
    result.className = 'result neutral';
    
    // Adiciona a animação
    coin.classList.add('flipping');
    
    // Gera resultado aleatório
    const isHeads = Math.random() < 0.5;
    
    setTimeout(() => {
        coin.classList.remove('flipping');
        
        // Define a face final da moeda
        if (isHeads) {
            coin.style.transform = 'rotateY(0deg)';
            result.textContent = `🎉 Resultado: ${choice1}!`;
            result.className = 'result winner';
        } else {
            coin.style.transform = 'rotateY(180deg)';
            result.textContent = `🎉 Resultado: ${choice2}!`;
            result.className = 'result winner';
        }
        
        isFlipping = false;
        flipBtn.disabled = false;
        resetBtn.style.display = 'inline-block';
    }, 2000);
});

resetBtn.addEventListener('click', function() {
    choice1Input.value = '';
    choice2Input.value = '';
    result.textContent = 'Digite suas opções e lance a moeda!';
    result.className = 'result';
    resetBtn.style.display = 'none';
    coin.style.transform = 'rotateY(0deg)';
    updateCoinLabels();
});

// Permite lançar a moeda clicando nela
coin.addEventListener('click', function() {
    if (!isFlipping) {
        flipBtn.click();
    }
});

// Permite lançar com Enter
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter' && !isFlipping) {
        flipBtn.click();
    }
});

