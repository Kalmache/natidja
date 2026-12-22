// ============================================================================
// console/public/app.js – l'interface de la console de publication
// ----------------------------------------------------------------------------
// SÉCURITÉ : cette page n'insère JAMAIS de texte reçu du serveur sous forme de HTML
// (pas de innerHTML). Tout passe par textContent via la fonction h() : même si un
// nom de candidat contenait du code, il serait affiché comme du simple texte.
// ============================================================================
'use strict'

const racine = document.getElementById('app')

/** Crée un élément : h('div', { class: 'carte' }, 'texte', autreElement) */
function h(balise, attrs, ...enfants) {
  const el = document.createElement(balise)
  for (const [cle, valeur] of Object.entries(attrs ?? {})) {
    if (cle === 'class') el.className = valeur
    else if (cle.startsWith('on')) el.addEventListener(cle.slice(2), valeur)
    else if (valeur !== false && valeur != null) el.setAttribute(cle, valeur === true ? '' : valeur)
  }
  for (const e of enfants.flat(Infinity)) if (e != null && e !== false) el.append(e instanceof Node ? e : document.createTextNode(String(e)))
  return el
}

let etat = { etape: 'aucune', csrf: null, utilisateur: null }
let vue = { onglet: 'propositions', id: null }
let message = null // { type, texte } affiché en haut du contenu
let dernierNom = '' // l'identifiant tapé : on le garde si le mot de passe est refusé (pas besoin de le retaper)

// ---------------------------------------------------------------- appels au serveur
async function api(methode, chemin, corps, { brut = false, entetes = {} } = {}) {
  const options = { method: methode, headers: { ...entetes }, credentials: 'same-origin' }
  if (etat.csrf) options.headers['X-CSRF-Token'] = etat.csrf
  if (corps !== undefined) {
    if (brut) options.body = corps
    else { options.headers['Content-Type'] = 'application/json'; options.body = JSON.stringify(corps) }
  }
  const r = await fetch(chemin, options)
  let json = null
  try { json = await r.json() } catch { /* pas de JSON */ }
  if (r.status === 401 && etat.etape === 'ok') { // session expirée
    etat = { etape: 'aucune', csrf: null, utilisateur: null }
    message = { type: 'info', texte: 'Votre session a expiré : reconnectez-vous.' }
    afficher()
  }
  return { statut: r.status, ok: r.ok, json }
}
async function recharger() {
  const r = await api('GET', '/api/etat')
  etat = { etape: r.json?.etape ?? 'aucune', csrf: r.json?.csrf ?? null, utilisateur: r.json?.utilisateur ?? null }
  afficher()
}
// Nom montré à l'écran : le titre lisible s'il existe (ex. « Directeur Kabir Illiassa »), sinon l'identifiant.
const qui = (p) => p?.affichage || p?.nom || '—'
const dire = (type, texte) => { message = { type, texte }; afficher() }
const roles = () => etat.utilisateur?.roles ?? []
const date = (iso) => (iso ? new Date(iso).toLocaleString('fr-FR') : '—')
const STATUTS = { proposee: 'À approuver', planifiee: 'Programmée', publiee: 'Publiée', refusee: 'Refusée', annulee: 'Annulée', echec: 'Échec' }
const RESULTATS = { ADMIS: 'Admis', SECOND_GROUPE: 'Second groupe', AJOURNE: 'Ajourné' }
const badge = (s) => h('span', { class: `badge ${s}` }, STATUTS[s] ?? s)

// ---------------------------------------------------------------- fenêtre de confirmation
// Remplace la fenêtre grise du navigateur (confirm) par une vraie fenêtre aux couleurs de la console.
// Renvoie une promesse : true si la personne confirme, false si elle annule (bouton, touche Échap, clic à côté).
function confirmer({ titre, texte, bouton = 'Confirmer', danger = false }) {
  const boite = document.createElement('dialog')
  if (typeof boite.showModal !== 'function') return Promise.resolve(confirm(`${titre}\n${texte ?? ''}`)) // très vieux navigateur
  return new Promise((repondre) => {
    let reponse = false
    const fermer = (valeur) => { reponse = valeur; boite.close() }
    boite.className = 'boite'
    boite.append(
      h('h3', null, titre),
      texte && h('p', { class: 'doux' }, texte),
      h('div', { class: 'boite-actions' },
        h('button', { class: 'btn', type: 'button', onclick: () => fermer(false) }, 'Annuler'),
        h('button', { class: `btn ${danger ? 'danger-plein' : 'primaire'}`, type: 'button', onclick: () => fermer(true) }, bouton)))
    boite.addEventListener('click', (e) => { if (e.target === boite) fermer(false) }) // clic sur le fond sombre
    boite.addEventListener('close', () => { boite.remove(); repondre(reponse) })
    document.body.append(boite)
    boite.showModal()
  })
}

// ---------------------------------------------------------------- écrans de connexion
function ecranConnexion() {
  const nom = h('input', { type: 'text', id: 'nom', autocomplete: 'username', required: true, autocapitalize: 'none', value: dernierNom })
  const mdp = h('input', { type: 'password', id: 'mdp', autocomplete: 'current-password', required: true })
  const form = h('form', { class: 'carte connexion', onsubmit: async (e) => {
    e.preventDefault()
    dernierNom = nom.value
    const r = await api('POST', '/api/connexion', { nom: nom.value, motDePasse: mdp.value })
    if (r.ok) { etat = { ...etat, etape: r.json.etape, csrf: r.json.csrf }; message = null; afficher() } else dire('erreur', r.json?.erreur ?? 'Connexion impossible.')
  } },
  h('h1', null, 'Connexion'),
  h('p', { class: 'doux' }, 'Accès réservé aux responsables des examens.'),
  message && h('div', { class: `message ${message.type}`, role: 'alert' }, message.texte),
  h('label', { for: 'nom' }, 'Identifiant'), nom,
  h('label', { for: 'mdp' }, 'Mot de passe'), mdp,
  h('p', null, h('button', { class: 'btn primaire', type: 'submit' }, 'Continuer')),
  h('p', { class: 'doux' }, 'Une seconde étape vous demandera le code à 6 chiffres de votre application d’authentification.'),
  h('p', null, h('button', { class: 'lien', type: 'button', onclick: () => { ecranCourant = 'oubli'; message = null; afficher() } }, 'Mot de passe oublié ?')))
  return form
}

// ---------------------------------------------------------------- mot de passe oublié
// 1. On donne son identifiant → un lien (valable 30 min, une seule fois) part par e-mail.
// 2. Le lien ouvre l'écran « nouveau mot de passe » ; le code à 6 chiffres reste demandé.
let ecranCourant = null // null | 'oubli'
const jetonReinit = () => ((typeof location !== 'undefined' ? location.hash : '').match(/^#reinit=([A-Za-z0-9_-]{20,100})$/) ?? [])[1] ?? null
const retourConnexion = (msg) => { ecranCourant = null; message = msg ?? null; afficher() }

function ecranOubli() {
  const nom = h('input', { type: 'text', id: 'nom-oubli', autocomplete: 'username', required: true, autocapitalize: 'none', value: dernierNom })
  const bouton = h('button', { class: 'btn primaire', type: 'submit' }, 'Recevoir un lien par e-mail')
  return h('form', { class: 'carte connexion', onsubmit: async (e) => {
    e.preventDefault()
    bouton.disabled = true // évite les doubles clics
    dernierNom = nom.value
    const r = await api('POST', '/api/mot-de-passe-oublie', { nom: nom.value })
    retourConnexion({ type: r.ok ? 'succes' : 'erreur', texte: r.ok ? `${r.json.message} Pensez à regarder les courriers indésirables.` : (r.json?.erreur ?? 'Demande impossible pour le moment.') })
  } },
  h('h1', null, 'Mot de passe oublié'),
  h('p', { class: 'doux' }, 'Indiquez votre identifiant. Un lien pour choisir un nouveau mot de passe sera envoyé à l’adresse e-mail enregistrée pour votre compte (ou au gestionnaire de la console, qui vous le transmettra).'),
  h('label', { for: 'nom-oubli' }, 'Identifiant'), nom,
  h('p', null, bouton, h('button', { class: 'btn', type: 'button', onclick: () => retourConnexion() }, 'Retour à la connexion')),
  h('p', { class: 'doux' }, 'Vous avez aussi perdu votre téléphone (application d’authentification) ? Le gestionnaire doit réinitialiser votre compte sur le serveur.'))
}

function ecranReinitialisation(jeton) {
  const nouveau = h('input', { type: 'password', id: 'nouveau-r', autocomplete: 'new-password', required: true, minlength: '12', maxlength: '200' })
  const confirmation = h('input', { type: 'password', id: 'confirmation-r', autocomplete: 'new-password', required: true, minlength: '12', maxlength: '200' })
  const code = h('input', { type: 'text', id: 'code-r', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6', pattern: '[0-9]{6}', required: true })
  const erreur = h('div') // l'erreur s'affiche ici, sans effacer ce qui est saisi
  const bouton = h('button', { class: 'btn primaire', type: 'submit' }, 'Enregistrer mon nouveau mot de passe')
  const quitter = () => history.replaceState(null, '', location.pathname) // le lien disparaît de l'adresse
  return h('form', { class: 'carte connexion', onsubmit: async (e) => {
    e.preventDefault()
    if (nouveau.value !== confirmation.value) return erreur.replaceChildren(h('div', { class: 'message erreur', role: 'alert' }, 'Les deux mots de passe ne sont pas identiques.'))
    bouton.disabled = true
    const r = await api('POST', '/api/reinitialisation', { jeton, nouveau: nouveau.value, confirmation: confirmation.value, code: code.value })
    bouton.disabled = false
    if (r.ok) { quitter(); return retourConnexion({ type: 'succes', texte: 'Mot de passe changé. Connectez-vous avec le nouveau.' }) }
    if (r.statut === 410) { quitter(); return retourConnexion({ type: 'erreur', texte: r.json?.erreur ?? 'Ce lien n’est plus valable.' }) }
    erreur.replaceChildren(h('div', { class: 'message erreur', role: 'alert' }, r.json?.erreur ?? 'Changement impossible.'))
  } },
  h('h1', null, 'Nouveau mot de passe'),
  h('p', { class: 'doux' }, 'Choisissez un mot de passe personnel : 12 caractères minimum, avec au moins 3 sortes de caractères (minuscules, majuscules, chiffres, symboles). Une phrase courte est idéale, par exemple « Mango-Mitsamiouli-2026 ».'),
  erreur,
  h('label', { for: 'nouveau-r' }, 'Nouveau mot de passe'), nouveau,
  h('label', { for: 'confirmation-r' }, 'Confirmer le mot de passe'), confirmation,
  h('label', { for: 'code-r' }, 'Code à 6 chiffres de votre application d’authentification'), code,
  h('p', null, bouton, h('button', { class: 'btn', type: 'button', onclick: () => { quitter(); retourConnexion() } }, 'Annuler')))
}

function ecranTotp() {
  const code = h('input', { type: 'text', id: 'code', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: '6', pattern: '[0-9]{6}', required: true })
  return h('form', { class: 'carte connexion', onsubmit: async (e) => {
    e.preventDefault()
    const r = await api('POST', '/api/totp', { code: code.value })
    if (r.ok) { etat = { etape: r.json.etape, csrf: r.json.csrf, utilisateur: r.json.utilisateur }; message = null; afficher() } else { if (r.statut === 401 && /reconnectez/.test(r.json?.erreur ?? '')) etat = { etape: 'aucune', csrf: null, utilisateur: null }; dire('erreur', r.json?.erreur ?? 'Code refusé.') }
  } },
  h('h1', null, 'Vérification en deux étapes'),
  h('p', { class: 'doux' }, 'Ouvrez votre application d’authentification et saisissez le code à 6 chiffres affiché pour « Ndeze Natidja ».'),
  message && h('div', { class: `message ${message.type}`, role: 'alert' }, message.texte),
  h('label', { for: 'code' }, 'Code à 6 chiffres'), code,
  h('p', null, h('button', { class: 'btn primaire', type: 'submit' }, 'Valider')))
}

function formulaireMotDePasse({ force }) {
  const ancien = h('input', { type: 'password', id: 'ancien', autocomplete: 'current-password', required: true })
  const nouveau = h('input', { type: 'password', id: 'nouveau', autocomplete: 'new-password', required: true })
  const erreur = h('div') // l'erreur s'affiche ICI, sans redessiner le formulaire (on ne perd pas ce qui est saisi)
  return h('form', { class: force ? 'carte connexion' : 'carte', onsubmit: async (e) => {
    e.preventDefault()
    const r = await api('POST', '/api/mot-de-passe', { ancien: ancien.value, nouveau: nouveau.value })
    if (r.ok) { etat.etape = 'ok'; dire('succes', 'Mot de passe changé.') } else erreur.replaceChildren(h('div', { class: 'message erreur', role: 'alert' }, r.json?.erreur ?? 'Changement impossible.'))
  } },
  h('h2', null, force ? 'Choisissez votre mot de passe' : 'Changer mon mot de passe'),
  force && h('p', { class: 'doux' }, 'C’est votre première connexion : remplacez le mot de passe temporaire par un mot de passe personnel (12 caractères minimum, avec au moins 3 sortes de caractères).'),
  erreur,
  h('label', { for: 'ancien' }, 'Mot de passe actuel'), ancien,
  h('label', { for: 'nouveau' }, 'Nouveau mot de passe'), nouveau,
  h('p', null, h('button', { class: 'btn primaire', type: 'submit' }, 'Enregistrer')))
}

// ---------------------------------------------------------------- tableau de bord
function enTete() {
  return h('header', { class: 'entete' },
    h('strong', null, 'Console de publication · Ndeze Natidja'),
    h('div', { class: 'qui' }, `${qui(etat.utilisateur)} (${roles().join(', ')})`,
      h('button', { class: 'btn', onclick: async () => { await api('POST', '/api/deconnexion', {}); etat = { etape: 'aucune', csrf: null, utilisateur: null }; message = null; afficher() } }, 'Se déconnecter')))
}
function onglets() {
  const liste = [['propositions', 'Propositions'], roles().includes('preparateur') && ['nouvelle', 'Nouvelle proposition'], ['sessions', 'Sessions'], roles().includes('admin') && ['journal', 'Journal d’audit'], ['compte', 'Mon compte']].filter(Boolean)
  return h('nav', { class: 'onglets' }, liste.map(([id, texte]) => h('button', { class: vue.onglet === id ? 'actif' : '', onclick: () => { vue = { onglet: id, id: null }; message = null; afficher() } }, texte)))
}
const bandeau = () => message && h('div', { class: `message ${message.type}`, role: 'alert' }, message.texte)

// Qui a pris la décision sur une proposition (colonne « Validée par » de la liste).
function decision(p) {
  if (p.approbation) return qui(p.approbation.par)
  if (p.refus) return h('span', { class: 'doux' }, `Refusée par ${qui(p.refus.par)}`)
  if (p.annulation) return h('span', { class: 'doux' }, `Annulée par ${qui(p.annulation.par)}`)
  return h('span', { class: 'doux' }, 'en attente')
}

async function ecranPropositions() {
  const r = await api('GET', '/api/propositions')
  const liste = r.json ?? []
  return h('div', null, h('h2', null, 'Propositions de publication'),
    bandeau(),
    !liste.length ? h('p', { class: 'doux' }, 'Aucune proposition pour le moment.') :
      h('div', { class: 'carte' }, h('table', null,
        h('thead', null, h('tr', null, ['Date', 'Examen', 'Déposée par', 'Validée par', 'Candidats', 'Statut', ''].map((t) => h('th', null, t)))),
        h('tbody', null, liste.map((p) => h('tr', null,
          h('td', null, date(p.creeLe)), h('td', null, p.session), h('td', null, qui(p.auteur)), h('td', null, decision(p)), h('td', null, p.resume.apres.total), h('td', null, badge(p.statut)),
          h('td', null, h('button', { class: 'btn', onclick: () => { vue = { onglet: 'detail', id: p.id }; message = null; afficher() } }, 'Ouvrir'))))))))
}

function ecranNouvelle() {
  const choix = h('select', { id: 'session' })
  const fichier = h('input', { type: 'file', id: 'fichier', accept: '.xlsx,.csv', required: true })
  const sortie = h('div')
  api('GET', '/api/examens').then((r) => (r.json ?? []).forEach((s) => choix.append(h('option', { value: s.id }, `${s.titre} (${s.libelle})${s.statut === 'DRAFT' ? ' — nouvelle session, en attente de sa première publication' : ` — actuellement ${s.stats.total} candidats`}`))))
  const envoyer = async (e) => {
    e.preventDefault()
    const f = fichier.files[0]
    if (!f) return
    sortie.replaceChildren(h('p', { class: 'doux' }, 'Vérification en cours…'))
    const r = await api('POST', `/api/propositions?session=${encodeURIComponent(choix.value)}`, await f.arrayBuffer(), { brut: true, entetes: { 'Content-Type': 'application/octet-stream', 'X-Filename': encodeURIComponent(f.name) } })
    if (r.statut === 201) { vue = { onglet: 'detail', id: r.json.id }; dire('succes', 'Fichier vérifié : la proposition attend l’approbation d’un autre responsable.'); return }
    sortie.replaceChildren(
      h('div', { class: 'message erreur', role: 'alert' }, r.json?.erreur ?? 'Fichier refusé.'),
      r.json?.erreurs && h('div', { class: 'carte' }, h('h3', null, `${r.json.total} erreur(s) bloquante(s)`),
        h('table', null, h('thead', null, h('tr', null, ['Ligne', 'Colonne', 'Problème'].map((t) => h('th', null, t)))),
          h('tbody', null, r.json.erreurs.map((x) => h('tr', null, h('td', null, x.ligne || '—'), h('td', null, x.champ || '—'), h('td', null, x.message))))),
        r.json.total > r.json.erreurs.length && h('p', { class: 'doux' }, `… et ${r.json.total - r.json.erreurs.length} autres.`)))
  }
  return h('div', null, h('h2', null, 'Nouvelle proposition'), bandeau(),
    h('form', { class: 'carte', onsubmit: envoyer },
      h('p', { class: 'doux' }, 'Déposez le tableau Excel (.xlsx) ou CSV de résultats. Il est vérifié ligne par ligne ; rien n’est publié tant qu’un autre responsable ne l’a pas approuvé.'),
      h('label', { for: 'session' }, 'Examen'), choix,
      h('label', { for: 'fichier' }, 'Fichier de résultats'), fichier,
      h('p', null, h('button', { class: 'btn primaire', type: 'submit' }, 'Vérifier et proposer'))),
    sortie)
}

/** Les sessions (examen + année + édition) et la création de celle d'une nouvelle année. */
async function ecranSessions() {
  const r = await api('GET', '/api/examens')
  const liste = r.json ?? []
  const type = h('select', { id: 'type' }, h('option', { value: 'BAC' }, 'Baccalauréat (BAC)'), h('option', { value: 'BEPC' }, 'BEPC'))
  const annee = h('input', { type: 'number', id: 'annee', min: '2000', max: '2100', value: String(liste.length ? Math.max(...liste.map((s) => s.annee)) + 1 : new Date().getFullYear()), required: true })
  const genre = h('select', { id: 'genre' }, h('option', { value: 'PRINCIPALE' }, 'Session principale'), h('option', { value: 'RATTRAPAGE' }, 'Rattrapage'))
  const libelle = h('input', { type: 'text', id: 'libelle', maxlength: '40', placeholder: 'Ex. Juin 2027 (facultatif)' })
  const series = h('input', { type: 'text', id: 'series', value: (liste.find((s) => s.series?.length)?.series ?? ['A1', 'A4', 'C', 'D', 'G']).join(', ') })
  const zoneSeries = h('div', null, h('label', { for: 'series' }, 'Séries du Bac (séparées par des virgules)'), series)
  type.onchange = () => { zoneSeries.style.display = type.value === 'BAC' ? '' : 'none' }
  const erreur = h('div')
  const creer = async (e) => {
    e.preventDefault()
    const rep = await api('POST', '/api/sessions', { examType: type.value, year: Number(annee.value), genre: genre.value, libelle: libelle.value, ...(type.value === 'BAC' ? { series: series.value } : {}) })
    if (rep.statut === 201) return dire('succes', `Session « ${rep.json.id} » créée. Elle apparaîtra sur le site à la première publication de résultats.`)
    erreur.replaceChildren(h('div', { class: 'message erreur', role: 'alert' }, rep.json?.erreur ?? 'Création impossible.'))
  }
  const statut = (s) => (s.statut === 'DRAFT' ? 'Brouillon (pas encore publique)' : 'Publiée')
  return h('div', null, h('h2', null, 'Sessions d’examen'), bandeau(),
    h('div', { class: 'carte' }, h('table', null,
      h('thead', null, h('tr', null, ['Identifiant', 'Examen', 'Année', 'Édition', 'Statut', 'Candidats'].map((t) => h('th', null, t)))),
      h('tbody', null, liste.map((s) => h('tr', null, h('td', null, s.id), h('td', null, s.titre), h('td', null, s.annee), h('td', null, `${s.genre === 'RATTRAPAGE' ? 'Rattrapage' : 'Principale'} — ${s.libelle}`), h('td', null, statut(s)), h('td', null, s.stats.total)))))),
    h('form', { class: 'carte', onsubmit: creer },
      h('h3', null, 'Créer la session d’une nouvelle année'),
      h('p', { class: 'doux' }, 'La session est créée en brouillon : rien n’est publié et le public ne la voit pas. Elle apparaît sur le site, et devient la session affichée par défaut, à la première publication de résultats.'),
      erreur,
      h('label', { for: 'type' }, 'Examen'), type,
      h('label', { for: 'annee' }, 'Année'), annee,
      h('label', { for: 'genre' }, 'Édition'), genre,
      h('label', { for: 'libelle' }, 'Libellé affiché (facultatif)'), libelle,
      zoneSeries,
      h('p', null, h('button', { class: 'btn primaire', type: 'submit' }, 'Créer la session'))))
}

const ligneChiffre = (titre, valeur) => h('div', { class: 'chiffre' }, h('strong', null, valeur), h('span', null, titre))

// Noms lisibles des champs d'un candidat (affichés dans la liste des lignes modifiées).
const NOMS_CHAMPS = { lastName: 'Nom', firstName: 'Prénom', birthDate: 'Date de naissance', birthPlace: 'Lieu de naissance', gender: 'Sexe', series: 'Série', center: 'Centre', school: 'Établissement', island: 'Île', islandId: 'Île (code)', status: 'Résultat', mention: 'Mention', average: 'Moyenne' }
const nomChamp = (c) => (c.startsWith('note:') ? `Note ${c.slice(5)}` : NOMS_CHAMPS[c] ?? c)
const valeur = (v) => (v === null || v === undefined ? '—' : (RESULTATS[v] ?? String(v)))

// Gravité d'un changement (pour que le relecteur repère l'essentiel sans tout lire) :
//   critique  = change le sort du candidat (résultat) ou le retire de la liste → ROUGE
//   attention = chiffres ou identité à vérifier (moyenne, mention, notes, nom, naissance) → ORANGE
//   info      = information d'organisation (centre, établissement, série, île…) → GRIS
const IDENTITE = ['lastName', 'firstName', 'birthDate', 'birthPlace']
const gravite = (champ) => (champ === 'status' ? 'critique' : champ === 'average' || champ === 'mention' || champ.startsWith('note:') || IDENTITE.includes(champ) ? 'attention' : 'info')
const ORDRE = { info: 0, attention: 1, critique: 2 }
const graviteLigne = (l) => (l.type === 'supprime' ? 'critique' : l.type === 'ajoute' ? 'ajout' : l.champs.map((c) => gravite(c.champ)).reduce((m, g) => (ORDRE[g] > ORDRE[m] ? g : m), 'info'))
const ETIQUETTES = { critique: 'Critique', attention: 'À vérifier', info: 'Information', ajout: 'Ajout' }

/** Carte « Lignes modifiées » : ce que le relecteur doit vraiment vérifier, classé par gravité. */
function modificationsCarte(m) {
  if (!m) return null // proposition créée avant l'ajout de cette fonction
  const total = m.ajoutes + m.supprimes + m.modifies
  if (!total) return h('div', { class: 'carte' }, h('h3', null, 'Lignes modifiées : 0'), h('p', { class: 'doux' }, 'Ce fichier est identique à la version publiée : aucun candidat ne change.'))
  // Les lignes les plus graves d'abord (rouge → orange → gris → ajouts).
  const rang = { critique: 0, attention: 1, ajout: 2, info: 3 }
  const lignes = [...m.lignes].sort((x, y) => rang[graviteLigne(x)] - rang[graviteLigne(y)])
  const nb = (g) => m.lignes.filter((l) => graviteLigne(l) === g).length
  const pastille = (g, n) => n > 0 && h('span', { class: `grav grav--${g}` }, `${n} ${ETIQUETTES[g].toLowerCase()}${g === 'critique' && n > 1 ? 's' : ''}`)
  return h('div', { class: 'carte' }, h('h3', null, `Lignes modifiées : ${total}`),
    h('p', { class: 'doux' }, `${m.modifies} modifié(s) · ${m.ajoutes} ajouté(s) · ${m.supprimes} supprimé(s)${m.tronque ? ` — seules les ${m.lignes.length} premières sont affichées` : ''}`),
    h('p', { class: 'grav-resume' }, pastille('critique', nb('critique')), pastille('attention', nb('attention')), pastille('ajout', nb('ajout')), pastille('info', nb('info'))),
    h('table', null, h('thead', null, h('tr', null, ['N° de table', 'Nom', 'Changement'].map((t) => h('th', null, t)))),
      h('tbody', null, lignes.map((l) => {
        const g = graviteLigne(l)
        return h('tr', { class: `lig lig--${g}` }, h('td', null, l.tableNumber), h('td', null, l.nom),
          h('td', null, h('span', { class: `grav grav--${g}` }, ETIQUETTES[g]),
            l.type === 'ajoute' ? h('div', null, 'Nouveau candidat') : l.type === 'supprime' ? h('div', null, 'Candidat retiré de la liste')
              : l.champs.map((c) => h('div', { class: `chg chg--${gravite(c.champ)}` }, `${nomChamp(c.champ)} : `, h('s', null, valeur(c.avant)), ' → ', h('b', null, valeur(c.apres))))))
      }))))
}

async function ecranDetail() {
  const r = await api('GET', `/api/propositions/${vue.id}`)
  if (!r.ok) return h('div', null, h('div', { class: 'message erreur' }, r.json?.erreur ?? 'Introuvable.'))
  const p = r.json
  const a = p.resume.apres
  const b = p.resume.avant
  const moi = etat.utilisateur.nom
  const monRole = (x) => roles().includes(x)
  const actif = ['proposee', 'planifiee'].includes(p.statut)

  const zoneHeure = h('input', { type: 'datetime-local', id: 'quand' })
  const motif = h('input', { type: 'text', id: 'motif', maxlength: '500', placeholder: 'Motif du refus' })
  const agir = async (action, corps = {}) => {
    const rep = await api('POST', `/api/propositions/${p.id}/${action}`, corps)
    if (rep.ok) return dire('succes', { approuver: 'Approbation enregistrée.', refuser: 'Proposition refusée.', annuler: 'Proposition annulée.', 'mise-en-ligne': 'Mise en ligne réussie : le site public se met à jour dans quelques instants.' }[action])
    if (rep.json?.code === 'base_modifiee' && await confirmer({ titre: 'Remplacer la version publiée ?', texte: rep.json.erreur, bouton: 'Remplacer', danger: true })) return agir(action, { ...corps, confirmerEcrasement: true })
    dire('erreur', rep.json?.erreur ?? 'Action impossible.')
  }

  return h('div', null,
    h('p', null, h('button', { class: 'btn', onclick: () => { vue = { onglet: 'propositions', id: null }; message = null; afficher() } }, '← Retour')),
    h('h2', null, `Proposition du ${date(p.creeLe)} `, badge(p.statut)), bandeau(),
    h('p', { class: 'doux' }, `Examen ${p.session} · déposée par ${qui(p.auteur)} · fichier « ${p.fichier.nom} » (${Math.round(p.fichier.taille / 1024)} Ko) · empreinte ${p.fichier.sha256.slice(0, 12)}…`),
    p.baseObsolete && actif && h('div', { class: 'message alerte' }, 'Une autre publication a eu lieu depuis le dépôt de ce fichier : l’approbation demandera une confirmation explicite.'),
    (p.resume.alertes ?? []).map((t) => h('div', { class: 'message alerte' }, t)),
    h('div', { class: 'carte' }, h('h3', null, 'Ce qui va changer'),
      h('table', null, h('thead', null, h('tr', null, ['', 'Actuellement publié', 'Cette proposition'].map((t) => h('th', null, t)))),
        h('tbody', null, [['Candidats', b.total, a.total], ['Admis', b.admis, a.admis], ['Second groupe', b.second, a.second], ['Ajournés', b.ajournes, a.ajournes], ['Taux de réussite', b.taux, a.taux]].map(([t, x, y]) => h('tr', null, h('td', null, t), h('td', null, x), h('td', null, y))))),
      h('p', { class: 'doux' }, `Par île : ${Object.entries(a.parIle).map(([k, v]) => `${k} ${v}`).join(' · ')}`)),
    modificationsCarte(p.resume.modifications),
    p.avertissements?.length ? h('div', { class: 'carte' }, h('h3', null, `${p.avertissements.length} avertissement(s) à relire`), h('ul', { class: 'liste' }, p.avertissements.slice(0, 30).map((x) => h('li', null, `Ligne ${x.ligne || '—'} : ${x.message}`)))) : null,
    h('div', { class: 'carte' }, h('h3', null, 'Extrait (10 premiers candidats)'),
      p.donneesPurgees ? h('p', { class: 'doux' }, 'Données purgées (durée de conservation dépassée).') :
        h('table', null, h('thead', null, h('tr', null, ['N° de table', 'Nom', 'Île', 'Résultat', 'Moyenne'].map((t) => h('th', null, t)))),
          h('tbody', null, p.echantillon.map((c) => h('tr', null, h('td', null, c.tableNumber), h('td', null, c.nom), h('td', null, c.ile), h('td', null, RESULTATS[c.resultat] ?? c.resultat), h('td', null, c.moyenne)))))),
    p.approbation && h('p', { class: 'doux' }, `Approuvée par ${qui(p.approbation.par)} le ${date(p.approbation.le)}${p.approbation.publierA ? ` · publication prévue le ${date(p.approbation.publierA)}` : ''}`),
    p.refus && h('div', { class: 'message erreur' }, `Refusée par ${qui(p.refus.par)} le ${date(p.refus.le)} : ${p.refus.motif}`),
    p.erreurPublication && h('div', { class: 'message erreur' }, `Échec de la publication : ${p.erreurPublication}`),
    p.publieLe && h('div', { class: 'message succes' }, `Publiée le ${date(p.publieLe)}.`),
    p.publieLe && miseEnLigne(p, monRole, agir),
    p.statut === 'proposee' && monRole('approbateur') && (p.auteur.nom === moi
      ? h('div', { class: 'message info' }, 'Règle des deux personnes : vous avez déposé ce fichier, un AUTRE responsable doit l’approuver.')
      : h('div', { class: 'carte' }, h('h3', null, 'Décision'),
        h('p', null, h('button', { class: 'btn primaire', onclick: async () => (await confirmer({ titre: `Publier maintenant ${a.total} candidats ?`, texte: `Examen ${p.session}. L’ancienne version sera sauvegardée automatiquement.`, bouton: 'Publier' })) && agir('approuver') }, 'Approuver et publier maintenant')),
        h('label', { for: 'quand' }, 'Ou programmer la publication'), zoneHeure,
        h('p', null, h('button', { class: 'btn', onclick: () => { if (!zoneHeure.value) return dire('erreur', 'Choisissez la date et l’heure.'); agir('approuver', { publierA: new Date(zoneHeure.value).toISOString() }) } }, 'Approuver et programmer')),
        h('label', { for: 'motif' }, 'Ou refuser'), motif,
        h('p', null, h('button', { class: 'btn danger', onclick: () => agir('refuser', { motif: motif.value }) }, 'Refuser')))),
    actif && (p.auteur.nom === moi || monRole('admin')) && h('p', null, h('button', { class: 'btn danger', onclick: async () => (await confirmer({ titre: 'Annuler cette proposition ?', texte: 'Elle ne pourra plus être approuvée. Le fichier devra être déposé à nouveau.', bouton: 'Annuler la proposition', danger: true })) && agir('annuler') }, 'Annuler la proposition')))
}

/** Bloc « Mise en ligne » : l'envoi des fichiers publiés vers le site public. */
function miseEnLigne(p, monRole, agir) {
  const m = p.miseEnLigne
  if (!m || m.etat === 'non_configuree')
    return h('div', { class: 'message alerte' }, 'La mise en ligne automatique n’est pas activée : les fichiers sont publiés sur la console, mais pas encore sur le site public (voir le guide de déploiement).')
  if (m.etat === 'ok')
    return h('div', { class: 'message succes' }, `Envoyée vers le site public le ${date(m.le)} (modification ${m.commit}, ${m.fichiers} fichiers). Le site se met à jour dès que l’hébergeur a terminé son déploiement.`)
  return h('div', { class: 'message erreur' },
    `La publication est faite, mais l’envoi vers le site public a échoué : ${m.erreur}`,
    (monRole('approbateur') || monRole('admin')) && h('p', null, h('button', { class: 'btn primaire', onclick: () => agir('mise-en-ligne') }, 'Réessayer la mise en ligne')))
}

// Le journal garde des codes techniques (« connexion_mdp_ok ») : on les montre en français clair.
// [texte affiché, gravité] — gravité : ok (vert), alerte (orange), danger (rouge), ou rien (gris).
const ACTIONS_JOURNAL = {
  connexion_mdp_ok: ['Mot de passe accepté'], connexion_ok: ['Connexion réussie (code à 6 chiffres validé)', 'ok'], deconnexion: ['Déconnexion'],
  connexion_echec: ['Connexion refusée (mauvais identifiant ou mot de passe)', 'alerte'], connexion_bloquee: ['Connexion bloquée (trop d’essais)', 'danger'], totp_echec: ['Code à 6 chiffres refusé', 'alerte'],
  mdp_change: ['Mot de passe changé'], mdp_change_echec: ['Changement de mot de passe refusé', 'alerte'], totp_renouvele: ['Double authentification renouvelée'],
  mdp_oubli_envoye: ['Mot de passe oublié : lien envoyé par e-mail'], mdp_oubli_echec_envoi: ['Mot de passe oublié : e-mail non envoyé', 'alerte'], mdp_oubli_inconnu: ['Mot de passe oublié : compte inconnu', 'alerte'],
  mdp_reinitialise: ['Mot de passe réinitialisé par le lien'], mdp_reinit_echec: ['Réinitialisation du mot de passe refusée', 'alerte'],
  session_creee: ['Session d’examen créée'], proposition_creee: ['Fichier déposé et vérifié'], proposition_rejetee: ['Fichier refusé (erreurs)', 'alerte'],
  approbation: ['Proposition approuvée', 'ok'], approbation_refusee_auteur: ['Approbation refusée : règle des deux personnes', 'danger'], refus: ['Proposition refusée'], annulation: ['Proposition annulée'],
  publication_ok: ['Résultats publiés', 'ok'], publication_echec: ['Échec de la publication', 'danger'], mise_en_ligne_ok: ['Envoyé vers le site public', 'ok'], mise_en_ligne_echec: ['Échec de l’envoi vers le site public', 'danger'],
  acces_refuse: ['Accès refusé (rôle insuffisant)', 'danger'], purge_donnees: ['Anciennes données effacées (durée de conservation)'], audit_archive: ['Ancien journal archivé'],
  utilisateur_cree: ['Compte créé'], utilisateur_reinitialise: ['Compte réinitialisé (nouveau mot de passe provisoire)'],
  utilisateur_affichage: ['Titre du compte modifié'], utilisateur_courriel: ['Adresse e-mail du compte modifiée'],
}
// Les deux auteurs qui ne sont pas des personnes : les commandes tapées sur le serveur, et les tâches automatiques.
const AUTEURS_TECHNIQUES = { cli: ['Administration du serveur', 'commande tapée sur le serveur'], systeme: ['Console (automatique)', 'tâche automatique'] }
/** Les détails d'une entrée, en phrases courtes (au lieu du texte brut entre accolades). */
function detailsJournal(d) {
  if (!d || typeof d !== 'object') return ''
  const morceaux = []
  if (d.nom) morceaux.push(`compte ${d.nom}`)
  if (d.affichage) morceaux.push(`nouveau titre : « ${d.affichage} »`)
  if (Array.isArray(d.roles)) morceaux.push(`rôle : ${d.roles.map((x) => ROLES_LISIBLES[x] ?? x).join(', ')}`)
  if (d.courriel) morceaux.push(`e-mail ${d.courriel}`)
  if (d.session) morceaux.push(`examen ${d.session}`)
  if (d.candidats !== undefined) morceaux.push(`${d.candidats} candidats`)
  if (d.fichier) morceaux.push(`fichier « ${d.fichier} »`)
  if (d.erreurs !== undefined) morceaux.push(`${d.erreurs} erreur(s)`)
  if (d.publierA) morceaux.push(d.publierA === 'immediate' ? 'publication immédiate' : `publication prévue le ${date(d.publierA)}`)
  if (d.fichiers !== undefined) morceaux.push(`${d.fichiers} fichiers envoyés`)
  if (d.commit) morceaux.push(`modification ${d.commit}`)
  if (d.motif) morceaux.push(`motif : ${d.motif}`)
  if (d.erreur) morceaux.push(String(d.erreur))
  if (d.vers) morceaux.push(`vers ${d.vers}`)
  if (d.route) morceaux.push(d.route)
  if (d.propositions !== undefined) morceaux.push(`${d.propositions} proposition(s)`)
  if (typeof d.id === 'string') morceaux.push(`réf. ${d.id.slice(0, 8)}`)
  return morceaux.join(' · ')
}

const ROLES_LISIBLES = { preparateur: 'préparateur', approbateur: 'approbateur', admin: 'administrateur' }
/** Qui a agi : le titre du compte en gras (« Secrétariat général »), puis l'identifiant et le rôle en petit. */
function compteJournal(e, titres) {
  if (!e.utilisateur) return '—'
  const technique = AUTEURS_TECHNIQUES[e.utilisateur]
  if (technique) return h('div', null, h('strong', null, technique[0]), h('div', { class: 'doux petit' }, technique[1]))
  const titre = titres?.[e.utilisateur]
  const roles = (e.roles ?? []).map((x) => ROLES_LISIBLES[x] ?? x).join(', ')
  const precision = [titre ? e.utilisateur : null, roles].filter(Boolean).join(' · ')
  return h('div', null, h('strong', null, titre ?? e.utilisateur), precision && h('div', { class: 'doux petit' }, precision))
}

async function ecranJournal() {
  const r = await api('GET', '/api/audit')
  if (!r.ok) return h('div', { class: 'message erreur' }, r.json?.erreur ?? 'Accès refusé.')
  const v = r.json.verification
  return h('div', null, h('h2', null, 'Journal d’audit'),
    h('p', { class: 'doux' }, 'Chaque action faite dans la console est inscrite ici, avec son auteur et son heure. Personne ne peut modifier ou effacer une ligne sans que cela se voie.'),
    h('div', { class: `message ${v.ok ? 'succes' : 'erreur'}` }, v.ok ? `Journal intact : ${v.lignes} entrées vérifiées, aucune modification détectée.` : `⚠ ALTÉRATION DÉTECTÉE : ${v.erreur}`),
    h('div', { class: 'carte' }, h('table', null, h('thead', null, h('tr', null, ['Date', 'Compte', 'Action', 'Détails', 'Adresse'].map((t) => h('th', null, t)))),
      h('tbody', null, r.json.entrees.map((e) => {
        const [libelle, gravite] = ACTIONS_JOURNAL[e.action] ?? [String(e.action).replace(/_/g, ' ')]
        return h('tr', null, h('td', null, date(e.t)), h('td', null, compteJournal(e, r.json.titres)),
          h('td', null, h('span', { class: `jr ${gravite ? `jr--${gravite}` : ''}` }, libelle)), h('td', { class: 'doux' }, detailsJournal(e.details) || '—'), h('td', { class: 'doux' }, e.ip || '—'))
      })))))
}

function ecranCompte() {
  const mdp = h('input', { type: 'password', id: 'mdpTotp', autocomplete: 'current-password' })
  const code = h('input', { type: 'text', id: 'codeTotp', inputmode: 'numeric', maxlength: '6' })
  const zone = h('div')
  const dessinerQr = (modules) => {
    const ns = 'http://www.w3.org/2000/svg'
    const n = modules.length
    const svg = document.createElementNS(ns, 'svg')
    svg.setAttribute('viewBox', `-2 -2 ${n + 4} ${n + 4}`)
    svg.setAttribute('width', '200'); svg.setAttribute('height', '200'); svg.setAttribute('shape-rendering', 'crispEdges')
    modules.forEach((ligne, y) => [...ligne].forEach((c, x) => { if (c === '1') { const r = document.createElementNS(ns, 'rect'); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', 1); r.setAttribute('height', 1); svg.append(r) } }))
    return h('div', { class: 'qr' }, svg)
  }
  return h('div', null, h('h2', null, 'Mon compte'), bandeau(), formulaireMotDePasse({ force: false }),
    h('div', { class: 'carte' }, h('h3', null, 'Renouveler la double authentification'),
      h('p', { class: 'doux' }, 'À faire si vous changez de téléphone, ou si le secret initial vous a été communiqué par un tiers.'),
      h('label', { for: 'mdpTotp' }, 'Mot de passe actuel'), mdp,
      h('p', null, h('button', { class: 'btn', onclick: async () => {
        const r = await api('POST', '/api/totp/nouveau', { motDePasse: mdp.value })
        if (!r.ok) return dire('erreur', r.json?.erreur ?? 'Impossible.')
        zone.replaceChildren(h('p', null, 'Scannez ce QR code avec votre application, puis saisissez le code affiché :'), dessinerQr(r.json.modules), h('p', { class: 'doux' }, 'Saisie manuelle : ', h('code', null, r.json.secret)),
          h('label', { for: 'codeTotp' }, 'Code à 6 chiffres'), code,
          h('p', null, h('button', { class: 'btn primaire', onclick: async () => { const c = await api('POST', '/api/totp/confirmer', { code: code.value }); dire(c.ok ? 'succes' : 'erreur', c.ok ? 'Double authentification renouvelée.' : (c.json?.erreur ?? 'Code incorrect.')) } }, 'Confirmer')))
      } }, 'Générer un nouveau secret'))), zone)
}

/**
 * Le bas de page, le même que sur le site Natidja et les autres applis MMBT :
 * « © 2026 MMBT. Tous droits réservés. Conçu par MMBT » (MMBT scintille aux couleurs du drapeau et
 * mène à mmbt.fr), puis les pages légales, qui s'ouvrent sur le site public dans un nouvel onglet.
 */
function piedMmbt(classe) {
  const dehors = { target: '_blank', rel: 'noopener noreferrer' }
  const legal = (nom, page) => h('a', { href: `https://natidja.mmbt.fr/#/legal/${page}`, ...dehors }, nom)
  return h('footer', { class: `pied-mmbt ${classe}` },
    h('span', null, '© 2026 MMBT. Tous droits réservés. Conçu par ', h('a', { class: 'mmbt-sig', href: 'https://mmbt.fr', ...dehors, title: 'Ouvrir mmbt.fr' }, 'MMBT')),
    h('span', { class: 'pied-liens' }, legal('Mentions légales', 'mentions'), legal('Confidentialité', 'privacy'), legal('Licence', 'licence'), h('a', { href: 'mailto:contact@mmbt.fr' }, 'contact@mmbt.fr')))
}

/**
 * Le drapeau de l'Union des Comores, dessiné en SVG (même tracé que sur le site public) :
 * 4 bandes (jaune, blanc, rouge, bleu), triangle vert côté mât, croissant blanc et 4 étoiles.
 * Construit élément par élément : aucune image à charger, la politique de sécurité n'en autorise pas.
 */
function drapeauComores() {
  const ns = 'http://www.w3.org/2000/svg'
  const el = (balise, attrs) => { const e = document.createElementNS(ns, balise); for (const [c, v] of Object.entries(attrs)) e.setAttribute(c, v); return e }
  // Étoile à 5 branches : on alterne une pointe (rayon r) et un creux (rayon plus petit) autour du centre.
  const etoile = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
    const angle = -Math.PI / 2 + (i * Math.PI) / 5
    const rayon = i % 2 === 0 ? r : r * 0.42
    return `${(cx + rayon * Math.cos(angle)).toFixed(2)},${(cy + rayon * Math.sin(angle)).toFixed(2)}`
  }).join(' ')
  const svg = el('svg', { class: 'drapeau', viewBox: '0 0 300 180', role: 'img', 'aria-label': 'Drapeau de l’Union des Comores' })
  ;['#fcd116', '#ffffff', '#ce1126', '#3d4fb3'].forEach((couleur, i) => svg.append(el('rect', { x: 0, y: i * 45, width: 300, height: 45, fill: couleur })))
  svg.append(el('polygon', { points: '0,0 135,90 0,180', fill: '#3a9d23' }),
    el('circle', { cx: 40, cy: 90, r: 27, fill: '#fff' }), el('circle', { cx: 50, cy: 90, r: 24, fill: '#3a9d23' }),
    ...[64.5, 81.5, 98.5, 115.5].map((y) => el('polygon', { points: etoile(60, y, 6.5), fill: '#fff' })))
  return svg
}

/** La page d'accueil (avant connexion) : à gauche l'identité du service et ses garanties, à droite le formulaire. */
function pageAccueil(formulaire) {
  const garantie = (titre, texte) => h('li', null, h('strong', null, titre), h('span', null, texte))
  return h('div', { class: 'accueil' },
    h('aside', { class: 'accueil-marque' },
      drapeauComores(),
      h('p', { class: 'accueil-sur' }, 'Résultats d’examens · Comores'),
      h('p', { class: 'accueil-nom' }, 'Ndeze Natidja'),
      h('p', { class: 'accueil-role' }, 'Console de publication des résultats'),
      h('ul', { class: 'accueil-garanties' },
        garantie('Double authentification', 'Mot de passe, puis code à 6 chiffres du téléphone.'),
        garantie('Règle des deux personnes', 'Celui qui prépare un fichier ne peut pas le publier seul.'),
        garantie('Tout est tracé', 'Chaque action est inscrite dans un journal infalsifiable.')),
      piedMmbt('accueil-pied')),
    h('div', { class: 'accueil-formulaire' }, formulaire))
}

// ---------------------------------------------------------------- affichage
let compteur = 0
async function afficher() {
  const mien = ++compteur
  let contenu
  if (etat.etape === 'aucune' && jetonReinit()) contenu = ecranReinitialisation(jetonReinit())
  else if (etat.etape === 'aucune' && ecranCourant === 'oubli') contenu = ecranOubli()
  else if (etat.etape === 'aucune') contenu = ecranConnexion()
  else if (etat.etape === 'totp') contenu = ecranTotp()
  else if (etat.etape === 'mdp') contenu = formulaireMotDePasse({ force: true })
  else {
    let corps
    try { corps = vue.onglet === 'detail' ? await ecranDetail() : vue.onglet === 'nouvelle' ? ecranNouvelle() : vue.onglet === 'sessions' ? await ecranSessions() : vue.onglet === 'journal' ? await ecranJournal() : vue.onglet === 'compte' ? ecranCompte() : await ecranPropositions()
    } catch (erreur) {
      // Sans ce filet, un défaut d'affichage laissait l'écran figé, sans aucun message (c'est arrivé : liste des propositions).
      corps = h('div', { class: 'message erreur' }, `L’affichage a rencontré une erreur (${erreur.message}). Rechargez la page ; si cela continue, prévenez le développeur.`)
    }
    if (mien !== compteur) return // un affichage plus récent a pris le relais
    if (etat.etape !== 'ok') return afficher()
    contenu = h('div', { class: 'page' }, enTete(), onglets(), h('main', null, corps), piedMmbt('pied'))
  }
  // Avant la connexion : le formulaire est présenté à côté d'un panneau aux couleurs du service (plus de page vide).
  if (etat.etape !== 'ok') contenu = pageAccueil(contenu)
  if (mien === compteur) racine.replaceChildren(contenu)
}

// Lien « Mot de passe oublié » ouvert dans un onglet déjà sur la console : on affiche le bon écran.
if (typeof window !== 'undefined') window.addEventListener('hashchange', () => { if (jetonReinit()) { message = null; afficher() } })
recharger()
