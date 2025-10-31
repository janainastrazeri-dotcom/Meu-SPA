import { router } from './router.js';
import { initValidation } from './validation/formValidation.js';

document.addEventListener('DOMContentLoaded', () => {
  router(); // Inicia a SPA
  initValidation(); // Validação de formulários
});
