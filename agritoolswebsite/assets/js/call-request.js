document.getElementById('call-request-form')?.addEventListener('submit', (e) => {
  e.preventDefault();
  let calls = getStorage('calls', { calls: [] });
  calls.calls.push({
    name: document.getElementById('crName').value,
    phone: document.getElementById('crPhone').value,
    preferredTime: document.getElementById('crTime').value,
    time: new Date()
  });
  setStorage('calls', calls);
  alert('Request sent. We will call you soon!');
  window.location.href = 'index.html';
});