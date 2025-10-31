export function homeTemplate() {
  return `
    <section class="template">
      <h2>Bem-vindo ao MEU PROJETO</h2>
      <p>Exemplo de SPA modular com JavaScript, templates e validação de formulários.</p>
      <p>Use o menu acima para navegar entre as páginas sem recarregar.</p>
    </section>
  `;
}
export function sobreTemplate() {
  return `
    <section class="template">
      <h2>Sobre o Projeto</h2>
      <p>Este projeto demonstra a criação de uma Single Page Application (SPA) simples usando JavaScript puro.</p>
      <ul>
        <li>Manipulação do DOM</li>
        <li>Templates dinâmicos</li>
        <li>Validação de formulários</li>
      </ul>
    </section>
  `;
}
export function contatoTemplate() {
  return `
    <section class="template">
      <h2>Fale Conosco</h2>
      <form id="contatoForm">
        <label>Nome:
          <input type="text" name="nome" required />
        </label>

        <label>Email:
          <input type="email" name="email" required />
        </label>

        <label>Mensagem:
          <textarea name="mensagem" required></textarea>
        </label>

        <button type="submit" class="btn">Enviar</button>
      </form>
    </section>
  `;
}


