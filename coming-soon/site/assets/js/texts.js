// Textos de la página «Bientôt». Fuente: tablero project/Bientot.dc.html (objeto T).
// Las claves `envoi` y `reseau` no existen en el tablero: `envoi` FR viene de
// project/Composants.dc.html («Envoi en cours…»); el resto está marcado como
// pendiente de validación en coming-soon/README.md.
// Este módulo lo usan el navegador (bientot.js) y la generación (tools/build.mjs).

export const ENDPOINT = '/webhook/bientot';
export const SITE_URL = 'https://danielalvarez.ca';
export const LANGS = ['fr', 'en', 'es'];
export const PATHS = { fr: '/', en: '/en/', es: '/es/' };
export const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

export const T = {
  fr: {
    meta: { title: 'Bientôt — Daniel Alvarez', locale: 'fr_CA' },
    epreuve: 'Épreuve n° 3 — en correction',
    etat: 'Site en cours de composition',
    mot: 'Bientôt.',
    cap: 'Capitale',
    xh: 'Hauteur d’x',
    base: 'Ligne de base',
    desc: 'Descendante',
    note: 'Point final : à valider',
    titre: 'Le portfolio de Daniel Alvarez est sur la table de montage.',
    texte: 'Les projets sont choisis, la grille est posée, les derniers textes passent en relecture. En attendant l’ouverture, l’atelier reste ouvert aux nouveaux projets — à partir du printemps 2027.',
    bat: 'Bon à tirer',
    visa: 'Visa',
    attente: 'en attente',
    avancement: 'Avancement',
    etapes: [['Grille', 'composée', 2], ['Typographie', 'composée', 2], ['Couleur', 'calibrée', 2], ['Projets', 'en montage', 1], ['Textes', 'en relecture', 0]],
    prevenir: 'Être prévenu à l’ouverture',
    btn: 'Me prévenir',
    aide: 'Un seul courriel, le jour de l’ouverture. Rien d’autre.',
    erreur: 'Vérifiez l’adresse (ex. nom@exemple.ca).',
    ok: 'C’est noté. Vous recevrez un seul courriel, le jour de l’ouverture.',
    barre: 'Barre de contrôle — papier · surface · filet · gris · encre · accent',
    envoi: 'Envoi en cours…',
    reseau: 'L’envoi a échoué. Vérifiez votre connexion et réessayez.'
  },
  en: {
    meta: { title: 'Soon — Daniel Alvarez', locale: 'en_CA' },
    epreuve: 'Proof no. 3 — in correction',
    etat: 'Site being typeset',
    mot: 'Soon.',
    cap: 'Cap height',
    xh: 'x-height',
    base: 'Baseline',
    desc: 'Descender',
    note: 'Full stop: to approve',
    titre: 'Daniel Alvarez’s portfolio is on the layout table.',
    texte: 'The projects are chosen, the grid is set, the last texts are being proofread. Until launch, the studio remains open to new projects — from spring 2027.',
    bat: 'Ready to print',
    visa: 'Initials',
    attente: 'pending',
    avancement: 'Progress',
    etapes: [['Grid', 'set', 2], ['Typography', 'set', 2], ['Colour', 'calibrated', 2], ['Projects', 'in layout', 1], ['Texts', 'proofreading', 0]],
    prevenir: 'Get notified at launch',
    btn: 'Notify me',
    aide: 'One email, on launch day. Nothing else.',
    erreur: 'Please check the address (e.g. name@example.ca).',
    ok: 'Noted. You’ll get a single email on launch day.',
    barre: 'Colour bar — paper · surface · rule · grey · ink · accent',
    envoi: 'Sending…',
    reseau: 'Sending failed. Check your connection and try again.'
  },
  es: {
    meta: { title: 'Pronto — Daniel Alvarez', locale: 'es_ES' },
    epreuve: 'Prueba n.º 3 — en corrección',
    etat: 'Sitio en composición',
    mot: 'Pronto.',
    cap: 'Mayúscula',
    xh: 'Altura de x',
    base: 'Línea base',
    desc: 'Descendente',
    note: 'Punto final: por validar',
    titre: 'El portafolio de Daniel Alvarez está en la mesa de montaje.',
    texte: 'Los proyectos están elegidos, la retícula está trazada y los últimos textos están en corrección. Mientras tanto, el estudio sigue abierto a nuevos proyectos — a partir de la primavera de 2027.',
    bat: 'Visto bueno',
    visa: 'Firma',
    attente: 'pendiente',
    avancement: 'Avance',
    etapes: [['Retícula', 'compuesta', 2], ['Tipografía', 'compuesta', 2], ['Color', 'calibrado', 2], ['Proyectos', 'en montaje', 1], ['Textos', 'en corrección', 0]],
    prevenir: 'Avisarme cuando abra',
    btn: 'Avisarme',
    aide: 'Un solo correo, el día de la apertura. Nada más.',
    erreur: 'Revisa la dirección (ej. nombre@ejemplo.ca).',
    ok: 'Anotado. Recibirás un solo correo, el día de la apertura.',
    barre: 'Barra de control — papel · superficie · filete · gris · tinta · acento',
    envoi: 'Enviando…',
    reseau: 'No se pudo enviar. Revisa tu conexión e inténtalo de nuevo.'
  }
};

// Meta description: título + primera frase del texto (sin contenido nuevo).
export function description(lang) {
  const t = T[lang];
  return t.titre + ' ' + t.texte.split('. ')[0] + '.';
}
