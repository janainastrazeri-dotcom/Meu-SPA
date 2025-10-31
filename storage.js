import { DEFAULT_TEMPLATES } from '../data/default-templates.json' assert { type: 'json' };

const STORAGE_KEY = 'templates';

export function loadTemplates() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : DEFAULT_TEMPLATES;
}

export function saveTemplate(template) {
  const templates = loadTemplates();
  templates.push(template);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(templates));
}
