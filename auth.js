// Signup
document.getElementById("signupForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("suName").value.trim();
  const email = document.getElementById("suEmail").value.trim().toLowerCase();
  const password = document.getElementById("suPassword").value;
  const confirm = document.getElementById("suConfirm").value;

  if(password !== confirm){ alert("Passwords do not match"); return; }

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if(users.some(u => u.email === email)){ alert("Email already exists"); return; }

  users.push({name, email, password});
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userEmail", email);
  localStorage.setItem("userName", name);

  window.location.href = "shop.html";
});

// Login
document.getElementById("loginForm")?.addEventListener("submit", e => {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const password = document.getElementById("loginPassword").value;

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const user = users.find(u => u.email === email && u.password === password);
  if(!user){ alert("Invalid email or password"); return; }

  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem("userEmail", user.email);
  localStorage.setItem("userName", user.name);

  window.location.href = "shop.html";
});
