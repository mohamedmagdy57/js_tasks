const API_URL = "https://68a596922a3deed2960e0529.mockapi.io/products"; 
const tableBody = document.getElementById("productsTableBody");
const modalContainer = document.getElementById("modalContainer");
const addBtn = document.getElementById("addProductBtn");

async function fetchProducts() {
  const res = await fetch(API_URL);
  const products = await res.json();
  tableBody.innerHTML = "";
  products.forEach(product => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td><img src="${product.image}" style="width:60px;height:60px;object-fit:cover"/></td>
      <td>${product.title}</td>
      <td>${product.description}</td>
      <td>${product.price}</td>
      <td>
        <button onclick="viewProduct(${product.id})">View</button>
        <button onclick="editProduct(${product.id})">Edit</button>
        <button onclick="deleteProduct(${product.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function openModal(content) {
  modalContainer.innerHTML = `
    <div class="modal">
      <div class="modal-content">
        <button class="closeBtn" id="closeBtn">X</button>
        ${content}
      </div>
    </div>
  `;

  document.getElementById("closeBtn").addEventListener("click", closeModal);
}

function closeModal() {
  modalContainer.innerHTML = "";
}

function validateInputs(title, description, price, image) {
  if (!title || !description || !price || !image) {
    alert("⚠️ All fields are required!");
    return false;
  }
  if (description.length < 10) {
    alert("⚠️ Description must be at least 10 characters long!");
    return false;
  }
  if (isNaN(price) || Number(price) <= 0) {
    alert("⚠️ Price must be a valid number greater than 0!");
    return false;
  }
 
  return true;
}

addBtn.addEventListener("click", () => {
  openModal(`
    <h2>Add Product</h2>
    <input id="title" placeholder="Title"><br><br>
    <textarea id="description" placeholder="Description"></textarea><br><br>
    <input id="price" type="number" placeholder="Price"><br><br>
    <input id="image" placeholder="Image URL"><br><br>
    <button id="saveBtn">Save</button>
  `);

  document.getElementById("saveBtn").addEventListener("click", saveProduct);
});

async function saveProduct() {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const price = document.getElementById("price").value.trim();
  const image = document.getElementById("image").value.trim();

  if (!validateInputs(title, description, price, image)) return;

  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, price, image })
  });
  closeModal();
  fetchProducts();
}

async function viewProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const p = await res.json();
  openModal(`
    <h2>${p.title}</h2>
    <img src="${p.image}" style="width:100%;height:200px;object-fit:cover" /><br><br>
    <p><strong>Description:</strong> ${p.description}</p>
    <p><strong>Price:</strong> ${p.price}</p>
  `);
}

async function editProduct(id) {
  const res = await fetch(`${API_URL}/${id}`);
  const p = await res.json();
  openModal(`
    <h2>Edit Product</h2>
    <input id="title" value="${p.title}"><br><br>
    <textarea id="description">${p.description}</textarea><br><br>
    <input id="price" type="number" value="${p.price}"><br><br>
    <input id="image" value="${p.image}"><br><br>
    <button id="updateBtn">Update</button>
  `);

  document.getElementById("updateBtn").addEventListener("click", () => updateProduct(p.id));
}

async function updateProduct(id) {
  const title = document.getElementById("title").value.trim();
  const description = document.getElementById("description").value.trim();
  const price = document.getElementById("price").value.trim();
  const image = document.getElementById("image").value.trim();

  if (!validateInputs(title, description, price, image)) return;

  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description, price, image })
  });
  closeModal();
  fetchProducts();
}

function deleteProduct(id) {
  openModal(`
    <h2>Are you sure?</h2>
    <button id="yesDelete" data=$>Yes</button>
    <button id="noDelete">No</button>
  `);

  document.getElementById("yesDelete").addEventListener("click", () => confirmDelete(id));
  document.getElementById("noDelete").addEventListener("click", closeModal);
}

async function confirmDelete(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  closeModal();
  fetchProducts();
}

fetchProducts();