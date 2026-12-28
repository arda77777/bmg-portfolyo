let ekran = document.getElementById("ekran");
let islemYazisi = document.getElementById("islem-yazisi");

let ilkSayi = 0;
let islem = "";
let yeniSayi = true; // true ise basılan rakam ekrandakinin yerine yazılır

function sayiBas(rakam) {
  if (yeniSayi || ekran.value == "0") {
    ekran.value = rakam;
    yeniSayi = false;
  } else if (ekran.value.length < 12) {
    ekran.value += rakam;
  }
}

function noktaBas() {
  if (yeniSayi) {
    ekran.value = "0.";
    yeniSayi = false;
  } else if (!ekran.value.includes(".")) {
    ekran.value += ".";
  }
}

function islemSec(secilen) {
  // 5 + 3 + 2 gibi arka arkaya işlem yapılırsa önce öncekini hesapla
  if (!yeniSayi) {
    hesapla();
  }
  if (ekran.value == "Hata") {
    return;
  }

  ilkSayi = Number(ekran.value);
  islem = secilen;
  islemYazisi.textContent = ilkSayi + " " + islem;
  yeniSayi = true;
}

function hesapla() {
  if (islem == "" || yeniSayi) {
    return;
  }

  let ikinciSayi = Number(ekran.value);
  let sonuc = 0;

  if (islem == "+") {
    sonuc = ilkSayi + ikinciSayi;
  } else if (islem == "-") {
    sonuc = ilkSayi - ikinciSayi;
  } else if (islem == "x") {
    sonuc = ilkSayi * ikinciSayi;
  } else if (islem == "/") {
    sonuc = ilkSayi / ikinciSayi;
  }

  islemYazisi.textContent = ilkSayi + " " + islem + " " + ikinciSayi + " =";

  if (islem == "/" && ikinciSayi == 0) {
    ekran.value = "Hata";
    islemYazisi.textContent = "Sıfıra bölünmez";
  } else {
    // yuvarlanmazsa 0.1 + 0.2 = 0.30000000000000004 çıkıyor
    ekran.value = Number(sonuc.toPrecision(12));
  }

  islem = "";
  yeniSayi = true;
}

function temizle() {
  ekran.value = "0";
  islemYazisi.textContent = "";
  ilkSayi = 0;
  islem = "";
  yeniSayi = true;
}
