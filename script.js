// Efecto de escritura en el hero
const frases = [
  "construyendo el futuro con código...",
  "automatizando con IA...",
  "full stack developer...",
  "siempre aprendiendo..."
];

let fraseIndex = 0;
let charIndex = 0;
let escribiendo = true;

function typeWriter() {
  const el = document.getElementById('typed');
  const frase = frases[fraseIndex];

  if (escribiendo) {
    el.textContent = frase.substring(0, charIndex + 1);
    charIndex++;
    if (charIndex === frase.length) {
      escribiendo = false;
      setTimeout(typeWriter, 2000);
      return;
    }
  } else {
    el.textContent = frase.substring(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      escribiendo = true;
      fraseIndex = (fraseIndex + 1) % frases.length;
    }
  }
  setTimeout(typeWriter, escribiendo ? 80 : 40);
}

// Formulario de contacto
function enviarFormulario(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  btn.textContent = '✅ Mensaje enviado!';
  btn.style.background = 'var(--accent)';
  setTimeout(() => {
    btn.textContent = 'Enviar mensaje →';
    e.target.reset();
  }, 3000);
}

typeWriter();