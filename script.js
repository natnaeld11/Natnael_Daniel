const PROJECT_DETAILS = {
  abadir: {
    tag: 'ERP Implementation',
    tagClass: 'tag-impl',
    title: 'Abadir Supermarket',
    meta: 'Odoo 19 Enterprise · Multi-Branch Retail, POS, Inventory & Accounting',
    summary:
      'Implemented and supported multi-branch supermarket ERP operations covering Lebu, Gurd Shola, and Arat Kilo branches.',
    highlights: [
      'Configured real-time AVCO inventory valuation and multi-branch accounting workflows across Point of Sale, Purchasing, and Sales.',
      'Reconciled historical COGS discrepancies across posted Customer Invoices and both invoiced and non-invoiced POS sessions.',
      'Aligned Balance Sheet inventory accounts (1300.*) with physical Inventory Valuation and configured location valuation accounts for ongoing accuracy.',
    ],
  },
  sunshine: {
    tag: 'Full Version Upgrade',
    tagClass: 'tag-impl',
    title: 'Sunshine Import and Manufacturing',
    meta: 'Odoo 19 · Full Version Upgrade, Manufacturing, Inventory & LC Landed Costs',
    summary:
      'Led the full Odoo version upgrade and functional ERP delivery for import and manufacturing operations.',
    highlights: [
      'Managed end-to-end version upgrade UAT, workflow validation, and data verification across Manufacturing, Inventory, Purchasing, and Accounting.',
      'Delivered the LC Import Cost Summary workflow bridging declared customs values vs. actual vendor invoices on Odoo Landed Costs.',
      'Trained operations and finance teams and supported smooth post-upgrade go-live.',
    ],
  },
  'cogs-module': {
    tag: 'Custom Odoo 19 Module',
    tagClass: 'tag-mod',
    title: 'COGS & Valuation Cost Adjustment (cogs_cost_adjustment)',
    meta: 'Odoo 19 · Python / ORM · stock_account · point_of_sale · mail',
    summary:
      'Audit-safe batch adjustment module built to correct historical COGS and opening inventory valuation after retroactive product cost corrections without modifying posted invoices or POS sessions.',
    highlights: [
      'Scans posted Customer Invoices, Credit Notes, and closed POS sessions (including non-invoiced POS orders with no customer selected).',
      'Supports flat corrected unit cost overrides or chronological AVCO timeline replay from corrected opening costs.',
      'Prevents double-adjustment across batches, posts balanced Journal Entries, and creates clean Reversal Entries on cancellation—backed by automated TransactionCase tests.',
    ],
  },
  'lc-module': {
    tag: 'Custom Odoo 19 Module',
    tagClass: 'tag-mod',
    title: 'LC Import Cost Summary (sunshine_lc_cost_summary)',
    meta: 'Odoo 19 · stock_landed_costs · QWeb PDF · Excel Export',
    summary:
      'Adds Letter of Credit (LC) and customs declaration tracking on top of standard Odoo Landed Costs.',
    highlights: [
      'Generates a 3-section Cost Build-Up Sheet (Declaration vs. Invoice vs. Variance, Item Allocation, and Accounting Summary).',
      'Available on-screen, as QWeb PDF, and as Excel export while keeping standard landed-cost posting intact.',
      'Enforces review/approval gating and Debit = Credit validation before posting.',
    ],
  },
  homesward: {
    tag: 'ERP Implementation',
    tagClass: 'tag-impl',
    title: 'Homesward Real Estate PLC',
    meta: 'Full ERP Workflow Implementation & IFRS Custom Report @ Etta Solutions PLC',
    summary:
      'Led full-cycle Odoo ERP workflow implementation from business requirement gathering through go-live, including custom IFRS financial reporting.',
    highlights: [
      'Built a custom IFRS financial report tailored to Homesward Real Estate PLC accounting and statutory reporting needs.',
      'Configured integrated Sales, Purchase, Inventory, and Accounting workflows.',
      'Conducted User Acceptance Testing (UAT), delivered end-user training, and authored functional documentation.',
    ],
  },
  'inhouse-etta': {
    tag: 'ERP Implementation',
    tagClass: 'tag-impl',
    title: 'In-House ETTA',
    meta: 'Internal Odoo ERP Implementation Project',
    summary:
      'Contributed to the internal Odoo ERP implementation at Etta Solutions PLC.',
    highlights: [
      'Configured internal HR, Accounting, Sales, and Purchase workflows.',
      'Collaborated with technical developers on customizations and operational reporting.',
    ],
  },
  emawa: {
    tag: 'ERP Implementation',
    tagClass: 'tag-impl',
    title: 'EmawaShopping',
    meta: 'ERP Implementation Project',
    summary:
      'Implemented Odoo ERP workflows supporting order management, inventory control, and accounting.',
    highlights: [
      'Aligned Sales, Inventory, and Accounting configurations with daily operational processes.',
      'Delivered user training and functional support during transition to live operations.',
    ],
  },
  tonga: {
    tag: 'Odoo Community',
    tagClass: 'tag-impl',
    title: 'Tonga Pharmacy - Adama',
    meta: 'Odoo Community Edition · Inventory Management',
    summary:
      'Implemented Inventory Management on Odoo Community Edition for pharmacy operations in Adama.',
    highlights: [
      'Configured warehouse/pharmacy locations, product categories, stock tracking, and inventory adjustments on Odoo Community.',
      'Established replenishment workflows, stock movement controls, and staff training for accurate daily stock counts.',
    ],
  },
  tamrin: {
    tag: 'Version Upgrade Support',
    tagClass: 'tag-sup',
    title: 'Tamrin Motors',
    meta: 'Odoo Version Upgrade Support · Inventory Management',
    summary:
      'Provided functional support during the Odoo version upgrade with a primary focus on Inventory Management.',
    highlights: [
      'Validated upgraded inventory configurations, warehouse routes, and stock balances against pre-upgrade records.',
      'Supported UAT across stock transfers and inventory adjustments, resolving workflow issues and guiding end users post-upgrade.',
    ],
  },
  eastafrican: {
    tag: 'ERP Support',
    tagClass: 'tag-sup',
    title: 'EastAfrican',
    meta: 'ERP Support Project',
    summary:
      'Functional ERP support engagement ensuring smooth daily operations across core Odoo modules.',
    highlights: [
      'Assisted users across Sales, Inventory, and Accounting workflows.',
      'Monitored report accuracy, identified functional gaps, and supported continuous improvements.',
    ],
  },
};

// Theme toggle
const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const savedTheme = localStorage.getItem('nd_portfolio_theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  root.setAttribute('data-theme', savedTheme);
}
const syncThemeIcon = () => {
  themeIcon.textContent = root.getAttribute('data-theme') === 'light' ? '🌙' : '☀️';
};
syncThemeIcon();

themeToggle.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  root.setAttribute('data-theme', next);
  localStorage.setItem('nd_portfolio_theme', next);
  syncThemeIcon();
});

// Mobile nav
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

// Project filters
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      const show = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !show);
    });
  });
});

// Project detail modal
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalTag = document.getElementById('modalTag');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalBody = document.getElementById('modalBody');

function openProjectModal(projectId) {
  const data = PROJECT_DETAILS[projectId];
  if (!data) return;
  modalTag.textContent = data.tag;
  modalTag.className = `project-tag ${data.tagClass}`;
  modalTitle.textContent = data.title;
  modalMeta.textContent = data.meta;
  modalBody.innerHTML = `
    <p>${data.summary}</p>
    <ul>${data.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>
  `;
  modal.hidden = false;
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
  modal.hidden = true;
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
});
modalClose.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeProjectModal();
});

// Copy buttons
document.querySelectorAll('.copy-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      const original = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => {
        btn.textContent = original;
      }, 1500);
    } catch {
      window.prompt('Copy value:', text);
    }
  });
});

// Scroll reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.getElementById('yearSpan').textContent = new Date().getFullYear();
