// İletişim sayfası: form doğrulama ve sık sorulan sorular

// Konu listesi (dizi)
const topics = ["Konu seçin", "Sipariş ve kargo", "Ürün bilgisi", "İade ve değişim", "Diğer"];

// SSS verisi (nesne dizisi)
const faqs = [
    { q: "Kargo ne kadar sürer?", a: "Saat 16:00'a kadar verilen siparişler aynı gün kargoya verilir." },
    { q: "Ücretsiz kargo koşulu nedir?", a: "1000 TL ve üzeri siparişlerde kargo ücretsizdir." },
    { q: "Ürünler orijinal mi?", a: "Evet, tüm ürünler orijinal hammaddeyle üretilir ve laboratuvar testlidir." }
];

const form = document.getElementById("contactForm");
const topicSelect = document.getElementById("cTopic");
const messageBox = document.getElementById("cMessage");
const counter = document.getElementById("msgCount");
const success = document.getElementById("formSuccess");

// Konu listesini doldur
topics.forEach(function (t, i) {
    const opt = document.createElement("option");
    opt.value = i === 0 ? "" : t;
    opt.textContent = t;
    topicSelect.appendChild(opt);
});

// SSS listesini oluştur, tıklayınca cevabı aç/kapat
function renderFaqs() {
    const list = document.getElementById("faqList");
    faqs.forEach(function (item) {
        const box = document.createElement("div");
        box.className = "faq-item";
        box.innerHTML = '<button type="button" class="faq-q" aria-expanded="false"></button><p class="faq-a" hidden></p>';
        const btn = box.querySelector("button");
        const ans = box.querySelector("p");
        btn.textContent = item.q;
        ans.textContent = item.a;
        btn.addEventListener("click", function () {
            const open = ans.hidden;
            ans.hidden = !open;
            btn.setAttribute("aria-expanded", String(open));
            box.classList.toggle("open", open);
        });
        list.appendChild(box);
    });
}

function setError(id, text) {
    document.getElementById(id).textContent = text;
}

// Tüm alanları kontrol eder, hata yoksa true döner
function validateForm() {
    let ok = true;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setError("errName", ""); setError("errEmail", "");
    setError("errTopic", ""); setError("errMessage", "");

    if (name === "") { setError("errName", "Ad soyad alanı boş bırakılamaz."); ok = false; }
    else if (!isValidName(name)) { setError("errName", "Ad soyad yalnızca harf içermeli, rakam ve sembol kullanılamaz."); ok = false; }
    if (email === "") { setError("errEmail", "E-posta alanı boş bırakılamaz."); ok = false; }
    else if (!emailPattern.test(email)) { setError("errEmail", "Geçerli bir e-posta girin. Örnek: ad@mail.com"); ok = false; }
    if (form.topic.value === "") { setError("errTopic", "Lütfen bir konu seçin."); ok = false; }
    if (form.message.value.trim().length < 10) { setError("errMessage", "Mesaj en az 10 karakter olmalı."); ok = false; }
    return ok;
}

form.addEventListener("submit", function (e) {
    e.preventDefault();
    success.textContent = "";
    if (validateForm()) {
        success.textContent = "Teşekkürler " + form.name.value.trim() + ", mesajın alındı.";
        form.reset();
        counter.textContent = "0 / 300";
    }
});

// Yazdıkça karakter sayacını güncelle
messageBox.addEventListener("input", function () {
    counter.textContent = messageBox.value.length + " / 300";
});

renderFaqs();
