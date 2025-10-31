export function initValidation() {
  document.addEventListener('submit', (e) => {
    const form = e.target;
    if (!form.matches('form')) return;

    const inputs = form.querySelectorAll('input[required], textarea[required]');
    let valid = true;

    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.classList.add('erro');
        valid = false;
        alert(`O campo "${input.name}" é obrigatório.`);
      } else {
        input.classList.remove('erro');
      }
    });

    if (!valid) e.preventDefault();
    else alert("Formulário enviado com sucesso!");
  });
}
