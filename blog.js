/* ============ ANRA — blog.js ============ */
const POSTS = [
  { cat:'Гидролаты',   title:'Чем гидролат отличается от тоника и термальной воды', lead:'Разбираем состав и три способа применять гидролат каждый день.', read:'4 мин', date:'12 июня 2026' },
  { cat:'Ароматерапия',title:'Хвойные масла Абхазии: как они работают', lead:'Криптомерия, лавр и кедр — польза дикорастущих хвойных для тела и ума.', read:'6 мин', date:'5 июня 2026' },
  { cat:'Уход',        title:'Уход за чувствительной кожей без агрессии', lead:'Почему натуральные формулы — мягкая замена салонной косметике.', read:'5 мин', date:'28 мая 2026' },
  { cat:'Бизнес',      title:'Натуральное сырьё для бренда: на что смотреть', lead:'Гид по выбору поставщика эфирных масел и гидролатов оптом.', read:'7 мин', date:'20 мая 2026' },
  { cat:'Уход',        title:'Ритуал ухода за лицом из 4 шагов', lead:'Очищение, тонизирование, сыворотка, увлажнение — с продуктами ANRA.', read:'5 мин', date:'14 мая 2026' },
  { cat:'Ароматерапия',title:'Как собрать домашний диффузор настроения', lead:'Сочетания эфирных масел для сна, концентрации и бодрости.', read:'4 мин', date:'7 мая 2026' },
  { cat:'Гидролаты',   title:'Гидролат криптомерии: гид по применению', lead:'От утреннего спрея до фиксации макияжа — все сценарии.', read:'3 мин', date:'1 мая 2026' },
  { cat:'О бренде',    title:'Один день на производстве ANRA в Абхазии', lead:'От сбора дикоросов на рассвете до розлива первичного концентрата.', read:'8 мин', date:'24 апреля 2026' },
];

let blogTag = 'Все';
function blogTags(){ return ['Все', ...Array.from(new Set(POSTS.map(p=>p.cat)))]; }

function renderBlogTags(){
  $('#blogTags').innerHTML = blogTags().map(t=>
    `<button data-tag="${t}" class="${t===blogTag?'active':''}">${t}</button>`).join('');
}
function renderBlogList(){
  const list = blogTag==='Все' ? POSTS : POSTS.filter(p=>p.cat===blogTag);
  $('#blogGrid').innerHTML = list.map((p,i)=>`
    <a class="post" href="#">
      ${slot('bp-'+i+'-'+p.cat, 'Обложка статьи')}
      <div class="pb">
        <div class="ptags"><span class="ptag">#${p.cat}</span></div>
        <h3>${p.title}</h3>
        <p class="lead">${p.lead}</p>
        <div class="meta">${p.date} · ${p.read} чтения</div>
      </div>
    </a>`).join('');
}

document.addEventListener('DOMContentLoaded', ()=>{
  renderBlogTags(); renderBlogList(); initShared();
  $('#blogTags').addEventListener('click', e=>{
    const b=e.target.closest('[data-tag]'); if(!b) return;
    blogTag=b.dataset.tag; renderBlogTags(); renderBlogList();
  });
});
