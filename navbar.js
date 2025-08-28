document.addEventListener("DOMContentLoaded", () => {
  const accountLink = document.getElementById("account-link");

  if(localStorage.getItem("isLoggedIn") === "true"){
    accountLink.textContent = "Logout";
    accountLink.href = "#";
    accountLink.addEventListener("click", () => {
      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      window.location.href = "index.html";
    });
  }
});
