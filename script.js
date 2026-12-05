'use strict'

const cards = document.querySelectorAll('.products .card');

const price = 120;

let cart = JSON.parse(localStorage.getItem('cart')) || {};


cards.forEach(card => {
    cart[card.id] ??= {
        count: 0,
        color: false
    }

    card.querySelector('.count').textContent = cart[card.id].count;
    if (cart[card.id].color) {
        card.querySelector('.cart-btn').classList.add('active')
    };
})

document.addEventListener('click', (e) => {
    const card = e.target.closest('.card');

    if (!card) return;

    const id = card.id;
    const product = cart[id];

    if (e.target.closest('.plus')) {
        product.count++;
    } else if (e.target.closest('.minus') && product.count > 0) {
        product.count--;
    }

    if (e.target.closest('.cart-btn')) {
        e.target.classList.toggle('active');

        if (e.target.classList.contains('active')) {
            product.color = true;
        } else {
            product.color = false;
        }
    }

    if (e.target.closest('.cart-delete')) {
        product.count = 0;
        product.color = false;

        card.querySelector('.cart-btn').classList.remove('active')
    }

    card.querySelector('.count').textContent = product.count;

    localStorage.setItem('cart', JSON.stringify(cart))

});

const product = [
    {
        name: 'Doucal',
        price: 120,
        img: '1.webp'
    },

    {
        name: 'Puma',
        price: 45,
        img: '2.webp'
    },

    {
        name: 'Dickies',
        price: 25,
        img: '3.webp'
    },

    {
        name: 'Tommy RWB',
        price: 62,
        img: '4.webp'
    },

    {
        name: 'Tommy NY',
        price: 93,
        img: '5.webp'
    },

    {
        name: 'Tommy Flag',
        price: 12,
        img: '6.webp'
    },

    {
        name: 'Tommy TH',
        price: 37,
        img: '7.webp'
    },

    {
        name: 'Tommy TH RWB',
        price: 8,
        img: '8.webp'
    },

    {
        name: 'Tommy MEDIA',
        price: 49,
        img: '9.webp'
    },

    {
        name: 'Guess MANNY BEANIE',
        price: 21,
        img: '10.webp'
    },

    {
        name: 'Guess SS SEASONAL',
        price: 109,
        img: '11.webp'
    },

    {
        name: 'TOM TAILOR relaxed',
        price: 84,
        img: '12.webp'
    },

    {
        name: 'Levis LOW',
        price: 25,
        img: '13.webp'
    },

    {
        name: 'Levis MEN CLUB',
        price: 7,
        img: '14.webp'
    },

    {
        name: 'Bisgaard',
        price: 36,
        img: '15.webp'
    },

    {
        name: 'Maxi CREWNECK',
        price: 126,
        img: '16.webp'
    },

    {
        name: 'Oakley Sutro Lite',
        price: 50,
        img: '17.webp'
    },

    {
        name: 'Guess MANNY BEANIE',
        price: 62,
        img: '18.webp'
    },

    {
        name: 'Pylones',
        price: 19,
        img: '19.webp'
    },

    {
        name: 'ONLY ONSFARIS',
        price: 98,
        img: '20.webp'
    },

    {
        name: 'Barbour',
        price: 35,
        img: '21.webp'
    },

    {
        name: 'Barbour',
        price: 46,
        img: '22.webp'
    },

    {
        name: 'Barbour',
        price: 80,
        img: '23.webp'
    },

    {
        name: 'Barbour Renford',
        price: 27,
        img: '24.webp'
    },

    {
        name: 'Viking Balaclava',
        price: 53,
        img: '25.webp'
    },

    {
        name: 'Samsonite LITE-BO',
        price: 288,
        img: '26.webp'
    },

    {
        name: 'DeeZee Flip-Flop',
        price: 74.5,
        img: '27.webp'
    },

    {
        name: 'LIU JO',
        price: 369,
        img: '28.webp'
    },

    {
        name: 'Pieces PCEMILA',
        price: 48.95,
        img: '29.webp'
    },

    {
        name: 'Puma TR',
        price: 69,
        img: '30.webp'
    },

    {
        name: 'Mammut Tas',
        price: 84,
        img: '31.webp'
    },

    {
        name: 'Tommy Jeans',
        price: 173,
        img: '32.webp'
    },

    {
        name: 'Dickies Duck',
        price: 124,
        img: '33.webp'
    },

    {
        name: 'Gese',
        price: 450,
        img: '34.webp'
    },

    {
        name: 'Samsonite PRODIVER',
        price: 404,
        img: '35.webp'
    },

    {
        name: 'LifeStraw Go Series',
        price: 159,
        img: '36.webp'
    },

    {
        name: 'Roxy FALL',
        price: 100,
        img: '37.webp'
    },

    {
        name: 'Etum FEELING',
        price: 62,
        img: '38.webp'
    },

    {
        name: 'GUESS NOELLE',
        price: 120,
        img: '39.webp'
    },

    {
        name: 'Tommy Jeans',
        price: 56,
        img: '40.webp'
    },

    {
        name: 'FABIO RUSCONI',
        price: 80,
        img: '41.webp'
    },

    {
        name: 'Samsonite IMAGE',
        price: 200,
        img: '42.webp'
    },

    {
        name: 'Vero Moda VMRAE',
        price: 101,
        img: '43.webp'
    },

    {
        name: 'Barbour Trin Lovat',
        price: 152,
        img: '44.webp'
    },

    {
        name: 'HUMMEL hnLEGACY',
        price: 130,
        img: '45.webp'
    },

    {
        name: 'Tommy Hilfiger TH',
        price: 129,
        img: '46.webp'
    },

    {
        name: 'Oakley TARGET LINE',
        price: 159,
        img: '47.webp'
    },

    {
        name: 'Guess',
        price: 239,
        img: '48.webp'
    },

    {
        name: 'BOSS Saturn Tenn sd',
        price: 149,
        img: '49.webp'
    },

    {
        name: 'Ca&BONDS Triangle',
        price: 234,
        img: '50.webp'
    },

    {
        name: 'My Best Bag',
        price: 74,
        img: '51.webp'
    },

    {
        name: 'თმის აქსესუარი',
        price: 29,
        img: '52.webp'
    },

    {
        name: 'MESSYWEEKEND RATE',
        price: 132.5,
        img: '53.webp'
    },

    {
        name: 'DOLOMITE DOL Shoe',
        price: 123,
        img: '54.webp'
    }
];

const form = document.querySelector('form')
const btn = document.querySelector('#input-submit');
const input = document.querySelector('#input-search');
const p = document.querySelector('#input-text');
const del = document.querySelector('#input-delete');

form.addEventListener('submit', (e) => e.preventDefault());

input.addEventListener('input', () => {
    const query = input.value.trim().toLowerCase();

    if (!query) {
        p.innerHTML = '';
        return;
    }

    const found = product.filter(item => item.name.toLowerCase().includes(query));

    p.innerHTML = found.length
        ? found.map(item => `
            <div class="search-card">
                <img src="${item.img}" alt="${item.name}">
                <div>
                    <div class="search-card-title">${item.name}</div>
                    <div class="search-card-price">${item.price} ₾</div>
                </div>
            </div>
        `).join('')
        : '<div class="search-card">ასეთი პროდუქტი ვერ მოიძებნა</div>';
});
document.addEventListener('click', (e) => {
    if (!form.contains(e.target)) {
        p.innerHTML = '';
    }
})

del.addEventListener('click', () => {
    input.value = '';
    p.innerHTML = '';
    input.focus()
})

const svg = document.querySelector('.burger-btn');
const mobile = document.querySelector('#mobile-menu');

svg.addEventListener('click', () => {
    mobile.classList.toggle('active')
});