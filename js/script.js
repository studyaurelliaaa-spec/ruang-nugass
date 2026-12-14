/* =========================================
   RUANG NUGAS
   NAVIGATION & CAFE SYSTEM
========================================= */


/* ELEMENT */

const navMenu = document.getElementById("navMenu");
const menuToggle = document.getElementById("menuToggle");

const cafeContainer = document.getElementById("cafeContainer");
const homeCafeContainer = document.getElementById("homeCafeContainer");

const cafeCount = document.getElementById("cafeCount");
const emptyMessage = document.getElementById("emptyMessage");

const searchInput = document.getElementById("searchInput");
const searchForm = document.getElementById("searchForm");

const cafeSearchInput = document.getElementById("cafeSearchInput");
const cafeSearchForm = document.getElementById("cafeSearchForm");

const favoriteFilter = document.getElementById("favoriteFilter");


/* DATA FAVORIT */

let hanyaFavorit = false;
let keywordAktif = "";

let daftarFavorit = [];

try {
    daftarFavorit = JSON.parse(
        localStorage.getItem("ruangNugasFavorit") || "[]"
    );

    if (!Array.isArray(daftarFavorit)) {
        daftarFavorit = [];
    }

} catch (error) {
    daftarFavorit = [];
}


/* NAVIGASI */

const daftarHalaman = [
    "beranda",
    "kategori",
    "daftar-cafe",
    "tentang"
];


function pindahHalaman(namaHalaman, updateURL = true) {

    if (!daftarHalaman.includes(namaHalaman)) {
        namaHalaman = "beranda";
    }

    document.querySelectorAll(".screen").forEach(halaman => {
        halaman.classList.remove("active");
    });

    const halamanTujuan = document.getElementById(namaHalaman);

    if (halamanTujuan) {
        halamanTujuan.classList.add("active");
    }

    document.querySelectorAll(".nav-menu a").forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.page === namaHalaman
        );

    });

    navMenu.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

    if (updateURL) {

        history.pushState(
            { halaman: namaHalaman },
            "",
            `#${namaHalaman}`
        );

    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* KLIK NAVIGASI */

document.addEventListener("click", function(event) {

    const link = event.target.closest("[data-page]");

    if (!link) return;

    event.preventDefault();

    pindahHalaman(link.dataset.page);

});


/* BACK / FORWARD */

window.addEventListener("popstate", function() {

    const halaman = window.location.hash.replace("#", "");

    pindahHalaman(
        daftarHalaman.includes(halaman)
            ? halaman
            : "beranda",
        false
    );

});


/* SIMPAN FAVORIT */

function simpanFavorit() {

    localStorage.setItem(
        "ruangNugasFavorit",
        JSON.stringify(daftarFavorit)
    );

}


/* MEMBUAT KARTU CAFE */

function buatKartuCafe(cafe, tampilFavorit = true) {

    const favoritAktif = daftarFavorit.includes(cafe.id);

    return `

        <article class="cafe-card">

            <div class="cafe-image-wrap">

                <img
                    src="${cafe.gambar}"
                    alt="${cafe.nama}"
                    class="cafe-image"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >

                <span class="cafe-tag">
                    ${cafe.kategori}
                </span>

                ${tampilFavorit ? `
                    <button
                        class="favorite-button ${favoritAktif ? "active" : ""}"
                        data-id="${cafe.id}"
                        aria-label="Tambahkan ${cafe.nama} ke favorit"
                        aria-pressed="${favoritAktif}"
                    >
                        ${favoritAktif ? "♥" : "♡"}
                    </button>
                ` : ""}

            </div>


            <div class="cafe-info">

                <h3>${cafe.nama}</h3>

                <div class="cafe-location">
                    <span>⌖</span>
                    <span>${cafe.lokasi}</span>
                </div>

                <div class="cafe-price">
                    ${cafe.harga}
                </div>

                <div class="cafe-card-footer">

                    <span>Informasi cafe</span>

                    <a
                        href="detail-cafe.html?id=${cafe.id}"
                        class="detail-button"
                    >
                        Lihat Detail ↗
                    </a>

                </div>

            </div>

        </article>

    `;

}


/* TAMPILKAN CAFE */

function tampilkanCafe(keyword = keywordAktif) {

    keywordAktif = keyword;

    const kataKunci = keyword.toLowerCase().trim();

    const hasil = daftarCafe.filter(cafe => {

        const cocokPencarian =
            cafe.nama.toLowerCase().includes(kataKunci) ||
            cafe.lokasi.toLowerCase().includes(kataKunci) ||
            cafe.alamat.toLowerCase().includes(kataKunci);

        const cocokFavorit =
            !hanyaFavorit || daftarFavorit.includes(cafe.id);

        return cocokPencarian && cocokFavorit;

    });


    cafeContainer.innerHTML = hasil
        .map(cafe => buatKartuCafe(cafe))
        .join("");


    cafeCount.textContent = `${hasil.length} tempat tersedia`;

    emptyMessage.hidden = hasil.length !== 0;

}


/* TAMPILKAN CAFE DI BERANDA */

function tampilkanCafeBeranda() {

    const rekomendasi = daftarCafe.slice(0, 3);

    homeCafeContainer.innerHTML = rekomendasi
        .map(cafe => buatKartuCafe(cafe, false))
        .join("");

}


/* RESET FILTER FAVORIT */

function resetFilterFavorit() {

    hanyaFavorit = false;

    favoriteFilter.classList.remove("active");

    favoriteFilter.innerHTML = "♡ Cafe Favorit Saya";

}


/* PENCARIAN BERANDA */

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const keyword = searchInput.value.trim();

    cafeSearchInput.value = keyword;

    resetFilterFavorit();

    tampilkanCafe(keyword);

    pindahHalaman("daftar-cafe");

});


/* PENCARIAN DAFTAR CAFE */

cafeSearchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    resetFilterFavorit();

    tampilkanCafe(cafeSearchInput.value);

});


cafeSearchInput.addEventListener("input", function() {

    resetFilterFavorit();

    tampilkanCafe(this.value);

});


/* KLIK FAVORIT */

cafeContainer.addEventListener("click", function(event) {

    const tombol = event.target.closest(".favorite-button");

    if (!tombol) return;

    const idCafe = Number(tombol.dataset.id);

    if (daftarFavorit.includes(idCafe)) {

        daftarFavorit = daftarFavorit.filter(
            id => id !== idCafe
        );

    } else {

        daftarFavorit.push(idCafe);

    }

    simpanFavorit();

    tampilkanCafe(keywordAktif);

});


/* FILTER FAVORIT */

favoriteFilter.addEventListener("click", function() {

    hanyaFavorit = !hanyaFavorit;

    favoriteFilter.classList.toggle(
        "active",
        hanyaFavorit
    );

    favoriteFilter.innerHTML = hanyaFavorit
        ? "♥ Menampilkan Favorit"
        : "♡ Cafe Favorit Saya";

    tampilkanCafe(keywordAktif);

});


/* MENU MOBILE */

menuToggle.addEventListener("click", function() {

    const terbuka = navMenu.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", terbuka);

});


/* TUTUP MENU MOBILE KETIKA KLIK DI LUAR */

document.addEventListener("click", function(event) {

    if (
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {
        navMenu.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
    }

});


/* HALAMAN AWAL */

tampilkanCafe("");

tampilkanCafeBeranda();

const halamanAwal = window.location.hash.replace("#", "");

pindahHalaman(
    daftarHalaman.includes(halamanAwal)
        ? halamanAwal
        : "beranda",
    false
);
