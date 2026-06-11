async function fetchProjects(){
  try{
    const res = await fetch('/api/projects');
    const projects = await res.json();
    renderProjects(projects);
  }catch(err){
    console.error('Failed to load projects', err);
    document.getElementById('projects-grid').innerText = 'Failed to load projects.';
  }
}

function renderProjects(projects){
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = '';
  if(!projects || projects.length===0){
    grid.innerHTML = '<p>No projects yet. Use /api/seed to add examples.</p>';
    return;
  }
  projects.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'card';
    el.innerHTML = `<h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description)}</p><div class="tags">${(p.tags||[]).map(t=>`<span class="tag">${escapeHtml(t)}</span>`).join('')}</div>`;
    grid.appendChild(el);
  })
}

function escapeHtml(s){
  if(!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

document.addEventListener('DOMContentLoaded', fetchProjects);
