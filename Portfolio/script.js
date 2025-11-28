
document.getElementById('year').textContent = new Date().getFullYear();


document.getElementById('copyEmailBtn').addEventListener('click', function(){
  navigator.clipboard?.writeText('bandlapravalika4@gmail.com').then(()=>{
    this.textContent = 'Copied ✓';
    setTimeout(()=> this.textContent = 'Copy Email', 1800);
  }).catch(()=> alert('Copy failed — please copy manually: bandlapravalika4@gmail.com'));
});

function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  const notice = document.getElementById('contactNotice');

  if(!name || !email || !message){ notice.textContent = 'Please fill all fields.'; return; }
  const subject = encodeURIComponent('Portfolio contact from ' + name);
  const body = encodeURIComponent(message + '\n\nContact email: ' + email);
  window.location.href = `mailto:bandlapravalika4@gmail.com?subject=${subject}&body=${body}`;
  notice.textContent = 'Opening mail client...';
}

// Modal project details
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalTech = document.getElementById('modalTech');
const modalBody = document.getElementById('modalBody');
const modalRepo = document.getElementById('modalRepo');
const modalLive = document.getElementById('modalLive');
const modalClose = document.getElementById('modalClose');

const projects = {
  house: {
    title: 'House Price Prediction using Machine Learning',
    tech: 'Python • Pandas • Scikit-Learn • Feature Engineering • RMSE, R²',
    body: `<ul style="color:var(--muted);line-height:1.6">
            <li>Built regression models (Linear Regression, Random Forest) to estimate house prices.</li>
            <li>Performed extensive preprocessing, missing value handling, and feature engineering (area, bhk, year_built, location).</li>
            <li>Evaluated models with R², MAE and RMSE; selected the best-performing model for deployment.</li>
          </ul>`,
    repo: '#',
    live: '#'
  },
  ecom: {
    title: 'E-Commerce Web Application',
    tech: 'HTML • CSS • JavaScript • Node.js • MySQL',
    body: `<ul style="color:var(--muted);line-height:1.6">
            <li>Full-stack e-commerce application with vendor & customer roles.</li>
            <li>Implemented product catalog, cart (sessionStorage), place/cancel orders, vendor product manage (add/view/delete).</li>
            <li>Built REST APIs for frontend-backend communication and dynamic track orders feature.</li>
          </ul>`,
    repo: '#',
    live: '#'
  },
  planner: {
    title: 'Day Planner Website',
    tech: 'HTML • CSS • JavaScript (localStorage/sessionStorage)',
    body: `<ul style="color:var(--muted);line-height:1.6">
            <li>Interactive day planner allowing users to add, edit and persist tasks.</li>
            <li>Responsive UI with task filtering and time-scheduling components.</li>
            <li>Demonstrates DOM manipulation, storage and event-driven architecture.</li>
          </ul>`,
    repo: '#',
    live: '#'
  }
};

document.querySelectorAll('[data-proj]').forEach(btn=>{
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-proj');
    const p = projects[key];
    modalTitle.textContent = p.title;
    modalTech.textContent = p.tech;
    modalBody.innerHTML = p.body;
    modalRepo.href = p.repo;
    modalLive.href = p.live;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
  });
});
modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e)=>{ if(e.target === modal) closeModal(); });
function closeModal(){ modal.classList.remove('open'); modal.setAttribute('aria-hidden','true'); }


document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = this.getAttribute('href');
    if(target.length>1){
      e.preventDefault();
      document.querySelector(target).scrollIntoView({behavior:'smooth',block:'start'});
    }
  });
});
