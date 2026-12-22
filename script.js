const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('navMenu');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
toggle.onclick = () => setMenu(!nav.classList.contains('open'));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});

const form = document.getElementById('formPersonalizado');
if (form) {
  const field = id => document.getElementById(id);
  const file = field('imagen');
  const preview = field('preview');
  file.onchange = () => {
    if (preview.src) URL.revokeObjectURL(preview.src);
    preview.hidden = !file.files.length;
    if (file.files.length) preview.src = URL.createObjectURL(file.files[0]);
    else preview.removeAttribute('src');
  };
  const idea = field('descripcion');
  idea.oninput = () => idea.setCustomValidity('');
  form.onsubmit = event => {
    event.preventDefault();
    if (!idea.value.trim()) {
      idea.setCustomValidity('Escribe una breve descripción de tu idea.');
      idea.reportValidity();
      return;
    }
    const name = field('nombre').value.trim();
    const extra = field('extra').value.trim();
    const message = [
      name ? 'Hola, soy ' + name + '.' : 'Hola.',
      'Quisiera cotizar un llavero personalizado.',
      'Categoría: ' + field('tipo').value,
      'Mi idea: ' + idea.value.trim(),
      extra && 'Detalles: ' + extra,
      file.files.length && 'Tengo una foto de referencia para compartir en el chat.'
    ].filter(Boolean).join('\n');
    window.open('https://wa.me/573245453480?text=' + encodeURIComponent(message), '_blank', 'noopener');
  };
}
