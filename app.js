/* ========================
   DJOUMESSI — app.js
   Application Logic
======================== */

// ---- DATA ----
let besoins = [
  { id: 1, produit: "Ordinateurs portables HP EliteBook", categorie: "informatique", quantite: 10, urgence: "urgent", budget: 8500000, description: "Pour le département comptabilité. RAM 16GB, SSD 512GB, Core i7.", demandeur: "Jean MBALLA – DAF", statut: "approuve", date: "2025-06-10" },
  { id: 2, produit: "Chaises ergonomiques de bureau", categorie: "mobilier", quantite: 25, urgence: "normale", budget: 2500000, description: "Chaises réglables avec support lombaire pour open-space.", demandeur: "Marie ESSOMBA – RH", statut: "commande", date: "2025-06-08" },
  { id: 3, produit: "Ramettes de papier A4 80g", categorie: "fourniture", quantite: 200, urgence: "normale", budget: 400000, description: "Papier blanc qualité supérieure, format A4.", demandeur: "Paul KAMGA – Secrétariat", statut: "livre", date: "2025-06-01" },
  { id: 4, produit: "Climatiseurs 1.5 chevaux", categorie: "equipement", quantite: 6, urgence: "critique", budget: 3600000, description: "Climatiseurs split avec télécommande pour salles de réunion.", demandeur: "Henri NDJOCK – Logistique", statut: "en-attente", date: "2025-06-14" },
  { id: 5, produit: "Cartouches d'encre pour imprimantes", categorie: "consommable", quantite: 50, urgence: "urgent", budget: 750000, description: "Cartouches compatibles HP 130 noir et couleur.", demandeur: "Sylvie TAGNE – Admin", statut: "approuve", date: "2025-06-12" },
  { id: 6, produit: "Tableau blanc magnétique 120×90", categorie: "fourniture", quantite: 8, urgence: "normale", budget: 480000, description: "Tableaux blancs pour salles de formation.", demandeur: "Eric FEUDJIO – Formation", statut: "en-attente", date: "2025-06-13" },
];

let produits = [
  { id: 1, nom: "Laptop HP ProBook 450", categorie: "informatique", emoji: "💻", prix: 750000, prixAncien: 950000, fournisseur: "KAMGA Tech", description: "Core i5, 8GB RAM, 256GB SSD, Windows 11", note: 4.5, badge: "-21%" },
  { id: 2, nom: "Chaise de Bureau Deluxe", categorie: "mobilier", emoji: "🪑", prix: 85000, prixAncien: 110000, fournisseur: "ESSOMBA Office", description: "Ergonomique, accoudoirs réglables, support lombaire", note: 4.8, badge: "-23%" },
  { id: 3, nom: "Imprimante Brother A4 Laser", categorie: "informatique", emoji: "🖨️", prix: 195000, prixAncien: 240000, fournisseur: "KAMGA Tech", description: "Laser monochromatique, WiFi, 30 pages/min", note: 4.3, badge: "-19%" },
  { id: 4, nom: "Ramette Papier A4 500 feuilles", categorie: "fourniture", emoji: "📄", prix: 3500, prixAncien: 4200, fournisseur: "MBALLA Fournitures", description: "Papier blanc 80g/m², qualité ISO", note: 4.6, badge: "-17%" },
  { id: 5, nom: "Bureau Directorial 160cm", categorie: "mobilier", emoji: "🗄️", prix: 280000, prixAncien: 350000, fournisseur: "ESSOMBA Office", description: "MDF haute qualité, tiroirs avec serrure, coloris noyer", note: 4.4, badge: "-20%" },
  { id: 6, nom: "Climatiseur Samsung 1.5CV", categorie: "equipement", emoji: "❄️", prix: 580000, prixAncien: 720000, fournisseur: "NDJOCK Équipements", description: "Split mural, inverter, télécommande, garantie 3 ans", note: 4.7, badge: "-19%" },
  { id: 7, nom: "Kit Cartouches HP 130 (4 couleurs)", categorie: "consommable", emoji: "🖊️", prix: 45000, prixAncien: 58000, fournisseur: "TAGNE Distribution", description: "Noir + CMJ, rendement 300 pages, original HP", note: 4.2, badge: "-22%" },
  { id: 8, nom: "Tableau blanc 120x90 magnétique", categorie: "fourniture", emoji: "📋", prix: 55000, prixAncien: 68000, fournisseur: "MBALLA Fournitures", description: "Surface émaillée magnétique, cadre aluminium, avec plateau", note: 4.5, badge: "-19%" },
  { id: 9, nom: "UPS Onduleur 1500VA", categorie: "equipement", emoji: "🔋", prix: 145000, prixAncien: 190000, fournisseur: "KAMGA Tech", description: "Protège ordinateurs contre coupures, 8 prises, USB", note: 4.6, badge: "-24%" },
  { id: 10, nom: "Armoire Métallique 4 tiroirs", categorie: "mobilier", emoji: "🗄️", prix: 185000, prixAncien: 220000, fournisseur: "ESSOMBA Office", description: "Acier galvanisé, serrure sécurisée, dimension standard", note: 4.3, badge: "-16%" },
];

let commandes = [
  { id: "CMD-2025-0042", produit: "Laptop HP ProBook 450", fournisseur: "KAMGA Tech", quantite: 5, montant: 3750000, date: "2025-06-10", statut: "livre" },
  { id: "CMD-2025-0041", produit: "Chaise de Bureau Deluxe", fournisseur: "ESSOMBA Office", quantite: 25, montant: 2125000, date: "2025-06-08", statut: "en-livraison" },
  { id: "CMD-2025-0040", produit: "Ramette Papier A4", fournisseur: "MBALLA Fournitures", quantite: 200, montant: 700000, date: "2025-06-05", statut: "livre" },
  { id: "CMD-2025-0039", produit: "Kit Cartouches HP 130", fournisseur: "TAGNE Distribution", quantite: 30, montant: 1350000, date: "2025-06-12", statut: "en-cours" },
  { id: "CMD-2025-0038", produit: "Climatiseur Samsung 1.5CV", fournisseur: "NDJOCK Équipements", quantite: 3, montant: 1740000, date: "2025-06-13", statut: "en-attente" },
];

let fournisseurs = [
  { nom: "KAMGA Tech Solutions", spec: "Informatique & Électronique", avatar: "KT", bgClass: "bg-1", note: 4.8, produits: 48, commandes: 320, certifie: true, contact: "+237 699 123 456", email: "info@kamgatech.cm", description: "Spécialisé en matériel informatique, imprimantes et électronique professionnelle. Importateur agréé HP, Samsung et Dell au Cameroun." },
  { nom: "MBALLA Fournitures", spec: "Papeterie & Fournitures de bureau", avatar: "MF", bgClass: "bg-2", note: 4.6, produits: 120, commandes: 450, certifie: true, contact: "+237 677 234 567", email: "ventes@mballa.cm", description: "Leader en fournitures de bureau depuis 2010. Large gamme de papeterie, consommables et matériel d'impression au meilleur prix." },
  { nom: "ESSOMBA Office", spec: "Mobilier de bureau premium", avatar: "EO", bgClass: "bg-3", note: 4.7, produits: 65, commandes: 210, certifie: true, contact: "+237 651 345 678", email: "contact@essombaoffice.cm", description: "Mobilier de bureau ergonomique et sur-mesure. Fabrication locale et importation européenne. Délais respectés, qualité garantie." },
  { nom: "NDJOCK Équipements", spec: "Électroménager & Équipements", avatar: "NE", bgClass: "bg-4", note: 4.5, produits: 40, commandes: 180, certifie: false, contact: "+237 682 456 789", email: "ndjock.equip@gmail.com", description: "Distribution d'équipements professionnels : climatisation, électroménager, groupe électrogène. SAV disponible sous 48h." },
  { nom: "TAGNE Distribution", spec: "Consommables & Accessoires", avatar: "TD", bgClass: "bg-5", note: 4.4, produits: 85, commandes: 390, certifie: true, contact: "+237 691 567 890", email: "tagne.distrib@yahoo.fr", description: "Distributeur multi-marques de consommables: encres, toners, câbles, batteries. Stock permanent pour réapprovisionnement rapide." },
  { nom: "FEUDJIO Sécurité", spec: "Sécurité & Surveillance", avatar: "FS", bgClass: "bg-6", note: 4.3, produits: 32, commandes: 95, certifie: true, contact: "+237 674 678 901", email: "feudjio.sec@cm.net", description: "Solutions complètes de sécurité : caméras IP, contrôle d'accès, alarmes. Installation et maintenance assurées." },
];

// ---- STATE ----
let currentFilter = 'all';
let currentCatFilter = 'all';
let selectedProduct = null;
let nextBesoinId = besoins.length + 1;
let nextCmdId = commandes.length + 1;

// ---- INIT ----
document.addEventListener('DOMContentLoaded', () => {
  renderBesoins();
  renderCatalogue();
  renderCommandes();
  renderFournisseurs();
  animateStats();
  initScroll();
  initNav();
  updateNotifBadge();
});

// ---- RENDER BESOINS ----
function renderBesoins() {
  const grid = document.getElementById('besoinsGrid');
  const search = (document.getElementById('searchBesoin')?.value || '').toLowerCase();

  let filtered = besoins.filter(b => {
    const matchFilter = currentFilter === 'all' || b.statut === currentFilter;
    const matchSearch = !search || b.produit.toLowerCase().includes(search) || b.categorie.toLowerCase().includes(search) || b.demandeur.toLowerCase().includes(search);
    return matchFilter && matchSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state"><i class="fa-solid fa-clipboard-list"></i><h3>Aucun besoin trouvé</h3><p>Modifiez vos filtres ou ajoutez un nouveau besoin.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(b => `
    <div class="besoin-card ${b.urgence}" data-id="${b.id}">
      <div class="besoin-top">
        <span class="besoin-cat">${getCatIcon(b.categorie)} ${capitalize(b.categorie)}</span>
        <span class="besoin-urgence urgence-${b.urgence}">${b.urgence.toUpperCase()}</span>
      </div>
      <h3 class="besoin-title">${b.produit}</h3>
      <p class="besoin-desc">${b.description}</p>
      <div class="besoin-meta">
        <span><i class="fa-solid fa-box"></i> ${b.quantite} unités</span>
        ${b.budget ? `<span><i class="fa-solid fa-coins"></i> ${formatPrice(b.budget)} FCFA</span>` : ''}
        <span><i class="fa-solid fa-user"></i> ${b.demandeur.split('–')[0].trim()}</span>
        <span><i class="fa-solid fa-calendar"></i> ${formatDate(b.date)}</span>
      </div>
      <div class="besoin-footer">
        <span class="besoin-status status-${b.statut}">${getStatutLabel(b.statut)}</span>
        <div class="besoin-actions">
          ${b.statut === 'approuve' ? `<button class="btn-icon btn-icon-success" title="Commander" onclick="commanderBesoin(${b.id})"><i class="fa-solid fa-cart-shopping"></i></button>` : ''}
          ${b.statut === 'en-attente' ? `<button class="btn-icon btn-icon-primary" title="Approuver" onclick="approuverBesoin(${b.id})"><i class="fa-solid fa-check"></i></button>` : ''}
          <button class="btn-icon btn-icon-danger" title="Supprimer" onclick="supprimerBesoin(${b.id})"><i class="fa-solid fa-trash"></i></button>
        </div>
      </div>
    </div>
  `).join('');
}

// ---- RENDER CATALOGUE ----
function renderCatalogue() {
  const grid = document.getElementById('catalogueGrid');
  const filtered = currentCatFilter === 'all' ? produits : produits.filter(p => p.categorie === currentCatFilter);

  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-cat="${p.categorie}">
      <div class="product-img" style="background: rgba(232,82,26,0.07);">
        <span style="font-size:3.5rem">${p.emoji}</span>
        <span class="product-badge">${p.badge}</span>
      </div>
      <div class="product-body">
        <div class="product-supplier"><i class="fa-solid fa-store"></i> ${p.fournisseur}</div>
        <div class="product-name">${p.nom}</div>
        <div class="product-desc">${p.description}</div>
        <div class="product-price">
          <span class="price-main">${formatPrice(p.prix)} FCFA</span>
          <span class="price-old">${formatPrice(p.prixAncien)} FCFA</span>
        </div>
        <div class="product-rating">
          ${getStars(p.note)} <span style="color:rgba(255,255,255,0.5); margin-left:4px">${p.note}/5</span>
        </div>
      </div>
      <div class="product-footer">
        <button class="btn-primary" onclick="openCommande(${p.id})"><i class="fa-solid fa-cart-plus"></i> Commander</button>
        <button class="btn-icon btn-icon-primary" style="background:rgba(255,255,255,0.1);color:#fff" title="Ajouter au besoin" onclick="ajouterAuBesoin(${p.id})"><i class="fa-solid fa-plus"></i></button>
      </div>
    </div>
  `).join('');
}

// ---- RENDER COMMANDES ----
function renderCommandes() {
  const tbody = document.getElementById('commandesTbody');
  tbody.innerHTML = commandes.map(c => `
    <tr>
      <td><span class="cmd-num">${c.id}</span></td>
      <td>${c.produit}</td>
      <td>${c.fournisseur}</td>
      <td>${c.quantite} unités</td>
      <td><strong>${formatPrice(c.montant)} FCFA</strong></td>
      <td>${formatDate(c.date)}</td>
      <td><span class="status-pill ${getCommandeStatusClass(c.statut)}">${getCommandeStatusLabel(c.statut)}</span></td>
      <td>
        <div class="cmd-actions">
          <button class="btn-icon btn-icon-primary" title="Détails"><i class="fa-solid fa-eye"></i></button>
          ${c.statut !== 'livre' ? `<button class="btn-icon btn-icon-success" title="Marquer livré" onclick="marquerLivre('${c.id}')"><i class="fa-solid fa-check"></i></button>` : ''}
        </div>
      </td>
    </tr>
  `).join('');
}

// ---- RENDER FOURNISSEURS ----
function renderFournisseurs() {
  const grid = document.getElementById('fournisseursGrid');
  grid.innerHTML = fournisseurs.map((f, i) => `
    <div class="fournisseur-card reveal">
      <div class="fournisseur-avatar ${f.bgClass}">${f.avatar}</div>
      ${f.certifie ? `<span class="fournisseur-badge"><i class="fa-solid fa-shield-check"></i> Fournisseur Certifié</span>` : ''}
      <h3 class="fournisseur-name">${f.nom}</h3>
      <p class="fournisseur-spec">${f.spec}</p>
      <div class="fournisseur-stats">
        <div><span class="f-stat-num">${f.produits}</span><span class="f-stat-label">Produits</span></div>
        <div><span class="f-stat-num">${f.commandes}</span><span class="f-stat-label">Commandes</span></div>
      </div>
      <div class="fournisseur-stars">${getStars(f.note)} <span style="margin-left:6px;font-size:0.85rem;color:#7a7a8a">${f.note}</span></div>
      <button class="btn-primary btn-sm" style="width:100%;justify-content:center" onclick="voirFournisseur(${i})"><i class="fa-solid fa-store"></i> Voir le profil</button>
    </div>
  `).join('');
  setTimeout(() => { document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')); }, 200);
}

// ---- ACTIONS ----
function setFilter(btn, filter) {
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  currentFilter = filter;
  renderBesoins();
}

function filterBesoins() { renderBesoins(); }

function filterCatalogue(btn, cat) {
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentCatFilter = cat;
  renderCatalogue();
}

function approuverBesoin(id) {
  const b = besoins.find(b => b.id === id);
  if (b) { b.statut = 'approuve'; renderBesoins(); updateNotifBadge(); showToast('Besoin approuvé avec succès !', 'success'); }
}

function supprimerBesoin(id) {
  if (confirm('Confirmer la suppression de ce besoin ?')) {
    besoins = besoins.filter(b => b.id !== id);
    renderBesoins();
    showToast('Besoin supprimé.', 'warning');
  }
}

function commanderBesoin(id) {
  const b = besoins.find(b => b.id === id);
  if (!b) return;
  const p = produits.find(p => p.nom.toLowerCase().includes(b.produit.split(' ').slice(0,2).join(' ').toLowerCase()));
  openCommande(p ? p.id : null, b);
}

function openCommande(produitId, besoin = null) {
  selectedProduct = produits.find(p => p.id === produitId);
  const infoBox = document.getElementById('commandeProductInfo');
  if (selectedProduct) {
    infoBox.innerHTML = `
      <div class="product-emoji">${selectedProduct.emoji}</div>
      <div>
        <h4>${selectedProduct.nom}</h4>
        <div class="price">${formatPrice(selectedProduct.prix)} FCFA / unité</div>
        <small style="color:var(--text-muted)">Fournisseur: ${selectedProduct.fournisseur}</small>
      </div>`;
    document.getElementById('c_fournisseur').value = selectedProduct.fournisseur;
  } else if (besoin) {
    infoBox.innerHTML = `
      <div class="product-emoji">📦</div>
      <div><h4>${besoin.produit}</h4><div class="price">Quantité souhaitée: ${besoin.quantite} unités</div></div>`;
    document.getElementById('c_quantite').value = besoin.quantite;
  } else {
    infoBox.innerHTML = '';
  }
  openModal('modalCommande');
}

function ajouterAuBesoin(produitId) {
  const p = produits.find(pr => pr.id === produitId);
  if (p) {
    document.getElementById('b_produit').value = p.nom;
    document.getElementById('b_categorie').value = p.categorie;
    document.getElementById('b_budget').value = p.prix;
    openModal('modalBesoin');
    showToast('Produit ajouté au formulaire de besoin !', 'info');
  }
}

function marquerLivre(id) {
  const c = commandes.find(c => c.id === id);
  if (c) { c.statut = 'livre'; renderCommandes(); showToast(`Commande ${id} marquée comme livrée !`, 'success'); }
}

function voirFournisseur(index) {
  const f = fournisseurs[index];
  document.getElementById('fournisseurModalTitle').innerHTML = `<i class="fa-solid fa-store"></i> ${f.nom}`;
  document.getElementById('fournisseurModalBody').innerHTML = `
    <div style="display:flex;align-items:center;gap:20px;margin-bottom:24px">
      <div class="fournisseur-avatar ${f.bgClass}" style="width:80px;height:80px;font-size:1.8rem">${f.avatar}</div>
      <div>
        <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:6px">${f.nom}</h3>
        <p style="color:var(--text-muted)">${f.spec}</p>
        ${f.certifie ? `<span class="fournisseur-badge" style="margin-top:8px"><i class="fa-solid fa-shield-check"></i> Certifié DJOUMESSI</span>` : ''}
      </div>
    </div>
    <p style="color:var(--text-muted);margin-bottom:24px;line-height:1.7">${f.description}</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:24px">
      <div style="background:var(--light);padding:16px;border-radius:var(--radius-sm)"><strong>${f.produits}</strong><div style="color:var(--text-muted);font-size:0.85rem">Produits disponibles</div></div>
      <div style="background:var(--light);padding:16px;border-radius:var(--radius-sm)"><strong>${f.commandes}</strong><div style="color:var(--text-muted);font-size:0.85rem">Commandes traitées</div></div>
    </div>
    <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:24px">
      <div style="display:flex;align-items:center;gap:12px"><i class="fa-solid fa-phone" style="color:var(--primary);width:20px"></i><span>${f.contact}</span></div>
      <div style="display:flex;align-items:center;gap:12px"><i class="fa-solid fa-envelope" style="color:var(--primary);width:20px"></i><span>${f.email}</span></div>
    </div>
    <div style="display:flex;justify-content:center;margin-bottom:8px">${getStars(f.note)} <span style="margin-left:8px;color:var(--text-muted)">${f.note}/5</span></div>
    <div style="display:flex;gap:12px;margin-top:20px">
      <button class="btn-primary" style="flex:1;justify-content:center" onclick="openCommande(null);closeModal('modalFournisseur')"><i class="fa-solid fa-cart-shopping"></i> Commander à ce fournisseur</button>
      <a href="tel:${f.contact}" class="btn-outline" style="flex:1;justify-content:center;display:flex;align-items:center;gap:8px"><i class="fa-solid fa-phone"></i> Appeler</a>
    </div>`;
  openModal('modalFournisseur');
}

// ---- FORMS ----
function submitBesoin(e) {
  e.preventDefault();
  const nouveau = {
    id: nextBesoinId++,
    produit: document.getElementById('b_produit').value,
    categorie: document.getElementById('b_categorie').value,
    quantite: parseInt(document.getElementById('b_quantite').value),
    urgence: document.getElementById('b_urgence').value,
    budget: parseInt(document.getElementById('b_budget').value) || 0,
    description: document.getElementById('b_description').value || 'Aucune description fournie.',
    demandeur: document.getElementById('b_demandeur').value,
    statut: 'en-attente',
    date: new Date().toISOString().split('T')[0],
  };
  besoins.unshift(nouveau);
  renderBesoins();
  closeModal('modalBesoin');
  document.getElementById('formBesoin').reset();
  updateNotifBadge();
  showToast('Besoin enregistré avec succès !', 'success');
}

function submitCommande(e) {
  e.preventDefault();
  const qte = parseInt(document.getElementById('c_quantite').value);
  const fourni = document.getElementById('c_fournisseur').value;
  const prodNom = selectedProduct ? selectedProduct.nom : 'Produit divers';
  const montant = selectedProduct ? selectedProduct.prix * qte : 0;
  const nouvelleCmd = {
    id: `CMD-2025-00${40 + nextCmdId++}`,
    produit: prodNom,
    fournisseur: fourni,
    quantite: qte,
    montant,
    date: new Date().toISOString().split('T')[0],
    statut: 'en-attente',
  };
  commandes.unshift(nouvelleCmd);
  renderCommandes();
  closeModal('modalCommande');
  document.getElementById('formCommande').reset();
  selectedProduct = null;
  showToast('Commande passée avec succès !', 'success');
}

function submitContact(e) {
  e.preventDefault();
  showToast('Message envoyé ! Notre équipe vous contactera bientôt.', 'success');
  e.target.reset();
}

// ---- MODALS ----
function openModal(id) {
  document.getElementById(id).classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id).classList.remove('active');
  document.body.style.overflow = '';
}
document.querySelectorAll('.modal-overlay').forEach(m => {
  m.addEventListener('click', (e) => { if (e.target === m) closeModal(m.id); });
});

// ---- TOAST ----
function showToast(message, type = 'info') {
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', warning: 'fa-triangle-exclamation', info: 'fa-circle-info' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type]}"></i><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('fade-out'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ---- STATS ANIMATION ----
function animateStats() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current.toLocaleString('fr-FR');
      if (current >= target) clearInterval(timer);
    }, 30);
  });
}

// ---- SCROLL ----
function initScroll() {
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
    document.querySelectorAll('.reveal').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 80) el.classList.add('visible');
    });
    // Active nav
    const sections = ['home','besoins','catalogue','commandes','fournisseurs','contact'];
    let current = '';
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 120) current = id;
    });
    document.querySelectorAll('.nav-link').forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  });
}

// ---- NAV ----
function initNav() {
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav').classList.toggle('open');
  });
  document.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => document.getElementById('nav').classList.remove('open'));
  });
}

function scrollTo(id) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }

// ---- NOTIFICATIONS ----
function updateNotifBadge() {
  const pending = besoins.filter(b => b.statut === 'en-attente').length;
  const badge = document.getElementById('notifBadge');
  badge.textContent = pending;
  badge.style.display = pending > 0 ? 'flex' : 'none';
}
document.getElementById('btnNotif').addEventListener('click', () => {
  const pending = besoins.filter(b => b.statut === 'en-attente');
  if (pending.length === 0) { showToast('Aucune notification en attente.', 'info'); return; }
  showToast(`${pending.length} besoin(s) en attente de validation.`, 'warning');
  scrollTo('besoins');
  setFilter(document.querySelector('[data-filter="en-attente"]'), 'en-attente');
});

// ---- HELPERS ----
function formatPrice(n) { return n ? n.toLocaleString('fr-FR') : '—'; }
function formatDate(d) { return new Date(d).toLocaleDateString('fr-FR', { day:'2-digit', month:'short', year:'numeric' }); }
function capitalize(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : ''; }

function getCatIcon(cat) {
  const icons = { informatique:'💻', mobilier:'🪑', fourniture:'📋', equipement:'🔧', consommable:'🖊️', autre:'📦' };
  return icons[cat] || '📦';
}
function getStatutLabel(s) {
  const labels = { 'en-attente':'En attente', 'approuve':'Approuvé', 'commande':'Commandé', 'livre':'Livré' };
  return labels[s] || s;
}
function getCommandeStatusClass(s) {
  const map = { 'livre':'status-approuve', 'en-livraison':'status-commande', 'en-cours':'status-approuve', 'en-attente':'status-en-attente' };
  return `besoin-status ${map[s] || ''}`;
}
function getCommandeStatusLabel(s) {
  const labels = { 'livre':'✅ Livré', 'en-livraison':'🚚 En livraison', 'en-cours':'⚙️ En cours', 'en-attente':'⏳ En attente' };
  return labels[s] || s;
}
function getStars(note) {
  const full = Math.floor(note), half = note % 1 >= 0.5;
  return Array.from({length:5}, (_,i) =>
    `<i class="fa-${i < full ? 'solid' : (i === full && half ? 'regular' : 'regular')} fa-star${i === full && half ? '-half-stroke' : ''}"></i>`
  ).join('');
}
