// Menu, cart and checkout for the Deluxe #2 ordering preview. No order is sent anywhere.
(function () {
  var R = 'With white rice or rice & beans.';
  var CATS = [
    ['plates', 'Signature plates', [
      ['griot', 'Griot Complet', 11, '+', 'Seasoned fried pork and plantain. ' + R],
      ['tcabrit', 'Tassot Cabrit Complet', 16, '+', 'Seasoned fried goat and plantains.'],
      ['tdinde', 'Tassot Dinde Complet', 13, '+', 'Fried turkey with plantain. ' + R],
      ['oxtail', 'Oxtail', 15, '+', ''],
      ['legumes', 'Legumes', 12, '+', 'Mashed vegetables with turkey and beef. ' + R],
      ['cabrit', 'Cabrit en Sauce', 13, '+', 'Stewed goat. ' + R],
      ['poulet', 'Poulet en Sauce', 9, '+', 'Smothered chicken. ' + R],
      ['dinde', 'Dinde en Sauce', 8, '+', 'Smothered turkey. ' + R],
      ['pfrit', 'Poulet Frit', 10, '+', 'Fried chicken. ' + R],
      ['epinard', 'Epinard', 11, '+', 'Spinach, beef and turkey. ' + R],
      ['lalo', 'Lalo', 15, '', ''],
      ['ragout', 'Ragoût', 10, '+', 'Beef foot.']
    ]],
    ['seafood', 'Seafood', [
      ['pfish', 'Poisson Frit', 45, '', 'Whole fried red snapper and plantain. ' + R],
      ['lambi', 'Lambi', 25, '+', 'Conch and plantain. ' + R]
    ]],
    ['lunch', 'Lunch specials', [
      ['ldinde', 'Dinde en Sauce (Lunch)', 4.99, '+', 'Smothered turkey.'],
      ['lgriot', 'Griot (Lunch)', 5.99, '+', 'Seasoned fried pork and plantain.'],
      ['lpoulet', 'Poulet en Sauce (Lunch)', 5.99, '+', 'Smothered chicken.'],
      ['lfrit', 'Poulet Frit (Lunch)', 5.99, '+', 'Fried chicken.'],
      ['ltassot', 'Tassot Dinde (Lunch)', 5.99, '+', 'Fried turkey with plantain.']
    ]],
    ['breakfast', 'Breakfast & weekend soups', [
      ['bouillon', 'Bouillon Cabrit', 10, '', 'Goat soup. Saturday mornings only.'],
      ['joumou', 'Soup Joumou', 10, '', 'Pumpkin and beef soup. Sunday mornings only.'],
      ['morue', 'Morue / Maïs', 9, '', 'Corn meal and cod fish.'],
      ['poisson', 'Poisson / Maïs', 9, '', 'Corn meal and king fish.'],
      ['foie', 'Foie / Maïs', 8, '', 'Corn meal and beef liver.'],
      ['ragmais', 'Ragoût / Maïs', 8, '', 'Corn meal and beef foot.'],
      ['oeuf', 'Oeuf Frit', 7, '', 'Fried eggs.'],
      ['pain', 'Pain & Egg', 3, '', '']
    ]],
    ['sides', 'Sides', [
      ['riz', 'Riz', 3, '', 'Rice.'], ['mais', 'Maïs Single', 3, '', ''],
      ['boullir', 'La Boullir', 3, '', ''], ['pate', 'Pâté', 2, '', '']
    ]],
    ['drinks', 'Drinks', [
      ['carrot', 'Carrot Juice', 3, '', ''], ['melon', 'Watermelon Juice', 3, '', ''],
      ['yuca', 'Yuca Juice', 3, '', ''], ['lemon', 'Lemonade', 3, '', ''],
      ['coco', 'Coconut Water', 2, '', ''], ['malta', 'Malta', 2, '', ''],
      ['tropi', 'Tropiking', 2, '', ''], ['choucoune', 'Soda Choucoune', 1.5, '', ''],
      ['jupina', 'Jupina', 1, '', ''], ['coke', 'Coke', 1.25, '', '']
    ]]
  ];
  var SPECIALS = [['griot', 'images/griot.jpg'], ['pfish', 'images/fish.jpg'], ['cabrit', 'images/stew.jpg']];

  var ITEMS = {};
  CATS.forEach(function (c) { c[2].forEach(function (i) { ITEMS[i[0]] = { id: i[0], n: i[1], price: i[2], plus: i[3], d: i[4] }; }); });

  var state = { screen: 'menu', cart: {}, mode: 'pickup', pay: 'store' };
  var app = document.getElementById('app');

  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function money(v) { return '$' + v.toFixed(2); }
  function qty(id) { return state.cart[id] || 0; }
  function totals() {
    var sub = 0, count = 0;
    Object.keys(state.cart).forEach(function (k) { sub += ITEMS[k].price * state.cart[k]; count += state.cart[k]; });
    var tax = Math.round(sub * 7) / 100;
    return { sub: sub, tax: tax, total: sub + tax, count: count };
  }
  var H2 = 'font: 700 22px Oswald, sans-serif; text-transform: uppercase; color: #0F3D18';
  var CARD = 'background: #FFFFFF; border: 1px solid #E3ECDD; border-radius: 22px; padding: 28px';
  function stepper(id) {
    return '<div style="display: flex; align-items: center; gap: 8px"><button type="button" class="step" aria-label="Remove one ' + esc(ITEMS[id].n) + '" data-sub="' + id + '">−</button>' +
      '<span style="min-width: 18px; text-align: center; font-weight: 700">' + qty(id) + '</span>' +
      '<button type="button" class="step" aria-label="Add one ' + esc(ITEMS[id].n) + '" data-add="' + id + '">+</button></div>';
  }

  function menuScreen(t) {
    var h = '<div style="max-width: 1200px; margin: 0 auto; padding: 56px 32px 120px">' +
      '<p style="margin: 0 0 10px; font-size: 14px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; color: #2F7D1F">Order for pickup · 996–998 SW 81st Ave</p>' +
      '<h1 style="margin: 0; font: 700 clamp(40px, 6vw, 64px)/1 Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">Menu &amp; Haitian specialties</h1>' +
      '<p style="margin: 16px 0 0; font-size: 18px; color: #4A5944">Plates come with white rice or rice &amp; beans. Ready for pickup, or get delivery through our partners.</p>' +
      '<h2 style="margin: 56px 0 20px; font: 700 32px Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">House specialties</h2>' +
      '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">';
    SPECIALS.forEach(function (s) {
      var it = ITEMS[s[0]], q = qty(it.id);
      h += '<div style="background: #FFFFFF; border: 1px solid #E3ECDD; border-radius: 22px; overflow: hidden; display: flex; flex-direction: column">' +
        '<img src="' + s[1] + '" alt="' + esc(it.n) + '" style="width: 100%; aspect-ratio: 4 / 3; object-fit: cover">' +
        '<div style="padding: 20px; display: flex; flex-direction: column; gap: 8px; flex: 1">' +
        '<div style="display: flex; justify-content: space-between; gap: 12px; align-items: baseline"><span style="font: 700 22px Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">' + esc(it.n) + '</span>' +
        '<span style="font-weight: 700; color: #2F7D1F">' + money(it.price) + it.plus + '</span></div>' +
        '<p style="margin: 0; font-size: 14px; line-height: 1.5; color: #5E6B58">' + esc(it.d) + '</p>' +
        '<button type="button" class="big" style="margin-top: auto; background: #0F3D18; color: #FFFFFF" data-add="' + it.id + '">' + (q ? 'Added · ' + q + ' in cart' : 'Add to order') + '</button></div></div>';
    });
    h += '</div><div style="margin-top: 64px; display: flex; flex-wrap: wrap; gap: 10px">';
    CATS.forEach(function (c) { h += '<a href="#cat-' + c[0] + '" style="padding: 10px 18px; border-radius: 999px; border: 1.5px solid #CFE3C6; background: #FFFFFF; color: #0F3D18; font-weight: 600; font-size: 14px">' + esc(c[1]) + '</a>'; });
    h += '</div>';
    CATS.forEach(function (c) {
      h += '<section id="cat-' + c[0] + '" style="margin-top: 48px; scroll-margin-top: 20px"><h2 style="margin: 0; padding-bottom: 12px; border-bottom: 3px solid #FFD23F; font: 700 30px Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">' + esc(c[1]) + '</h2>' +
        '<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 0 40px">';
      c[2].forEach(function (i) {
        var it = ITEMS[i[0]];
        h += '<div style="padding: 18px 0; border-bottom: 1px solid #E3ECDD; display: flex; gap: 16px; align-items: center"><div style="flex: 1; min-width: 0">' +
          '<div style="display: flex; gap: 12px; justify-content: space-between; align-items: baseline"><span style="font-size: 17px; font-weight: 600; color: #0F3D18">' + esc(it.n) + '</span>' +
          '<span style="font-weight: 700; color: #2F7D1F; white-space: nowrap">' + money(it.price) + it.plus + '</span></div>' +
          (it.d ? '<p style="margin: 4px 0 0; font-size: 14px; line-height: 1.45; color: #5E6B58">' + esc(it.d) + '</p>' : '') + '</div>' +
          (qty(it.id) ? stepper(it.id) : '<button type="button" class="add" data-add="' + it.id + '">+ Add</button>') + '</div>';
      });
      h += '</div></section>';
    });
    if (t.count) {
      h += '<div style="position: sticky; bottom: 20px; margin-top: 40px; background: #0F3D18; color: #FFFFFF; border-radius: 20px; padding: 14px 14px 14px 26px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; box-shadow: 0 14px 34px rgba(15,61,24,0.35)">' +
        '<span style="font-size: 17px"><strong>' + t.count + ' items</strong> · ' + money(t.sub) + '</span><button type="button" class="big" data-go="checkout">Review order &amp; check out</button></div>';
    }
    return h + '</div>';
  }

  function opt(on, key, val, title, sub) {
    return '<button type="button" class="' + (on ? 'opt on' : 'opt') + '" aria-pressed="' + on + '" data-' + key + '="' + val + '"><strong style="color: #0F3D18">' + title + '</strong><span style="font-size: 14px; color: #5E6B58">' + sub + '</span></button>';
  }

  function checkoutScreen(t) {
    var pick = state.mode === 'pickup';
    var h = '<div style="max-width: 1200px; margin: 0 auto; padding: 48px 32px 96px">' +
      '<button type="button" data-go="menu" style="font: 600 15px Inter, sans-serif; background: none; border: 0; color: #2F7D1F; cursor: pointer; padding: 8px 0; min-height: 44px">← Back to menu</button>' +
      '<h1 style="margin: 8px 0 32px; font: 700 clamp(40px, 6vw, 56px)/1 Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">Checkout</h1>' +
      '<div style="display: flex; flex-wrap: wrap; gap: 32px; align-items: flex-start"><div style="flex: 999 1 520px; min-width: 0; display: flex; flex-direction: column; gap: 20px">' +
      '<div style="' + CARD + '"><h2 style="margin: 0 0 16px; ' + H2 + '">1. How would you like your food?</h2><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px">' +
      opt(pick, 'mode', 'pickup', 'Pickup at the restaurant', '996–998 SW 81st Ave, North Lauderdale') +
      opt(!pick, 'mode', 'delivery', 'Delivery', 'Through DoorDash, Uber Eats or Grubhub') + '</div></div>';
    if (pick) {
      h += '<div style="' + CARD + '"><h2 style="margin: 0 0 16px; ' + H2 + '">2. Contact &amp; pickup time</h2><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 16px">' +
        '<label>Name<input class="fld" type="text" autocomplete="name" placeholder="Your name"></label>' +
        '<label>Phone<input class="fld" type="tel" autocomplete="tel" placeholder="(954) 555-0123"></label>' +
        '<label>Pickup time<select class="fld"><option>As soon as possible</option><option>In 30 minutes</option><option>In 1 hour</option></select></label>' +
        '<label>Notes for the kitchen<input class="fld" type="text" placeholder="Extra pikliz, no onions…"></label></div></div>' +
        '<div style="' + CARD + '"><h2 style="margin: 0 0 16px; ' + H2 + '">3. Payment</h2><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 12px">' +
        opt(state.pay === 'store', 'pay', 'store', 'Pay at pickup', 'Cash or card at the counter') +
        opt(state.pay === 'card', 'pay', 'card', 'Pay online now', 'Card on a secure payment page') + '</div></div>';
    } else {
      h += '<div style="' + CARD + '"><h2 style="margin: 0 0 8px; ' + H2 + '">2. Choose a delivery partner</h2><p style="margin: 0 0 18px; color: #5E6B58">Delivery is handled by our partners. Pick one to finish your order there.</p><div style="display: flex; flex-wrap: wrap; gap: 12px">' +
        ['DoorDash|https://www.doordash.com', 'Uber Eats|https://www.ubereats.com', 'Grubhub|http://www.deluxe2restaurantandgrill.com/'].map(function (p) {
          var x = p.split('|'); return '<a href="' + x[1] + '" style="padding: 14px 22px; border-radius: 999px; border: 1.5px solid #0F3D18; color: #0F3D18; font-weight: 700">' + x[0] + '</a>';
        }).join('') + '</div></div>';
    }
    h += '</div><aside style="flex: 1 1 340px; min-width: 0; ' + CARD + '"><h2 style="margin: 0 0 8px; ' + H2 + '">Your order</h2>';
    if (!t.count) h += '<p style="margin: 12px 0; color: #5E6B58">Your cart is empty. Head back to the menu to add something.</p>';
    Object.keys(state.cart).forEach(function (k) {
      var it = ITEMS[k];
      h += '<div style="padding: 14px 0; border-bottom: 1px solid #E3ECDD; display: flex; gap: 12px; align-items: center"><span style="flex: 1; font-weight: 600; color: #0F3D18">' + esc(it.n) + '</span>' +
        stepper(k) + '<span style="min-width: 64px; text-align: right; font-weight: 600">' + money(it.price * state.cart[k]) + '</span></div>';
    });
    h += '<div style="margin-top: 16px; display: flex; flex-direction: column; gap: 8px; font-size: 15px; color: #4A5944">' +
      '<div style="display: flex; justify-content: space-between"><span>Subtotal</span><span>' + money(t.sub) + '</span></div>' +
      '<div style="display: flex; justify-content: space-between"><span>Estimated tax (7%)</span><span>' + money(t.tax) + '</span></div>' +
      '<div style="display: flex; justify-content: space-between; padding-top: 10px; border-top: 1px solid #E3ECDD; font-size: 20px; font-weight: 700; color: #0F3D18"><span>Total</span><span>' + money(t.total) + '</span></div></div>' +
      '<p style="margin: 14px 0 0; font-size: 13px; color: #6B7766">Prices marked + may change with your rice choice or plate size.</p>';
    if (pick && t.count) h += '<button type="button" class="big" style="width: 100%; margin-top: 20px" data-go="done">Place pickup order · ' + money(t.total) + '</button>';
    return h + '</aside></div></div>';
  }

  function doneScreen(t) {
    return '<div style="max-width: 640px; margin: 0 auto; padding: 96px 32px; text-align: center">' +
      '<div style="width: 84px; height: 84px; margin: 0 auto; border-radius: 50%; background: #FFD23F; display: flex; align-items: center; justify-content: center"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#0F3D18" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></div>' +
      '<h1 style="margin: 28px 0 0; font: 700 52px/1 Oswald, sans-serif; text-transform: uppercase; color: #0F3D18">Order received</h1>' +
      '<p style="margin: 18px 0 0; font-size: 18px; line-height: 1.6; color: #4A5944">Thanks! The kitchen has your order (' + t.count + ' items, ' + money(t.total) + '). We\'ll call when it\'s ready for pickup at 996–998 SW 81st Ave.</p>' +
      '<p style="margin: 10px 0 0; font-size: 16px; color: #2F7D1F; font-weight: 600">' + (state.pay === 'card' ? 'Paid online. Just give your name at the counter.' : 'Pay at the counter when you pick up.') + '</p>' +
      '<p style="margin: 24px 0 0; padding: 12px 16px; border-radius: 12px; background: #FFF6CC; font-size: 14px; color: #3A3205">This is a website preview. No order was sent to the restaurant. Call (954) 720-2865 to order.</p>' +
      '<button type="button" class="big" style="margin-top: 32px" data-go="reset">Start a new order</button></div>';
  }

  function render(scrollTop) {
    var t = totals();
    document.getElementById('cart-count').textContent = t.count;
    app.innerHTML = state.screen === 'checkout' ? checkoutScreen(t) : state.screen === 'done' ? doneScreen(t) : menuScreen(t);
    if (scrollTop) window.scrollTo(0, 0);
  }
  function setQty(id, q) { if (q > 0) state.cart[id] = q; else delete state.cart[id]; render(false); }

  app.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var d = b.dataset;
    if (d.add) setQty(d.add, qty(d.add) + 1);
    else if (d.sub) setQty(d.sub, qty(d.sub) - 1);
    else if (d.mode) { state.mode = d.mode; render(false); }
    else if (d.pay) { state.pay = d.pay; render(false); }
    else if (d.go === 'reset') { state = { screen: 'menu', cart: {}, mode: 'pickup', pay: 'store' }; render(true); }
    else if (d.go) { state.screen = d.go; render(true); }
  });
  render(false);
})();
