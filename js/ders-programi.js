// tablodaki bütün ders kutuları (4 saat x 5 gün = 20 tane)
let kutular = document.querySelectorAll("#program td");
let sonuc = document.getElementById("program-sonuc");

// daha önce kaydedilmiş program varsa onu yükle
let kayit = localStorage.getItem("program");

if (kayit != null) {
  let dersler = JSON.parse(kayit);
  for (let i = 0; i < kutular.length; i++) {
    kutular[i].textContent = dersler[i];
  }
}

function kaydet() {
  let dersler = [];
  for (let i = 0; i < kutular.length; i++) {
    dersler.push(kutular[i].textContent);
  }
  localStorage.setItem("program", JSON.stringify(dersler));
}

function seciliKutu() {
  let gun = Number(document.getElementById("gun").value);
  let saat = Number(document.getElementById("saat").value);
  // her satırda 5 gün var
  return kutular[saat * 5 + gun];
}

function dersEkle() {
  let ders = document.getElementById("ders").value.trim();

  if (ders == "") {
    sonuc.textContent = "Ders adını yazmadınız.";
    return;
  }

  seciliKutu().textContent = ders;
  document.getElementById("ders").value = "";
  sonuc.textContent = ders + " eklendi.";
  kaydet();
}

function dersSil() {
  seciliKutu().textContent = "";
  sonuc.textContent = "Ders silindi.";
  kaydet();
}

function basaDon() {
  if (confirm("Yaptığınız değişiklikler silinecek, emin misiniz?")) {
    localStorage.removeItem("program");
    location.reload();
  }
}
