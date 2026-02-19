function obliczPr(){
    const a = parseFloat(document.getElementById('pr_a').value);
    const b = parseFloat(document.getElementById('pr_b').value);

    const out = document.getElementById('wynik_pr');

    if(!isFinite(a) || !isFinite(b) || a <= 0 || b <= 0){
        out.innerText = 'Wprowadź poprawne wartości większe od 0.';
        return;
    }

    const pole = a * b;
    const obwod = 2 * (a + b);

    out.innerHTML = 'Pole: ' + pole.toFixed(2) + '<br>Obwód: ' + obwod.toFixed(2);
}

// Small helper: allow Enter key to trigger calculation when focus is in inputs
document.addEventListener('DOMContentLoaded', () => {
    ['pr_a','pr_b'].forEach(id => {
        const el = document.getElementById(id);
        if(el) el.addEventListener('keydown', (e) => { if(e.key === 'Enter') obliczPr(); });
    });
});
