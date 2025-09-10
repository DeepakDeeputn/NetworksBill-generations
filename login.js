document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const u = document.getElementById('username').value;
  const p = document.getElementById('password').value;
  if ((u === 'admin' && p === 'admin123') || (u === 'user' && p === 'user123')) {
    document.getElementById('login-container').style.display = 'none';
    document.getElementById('form-container').style.display = 'flex';
  } else {
    document.getElementById('login-error').textContent = 'Invalid credentials';
  }
});