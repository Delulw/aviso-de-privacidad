 function cerrarAviso() {
        const aviso = document.getElementById("privacy");
        aviso.classList.add("cerrar");

        setTimeout(() => {
            aviso.style.display = "none";
        }, 400); 
}

function togglePrivacy(event) { 
    const text = document.getElementById("privacyText");
    const btn = event.target; 

    text.classList.toggle("expanded");
    
    // Cambiamos el texto del botón
    if (text.classList.contains("expanded")) {
        btn.textContent = "Ver menos";
    } else {
        btn.textContent = "Ver más";
        // Volver al inicio del texto cuando se contrae
        text.scrollTop = 0;
    }
}

function cerrarAviso() {
    document.getElementById("privacy").style.display = "none";
}

/* FUNCIONALIDAD DE LOGIN */

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value.trim();
            const password = document.getElementById('password').value.trim();
            const remember = document.getElementById('remember').checked;
            
            // Validación básica
            if (!email || !password) {
                alert('Por favor completa todos los campos');
                return;
            }
            
            if (!isValidEmail(email)) {
                alert('Por favor ingresa un correo electrónico válido');
                return;
            }
            
            if (password.length < 6) {
                alert('La contraseña debe tener al menos 6 caracteres');
                return;
            }
            
            // Guardar preferencia de recordar
            if (remember) {
                localStorage.setItem('rememberedEmail', email);
            } else {
                localStorage.removeItem('rememberedEmail');
            }
            
            // Aquí iría la lógica de autenticación real
            console.log('Login iniciado con:', {email, password, remember});
            // Redirigir a la página principal después de 1 segundo
            setTimeout(function() {
                window.location.href = 'index.html';
            }, 1000);
        });
        
        // Cargar email recordado si existe
        const rememberedEmail = localStorage.getItem('rememberedEmail');
        if (rememberedEmail) {
            document.getElementById('email').value = rememberedEmail;
            document.getElementById('remember').checked = true;
        }
    }
});

// Función para validar email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/* FUNCIONALIDAD DE MODAL DE POLÍTICAS */

document.addEventListener('DOMContentLoaded', function() {
    const openPoliciesBtn = document.getElementById('openPolicies');
    const policiesModal = document.getElementById('policiesModal');
    const closePoliciesBtn = document.getElementById('closePolicies');
    const acceptPoliciesBtn = document.getElementById('acceptPolicies');

    if (openPoliciesBtn && policiesModal) {
        // Abrir modal de políticas
        openPoliciesBtn.addEventListener('click', function(e) {
            e.preventDefault();
            policiesModal.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevenir scroll
        });

        // Cerrar modal al hacer click en el botón X
        if (closePoliciesBtn) {
            closePoliciesBtn.addEventListener('click', function() {
                policiesModal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restaurar scroll
            });
        }

        // Cerrar modal al hacer click en "Entendido"
        if (acceptPoliciesBtn) {
            acceptPoliciesBtn.addEventListener('click', function() {
                policiesModal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restaurar scroll
            });
        }

        // Cerrar modal al hacer click fuera de él
        policiesModal.addEventListener('click', function(e) {
            if (e.target === policiesModal) {
                policiesModal.classList.remove('active');
                document.body.style.overflow = 'auto'; // Restaurar scroll
            }
        });
    }
});