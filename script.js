/* Stripe + Ratings (localStorage) */
const STRIPE_PUBLISHABLE_KEY = 'pk_live_51RuSnHQXop5tU0stV8Qm2dyRN6d5ex2cIF0fCMZCsnLh6jGfj4sPBc19OfTVQEOD4jaNYrdGEE07h4VJIbg7vpm500jzUldEOG'; // <-- replace with your live/test key
const PRICE_IDS = {
  price_mercedes: 'price_XXX_mercedes',
  price_universal: 'price_XXX_universal',
  price_starlights: 'price_XXX_starlights',
  price_bmw_f30: 'price_XXX_bmw_f30',
  price_bmw_f20: 'price_XXX_bmw_f20',
  price_audi_a3: 'price_XXX_audi_a3',
  price_velar: 'price_XXX_velar',
  price_vogue: 'price_XXX_vogue',
};

document.addEventListener('click', async (e) => {
  const btn = e.target.closest('.btn-buy');
  if (!btn) return;
  const priceKey = btn.getAttribute('data-price');
  const priceId = PRICE_IDS[priceKey];
  if (!priceId) { alert('Stripe price not configured.'); return; }
  const stripe = Stripe(STRIPE_PUBLISHABLE_KEY);
  stripe.redirectToCheckout({
    lineItems: [{ price: priceId, quantity: 1 }],
    mode: 'payment',
    successUrl: window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '') + '/success.html',
    cancelUrl: window.location.origin + window.location.pathname.replace(/\/[^/]*$/, '') + '/cancel.html',
  });
});

const Ratings = {
  state: { stars: 0 },
  init(){
    const container = document.querySelector('.stars-input');
    if(!container) return;
    container.querySelectorAll('button').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        this.state.stars = parseInt(btn.dataset.stars, 10);
        container.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
        btn.classList.add('active');
      });
    });
    this.render();
  },
  submit(){
    const text = (document.getElementById('ratingComment')||{}).value || '';
    if(!this.state.stars || !text.trim()) { alert('Please select a star rating and add a comment.'); return; }
    const entry = {
      stars: this.state.stars,
      text: text.trim(),
      ts: Date.now()
    };
    const list = JSON.parse(localStorage.getItem('glowRatings') || '[]');
    list.unshift(entry);
    localStorage.setItem('glowRatings', JSON.stringify(list));
    (document.getElementById('ratingComment')||{}).value='';
    this.state.stars = 0;
    document.querySelectorAll('.stars-input button').forEach(b=>b.classList.remove('active'));
    this.render();
  },
  render(){
    const wrap = document.getElementById('ratingsList');
    if(!wrap) return;
    const list = JSON.parse(localStorage.getItem('glowRatings') || '[]');
    wrap.innerHTML = list.map(item => {
      const date = new Date(item.ts).toLocaleString();
      const stars = '★'.repeat(item.stars);
      return `<div class="rating-item"><div class="stars">${stars}</div><div class="text">${item.text}</div><div class="date" style="opacity:.6;font-size:12px;margin-top:6px">${date}</div></div>`;
    }).join('') || '<p class="section-sub">No reviews yet — be the first!</p>';
  }
};
