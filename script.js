// Басты бет батырмасы
document.addEventListener("DOMContentLoaded", () => {
  const explore = document.getElementById("exploreBtn");
  if (explore) {
    explore.addEventListener("click", () => {
      alert("QAZION әлеміне қош келдің 💫");
    });
  }

  const loginBtn = document.getElementById("loginBtn");
  if (loginBtn) {
    loginBtn.addEventListener("click", () => {
      const user = document.getElementById("username").value.trim();
      const pass = document.getElementById("password").value.trim();

      if (user && pass) {
        localStorage.setItem("qazionUser", user);
        window.location = "dashboard.html";
      } else {
        alert("Атың мен құпиясөзді енгіз!");
      }
    });
  }

  const userName = document.getElementById("userName");
  if (userName) {
    const user = localStorage.getItem("qazionUser");
    if (user) userName.textContent = `Қош келдің, ${user}!`;
  }
});

function logout() {
  localStorage.removeItem("qazionUser");
  window.location = "login.html";
}
let deferredPrompt;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBtn) installBtn.style.display = "block";
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    installBtn.style.display = "none";
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") console.log("Қолданба орнатылды!");
  });
}
