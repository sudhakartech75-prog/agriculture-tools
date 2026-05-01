if (document.getElementById('products-container')) {
  fetch('data/products.json').then(r => r.json()).then(data => {
    let html = '';
    data.products.forEach(p => {
      html += `<div class="card"><img src="${p.image}"><h3>${p.name}</h3><p>₹${p.price}</p><a href="product-details.html?id=${p.id}" class="btn btn-primary">Details</a></div>`;
    });
    document.getElementById('products-container').innerHTML = html;
  });
}