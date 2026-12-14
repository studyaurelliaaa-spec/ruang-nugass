const daftarCafe = [
    {
        id: 1,
        nama: "FACTORY",
        lokasi: "Jl. Zebra Raya, Palu Selatan",
        alamat: "Jl. Zebra Raya, Birobuli Selatan, Kecamatan Palu Selatan, Kota Palu, Sulawesi Tengah 94111",
        harga: "Rp15.000 – Rp30.000",
        kategori: "Coffee Shop",

        gambar: "factory 01.jpeg",

        foto: [
            "factory 01.jpeg",
            "factory 02.jpeg",
            "factory 03.jpeg",
            "factory 04.jpeg"
        ],

        deskripsi: "Cafe dengan konsep industrial dan sentuhan tropis. Perpaduan elemen kayu dan tanaman menciptakan suasana yang menarik dan nyaman untuk menghabiskan waktu.",

        fasilitas: [
            "Wi-Fi",
            "Colokan listrik di beberapa area",
            "Area indoor",
            "Menu kopi dan non-kopi",
            "Camilan ringan"
        ],

        jam: [
            "Senin–Jumat: 08.15–01.00 WITA",
            "Sabtu: 08.15–02.00 WITA",
            "Minggu: 08.15–01.00 WITA"
        ],

        maps: "https://maps.app.goo.gl/fKC2PnoNGGWiamfV9"
    },

    {
        id: 2,
        nama: "Sepertiga by BRKH",
        lokasi: "Jl. Basuki Rahmat, Palu",
        alamat: "Jl. Basuki Rahmat, Kota Palu, Sulawesi Tengah",
        harga: "Rp25.000 – Rp50.000",
        kategori: "Coffee Shop",

        gambar: "sepertiga 01.jpeg",

        foto: [
            "sepertiga 01.jpeg",
            "sepertiga 02.jpeg",
            "sepertiga 03.jpeg",
            "sepertiga 04.jpeg"
        ],

        deskripsi: "Sepertiga by BRKH merupakan salah satu pilihan tempat di Kota Palu untuk menikmati waktu, belajar, mengerjakan tugas, maupun berkumpul bersama teman.",

        fasilitas: [
            "Area indoor dan tempat duduk",
            "Area untuk berkumpul bersama teman",
            "Area parkir",
            "Pilihan menu kopi dan minuman",
            "Tempat untuk belajar dan mengerjakan tugas"
        ],

        jam: [
            "Buka 24 jam setiap hari."
        ],

        maps: "https://maps.app.goo.gl/kB743N761ekjzsLr9"
    },

    {
        id: 3,
        nama: "GIS Coffee",
        lokasi: "Palu Selatan",
        alamat: "Palu Selatan, Kota Palu, Sulawesi Tengah",
        harga: "Rp18.000 – Rp30.000",
        kategori: "Coffee Shop",

        gambar: "gis 01.jpeg",

        foto: [
            "gis 01.jpeg",
            "gis 02.jpeg",
            "gis 03.jpeg",
            "gis 04.jpeg"
        ],

        deskripsi: "GIS Coffee menjadi salah satu pilihan cafe di wilayah Palu Selatan untuk menikmati waktu santai.",

        fasilitas: [
            "Wi-Fi",
            "Colokan listrik",
            "Area indoor ber-AC",
            "Area outdoor",
            "Area smoking",
            "Area duduk untuk belajar dan bekerja",
            "Pilihan menu kopi dan non-kopi",
            "Camilan ringan"
        ],

        jam: [
            "Senin–Kamis: 08.30–01.00 WITA",
            "Jumat–Sabtu: 08.00–02.00 WITA",
            "Minggu: 08.30–01.00 WITA"
        ],

        maps: "https://maps.app.goo.gl/JNEqJxGRevAzcyk86"
    },

    {
        id: 4,
        nama: "Bluer",
        lokasi: "Jl. Moh. Thamrin, Palu",
        alamat: "Jl. Moh. Thamrin, Kota Palu, Sulawesi Tengah",
        harga: "Rp25.000 – Rp50.000",
        kategori: "Coffee Shop",

        gambar: "bluer 01.jpeg",

        foto: [
            "bluer 01.jpeg",
            "bluer 02.jpeg",
            "bluer 03.jpeg",
            "bluer 04.jpeg"
        ],

        deskripsi: "Bluer merupakan salah satu pilihan tempat di Kota Palu untuk menikmati waktu, mengerjakan tugas, maupun berkumpul bersama teman.",

        fasilitas: [
            "Area makan dan minum",
            "Area tempat duduk",
            "Colokan listrik",
            "Pilihan menu makanan dan minuman",
            "Tempat untuk berkumpul bersama teman",
            "Suasana santai untuk nongkrong"
        ],

        jam: [
            "Buka 24 jam setiap hari."
        ],

        maps: "https://maps.app.goo.gl/ZqsR4kzBLrDbphd48"
    },

    {
        id: 5,
        nama: "Itaki",
        lokasi: "Jl. Soeprapto, Palu",
        alamat: "Jl. Soeprapto, Kota Palu, Sulawesi Tengah",
        harga: "Mulai Rp15.000",
        kategori: "Coffee Shop",

        gambar: "itaki 01.jpeg",

        foto: [
            "itaki 01.jpeg",
            "itaki 02.jpeg",
            "itaki 03.jpeg",
            "itaki 04.jpeg"
        ],

        deskripsi: "Itaki menjadi salah satu pilihan tempat di Kota Palu untuk menikmati waktu santai, belajar, maupun berkumpul bersama teman.",

        fasilitas: [
            "Area makan dan minum",
            "Area tempat duduk",
            "Colokan listrik",
            "Pilihan menu makanan dan minuman",
            "Tempat untuk berkumpul bersama teman",
            "Suasana santai untuk nongkrong"
        ],

        jam: [
            "Buka 24 jam setiap hari."
        ],

        maps: "https://maps.app.goo.gl/CMyefX2RX7sphxGn6"
    },

    {
        id: 6,
        nama: "Triple B Tinombala",
        lokasi: "Tinombala, Palu",
        alamat: "Tinombala, Kota Palu, Sulawesi Tengah",
        harga: "Rp20.000 – Rp50.000",
        kategori: "Coffee Shop",

        gambar: "bcoffe 01.jpeg",

        foto: [
            "bcoffe 01.jpeg",
            "bcoffe 02.jpeg",
            "bcoffe 03.jpeg",
            "bcoffe 04.jpeg"
        ],

        deskripsi: "Triple B Tinombala menjadi salah satu pilihan tempat di Kota Palu untuk menikmati makanan dan minuman serta menghabiskan waktu.",

        fasilitas: [
            "Area makan dan minum",
            "Area tempat duduk",
            "Colokan listrik",
            "Ruangan untuk mengerjakan tugas",
            "Pilihan makanan dan minuman",
            "Tempat berkumpul bersama teman",
            "Suasana santai untuk nongkrong"
        ],

        jam: [
            "Setiap hari: 08.00–00.00 WITA"
        ],

        maps: "https://maps.app.goo.gl/gL6cM4SEQyKD5Lrg9"
    }
];
