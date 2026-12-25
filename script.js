let buyers = [
  {
    id: 1,
    company: "Houston Zen Shop",
    contact: "Sarah (Buyer)",
    email: "buy@houstonzen.com",
    product: "Singing Bowls",
    city: "Houston, TX",
    source: "Google Maps",
    type: "B2B",
    sent: false
  },
  {
    id: 2,
    company: "Austin Lamp Co",
    contact: "Mark (CEO)",
    email: "mark@austinlamp.com",
    product: "Lamps",
    city: "Austin, TX",
    source: "ImportYeti",
    type: "B2B",
    sent: true
  },
  {
    id: 3,
    company: "Random Shopper",
    contact: "Alex",
    email: "alex123@gmail.com",
    product: "Singing Bowls",
    city: "New York, NY",
    source: "LinkedIn",
    type: "Individual",
    sent: false
  }
];

const buyerRows = document.getElementById("buyerRows");
const buyerForm = document.getElementById("buyerForm");
const msg = document.getElementById("msg");

const productFilter = document.getElementById("productFilter");
const cityFilter = document.getElementById("cityFilter");
const typeFilter = document.getElementById("typeFilter");

function guessBuyerType(email) {
  const lower = email.toLowerCase();
  if (lower.endsWith("@gmail.com") || lower.endsWith("@yahoo.com")) {
    return "Individual";
  }
  return "B2B";
}

function updateStats() {
  document.getElementById("totalCount").textContent = buyers.length;
  document.getElementById("b2bCount").textContent = buyers.filter(b => b.type === "B2B").length;
  document.getElementById("sentCount").textContent = buyers.filter(b => b.sent).length;
}

function renderBuyers() {
  const pVal = productFilter.value;
  const cVal = cityFilter.value;
  const tVal = typeFilter.value;

  const list = buyers.filter(b => {
    return (pVal === "All" || b.product === pVal) &&
           (cVal === "All" || b.city === cVal) &&
           (tVal === "All" || b.type === tVal);
  });

  buyerRows.innerHTML = "";

  list.forEach(b => {
    const tr = document.createElement("tr");
    const badgeClass = b.type === "B2B" ? "badge-b2b" : "badge-ind";

    let actionHtml = `<span class="sent-text">PDF Sent</span>`;
    if (b.type === "Individual") {
      actionHtml = `<span>Skip</span>`;
    } else if (!b.sent) {
      actionHtml = `<button type="button" data-id="${b.id}" class="send-btn">Send PDF</button>`;
    }

    tr.innerHTML = `
      <td>${b.company}</td>
      <td>${b.contact}<br><small>${b.email}</small></td>
      <td>${b.product}</td>
      <td>${b.city}</td>
      <td>${b.source}</td>
      <td><span class="${badgeClass}">${b.type}</span></td>
      <td>${actionHtml}</td>
    `;
    buyerRows.appendChild(tr);
  });

  updateStats();
}

buyerRows.addEventListener("click", function (e) {
  const btn = e.target.closest(".send-btn");
  if (!btn) return;

  const id = Number(btn.dataset.id);
  const buyer = buyers.find(b => b.id === id);
  if (buyer) {
    buyer.sent = true;
    renderBuyers();
  }
});

buyerForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const company = document.getElementById("company").value.trim();
  const contact = document.getElementById("contact").value.trim();
  const email = document.getElementById("email").value.trim().toLowerCase();
  const city = document.getElementById("city").value.trim();
  const product = document.getElementById("product").value;
  const source = document.getElementById("source").value;

  const duplicate = buyers.some(
    b => b.email.toLowerCase() === email || b.company.toLowerCase() === company.toLowerCase()
  );

  if (duplicate) {
    msg.textContent = "Duplicate found: this buyer is already saved.";
    return;
  }

  msg.textContent = "";

  buyers.unshift({
    id: Date.now(),
    company,
    contact,
    email,
    product,
    city,
    source,
    type: guessBuyerType(email),
    sent: false
  });

  buyerForm.reset();
  renderBuyers();
});

document.getElementById("scanBtn").addEventListener("click", function () {
  const newLead = {
    id: Date.now(),
    company: "Texas Decor Hub",
    contact: "Nina (Purchaser)",
    email: "nina@texasdecorhub.com",
    product: "Lamps",
    city: "Houston, TX",
    source: "API Scan",
    type: "B2B",
    sent: false
  };

  const exists = buyers.some(b => b.email === newLead.email);
  if (exists) {
    msg.textContent = "Scan finished: no new leads.";
    return;
  }

  msg.textContent = "";
  buyers.unshift(newLead);
  renderBuyers();
});

productFilter.addEventListener("change", renderBuyers);
cityFilter.addEventListener("change", renderBuyers);
typeFilter.addEventListener("change", renderBuyers);

renderBuyers();