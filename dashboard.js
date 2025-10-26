
const projectsContainer = document.getElementById('projects-container');
const modal = document.getElementById('project-modal');
const newProjectBtn = document.getElementById('new-project-btn');
const closeBtn = document.querySelector('.close');
const createProjectBtn = document.getElementById('create-project-btn');
const noProjectsMsg = document.getElementById('no-projects-msg');
const userNameDiv = document.getElementById('user-name');
const logoutBtn = document.getElementById('logout-btn');


const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
if(!loggedInUser){
    alert("Please login first!");
    window.location.href = 'login.html';
} else {
    userNameDiv.innerText = `Hello, ${loggedInUser.name}`;
}


let projects = JSON.parse(localStorage.getItem(`projects_${loggedInUser.email}`)) || [];


function renderProjects() {
    projectsContainer.innerHTML = '';
    if(projects.length === 0){
        noProjectsMsg.style.display = 'block';
    } else {
        noProjectsMsg.style.display = 'none';
        projects.forEach((project) => {
            const div = document.createElement('div');
            div.classList.add('project-card');
            div.innerHTML = `
                <h3>${project.name}</h3>
                <p>API Prefix: ${project.apiPrefix}</p>
            `;
            div.addEventListener('click', () => {
                localStorage.setItem('currentProject', JSON.stringify(project));
                window.location.href = 'project.html';
            });
            projectsContainer.appendChild(div);
        });
    }
}

newProjectBtn.addEventListener('click', () => { 
    modal.style.display = 'flex'; 
});


closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
window.addEventListener('click', (e) => { if(e.target == modal) modal.style.display='none'; });


createProjectBtn.addEventListener('click', () => {
    const name = document.getElementById('project-name').value.trim();
    const apiPrefix = document.getElementById('api-prefix').value.trim();

    if(name && apiPrefix){
        projects.push({ name, apiPrefix });
        localStorage.setItem(`projects_${loggedInUser.email}`, JSON.stringify(projects));
        renderProjects();
        modal.style.display = 'none';
        document.getElementById('project-name').value = '';
        document.getElementById('api-prefix').value = '';
    } else {
        alert("Please enter project name and API prefix");
    }
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('loggedInUser');
    window.location.href = 'login.html';
});


renderProjects();
