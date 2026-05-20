export const PHASES = {
  appro:  { label: 'Approvisionnement', color: '#E94560', bg: '#fceef1', text: '#7a1a2a' },
  prep:   { label: 'Préparation',       color: '#d97706', bg: '#fef3c7', text: '#78350f' },
  move:   { label: 'Déménagement',      color: '#059669', bg: '#d1fae5', text: '#064e3b' },
  tampon: { label: 'Tampon / réserve',  color: '#2563eb', bg: '#dbeafe', text: '#1e3a8a' },
  we:     { label: 'Non ouvrable',      color: '#94a3b8', bg: '#f1f5f9', text: '#475569' },
}

export const INITIAL_DAYS = [
  { iso: '2026-07-20', phase: 'appro', week: '18 juillet', short: 'Réservation forklift', tasks: ['Contacter fournisseurs pour réservation du forklift', 'Confirmer dates de livraison équipement'] },
  { iso: '2026-07-21', phase: 'appro', week: '18 juillet', short: "Achat matériaux d'emballage", tasks: ['Commander palettes, mousses, straps, caisses', 'Commander pellicule étirable et couvertures de déménagement'] },
  { iso: '2026-07-22', phase: 'appro', week: '18 juillet', short: 'Courses camion — achats divers', tasks: ['Tournée en camion pour achats non livrables', 'Vérification stocks reçus'] },
  { iso: '2026-07-23', phase: 'appro', week: '18 juillet', short: 'Confirmation sous-traitants', tasks: ['Confirmer équipe de transport', 'Confirmer équipe de chargement (loading)', 'Briefing préliminaire sur les œuvres'] },
  { iso: '2026-07-24', phase: 'appro', week: '18 juillet', short: 'Suivi commandes & réserve', tasks: ['Suivi des livraisons en attente', 'Ajustements si délais fournisseurs'] },
  { iso: '2026-07-27', phase: 'prep',  week: '25 juillet', short: 'Réception équipement loué/acheté', tasks: ['Réception forklift loué sur site', "Réception matériaux d'emballage commandés", 'Vérification inventaire complet'] },
  { iso: '2026-07-28', phase: 'prep',  week: '25 juillet', short: 'Aménagement zones dépôt', tasks: ["Délimiter zones de dépôt dans le nouvel entrepôt", "Préparer allées d'accès pour le forklift"] },
  { iso: '2026-07-29', phase: 'prep',  week: '25 juillet', short: 'Vérification accès & équipement', tasks: ['Test du forklift et transpalette', "Vérifier les hauteurs et largeurs d'accès"] },
  { iso: '2026-07-30', phase: 'prep',  week: '25 juillet', short: 'Briefing équipe sous-traitants', tasks: ['Réunion avec transporteurs et équipe loading', "Distribuer la liste des 12 œuvres et le plan d'action"] },
  { iso: '2026-07-31', phase: 'prep',  week: '25 juillet', short: 'Dernier contrôle avant prise de possession', tasks: ["Vérification finale de l'entrepôt actuel", 'Vérification accès au nouvel entrepôt (clés, codes)'] },
  { iso: '2026-08-03', phase: 'move',  week: '3 août', short: 'Prise de possession + Œuvres 1–3', tasks: ['Prise de possession officielle du nouvel entrepôt', 'Déménagement Œuvre 1', 'Déménagement Œuvre 2', 'Déménagement Œuvre 3'], oeuvres: 3 },
  { iso: '2026-08-04', phase: 'move',  week: '3 août', short: 'Œuvres 4–6', tasks: ['Déménagement Œuvre 4', 'Déménagement Œuvre 5', 'Déménagement Œuvre 6'], oeuvres: 3 },
  { iso: '2026-08-05', phase: 'move',  week: '3 août', short: 'Œuvres 7–9', tasks: ['Déménagement Œuvre 7', 'Déménagement Œuvre 8', 'Déménagement Œuvre 9'], oeuvres: 3 },
  { iso: '2026-08-06', phase: 'move',  week: '3 août', short: 'Œuvres 10–12', tasks: ['Déménagement Œuvre 10', 'Déménagement Œuvre 11', 'Déménagement Œuvre 12'], oeuvres: 3 },
  { iso: '2026-08-07', phase: 'tampon',week: '3 août', short: 'Journée tampon — rangement & retour équipement', tasks: ['Rangement final du nouvel entrepôt', 'Retour du forklift loué', 'Bilan du déménagement'] },
]

export const FR_MONTHS       = ['Janvier','Février','Mars','Avril','Mai','Juin','Juillet','Août','Septembre','Octobre','Novembre','Décembre']
export const FR_DAYS_SHORT   = ['Dim','Lun','Mar','Mer','Jeu','Ven','Sam']
export const FR_DAYS_FULL    = ['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi']
export const FR_MONTHS_SHORT = ['jan.','fév.','mars','avr.','mai','juin','juil.','août','sept.','oct.','nov.','déc.']

export function isoStr(y, m, d) {
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}
export function parseIso(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d)
}
export function frDateFull(iso) {
  const d = parseIso(iso)
  return `${FR_DAYS_FULL[d.getDay()]} ${d.getDate()} ${FR_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`
}
