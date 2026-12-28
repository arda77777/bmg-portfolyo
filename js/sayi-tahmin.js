let sayi = Math.floor(Math.random() * 100) + 1;
let deneme = 0;

let kutu = document.getElementById("tahmin");
let buton = document.getElementById("tahmin-butonu");
let sonuc = document.getElementById("sonuc");

if (localStorage.getItem("rekor")) {
  document.getElementById("rekor").textContent = localStorage.getItem("rekor");
}

function tahminEt() {
  let tahmin = Number(kutu.value);

  if (tahmin < 1 || tahmin > 100) {
    sonuc.textContent = "1 ile 100 arasında bir sayı yaz.";
    return;
  }

  deneme++;
  document.getElementById("deneme").textContent = deneme;
  document.getElementById("tahminler").textContent += tahmin + " ";

  if (tahmin < sayi) {
    sonuc.textContent = "Daha büyük bir sayı dene.";
  } else if (tahmin > sayi) {
    sonuc.textContent = "Daha küçük bir sayı dene.";
  } else {
    sonuc.textContent = "Tebrikler! " + deneme + ". denemede bildin.";
    buton.disabled = true;
    rekorKontrol();
  }

  kutu.value = "";
  kutu.focus();
}

function rekorKontrol() {
  let rekor = localStorage.getItem("rekor");

  if (rekor == null || deneme < Number(rekor)) {
    localStorage.setItem("rekor", deneme);
    document.getElementById("rekor").textContent = deneme;
  }
}

function yeniOyun() {
  sayi = Math.floor(Math.random() * 100) + 1;
  deneme = 0;
  document.getElementById("deneme").textContent = 0;
  document.getElementById("tahminler").textContent = "";
  sonuc.textContent = "";
  kutu.value = "";
  buton.disabled = false;
}
