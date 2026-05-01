const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('id');
if (productId) {
  fetch('data/products.json').then(r => r.json()).then(data => {
    const product = data.products.find(p => p.id === productId);
    if (product) {
      document.getElementById('product-detail').innerHTML = `
        <div class="card"><img src="${product.image}"><h2>${product.name}</h2><p>₹${product.price}</p><p>Stock: ${product.stock}</p>
        <button id="addToCartBtn" class="btn btn-primary">Add to Cart</button>
        ${product.youtubeUrl ? `<iframe width="100%" height="315" src="${product.youtubeUrl}" frameborder="0"></iframe>` : ''}
        </div>`;
      document.getElementById('addToCartBtn')?.addEventListener('click', () => {
        let cart = getStorage('cart', []);
        cart.push(product);
        setStorage('cart', cart);
        alert('Added to cart');
      });
    }
  });
}