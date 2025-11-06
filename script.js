// Basic interactions for the static site

// Populate year in footer
document.getElementById('year').textContent = new Date().getFullYear();

function scrollToSection(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({behavior:'smooth', block:'start'});
}

// Handle form submit: build mailto fallback and show status
function sendMail(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const company = document.getElementById('company').value.trim();
  const message = document.getElementById('message').value.trim();
  const status = document.getElementById('formStatus');

  if(!name||!email||!message){
    status.textContent = 'Por favor, preencha os campos obrigatórios.';
    return;
  }

  // Try to open user's default mail client with prefilled message
  const subject = encodeURIComponent(`Contato via site — ${name}`);
  let body = `Nome: ${name}\nEmail: ${email}\nEmpresa: ${company}\n\nMensagem:\n${message}`;
  body = encodeURIComponent(body);

  // Note: email string kept exactly as provided
  const mailTo = `mailto:kallbs1tes.@gmail.com?subject=${subject}&body=${body}`;

  // Try to open mail client
  window.location.href = mailTo;

  // Visual feedback
  status.textContent = 'Abrindo cliente de email... (se nada abrir, clique em "Enviar por email")';
  setTimeout(()=>{ status.textContent = 'Se o seu cliente de email não abriu, use o botão "Enviar por email".'; }, 4000);
}

// Optional: allow Enter to submit form
const form = document.getElementById('contactForm');
form.addEventListener('keydown', function(e){
  if(e.key === 'Enter' && e.target.tagName !== 'TEXTAREA'){
    e.preventDefault();
    // submit only if focused element is input (not ideal to force, but simple)
    if(document.activeElement && document.activeElement.tagName === 'INPUT'){
      form.querySelector('button[type="submit"]').click();
    }
  }
});
