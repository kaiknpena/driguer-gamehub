const grid = document.getElementById('game-grid');
const empty = document.getElementById('empty-state');
const count = document.getElementById('game-count');
const dialog = document.getElementById('game-dialog');
const dialogContent = document.getElementById('dialog-content');
let games = [];
let activeFilter = 'all';

async function loadGames(){
  try{
    const response = await fetch('./games.json');
    if(!response.ok) throw new Error('Não foi possível carregar o catálogo.');
    games = await response.json();
    renderGames();
  }catch(error){
    grid.innerHTML = '<p class="dialog-copy">Não foi possível carregar os projetos. Verifique se o arquivo games.json foi publicado junto com o site.</p>';
  }
}
function renderGames(){
  const visible = games.filter(game => activeFilter === 'all' || game.status === activeFilter);
  grid.innerHTML = '';
  count.textContent = `${String(visible.length).padStart(2,'0')} ${visible.length === 1 ? 'PROJETO' : 'PROJETOS'}`;
  empty.hidden = visible.length !== 0;
  visible.forEach(game => {
    const card = document.createElement('article');
    card.className = 'game-card';
    const cover = document.createElement('div');
    cover.className = 'game-cover';
    cover.innerHTML = `<span class="cover-tag">${game.category || 'JOGO'}</span><span class="cover-monogram">${escapeHTML(game.monogram || 'DG')}</span>`;
    const info = document.createElement('div');
    info.className = 'game-info';
    const title = document.createElement('h3'); title.textContent = game.name;
    const desc = document.createElement('p'); desc.textContent = game.description;
    const bottom = document.createElement('div'); bottom.className = 'card-bottom';
    const status = document.createElement('span'); status.className = 'status'; status.textContent = game.status === 'available' ? '● DISPONÍVEL' : '● EM BREVE';
    const button = document.createElement('button'); button.className = 'details-button'; button.textContent = 'Detalhes →';
    button.addEventListener('click', () => openDetails(game));
    bottom.append(status, button); info.append(title, desc, bottom); card.append(cover, info); grid.append(card);
  });
}
function openDetails(game){
  dialogContent.innerHTML = '';
  const cover = document.createElement('div'); cover.className='dialog-cover'; cover.textContent=game.monogram || 'DG';
  const title = document.createElement('h2'); title.textContent=game.name;
  const meta = document.createElement('div'); meta.className='dialog-meta'; meta.textContent=`${game.version || 'Versão a definir'} · ${game.status === 'available' ? 'DISPONÍVEL' : 'EM BREVE'}`;
  const desc = document.createElement('p'); desc.className='dialog-copy'; desc.textContent=game.longDescription || game.description;
  const note = document.createElement('p'); note.className='dialog-copy'; note.textContent=game.installNote || 'As informações de instalação serão publicadas quando a distribuição estiver configurada.';
  dialogContent.append(cover,title,meta,desc,note);
  if(game.status === 'available' && game.productPage){
    const link=document.createElement('a'); link.className='button button-primary'; link.href=game.productPage; link.target='_blank'; link.rel='noopener'; link.textContent='Acessar página do projeto ↗'; dialogContent.append(link);
  }
  dialog.showModal();
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
document.querySelectorAll('.filter').forEach(button => button.addEventListener('click',()=>{
  document.querySelectorAll('.filter').forEach(item=>item.classList.remove('active'));
  button.classList.add('active'); activeFilter=button.dataset.filter; renderGames();
}));
document.getElementById('dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
document.getElementById('year').textContent=new Date().getFullYear();
loadGames();
