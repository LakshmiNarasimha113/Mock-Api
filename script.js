
const mockProjects = [
    { id: 1, name: "Project One", description: "This is the first mock API project." },
    { id: 2, name: "Project Two", description: "Another API project for testing." },
    { id: 3, name: "Project Three", description: "Simulate APIs without backend." },
];


const projectsContainer = document.getElementById('projects');

mockProjects.forEach(project => {
    const div = document.createElement('div');
    div.classList.add('project-card');
    div.innerHTML = `
        <h3>${project.name}</h3>
        <p>${project.description}</p>
    `;
    projectsContainer.appendChild(div);
});

document.getElementById('getStartedBtn').addEventListener('click', () => {
    document.getElementById('dashboard').scrollIntoView({ behavior: 'smooth' });
});
