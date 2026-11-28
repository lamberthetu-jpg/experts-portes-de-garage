export const BUSINESS_NAME = "Experts Portes de Garage";
export const PHONE_DISPLAY = "438-808-9604";
export const PHONE_HREF = "tel:4388089604";
export const EMAIL = "info@expertsportesdegarage.ca";
export const SERVICE_AREA = "Estrie et Montérégie";
export const CITY = "Granby";

/**
 * Lien du formulaire d'avis Google, pris dans la fiche Google Business
 * (bouton « Demander des avis »). Il ressemble a https://g.page/r/XXXX/review
 *
 * C'est la seule ligne a changer si la fiche change un jour : le code QR
 * des cartes d'affaires pointe sur /avis, pas directement sur Google.
 * Tant que cette valeur est vide, /avis affiche le numero de telephone
 * au lieu de rediriger dans le vide.
 */
export const GOOGLE_REVIEW_URL = "https://g.page/r/CT-AI6_v4mdPEBM/review";

/**
 * Lien court officiel de la fiche Google Business, sans le `/review`.
 *
 * Il sert dans `sameAs` des donnees structurees : c'est ce qui dit aux
 * moteurs et aux IA que ce site et cette fiche Google sont la meme
 * entreprise. Avant, `sameAs` pointait vers une page de RECHERCHE Google,
 * ce qui ne reliait rien du tout.
 */
export const GOOGLE_PROFILE_URL = "https://g.page/r/CT-AI6_v4mdPEBM";

/** Numero d'entreprise du Quebec, registre public du REQ. */
export const NEQ = "2281545188";

/**
 * Licence de la Regie du batiment du Quebec (RBQ), format 5xxx-xxxx-xx.
 *
 * C'est la SEULE ligne a changer. Tant que la valeur est `null`, la
 * licence n'apparait nulle part (badges, pieds de page, schema.org,
 * llms.txt) : rien de faux ne doit jamais etre affiche.
 * Verifiable par le client au registre public : https://www.rbq.gouv.qc.ca
 */
export const RBQ: string | null = "5886-4133-01";

/**
 * Recherche officielle au registre des licences de la RBQ. Le site est une
 * application : pas de lien direct vers une fiche, le client y tape le numero.
 */
export const RBQ_REGISTRE_URL = "https://www.pes.rbq.gouv.qc.ca/RegistreLicences/Recherche";

/** « Licence RBQ 5xxx-xxxx-xx », ou null si la licence n'est pas encore entree. */
export const RBQ_TEXTE: string | null = RBQ ? `Licence RBQ ${RBQ}` : null;

/** Le proprietaire. C'est lui qui se deplace, jamais une equipe. */
export const OWNER_NAME = "Lambert Hétu";
