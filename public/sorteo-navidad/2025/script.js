document.addEventListener('DOMContentLoaded', () => {
    const drawBtn = document.getElementById('drawBtn');
    const coin = document.getElementById('coin');
    const resultValue = document.getElementById('resultValue');
    const resultPlaceholder = document.getElementById('resultPlaceholder');
    const historyList = document.getElementById('historyList');

    let drawnNumbers = new Set();
    let isSpinning = false;

    // Load sound effects (optional, but good for "Premium" feel - skipping for now as not requested)

    // Global Config State
    const config = {
        max: 100,
        count: 1,
        excluded: new Set(),
        subtitle: "Sorteig de Nadal"
    };

    // Initialize Config from URL
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('max')) config.max = parseInt(urlParams.get('max')) || 100;
    if (urlParams.has('count')) config.count = parseInt(urlParams.get('count')) || 1;
    if (urlParams.has('subtitle')) config.subtitle = urlParams.get('subtitle') || "Sorteig de Nadal";
    if (urlParams.has('excluded')) {
        const excludedStr = urlParams.get('excluded') || '';
        config.excluded = new Set(
            excludedStr.split(',')
                .map(s => parseInt(s.trim()))
                .filter(n => !isNaN(n))
        );
    }

    // Update Subtitle in DOM
    const appSubtitle = document.getElementById('appSubtitle');
    if (appSubtitle) {
        appSubtitle.textContent = config.subtitle;
    }

    // Modal Elements
    const settingsBtn = document.getElementById('settingsBtn');
    const settingsModal = document.getElementById('settingsModal');
    const saveSettingsBtn = document.getElementById('saveSettingsBtn');
    const cancelSettingsBtn = document.getElementById('cancelSettingsBtn');
    const modalMax = document.getElementById('modalMax');
    const modalCount = document.getElementById('modalCount');
    const modalExcluded = document.getElementById('modalExcluded');
    const modalSubtitle = document.getElementById('modalSubtitle');

    // Modal Logic
    if (settingsBtn) {
        settingsBtn.addEventListener('click', () => {
            modalMax.value = config.max;
            modalCount.value = config.count;
            modalSubtitle.value = config.subtitle;
            modalExcluded.value = Array.from(config.excluded).join(', ');
            settingsModal.classList.remove('hidden');
        });

        cancelSettingsBtn.addEventListener('click', () => {
            settingsModal.classList.add('hidden');
        });

        saveSettingsBtn.addEventListener('click', () => {
            const newMax = parseInt(modalMax.value);
            const newCount = parseInt(modalCount.value);
            const newSubtitle = modalSubtitle.value.trim() || "Sorteig de Nadal";

            if (isNaN(newMax) || newMax < 1) {
                alert('Total de números invàlid.');
                return;
            }
            if (isNaN(newCount) || newCount < 1) {
                alert('Quantitat de números invàlida.');
                return;
            }

            config.max = newMax;
            config.count = newCount;
            config.subtitle = newSubtitle;
            config.excluded = new Set(
                modalExcluded.value.split(',')
                    .map(s => parseInt(s.trim()))
                    .filter(n => !isNaN(n))
            );

            // Update DOM immediately
            if (appSubtitle) {
                appSubtitle.textContent = config.subtitle;
            }

            settingsModal.classList.add('hidden');
            // Optional: Visual feedback or toast
        });
    }

    // Check if we are on the raffle page
    if (drawBtn) {
        drawBtn.addEventListener('click', startRaffle);
    }

    function startRaffle() {
        if (isSpinning) return;

        const { max, count, excluded } = config;

        if (max < 1) {
            alert('Configuració invàlida: Total de números ha de ser major que 0.');
            return;
        }

        // Calculate available numbers (rough check)
        if (drawnNumbers.size + count > max) {
            // Let's do a better check inside performDraw or just rely on the loop giving up?
        }

        // Start Animation
        isSpinning = true;
        coin.classList.add('spinning');
        resultValue.classList.add('hidden');
        resultPlaceholder.classList.remove('hidden');
        resultPlaceholder.textContent = "Girant...";
        drawBtn.disabled = true;

        // Determine duration (random between 2s and 3s)
        const duration = 2000 + Math.random() * 1000;

        setTimeout(() => {
            performDraw(max, count, excluded);
        }, duration);
    }

    function performDraw(max, count, excludedNumbers) {
        const newNumbers = [];
        let attempts = 0;
        const maxAttempts = max * 2; // Safety break

        while (newNumbers.length < count && attempts < maxAttempts) {
            attempts++;
            const num = Math.floor(Math.random() * max) + 1;

            if (excludedNumbers.has(num)) continue;
            if (drawnNumbers.has(num)) continue;
            if (newNumbers.includes(num)) continue;

            newNumbers.push(num);
        }

        if (newNumbers.length < count) {
            alert("No s'han pogut trobar prou números únics (potser s'han acabat o hi ha massa exclusions).");
            isSpinning = false;
            coin.classList.remove('spinning');
            drawBtn.disabled = false;
            resultPlaceholder.textContent = "Error al sorteig";
            return;
        }

        // Update state
        newNumbers.forEach(num => drawnNumbers.add(num));

        // Stop Animation
        coin.classList.remove('spinning');

        // Display Result
        resultPlaceholder.classList.add('hidden');
        resultValue.textContent = newNumbers.join(', ');
        resultValue.classList.remove('hidden');

        // Update History
        updateHistory(newNumbers);

        isSpinning = false;
        drawBtn.disabled = false;
    }



    function updateHistory(newNumbers) {
        newNumbers.forEach(num => {
            const item = document.createElement('div');
            item.className = 'history-item';
            item.textContent = num;
            // Add at the beginning
            historyList.insertBefore(item, historyList.firstChild);
        });
    }

    function resetRaffle() {
        if (confirm('Segur que vols reiniciar el sorteig? Es perdran els números sortits.')) {
            drawnNumbers.clear();
            historyList.innerHTML = '';
            resultValue.classList.add('hidden');
            resultPlaceholder.classList.remove('hidden');
            resultPlaceholder.textContent = "El guanyador és...";
        }
    }
});
