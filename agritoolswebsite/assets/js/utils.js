function getStorage(key, defaultValue = {}) {
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : defaultValue;
}
function setStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
function getCurrentUser() {
  return JSON.parse(localStorage.getItem('currentUser'));
}
function setCurrentUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}