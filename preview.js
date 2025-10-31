export function showPreview(body) {
  const preview = document.getElementById('preview');
  const rendered = body
    .replace(/{{\\s*nome\\s*}}/gi, 'João')
    .replace(/{{\\s*email\\s*}}/gi, 'joao@email.com')
    .replace(/{{\\s*codigo\\s*}}/gi, '123456');

  preview.textContent = rendered;
}
