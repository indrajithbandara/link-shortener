document.addEventListener('DOMContentLoaded', () => {
  const status = document.getElementById('status');
  const filter = document.getElementById('filter');
  const cards = [...document.querySelectorAll('.link-card')];

  document.querySelectorAll('button[data-slug]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const url = new URL('./' + btn.dataset.slug + '/', location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        if (status) status.textContent = 'Copied ' + url;
      } catch {
        if (status) status.textContent = url;
      }
    });
  });

  if (filter) {
    filter.addEventListener('input', () => {
      const q = filter.value.trim().toLowerCase();
      let visible = 0;
      for (const card of cards) {
        const match = !q || card.textContent.toLowerCase().includes(q);
        card.hidden = !match;
        if (match) visible++;
      }
      if (status) status.textContent = visible + ' of ' + cards.length + ' curated links shown.';
    });
  }
});
