const API_URL = "/api/items";
const itemForm = document.getElementById("itemForm");
const itemsList = document.getElementById("itemsList");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const itemIdInput = document.getElementById("itemId");
const nameInput = document.getElementById("name");
const descriptionInput = document.getElementById("description");

// Initial load
document.addEventListener("DOMContentLoaded", fetchItems);

// Fetch all items
async function fetchItems() {
  try {
    const response = await fetch(API_URL);
    const items = await response.json();
    renderItems(items);
  } catch (error) {
    console.error("Error fetching items:", error);
    itemsList.innerHTML = '<p class="error">Failed to load items.</p>';
  }
}

// Render items to DOM
function renderItems(items) {
  itemsList.innerHTML = "";
  if (items.length === 0) {
    itemsList.innerHTML = "<p>No items found.</p>";
    return;
  }

  items.forEach((item) => {
    const div = document.createElement("div");
    div.className = "item-card";
    div.innerHTML = `
            <div class="item-content">
                <h3>${escapeHtml(item.name)}</h3>
                <p>${escapeHtml(item.description)}</p>
            </div>
            <div class="item-actions">
                <button class="edit-btn" onclick="editItem(${
                  item.id
                }, '${escapeHtml(item.name)}', '${escapeHtml(
      item.description
    )}')">Edit</button>
                <button class="delete-btn" onclick="deleteItem(${
                  item.id
                })">Delete</button>
            </div>
        `;
    itemsList.appendChild(div);
  });
}

// Handle form submit (Create or Update)
itemForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = itemIdInput.value;
  const name = nameInput.value;
  const description = descriptionInput.value;
  const itemData = { name, description };

  try {
    if (id) {
      // Update
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemData),
      });
    } else {
      // Create
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(itemData),
      });
    }
    resetForm();
    fetchItems();
  } catch (error) {
    console.error("Error saving item:", error);
    alert("Failed to save item.");
  }
});

// Delete item
async function deleteItem(id) {
  if (!confirm("Are you sure you want to delete this item?")) return;

  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    fetchItems();
  } catch (error) {
    console.error("Error deleting item:", error);
    alert("Failed to delete item.");
  }
}

// Prepare form for editing
window.editItem = function (id, name, description) {
  itemIdInput.value = id;
  nameInput.value = name;
  descriptionInput.value = description;
  submitBtn.textContent = "Update Item";
  cancelBtn.style.display = "inline-block";
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Reset form
window.resetForm = function () {
  itemForm.reset();
  itemIdInput.value = "";
  submitBtn.textContent = "Add Item";
  cancelBtn.style.display = "none";
};

// Utility to prevent XSS
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}
