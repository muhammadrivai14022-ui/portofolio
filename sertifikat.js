(() => {
  const box = document.getElementById('certs'), dlg = document.getElementById('cv');
  if (!box || !dlg) return;
  const cards = [...box.children], $ = id => document.getElementById(id);
  const rand = n => (Math.random() * 2 - 1) * n;

  function scatter() {
    box.classList.add('open');
    cards.forEach((c, i) => {
      c.style.setProperty('--x', rand(9) + '%');
      c.style.setProperty('--y', 'calc(' + (i - (cards.length - 1) / 2) * 78 + '% + ' + rand(12) + 'px)');
      c.style.setProperty('--r', rand(16) + 'deg');
      c.style.zIndex = Math.random() * 5 | 0;
    });
    box.classList.remove('shake'); void box.offsetWidth; box.classList.add('shake');
  }

  cards.forEach(c => c.addEventListener('click', () => {
    if (!box.classList.contains('open')) return scatter();
    const img = c.firstElementChild;
    $('cv-img').src = img.src; $('cv-img').alt = img.alt;
    $('cv-t').textContent = c.dataset.judul;
    dlg.showModal();
  }));
  box.addEventListener('click', e => { if (e.target === box) scatter(); });
  $('cv-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
})();
