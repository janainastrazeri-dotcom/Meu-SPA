import { homeTemplate } from './templates.js';
import { sobreTemplate } from './templates/sobre.js';
import { contatoTemplate } from './templates/contato.js';

export function router() {
  const app = document.getElementById('app');

  function navigate(path) {
    window.history.pushState({}, '', path);
    renderRoute(path);
  }

  function renderRoute(path) {
    switch (path) {
      case '/sobre':
        app.innerHTML = sobreTemplate();
        break;
      case '/contato':
        app.innerHTML = contatoTemplate();
        break;
      default:
        app.innerHTML = homeTemplate();
        break;
    }
  }

  // Intercepta links SPA
  document.body.addEventListener('click', (e) => {
    if (e.target.matches('[data-link]')) {
      e.preventDefault();
      navigate(e.target.getAttribute('href'));
    }
  });

  window.addEventListener('popstate', () => renderRoute(window.location.pathname));

  renderRoute(window.location.pathname);
}
