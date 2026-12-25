document.documentElement.classList.add('js');
// Se o resto não carregar, nada fica escondido.
setTimeout(() => document.querySelectorAll('.mesa').forEach(m => m.classList.add('pronta')), 4000);
