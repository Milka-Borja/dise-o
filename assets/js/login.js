document.getElementById("loginForm").addEventListener("submit", function (e) {
    e.preventDefault();
    
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    
    // Leer usuarios guardados
    const users = JSON.parse(localStorage.getItem("users")) || [];
    
    // Buscar usuario
    const userFound = users.find(
        u => (u.email === email || u.username === email) && u.password === password
    );
    
    if (!userFound) {
        alert("Usuario o contraseña incorrectos");
        return;
    }
    
    // Guardar sesión
    localStorage.setItem("currentUser", JSON.stringify(userFound));
    
    alert("Login exitoso");
    
    // ¡CORRECCIÓN FINAL! Usamos 'window' (sin 's') y redirigimos a 'index.html'
    window.location.href = "index.html"; 
});

// Funcionalidad de Mostrar/Ocultar Contraseña
document.getElementById("togglePass").addEventListener("click", function () {
    const passwordInput = document.getElementById("password");
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        this.textContent = "Ocultar";
    } else {
        passwordInput.type = "password";
        this.textContent = "Mostrar";
    }
});