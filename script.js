function calculateChance() {

    let finalProba = 0;

    // Calcult de la probabilité pour chaque portail et cumul
    const portals = document.getElementsByClassName('portal-group');
    for (let i = 0; i < portals.length ; i++) {
        let rate = parseFloat(portals[i].querySelector('option').value);
        let n = parseInt(portals[i].querySelector('input').value);
        let portal = portals[i].querySelector('option').textContent;
        finalProba += calculateChanceForOne(portal, rate, n);
    }

    if (finalProba > 100) {
        finalProba = 100; // La probabilité ne peut pas dépasser 100%
    }

    // Affichage
    const container = document.getElementById('result-container');
    const text = document.getElementById('result-text');
    const fill = document.getElementById('gauge-fill');

    container.classList.remove('hidden');
    text.innerHTML = `Vous avez <strong>${finalProba.toFixed(2)}%</strong> de chance d'obtenir au moins un 5★.`;
    fill.style.width = `${finalProba}%`;
    fill.style.background = `hsl(${120 * (finalProba / 100)}, 100%, 50%)`; // De bleu à rouge en fonction de la probabilité
}

function calculateChanceForOne(portal, rate, n) {
    const isDouble = portal.toLowerCase() === 'bleu' && document.getElementById('double-chance').checked;

    if (isNaN(n) || n <= 0) {
        return 0;
    }

    if (isDouble) {
        rate = rate * 2;
    }

    // Formule : 1 - (Probabilité d'échec ^ nombre d'essais)
    const probaNoHero = Math.pow(1 - rate, n);
    const finalProba = (1 - probaNoHero) * 100;

    return finalProba;
}