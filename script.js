const btnTema = document.getElementById("btnTema");
const raiz = document.documentElement; 

try {
  const salvo = localStorage.getItem("tema");
  if (salvo) raiz.setAttribute("data-theme", salvo);
} catch (e) {

btnTema.addEventListener("click", () => {
  const novo = raiz.getAttribute("data-theme") === "light" ? "dark" : "light";
  raiz.setAttribute("data-theme", novo);
  try { localStorage.setItem("tema", novo); } catch (e) {}
});

const btnMenu = document.getElementById("btnMenu");
const links = document.getElementById("links");

btnMenu.addEventListener("click", () => {
  const aberto = links.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
});

links.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    links.classList.remove("aberto");
    btnMenu.setAttribute("aria-expanded", "false");
  });
});

const form = document.getElementById("formContato");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoMensagem = document.getElementById("mensagem");

const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function mostrarErro(campo, idErro, texto) {
  document.getElementById(idErro).textContent = texto;
  campo.classList.toggle("invalido", texto !== "");
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); 

  const nome = campoNome.value.trim();
  const email = campoEmail.value.trim();
  const mensagem = campoMensagem.value.trim();
  let valido = true;

  if (nome === "") {
    mostrarErro(campoNome, "erroNome", "Digite seu nome.");
    valido = false;
  } else mostrarErro(campoNome, "erroNome", "");

  if (email === "") {
    mostrarErro(campoEmail, "erroEmail", "Digite seu e-mail.");
    valido = false;
  } else if (!formatoEmail.test(email)) {
    mostrarErro(campoEmail, "erroEmail", "Use um e-mail válido, como nome@dominio.com.");
    valido = false;
  } else mostrarErro(campoEmail, "erroEmail", "");

  if (mensagem === "") {
    mostrarErro(campoMensagem, "erroMensagem", "Escreva sua mensagem.");
    valido = false;
  } else mostrarErro(campoMensagem, "erroMensagem", "");

  if (!valido) return; 
  form.reset();
  abrirModal();
});

const modal = document.getElementById("modal");
const fechar = document.getElementById("fecharModal");

function abrirModal() {
  modal.hidden = false;
  fechar.focus();
}
function fecharModal() {
  modal.hidden = true;
}

fechar.addEventListener("click", fecharModal);
modal.addEventListener("click", (e) => { if (e.target === modal) fecharModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") fecharModal(); });
