const user = getCurrentUser();
if (user) {
  document.getElementById('profile-info').innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <button class="btn btn-outline" onclick="logout()">Logout</button>
  `;
} else {
  document.getElementById('profile-info').innerHTML = `<p>Please <a href="login.html">login</a> to view profile.</p>`;
}

// Order history
const orders = getStorage('orders', { orders: [] });
const userOrders = orders.orders.filter(o => o.userId === user?.id);
if (userOrders.length) {
  let historyHtml = '';
  userOrders.forEach(o => {
    historyHtml += `<div class="card"><strong>Order #${o.id}</strong> - ₹${o.total} - ${new Date(o.date).toDateString()} - Status: ${o.status}</div>`;
  });
  document.getElementById('order-history').innerHTML = historyHtml;
} else {
  document.getElementById('order-history').innerHTML = '<p>No orders placed yet.</p>';
}