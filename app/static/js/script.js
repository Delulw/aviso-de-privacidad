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

document.addEventListener('DOMContentLoaded', function () {
    const registerForm = document.getElementById('registerForm');

    if (!registerForm) return;

    registerForm.addEventListener('submit', function (e) {
        const curp = document.querySelector('input[name="curp"]').value.trim();
        const email = document.querySelector('input[name="email"]').value.trim();
        const password = document.querySelector('input[name="password"]').value.trim();
        const confirmPassword = document.querySelector('input[name="confirm_password"]').value.trim();

        if (!curp || !email || !password || !confirmPassword) {
            e.preventDefault();
            alert('Todos los campos son obligatorios');
            return;
        }

        if (!isValidEmail(email)) {
            e.preventDefault();
            alert('Correo electrónico inválido');
            return;
        }

        if (!isValidPassword(password)) {
            e.preventDefault();
            alert('La contraseña debe tener al menos 8 caracteres, mayúsculas, minúsculas y un número');
            return;
        }

        if (password !== confirmPassword) {
            e.preventDefault();
            alert('Las contraseñas no coinciden');
            return;
        }
    });
});

/* FUNCIONALIDAD DE LOGIN */

document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
loginForm.addEventListener('submit', function(e) {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const remember = document.getElementById('remember').checked;

    if (!email || !password) {
        e.preventDefault();
        alert('Por favor completa todos los campos');
        return;
    }

    if (!isValidEmail(email)) {
        e.preventDefault();
        alert('Por favor ingresa un correo electrónico válido');
        return;
    }

    if (!isValidPassword(password)) {
        e.preventDefault();
        alert('La contraseña debe tener al menos 8 caracteres, incluir mayúsculas, minúsculas y un número');
        return;
    }

    // Recordar correo (UX)
    if (remember) {
        localStorage.setItem('rememberedEmail', email);
    } else {
        localStorage.removeItem('rememberedEmail');
    }
});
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

function isValidPassword(password) {
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return regex.test(password);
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