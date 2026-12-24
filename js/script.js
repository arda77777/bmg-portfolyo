const temaButonu = document.getElementById("tema-butonu");

if (localStorage.getItem("tema") === "karanlik") {
  document.body.classList.add("karanlik-mod");
  if (temaButonu) {
    temaButonu.textContent = "Aydınlık Mod";
  }
}

if (temaButonu) {
  temaButonu.addEventListener("click", function () {
    document.body.classList.toggle("karanlik-mod");

    if (document.body.classList.contains("karanlik-mod")) {
      temaButonu.textContent = "Aydınlık Mod";
      localStorage.setItem("tema", "karanlik");
    } else {
      temaButonu.textContent = "Karanlık Mod";
      localStorage.setItem("tema", "aydinlik");
    }
  });
}

const selamlamaYazisi = document.getElementById("selamlama");

if (selamlamaYazisi) {
  const saat = new Date().getHours();

  if (saat >= 6 && saat < 12) {
    selamlamaYazisi.textContent = "Günaydın, sayfama hoş geldiniz!";
  } else if (saat >= 12 && saat < 18) {
    selamlamaYazisi.textContent = "İyi günler, sayfama hoş geldiniz!";
  } else {
    selamlamaYazisi.textContent = "İyi akşamlar, sayfama hoş geldiniz!";
  }
}

const detayButonlari = document.querySelectorAll(".detay-btn");

for (let i = 0; i < detayButonlari.length; i++) {
  detayButonlari[i].addEventListener("click", function () {
    const detayKutusu = this.nextElementSibling;
    detayKutusu.classList.toggle("gizli");

    if (detayKutusu.classList.contains("gizli")) {
      this.textContent = "Detayları Göster";
    } else {
      this.textContent = "Detayları Gizle";
    }
  });
}

const iletisimFormu = document.getElementById("iletisim-formu");

if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", function (event) {
    event.preventDefault();

    const ad = document.getElementById("ad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const konu = document.getElementById("konu").value.trim();
    const mesaj = document.getElementById("mesaj").value.trim();
    const uyariKutusu = document.getElementById("form-uyari");

    if (ad === "" || eposta === "" || konu === "" || mesaj === "") {
      uyariKutusu.textContent = "Lütfen tüm alanları doldurunuz.";
      uyariKutusu.className = "form-uyari hata";
      return;
    }

    const atYeri = eposta.indexOf("@");
    const noktaYeri = eposta.lastIndexOf(".");
    if (
      eposta.includes(" ") ||
      atYeri < 1 ||
      noktaYeri < atYeri + 2 ||
      noktaYeri === eposta.length - 1
    ) {
      uyariKutusu.textContent = "Lütfen geçerli bir e-posta adresi giriniz.";
      uyariKutusu.className = "form-uyari hata";
      return;
    }

    uyariKutusu.textContent = "Mesajınız başarıyla gönderildi, teşekkürler.";
    uyariKutusu.className = "form-uyari basari";
    iletisimFormu.reset();
  });
}
