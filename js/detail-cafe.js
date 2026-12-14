/* =========================================
   RUANG NUGAS
   DETAIL CAFE
========================================= */

const parameter = new URLSearchParams(window.location.search);
const idCafe = Number(parameter.get("id"));

const cafe = daftarCafe.find(item => item.id === idCafe);
const container = document.getElementById("detailCafeContainer");


/* =========================================
   ICON FASILITAS
========================================= */

function pilihIkonFasilitas(teks) {

    const fasilitas = teks.toLowerCase();

    if (fasilitas.includes("wi-fi") || fasilitas.includes("wifi")) return "fa-wifi";
    if (fasilitas.includes("colokan") || fasilitas.includes("listrik")) return "fa-plug";
    if (fasilitas.includes("parkir")) return "fa-square-parking";
    if (fasilitas.includes("indoor")) return "fa-building";
    if (fasilitas.includes("outdoor")) return "fa-tree";
    if (fasilitas.includes("ac")) return "fa-snowflake";
    if (fasilitas.includes("smoking")) return "fa-smoking";
    if (fasilitas.includes("kopi") || fasilitas.includes("minuman")) return "fa-mug-hot";
    if (fasilitas.includes("makanan") || fasilitas.includes("camilan")) return "fa-utensils";
    if (fasilitas.includes("belajar") || fasilitas.includes("tugas")) return "fa-book-open";
    if (fasilitas.includes("berkumpul")) return "fa-users";

    return "fa-circle-check";
}


/* =========================================
   GALERI DAN KETERANGAN CAFE
========================================= */

function buatGaleriCafe(cafe) {

    const fotoCafe = cafe.foto && cafe.foto.length
        ? cafe.foto
        : [cafe.gambar];

    const alamat = cafe.alamat || cafe.lokasi || "Informasi alamat belum tersedia";

    const jamOperasional = cafe.jam && cafe.jam.length
        ? cafe.jam
        : ["Informasi jam operasional belum tersedia."];

    return `
        <section class="detail-gallery-section">

            <div class="gallery-heading">
                <span>JELAJAHI CAFE</span>
                <h2>Kenali suasana ${cafe.nama}</h2>
                <p>Lihat suasana dan informasi cafe sebelum berkunjung.</p>
            </div>

            <div class="gallery-layout">

                <div class="gallery-visual">

                    <div class="gallery-slider">

                        <div class="gallery-track">

                            ${fotoCafe.map((foto, index) => `
                                <div class="gallery-slide">

                                    <img
                                        src="${foto}"
                                        alt="${cafe.nama} - Foto ${index + 1}"
                                        onclick="bukaFoto(${index})"
                                        onerror="this.style.display='none'"
                                    >

                                </div>
                            `).join("")}

                        </div>

                        ${fotoCafe.length > 1 ? `
                            <button class="gallery-arrow gallery-prev" onclick="geserFoto(-1)">
                                <i class="fas fa-chevron-left"></i>
                            </button>

                            <button class="gallery-arrow gallery-next" onclick="geserFoto(1)">
                                <i class="fas fa-chevron-right"></i>
                            </button>
                        ` : ""}

                        <div class="gallery-counter">
                            <i class="fas fa-camera"></i>
                            <span id="galleryCurrent">1</span> / ${fotoCafe.length}
                        </div>

                    </div>

                    ${fotoCafe.length > 1 ? `
                        <div class="gallery-dots">

                            ${fotoCafe.map((_, index) => `
                                <button
                                    class="gallery-dot ${index === 0 ? "active" : ""}"
                                    onclick="pindahFoto(${index})"
                                    aria-label="Foto ${index + 1}">
                                </button>
                            `).join("")}

                        </div>
                    ` : ""}

                </div>


                <div class="gallery-description">

                    <div class="description-label">
                        <i class="fas fa-info-circle"></i>
                        KETERANGAN CAFE
                    </div>

                    <div class="description-title">

                        <div>
                            <h3>${cafe.nama}</h3>

                            <span class="category-badge">
                                ${cafe.kategori || "Coffee Shop"}
                            </span>
                        </div>

                    </div>

                    <p class="description-text">
                        ${cafe.deskripsi || "Belum ada deskripsi cafe."}
                    </p>

                    <div class="description-divider"></div>

                    <div class="description-info-list">

                        <div class="description-info-item">

                            <div class="info-icon mint-icon">
                                <i class="fas fa-location-dot"></i>
                            </div>

                            <div>
                                <span>Alamat</span>
                                <p>${alamat}</p>
                            </div>

                        </div>

                        <div class="description-info-item">

                            <div class="info-icon yellow-icon">
                                <i class="fas fa-wallet"></i>
                            </div>

                            <div>
                                <span>Kisaran Harga</span>
                                <p>${cafe.harga || "Belum tersedia"}</p>
                            </div>

                        </div>

                        <div class="description-info-item">

                            <div class="info-icon peach-icon">
                                <i class="fas fa-clock"></i>
                            </div>

                            <div>
                                <span>Jam Operasional</span>
                                <p>${jamOperasional.join("<br>")}</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    `;
}


/* =========================================
   KOTAK FASILITAS
========================================= */

function buatKotakFasilitas(cafe) {

    const fasilitas = cafe.fasilitas && cafe.fasilitas.length
        ? cafe.fasilitas
        : ["Informasi fasilitas belum tersedia."];

    return `
        <div class="extra-card facilities-card">

            <div class="extra-card-heading">

                <div class="extra-heading-icon facilities-icon">
                    <i class="fas fa-list-check"></i>
                </div>

                <div>
                    <span>YANG TERSEDIA</span>
                    <h3>Fasilitas Cafe</h3>
                </div>

            </div>

            <p class="extra-card-description">
                Beberapa fasilitas yang tersedia di ${cafe.nama}.
            </p>

            <div class="facilities-list">

                ${fasilitas.map(item => `
                    <div class="facility-item">

                        <span class="facility-icon">
                            <i class="fas ${pilihIkonFasilitas(item)}"></i>
                        </span>

                        <span>${item}</span>

                    </div>
                `).join("")}

            </div>

        </div>
    `;
}


/* =========================================
   KOTAK GOOGLE MAPS
========================================= */

function buatKotakMaps(cafe) {

    const alamat = cafe.alamat || cafe.lokasi || cafe.nama;

    const linkMaps = cafe.maps ||
        `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(cafe.nama + " " + alamat)}`;

    return `
        <div class="extra-card maps-card">

            <div class="extra-card-heading">

                <div class="extra-heading-icon maps-icon">
                    <i class="fas fa-map-location-dot"></i>
                </div>

                <div>
                    <span>ARAH MENUJU CAFE</span>
                    <h3>Lokasi ${cafe.nama}</h3>
                </div>

            </div>

            <p class="maps-description">
                Temukan lokasi ${cafe.nama} dan lihat petunjuk arah
                melalui Google Maps.
            </p>

            <div class="maps-address">
                <i class="fas fa-location-dot"></i>
                <span>${alamat}</span>
            </div>

            <a
                href="${linkMaps}"
                class="maps-button"
                target="_blank"
                rel="noopener noreferrer">

                <i class="fas fa-map-marked-alt"></i>
                Lihat di Google Maps
                <i class="fas fa-arrow-up-right-from-square"></i>

            </a>

        </div>
    `;
}


/* =========================================
   GALERI SLIDER
========================================= */

let fotoAktif = 0;

function aktifkanGaleri() {

    const track = document.querySelector(".gallery-track");
    const slides = document.querySelectorAll(".gallery-slide");
    const dots = document.querySelectorAll(".gallery-dot");
    const counter = document.getElementById("galleryCurrent");

    if (!track || !slides.length) return;

    function perbaruiGaleri() {

        track.style.transform = `translateX(-${fotoAktif * 100}%)`;

        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === fotoAktif);
        });

        if (counter) {
            counter.textContent = fotoAktif + 1;
        }

    }

    window.geserFoto = function (arah) {

        fotoAktif += arah;

        if (fotoAktif < 0) {
            fotoAktif = slides.length - 1;
        }

        if (fotoAktif >= slides.length) {
            fotoAktif = 0;
        }

        perbaruiGaleri();

    };

    window.pindahFoto = function (index) {

        fotoAktif = index;
        perbaruiGaleri();

    };

    perbaruiGaleri();

}


/* =========================================
   LIGHTBOX FOTO
========================================= */

window.bukaFoto = function (index) {

    const fotoCafe = cafe.foto && cafe.foto.length
        ? cafe.foto
        : [cafe.gambar];

    const lightbox = document.getElementById("photoLightbox");
    const gambarLightbox = document.getElementById("lightboxImage");

    if (!lightbox || !gambarLightbox) return;

    gambarLightbox.src = fotoCafe[index];

    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";

};


window.tutupFoto = function () {

    const lightbox = document.getElementById("photoLightbox");

    if (!lightbox) return;

    lightbox.classList.remove("active");
    document.body.style.overflow = "";

};


document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        tutupFoto();
    }

});


/* =========================================
   RENDER DETAIL CAFE
========================================= */

if (cafe) {

    document.title = `${cafe.nama} | Ruang Nugas`;

    container.innerHTML = `

        ${buatGaleriCafe(cafe)}

        <section class="detail-bottom-grid">

            ${buatKotakFasilitas(cafe)}

            ${buatKotakMaps(cafe)}

        </section>


        <div
            class="photo-lightbox"
            id="photoLightbox"
            onclick="tutupFoto()">

            <button
                class="lightbox-close"
                onclick="tutupFoto()"
                aria-label="Tutup foto">

                <i class="fas fa-times"></i>

            </button>

            <img
                id="lightboxImage"
                src=""
                alt="Foto Cafe"
                onclick="event.stopPropagation()">

        </div>

    `;

    aktifkanGaleri();

} else {

    container.innerHTML = `

        <div class="detail-not-found">

            <div class="not-found-icon">
                <i class="fas fa-mug-hot"></i>
            </div>

            <h2>Cafe Tidak Ditemukan</h2>

            <p>
                Maaf, informasi cafe yang kamu cari belum tersedia.
            </p>

            <a href="index.html" class="back-link">
                <i class="fas fa-arrow-left"></i>
                Kembali ke Beranda
            </a>

        </div>

    `;

}
