const WEDDING_CONFIG = {
  couple: {
    groom: "Raka Pratama, S.Kom.",
    groomShort: "Raka",
    groomParents: "Bapak Ir. Hendra Wijaya & Ibu Hj. Siti Rahmawati",
    groomIg: "https://instagram.com",
    groomIgHandle: "@rakapratama",
    groomPhoto: "assets/OIP.jpg", // kosongkan "" kalau mau inisial aja

    bride: "Nadia Aulia, S.E.",
    brideShort: "Nadia",
    brideParents: "Bapak Drs. Budi Santoso & Ibu Rina Kusumawardhani",
    brideIg: "https://instagram.com",
    brideIgHandle: "@nadiaaulia",
    bridePhoto: "assets/OIP.jpg",

    heroPhoto: "assets/OIP.jpg",
  },
  dateLabel: "Rabu, 23 December 2026",
  dateShort: "23 . 12 . 2026",
  countdownTarget: "2026-12-27T08:00:00+07:00",
  events: {
    akad: {
      title: "Akad Nikah",
      date: "Minggu, 15 Agustus 2027",
      time: "Pukul 08.00 – 10.00 WIB",
      venue: "Masjid Agung Sunda Kelapa",
      address: "Jl. Taman Sunda Kelapa No.16, Menteng,\nJakarta Pusat, DKI Jakarta 10310",
      mapsUrl: "https://maps.google.com/?q=Masjid+Agung+Sunda+Kelapa+Jakarta",
    },
    resepsi: {
      title: "Resepsi",
      date: "Minggu, 15 Agustus 2027",
      time: "Pukul 11.30 – 14.30 WIB",
      venue: "Balai Kartini (Raflesia Grand Ballroom)",
      address: "Jl. Gatot Subroto Kav. 37, Kuningan,\nJakarta Selatan, DKI Jakarta 12950",
      mapsUrl: "https://maps.google.com/?q=Balai+Kartini+Jakarta",
    },
  },
  gifts: [
    {
      bank: "BANK BCA",
      accountRaw: "883019284561",
      accountDisplay: "8830 1928 4561",
      accountName: "Raka Pratama",
      label: "Nomor rekening BCA",
    },
    {
      bank: "BANK MANDIRI",
      accountRaw: "1240009876543",
      accountDisplay: "1240 0098 7654 3",
      accountName: "Nadia Aulia",
      label: "Nomor rekening Mandiri",
    },
  ],
  musicUrl: "", // isi "./music.mp3" kalau mau pakai MP3 sendiri; kosongkan untuk synth
  rsvpEndpoint: "https://script.google.com/macros/s/AKfycbzzHL7PdSf5k0kkdbgEEOyoqPtMagB02MMjpYJVEc6Q85xlle3GwOTXQlArUI8BdZWG/exec", // isi URL Web App Google Apps Script lo kalau sudah siap
};