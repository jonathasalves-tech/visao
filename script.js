document.addEventListener('DOMContentLoaded', () => {
  // Elementos do DOM
  const btnIncrease = document.getElementById('btn-increase-font');
  const btnDecrease = document.getElementById('btn-decrease-font');
  const btnReset = document.getElementById('btn-reset-font');
  const btnContrast = document.getElementById('btn-contrast');
  
  let currentFontScale = 100;
  const MIN_SCALE = 80;
  const MAX_SCALE = 150;
  const STEP = 10;

  // 1. Ajuste do Tamanho da Fonte
  function updateFontSize(newScale) {
    currentFontScale = newScale;
    document.documentElement.style.setProperty('--font-scale', `${currentFontScale}%`);
  }

  btnIncrease.addEventListener('click', () => {
    if (currentFontScale < MAX_SCALE) {
      updateFontSize(currentFontScale + STEP);
    }
  });

  btnDecrease.addEventListener('click', () => {
    if (currentFontScale > MIN_SCALE) {
      updateFontSize(currentFontScale - STEP);
    }
  });

  btnReset.addEventListener('click', () => {
    updateFontSize(100);
  });

  // 2. Alternar Alto Contraste
  btnContrast.addEventListener('click', () => {
    const isHighContrast = document.body.classList.toggle('high-contrast');
    
    // Atualiza o estado acessível do botão (ARIA)
    btnContrast.setAttribute('aria-pressed', isHighContrast);
  });
});
