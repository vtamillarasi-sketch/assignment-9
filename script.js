const API_URL = "https://jsonplaceholder.typicode.com/users";

// Fetch contacts
async function fetchContacts() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    displayContacts(data);
  } catch (error) {
    alert("Error fetching data");
  }
}

// Display contacts
function displayContacts(contacts) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  contacts.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      <b>${contact.name}</b> <br>
      📞 ${contact.phone} <br>
      📧 ${contact.email} <br>
      <button onclick="deleteContact(${contact.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

// Add contact
async function addContact() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const email = document.getElementById("email").value;

  if (!name || !phone) {
    alert("Please fill all fields");
    return;
  }

  const newContact = { name, phone, email };

  try {
    await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify(newContact),
      headers: { "Content-Type": "application/json" }
    });

    fetchContacts();
  } catch (error) {
    alert("Error adding contact");
  }
}

// Delete contact
async function deleteContact(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });

    fetchContacts();
  } catch (error) {
    alert("Error deleting contact");
  }
}

// Search
function searchContact() {
  const value = document.getElementById("search").value.toLowerCase();
  const items = document.querySelectorAll("li");

  items.forEach(item => {
    item.style.display = item.innerText.toLowerCase().includes(value)
      ? "block"
      : "none";
  });
}

// Load data
fetchContacts();