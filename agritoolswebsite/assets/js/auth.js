function initAuth() {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail').value;
      const pwd = document.getElementById('loginPassword').value;
      let users = getStorage('users', { users: [] }).users;
      const user = users.find(u => u.email === email && u.password === pwd);
      if (user) {
        setCurrentUser({ id: user.id, name: user.name, email: user.email, role: user.role || 'user' });
        window.location.href = 'index.html';
      } else alert('Invalid credentials');
    });
  }
  const regForm = document.getElementById('registerForm');
  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const usersData = getStorage('users', { users: [] });
      const newId = Date.now().toString();
      const newUser = {
        id: newId,
        name: document.getElementById('regName').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        phone: document.getElementById('regPhone').value,
        role: 'user'
      };
      if (usersData.users.find(u => u.email === newUser.email)) return alert('Email exists');
      usersData.users.push(newUser);
      setStorage('users', usersData);
      alert('Registration successful! Please login.');
      window.location.href = 'login.html';
    });
  }
}
initAuth();