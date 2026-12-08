// Ortak doğrulama: ad soyad alanlarında rakam ve sembol girişini engeller

// Türkçe harfler ve boşluk (en az 3 karakter)
const NAME_PATTERN = /^[A-Za-zÇĞİıÖŞÜçğöşüÂâÎîÛû ]{3,}$/;

function isValidName(value) {
    return NAME_PATTERN.test(value.trim());
}

// data-sadece-harf özelliği olan alanlara yazarken harf dışı karakterleri siler
document.querySelectorAll("[data-sadece-harf]").forEach(function (input) {
    input.addEventListener("input", function () {
        input.value = input.value.replace(/[^A-Za-zÇĞİıÖŞÜçğöşüÂâÎîÛû ]/g, "");
    });
});
