document.getElementById('feedback-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  let fb = getStorage('feedback', { feedbacks: [] });
  fb.feedbacks.push({ 
    name: document.getElementById('fbName').value, 
    rating: document.getElementById('rating').value, 
    comment: document.getElementById('comment').value,
    date: new Date()
  });
  setStorage('feedback', fb);
  alert('Thank you for your feedback!');
  window.location.href = 'index.html';
});