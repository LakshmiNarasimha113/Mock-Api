
const currentProject = JSON.parse(localStorage.getItem("currentProject"));
const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

const projectTitle = document.getElementById("project-title");
const resourcesContainer = document.getElementById("resources-container");
const apiContainer = document.getElementById("api-endpoints-container");

projectTitle.textContent = currentProject.name;


const resourceModal = document.getElementById("resource-modal");
const dataModal = document.getElementById("dataModal");


const closeModal = resourceModal.querySelector(".close");
const addFieldBtn = document.getElementById("add-field-btn");
const fieldsContainer = document.getElementById("fields-container");
const createResourceBtn = document.getElementById("create-resource-final-btn");
const deleteResourceBtn = document.getElementById("delete-resource-btn");
const resourceNameInput = document.getElementById("resource-name");


const closeDataModal = dataModal.querySelector(".close-data");
const dataCountInput = document.getElementById("data-count");
const generateDataBtn = document.getElementById("generate-data");
const dataOutput = document.getElementById("data-output");

const createResourceMainBtn = document.getElementById("create-resource-btn");

let resources =
  JSON.parse(localStorage.getItem(`resources_${loggedInUser.email}_${currentProject.name}`)) || [];
let editingResourceIndex = null;



function renderResources() {
  resourcesContainer.innerHTML = "";

  if (resources.length === 0) {
    document.getElementById("no-resources-msg").style.display = "block";
    apiContainer.innerHTML = "";
    return;
  }

  document.getElementById("no-resources-msg").style.display = "none";

  resources.forEach((resource, index) => {
    const card = document.createElement("div");
    card.className = "resource-card";
    card.style.cssText = `
      background: #fff;
      padding: 15px 20px;
      width: 60%;
      border-radius: 10px;
      box-shadow: var(--shadow);
      display: flex;
      justify-content: space-between;
      align-items: center;
    `;

    card.innerHTML = `
      <strong>${resource.name}</strong>
      <div class="resource-buttons" style="display:flex; gap:10px;">
        <button class="data-btn" data-index="${index}">Data</button>
        <button class="edit-btn" data-index="${index}">Edit</button>
        <button class="delete-btn" data-index="${index}" style="background:red; color:white;">Delete</button>
      </div>
    `;
    resourcesContainer.appendChild(card);
  });

  renderApiEndpoints();
}

function renderApiEndpoints() {
  apiContainer.innerHTML = "";
  if (resources.length === 0) return;

  resources.forEach((res) => {
    const box = document.createElement("div");
    box.className = "api-box";
    box.style.cssText = `
      background:#fff;
      border-radius:10px;
      padding:15px 20px;
      width:60%;
      box-shadow:var(--shadow);
      text-align:center;
    `;
    box.innerHTML = `
      <strong>${res.name}</strong><br>
      <code>https://68fdd5947c700772bb120b15.mockapi.io/${currentProject.apiPrefix}/${res.name}

</code>
    `;
    apiContainer.appendChild(box);
  });
}

addFieldBtn.addEventListener("click", () => {
  const div = document.createElement("div");
  div.className = "field-row";
  div.innerHTML = `
    <input type="text" placeholder="Field Name" class="field-name">
    <select class="data-type">
      <option value="string">String</option>
      <option value="int">Integer</option>
      <option value="boolean">Boolean</option>
      <option value="date">Date</option>
    </select>
    <button class="remove-field-btn">X</button>
  `;
  fieldsContainer.appendChild(div);

  div.querySelector(".remove-field-btn").addEventListener("click", () => div.remove());
});


createResourceBtn.addEventListener("click", () => {
  const resourceName = resourceNameInput.value.trim();
  if (!resourceName) return alert("Enter resource name");

  const fields = [];
  document.querySelectorAll(".field-row").forEach((row) => {
    const fieldName = row.querySelector(".field-name").value.trim();
    const dataType = row.querySelector(".data-type").value;
    if (fieldName) fields.push({ fieldName, dataType });
  });

  if (editingResourceIndex !== null) {
    resources[editingResourceIndex] = { name: resourceName, fields };
    editingResourceIndex = null;
  } else {
    resources.push({ name: resourceName, fields });
  }

  localStorage.setItem(
    `resources_${loggedInUser.email}_${currentProject.name}`,
    JSON.stringify(resources)
  );

  closeResourceModal();
  renderResources();
});

// ================== EVENT HANDLERS ==================

// Open resource modal
createResourceMainBtn.addEventListener("click", () => {
  editingResourceIndex = null;
  resourceNameInput.value = "";
  fieldsContainer.innerHTML = "";
  deleteResourceBtn.style.display = "none";
  resourceModal.style.display = "block";
});

// Close modal
closeModal.addEventListener("click", () => (resourceModal.style.display = "none"));
closeDataModal.addEventListener("click", () => (dataModal.style.display = "none"));

window.onclick = (event) => {
  if (event.target === resourceModal) resourceModal.style.display = "none";
  if (event.target === dataModal) dataModal.style.display = "none";
};

// Edit, Delete, Data buttons
resourcesContainer.addEventListener("click", (e) => {
  const index = e.target.dataset.index;

  if (e.target.classList.contains("edit-btn")) {
    openEditResource(index);
  }

  if (e.target.classList.contains("delete-btn")) {
    deleteResource(index);
  }

  if (e.target.classList.contains("data-btn")) {
    openDataModal(index);
  }
});

// ================== FUNCTIONS FOR BUTTONS ==================
function openEditResource(index) {
  const res = resources[index];
  editingResourceIndex = index;
  resourceNameInput.value = res.name;
  fieldsContainer.innerHTML = "";

  res.fields.forEach((f) => {
    const div = document.createElement("div");
    div.className = "field-row";
    div.innerHTML = `
      <input type="text" class="field-name" value="${f.fieldName}">
      <select class="data-type">
        <option value="string" ${f.dataType === "string" ? "selected" : ""}>String</option>
        <option value="int" ${f.dataType === "int" ? "selected" : ""}>Integer</option>
        <option value="boolean" ${f.dataType === "boolean" ? "selected" : ""}>Boolean</option>
        <option value="date" ${f.dataType === "date" ? "selected" : ""}>Date</option>
      </select>
      <button class="remove-field-btn">X</button>
    `;
    fieldsContainer.appendChild(div);
    div.querySelector(".remove-field-btn").addEventListener("click", () => div.remove());
  });

  deleteResourceBtn.style.display = "inline-block";
  resourceModal.style.display = "block";
}

function deleteResource(index) {
  if (!confirm("Delete this resource?")) return;
  resources.splice(index, 1);
  localStorage.setItem(
    `resources_${loggedInUser.email}_${currentProject.name}`,
    JSON.stringify(resources)
  );
  renderResources();
}

function openDataModal(index) {
  dataModal.dataset.index = index;
  dataCountInput.value = "";
  dataOutput.textContent = "";
  dataModal.style.display = "block";
}

// ================== GENERATE FAKE DATA ==================
generateDataBtn.addEventListener("click", () => {
  const count = parseInt(dataCountInput.value);
  if (isNaN(count) || count <= 0) return alert("Enter valid number");

  const index = parseInt(dataModal.dataset.index);
  const resource = resources[index];
  const fakeData = [];

  for (let i = 0; i < count; i++) {
    const obj = {};
    resource.fields.forEach((field) => {
      obj[field.fieldName] = generateFakeValue(field.dataType);
    });
    fakeData.push(obj);
  }

  dataOutput.textContent = JSON.stringify(fakeData, null, 2);
});

function generateFakeValue(type) {
  switch (type) {
    case "string":
      return "Sample_" + Math.random().toString(36).substring(7);
    case "int":
      return Math.floor(Math.random() * 100);
    case "boolean":
      return Math.random() < 0.5;
    case "date":
      return new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString();
    default:
      return null;
  }
}

function closeResourceModal() {
  resourceModal.style.display = "none";
  resourceNameInput.value = "";
  fieldsContainer.innerHTML = "";
}

// ================== INITIAL RENDER ==================
renderResources();
