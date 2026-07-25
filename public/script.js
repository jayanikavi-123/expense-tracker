const API_URL = '/api/expenses';

const form = document.getElementById('expenseForm');
const expenseIdInput = document.getElementById('expenseId');
const titleInput = document.getElementById('title');
const amountInput = document.getElementById('amount');
const categoryInput = document.getElementById('category');
const dateInput = document.getElementById('date');

const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');

const expenseList = document.getElementById('expenseList');
const ledgerTable = document.getElementById('ledgerTable');
const emptyState = document.getElementById('emptyState');
const totalAmount = document.getElementById('totalAmount');
const entryCount = document.getElementById('entryCount');

const currency = (n) =>
  '₹' + Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const formatDate = (isoString) => {
  const d = new Date(isoString);
  return d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
};

// ---- READ: fetch all expenses and render ----
async function loadExpenses() {
  try {
    const res = await fetch(API_URL);
    const expenses = await res.json();
    renderExpenses(expenses);
    renderTotal(expenses);
  } catch (err) {
    console.error('Failed to load expenses:', err);
  }
}

function renderExpenses(expenses) {
  expenseList.innerHTML = '';

  if (expenses.length === 0) {
    ledgerTable.hidden = true;
    emptyState.hidden = false;
    return;
  }

  ledgerTable.hidden = false;
  emptyState.hidden = true;

  expenses.forEach((exp) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td data-label="Title">${escapeHtml(exp.title)}</td>
      <td data-label="Category"><span class="badge">${escapeHtml(exp.category)}</span></td>
      <td data-label="Date">${formatDate(exp.date)}</td>
      <td data-label="Amount" class="align-right amount-cell">${currency(exp.amount)}</td>
      <td class="align-right">
        <div class="row-actions">
          <button class="icon-btn" data-action="edit" data-id="${exp._id}">Edit</button>
          <button class="icon-btn icon-btn--danger" data-action="delete" data-id="${exp._id}">Delete</button>
        </div>
      </td>
    `;
    expenseList.appendChild(tr);
  });
}

// ---- Running total, calculated on the frontend ----
function renderTotal(expenses) {
  const total = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  totalAmount.textContent = currency(total);
  entryCount.textContent = `${expenses.length} ${expenses.length === 1 ? 'entry' : 'entries'}`;
}

// ---- CREATE / UPDATE: shared form submit handler ----
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    title: titleInput.value.trim(),
    amount: parseFloat(amountInput.value),
    category: categoryInput.value,
    date: dateInput.value,
  };

  const id = expenseIdInput.value;

  try {
    if (id) {
      // UPDATE
      await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    } else {
      // CREATE
      await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
    }
    resetForm();
    loadExpenses();
  } catch (err) {
    console.error('Failed to save expense:', err);
  }
});

// ---- Row action clicks: Edit or Delete ----
expenseList.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;

  const { action, id } = btn.dataset;

  if (action === 'delete') {
    if (!confirm('Delete this expense?')) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      loadExpenses();
    } catch (err) {
      console.error('Failed to delete expense:', err);
    }
  }

  if (action === 'edit') {
    try {
      const res = await fetch(`${API_URL}/${id}`);
      const exp = await res.json();
      startEdit(exp);
    } catch (err) {
      console.error('Failed to load expense for edit:', err);
    }
  }
});

function startEdit(exp) {
  expenseIdInput.value = exp._id;
  titleInput.value = exp.title;
  amountInput.value = exp.amount;
  categoryInput.value = exp.category;
  dateInput.value = exp.date.slice(0, 10);

  formTitle.textContent = 'Edit expense';
  submitBtn.textContent = 'Save changes';
  cancelEditBtn.hidden = false;

  form.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function resetForm() {
  form.reset();
  expenseIdInput.value = '';
  formTitle.textContent = 'Add an expense';
  submitBtn.textContent = 'Add expense';
  cancelEditBtn.hidden = true;
}

cancelEditBtn.addEventListener('click', resetForm);

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Default the date field to today
dateInput.valueAsDate = new Date();

// Initial load
loadExpenses();
