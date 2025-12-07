// Configuración de Firebase

const firebaseConfig = {
  apiKey: "AIzaSyCAwWsMr104Am6UxFCCG5E6iHr-Y45djz4",
  authDomain: "datos-de-formulario-30e6c.firebaseapp.com",
  projectId: "datos-de-formulario-30e6c",
  storageBucket: "datos-de-formulario-30e6c.firebasestorage.app",
  messagingSenderId: "619723633894",
  appId: "1:619723633894:web:75f08e3f08d147cbcaf727",
  measurementId: "G-5RDQHZLRP1"
};


// Inicializar Firebase (SDK v8 desde CDN)
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();







document.getElementById('formulario').addEventListener('submit', function(event){
    event.preventDefault();

    // validar nombre
    let entradaNombre = document.getElementById('name');
    let errorNombre = document.getElementById('nameError');
    let nombre = entradaNombre.value.trim();
    if (nombre === ''){
        errorNombre.textContent = 'El nombre no puede estar vacío';
        errorNombre.classList.add('error-message');
    } else {
        errorNombre.textContent = '';
        errorNombre.classList.remove('error-message');
    }

    // validar correo electronico
    let entradaEmail = document.getElementById('email');
    let email = entradaEmail.value.trim();
    let errorEmail = document.getElementById('emailError');
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)){
        errorEmail.textContent = 'Por favor ingrese un correo electrónico válido';
        errorEmail.classList.add('error-message');
    } else {
        errorEmail.textContent = '';
        errorEmail.classList.remove('error-message');
    }

    // validar contraseña
    let entradaPassword = document.getElementById('password');
    let password = entradaPassword.value;
    let errorPassword = document.getElementById('passwordError');
    let passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
    if (!passwordPattern.test(password)){
        errorPassword.textContent = 'La contraseña debe tener al menos 8 caracteres, incluyendo letras y números';
        errorPassword.classList.add('error-message');
    } else {
        errorPassword.textContent = '';
        errorPassword.classList.remove('error-message');
    }

    // si todo es valido, enviar el formulario
    if (
        errorNombre.textContent === '' &&
        errorEmail.textContent === '' &&
        errorPassword.textContent === ''
    ){
        db.collection('usuarios').add({
            nombre: entradaNombre.value,
            email: entradaEmail.value,
            password: entradaPassword.value
        })
        .then((docRef) => {
            alert('Documento escrito con ID: ', docRef.id);
            document.getElementById('formulario').reset();
        })
        .catch((error) => {
        alert('Error al agregar el documento: ', error);
        });

       
        
    }
});