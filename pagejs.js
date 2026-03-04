
// 🔥 IMPORTA FIREBASE
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

// 🔐 CONFIG FIREBASE
const firebaseConfig = {
  apiKey: "AIzaSyDkAMY2OoT3wxZovJ7Flgnn0luUTUoi34Y",
  authDomain: "enemsite-c4bac.firebaseapp.com",
  projectId: "enemsite-c4bac",
  storageBucket: "enemsite-c4bac.firebasestorage.app",
  messagingSenderId: "178549618153",
  appId: "1:178549618153:web:26101d3cf241ada23a4778",
  measurementId: "G-7ESFWNP0CZ"
};

// 🚀 INICIALIZA
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// 🚀 QUANDO CARREGAR
document.addEventListener("DOMContentLoaded", function () {

    // CHECKBOX + PROGRESSO
    const checkboxes = document.querySelectorAll("input[type='checkbox']");

    function atualizarProgresso() {
        const total = checkboxes.length;
        let marcados = 0;

        checkboxes.forEach((c) => {
            if (c.checked) marcados++;
        });

        const porcentagem = total > 0 ? Math.round((marcados / total) * 100) : 0;

        const barra = document.getElementById("barra-progresso");
        const texto = document.getElementById("porcentagem");

        if (barra && texto) {
            barra.style.width = porcentagem + "%";
            texto.innerText = porcentagem + "% concluído";
        }
    }

    checkboxes.forEach((checkbox) => {
        const id = checkbox.id;

        const salvo = localStorage.getItem(id);
        if (salvo === "true") checkbox.checked = true;

        checkbox.addEventListener("change", function () {
            localStorage.setItem(id, checkbox.checked);
            atualizarProgresso();
        });
    });

    atualizarProgresso();

    // 🌟 BOAS-VINDAS
    const boasVindas = document.getElementById("mensagem-boas-vindas");

    if (boasVindas) {
        const hora = new Date().getHours();
        let msg = "";

        if (hora < 12) msg = "☀️ Bom dia!";
        else if (hora < 18) msg = "🌤️ Boa tarde!";
        else msg = "🌙 Boa noite!";

        boasVindas.innerText = msg + " Seja bem-vindo ao seu painel 🚀";
    }
});


// 👤 CADASTRO
window.cadastrar = function () {
    const email = document.getElementById("cad-email")?.value;
    const senha = document.getElementById("cad-senha")?.value;
    const msg = document.getElementById("mensagem-user");

    if (!email || !senha) {
        alert("Preencha tudo!");
        return;
    }

    createUserWithEmailAndPassword(auth, email, senha)
        .then(() => {
            msg.innerText = "Conta criada com sucesso 🎉";

            // 🔄 REDIRECIONA
            setTimeout(() => {
                window.location.href = "home.html";
            }, 1500);
        })
        .catch((error) => {
            msg.innerText = "Erro: " + error.message;
        });
};


// 🔐 LOGIN
window.login = function () {
    const email = document.getElementById("log-email")?.value;
    const senha = document.getElementById("log-senha")?.value;
    const msg = document.getElementById("mensagem-user");

    if (!email || !senha) {
        alert("Preencha tudo!");
        return;
    }

    signInWithEmailAndPassword(auth, email, senha)
        .then(() => {
            msg.innerText = "Login feito ✅";

            // 🔄 REDIRECIONA
            setTimeout(() => {
                window.location.href = "home.html";
            }, 1000);
        })
        .catch((error) => {
            msg.innerText = "Erro: " + error.message;
        });
};