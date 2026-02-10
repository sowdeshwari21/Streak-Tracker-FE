async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const params = new URLSearchParams({ email, password });
  const response = await apiRequest(
    `/users/login?${params.toString()}`,
    "POST",
  );

  localStorage.setItem("userId", response.data.id);
  window.location.href = "dashboard.html";
}

async function register() {
  const username = document.getElementById("username").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  await apiRequest("/users/reg", "POST", {
    name,
    email,
    password,
  });

  alert("Registered successfully");
  window.location.href = "login.html";
}
