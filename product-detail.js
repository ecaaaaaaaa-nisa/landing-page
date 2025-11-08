// product-detail.js
// Pastikan file ini di-include dengan defer di HTML

// daftar 6 produk (sama dengan yang ada di Landing Page.html)
const PRODUCTS = [
  {
    id: 'rawon',
    title: 'Bumbu Rawon',
    weight: '25gr',
    price: 'Rp17.000',
    img: 'https://www.attin.co.id/image-product/img505-1715659719.jpg',
    desc: 'Bumbu instan siap pakai untuk membuat rawon dengan cita rasa gurih dan aroma khas rempah Nusantara. Praktis digunakan dan cocok untuk berbagai masakan rumahan. Petunjuk penyimpanan: Simpan di tempat sejuk dan kering.'
  },
  {
    id: 'lada-hitam-bubuk',
    title: 'Lada Hitam Bubuk',
    weight: '100g',
    price: 'Rp25.000',
    img: 'https://i.pinimg.com/1200x/98/30/75/983075e0e1c225138d343f89aee96981.jpg',
    desc: 'Lada hitam bubuk pilihan, aromatik dan pedas, cocok untuk menambah cita rasa masakan.'
  },
  {
    id: 'keripik-bayam',
    title: 'Keripik Bayam',
    weight: '63gr',
    price: 'Rp18.000',
    img: 'https://mir-s3-cdn-cf.behance.net/projects/404/57dbca206266695.Y3JvcCwyNTY3LDIwMDgsNDMyLDA.jpg',
    desc: 'Keripik bayam renyah dan gurih cocok sebagai cemilan sehat.'
  },
  {
    id: 'ikan-sisamo',
    title: 'Ikan Sisamo',
    weight: '1kg',
    price: 'Rp58.000',
    img: 'https://i.pinimg.com/736x/26/47/1d/26471d88f7159a4b4864f55f46d5173e.jpg',
    desc: 'Ikan sisamo segar, siap diolah menjadi hidangan lezat.'
  },
  {
    id: 'kiwi-segar',
    title: 'Kiwi Segar',
    weight: '500g',
    price: 'Rp32.000',
    img: 'https://i.pinimg.com/1200x/d6/6b/25/d66b257fa3fb12c27b3b0e5f9ebf3885.jpg',
    desc: 'Kiwi manis dan segar, kaya vitamin C.'
  },
  {
    id: 'brokoli-segar',
    title: 'Brokoli Segar',
    weight: '500g',
    price: 'Rp20.000',
    img: 'https://media.istockphoto.com/id/1136511646/id/foto/brokoli-yang-dibungkus-dengan-foil-plastik-terisolasi-pada-latar-belakang-putih.jpg?s=170667a&w=0&k=20&c=L3-GRMGxcTn0jXrFwILra3KGqIYtk_GDmnb7ZI8H7pA=',
    desc: 'Brokoli hijau segar, baik untuk kesehatan dan memasak sayur.'
  }
];

// util: ambil query param product
function getQueryParam(name) {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get(name);
}

// util: shuffle
function shuffle(arr){
  for(let i = arr.length -1; i>0; i--){
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// render detail berdasarkan id/title dari query param. jika tidak ada -> default rawon
function renderDetail(){
  const q = getQueryParam('product') || 'rawon';
  // cari produk dengan id atau title (case-insensitive)
  const prod = PRODUCTS.find(p => p.id.toLowerCase() === q.toLowerCase() || p.title.toLowerCase().includes(q.toLowerCase())) || PRODUCTS[0];

  document.getElementById('detailImg').src = prod.img;
  document.getElementById('detailImg').alt = prod.title;
  document.getElementById('detailTitle').textContent = prod.title;
  document.getElementById('detailWeight').textContent = prod.weight;
  document.getElementById('detailPrice').textContent = prod.price;
  document.getElementById('detailDesc').textContent = prod.desc;

  // tombol BUY: panggil popup login (sesuai sistem awal)
  const buyBtn = document.getElementById('detailBuy');
  buyBtn.addEventListener('click', () => {
    const ev = new CustomEvent('openPopup', { detail: { source: prod.id } });
    window.dispatchEvent(ev);
  });


  renderRecommendations(prod.id);
}

// render 3 rekomendasi acak dari 6 produk, kecuali produk saat ini
function renderRecommendations(currentId){
  const pool = PRODUCTS.filter(p => p.id !== currentId);
  const three = shuffle(pool.slice()).slice(0,3);

  const grid = document.getElementById('recommendGrid');
  grid.innerHTML = '';

  three.forEach(p => {
    const card = document.createElement('div');
    card.className = 'rec-card';
    card.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <h4>${p.title}</h4>
      <div class="rec-weight">${p.weight}</div>
      <div class="rec-price">${p.price}</div>
      <button class="add-btn" data-id="${p.id}">Add to Cart</button>
    `;
    grid.appendChild(card);

    // klik pada gambar/judul -> buka detail produk (kirim query param)
    card.querySelector('img').addEventListener('click', () => {
      window.location.href = `product-detail.html?product=${encodeURIComponent(p.id)}`;
    });
    card.querySelector('h4').addEventListener('click', () => {
      window.location.href = `product-detail.html?product=${encodeURIComponent(p.id)}`;
    });

    // add to cart (demo)
    card.querySelector('.add-btn').addEventListener('click', () => {
      alert(`${p.title} ditambahkan ke cart (demo).`);
    });
  });
}

document.addEventListener('DOMContentLoaded', renderDetail);
