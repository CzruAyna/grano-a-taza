import { readFileSync as leerArchivo } from 'node:fs';

const rutaEvento = process.env.GITHUB_EVENT_PATH;
if (!rutaEvento) {
  throw new Error('Falta GITHUB_EVENT_PATH para comprobar el título y la descripción.');
}

const evento = JSON.parse(leerArchivo(rutaEvento, 'utf8'));
const solicitud = evento.pull_request;

if (solicitud) {
  const titulo = solicitud.title ?? '';
  const descripcion = solicitud.body ?? '';
  if (!/^(func|arreglo|escena|docs|prueba|refactor|estilo): .+/.test(titulo)) {
    throw new Error(
      'El título debe empezar con el prefijo del tipo de cambio, por ejemplo docs: o func:.',
    );
  }
  if (/\bPR[\s_-]*\d+\b/i.test(`${titulo}\n${descripcion}`)) {
    throw new Error(
      'El título y la descripción no pueden incluir identificadores numerados del plan.',
    );
  }
  if (!descripcion.trim()) {
    throw new Error('Describe el objetivo, los cambios y su validación.');
  }
  console.info('Título y descripción válidos.');
} else {
  console.info('Este evento no contiene una solicitud de cambio.');
}
