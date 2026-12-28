// karanlık mod
let temaButonu = document.getElementById("tema-butonu");

if (localStorage.getItem("tema") == "karanlik") {
  document.body.classList.add("karanlik");
  temaButonu.textContent = "Aydınlık Mod";
}

function temaDegistir() {
  document.body.classList.toggle("karanlik");

  if (document.body.classList.contains("karanlik")) {
    temaButonu.textContent = "Aydınlık Mod";
    localStorage.setItem("tema", "karanlik");
  } else {
    temaButonu.textContent = "Karanlık Mod";
    localStorage.setItem("tema", "aydinlik");
  }
}

// ana sayfadaki selamlama, saate göre değişiyor
let selamlama = document.getElementById("selamlama");

if (selamlama) {
  let saat = new Date().getHours();

  if (saat >= 6 && saat < 12) {
    selamlama.textContent = "Günaydın!";
  } else if (saat >= 12 && saat < 18) {
    selamlama.textContent = "İyi günler!";
  } else {
    selamlama.textContent = "İyi akşamlar!";
  }
}

// iletişim formu
function mesajGonder() {
  let ad = document.getElementById("ad").value.trim();
  let eposta = document.getElementById("eposta").value.trim();
  let konu = document.getElementById("konu").value.trim();
  let mesaj = document.getElementById("mesaj").value.trim();
  let sonuc = document.getElementById("form-sonuc");

  if (ad == "" || eposta == "" || konu == "" || mesaj == "") {
    sonuc.textContent = "Lütfen bütün alanları doldurun.";
    return;
  }

  // e-posta ad@site.com şeklinde mi
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(eposta)) {
    sonuc.textContent = "Lütfen geçerli bir e-posta adresi yazın.";
    return;
  }

  // sitenin sunucusu yok, mesaj mail uygulamasında açılıyor
  let yazi = mesaj + "\n\n" + ad + "\n" + eposta;
  window.location.href =
    "mailto:keskinarda.7247@gmail.com?subject=" +
    encodeURIComponent(konu) +
    "&body=" +
    encodeURIComponent(yazi);
  sonuc.textContent =
    "Mail uygulamanız açılıyor, mesajı oradan gönderebilirsiniz.";
  document.getElementById("iletisim-formu").reset();
}
