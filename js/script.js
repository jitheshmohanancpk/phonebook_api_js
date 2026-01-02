


let contacts = [];

// FETCH API – View All Contacts
async function fetchContacts() {
  try {
    const response = await fetch("data/contacts.json");
    contacts = await response.json();
    displayContacts(contacts);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}

// Display contacts
function displayContacts(data) {
  const list = document.getElementById("contactList");
  list.innerHTML = "";

  data.forEach(contact => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${contact.name} - ${contact.phone}
      <button onclick="editContact(${contact.id})">Edit</button>
      <button onclick="deleteContact(${contact.id})">Delete</button>
    `;
    list.appendChild(li);
  });
}

// Add contact (local)
function addContact() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;

  if (!name || !phone) return alert("Enter name and phone");

  const newContact = {
    id: Date.now(),
    name,
    phone
  };

  contacts.push(newContact);
  displayContacts(contacts);

  document.getElementById("name").value = "";
  document.getElementById("phone").value = "";
}

// Delete contact
function deleteContact(id) {
  contacts = contacts.filter(contact => contact.id !== id);
  displayContacts(contacts);
}

// Edit contact (NO prompt)
function editContact(id) {
  const contact = contacts.find(c => c.id === id);
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;

  deleteContact(id);
}

// Search contact
function searchContact() {
  const value = document.getElementById("search").value.toLowerCase();
  const filtered = contacts.filter(contact =>
    contact.name.toLowerCase().includes(value) ||
    contact.phone.includes(value)
  );
  displayContacts(filtered);
}

// Load contacts on page load
fetchContacts();
