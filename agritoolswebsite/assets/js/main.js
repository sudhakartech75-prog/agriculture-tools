function loadComponent(selector, file) {
  fetch(file).then(res => res.text()).then(html => {
    document.querySelector(selector).innerHTML = html;
  }).catch(() => {});
}
loadComponent('#header-placeholder', 'components/header.html');
loadComponent('#footer-placeholder', 'components/footer.html');

if (document.getElementById('featured-products')) {
  fetch('data/products.json').then(r => r.json()).then(data => {
    let html = '';
    data.products.slice(0, 3).forEach(p => {
      html += `<div class="card"><img src="${p.image}" alt="${p.name}" width="100%"><h3>${p.name}</h3><p>₹${p.price}</p><a href="product-details.html?id=${p.id}" class="btn btn-primary">View</a></div>`;
    });
    document.getElementById('featured-products').innerHTML = html;
  });
}

document.getElementById('chatbotBtn')?.addEventListener('click', () => alert('AgriBot: How can I help you? Call 1800-123-AGRI'));