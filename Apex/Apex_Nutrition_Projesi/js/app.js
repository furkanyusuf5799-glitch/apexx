/**
 * APEX NUTRITION - ANA UYGULAMA VE ÇOK SAYFALI YÖNETİM (ES6+)
 */

// 1. ÜRÜN VERİTABANI (30 Ürün)
const PRODUCTS = [
    {
        id: 1,
        name: "APEX High Pro Whey Protein 2000g",
        category: "Protein",
        isCampaign: true,
        badge: "EN ÇOK SATAN",
        badgeType: "default",
        subtitle: "Belçika Çikolatası • 24g Protein • 5.5g BCAA • 66 Servis",
        price: 1699.00,
        oldPrice: 2050.00,
        rating: 4.9,
        reviews: 418,
        image: "img/Whey.jpg",
        macros: ["24g Protein", "5.5g BCAA", "1.2g Şeker", "Düşük Laktoz"],
        description: "Yüksek biyolojik değere sahip ultra filtre edilmiş whey protein konsantresi ve izolesi karışımı. Antrenman sonrası kas onarımını hızlandırır."
    },
    {
        id: 2,
        name: "APEX Creatine Monohydrate 300g",
        category: "Kreatin",
        isCampaign: false,
        badge: "%100 SAF 200 MESH",
        badgeType: "default",
        subtitle: "Aromasız • 60 Servis • Patlayıcı Güç ve ATP Desteği",
        price: 549.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 532,
        image: "img/Creatine.jpg",
        macros: ["5000mg Kreatin", "0g Şeker", "Mikronize Form", "60 Servis"],
        description: "Suda anında çözünen 200 mesh mikronize saf kreatin monohidrat. Kısa süreli yüksek yoğunluklu egzersizlerde fiziksel performansı artırır."
    },
    {
        id: 3,
        name: "APEX Smash Pro Pre-Workout 390g",
        category: "Pre-Workout",
        isCampaign: true,
        badge: "YÜKSEK PUMP",
        badgeType: "default",
        subtitle: "Orman Meyveleri • Sitrülin + Beta-Alanin + Kafein",
        price: 789.00,
        oldPrice: 920.00,
        rating: 4.8,
        reviews: 289,
        image: "img/Smash.jpg",
        macros: ["6000mg Sitrülin", "3200mg Beta-Alanin", "210mg Kafein", "30 Servis"],
        description: "Antrenman öncesi maksimum odaklanma, damarlanma ve tükeniş noktasını geciktiren klinik dozajlı pre-workout formülü."
    },
    {
        id: 4,
        name: "APEX BCAA + EAA Recovery 420g",
        category: "Amino Asit",
        isCampaign: false,
        badge: "4:1:1 ORAN",
        badgeType: "default",
        subtitle: "Yeşil Elma • 9 Esansiyel Amino Asit + Elektrolitler",
        price: 649.00,
        oldPrice: null,
        rating: 4.7,
        reviews: 164,
        image: "img/Bcaa.jpg",
        macros: ["7000mg BCAA", "3000mg EAA", "B6 Vitamini", "35 Servis"],
        description: "Antrenman sırasında kas yıkımını önleyen ve hidrasyon sağlayan komple esansiyel amino asit kompleksi."
    },
    {
        id: 5,
        name: "APEX Mass Gainer Pro 3000g",
        category: "Kilo ve Hacim",
        isCampaign: true,
        badge: "HACİM KÜRÜ",
        badgeType: "sale",
        subtitle: "Kurabiye & Krema • Servis Başına 780 Kcal • Kompleks Karbonhidrat",
        price: 1390.00,
        oldPrice: 1650.00,
        rating: 4.8,
        reviews: 142,
        image: "img/Gainer.jpg",
        macros: ["38g Protein", "145g Karbonhidrat", "3g Kreatin", "Sindirim Enzimli"],
        description: "Hızlı metabolizmaya sahip ve kilo almakta zorlanan sporcular için kaliteli kalori ve kademeli protein salınımı sunar."
    },
    {
        id: 6,
        name: "APEX Thermo Burn L-Carnitine 1000ml",
        category: "Yağ Yakımı ve Kilo Vermek",
        isCampaign: false,
        badge: "TERMOJENİK",
        badgeType: "default",
        subtitle: "Limon & Ananas • 3000mg L-Karnitin + Yeşil Çay + CLA",
        price: 529.00,
        oldPrice: 610.00,
        rating: 4.7,
        reviews: 198,
        image: "img/lipo.jpg",
        macros: ["3000mg Carnipure", "200mg Yeşil Çay", "100mg Kafein", "33 Servis"],
        description: "Yağ asitlerinin enerjiye dönüştürülmesini destekleyen, kardiyo performansını zirveye çıkaran sıvı formül."
    },
    {
        id: 7,
        name: "APEX Daily Multi-Vitamin Pro (90 Kapsül)",
        category: "Vitaminler",
        isCampaign: false,
        badge: "24 BİLEŞEN",
        badgeType: "default",
        subtitle: "A, C, D3, K2, B-Kompleks + Çinko & Selenyum Desteği",
        price: 349.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 215,
        image: "img/vitamins.jpg",
        macros: ["13 Vitamin", "11 Mineral", "Koenzim Q10", "90 Günlük Kullanım"],
        description: "Yoğun antrenman yapan sporcuların artan mikro besin ihtiyacını karşılamak üzere geliştirilmiş günlük multivitamin."
    },
    {
        id: 8,
        name: "APEX ZMA + Magnezyum Bisglisinat (120 Kapsül)",
        category: "Kapsül ve Tabletler",
        isCampaign: false,
        badge: "DERİN UYKU",
        badgeType: "default",
        subtitle: "Çinko Pikolinat + Magnezyum + B6 Vitamini",
        price: 379.00,
        oldPrice: null,
        rating: 4.8,
        reviews: 173,
        image: "img/zma.jpg",
        macros: ["250mg Magnezyum", "15mg Çinko", "10mg B6", "60 Servis"],
        description: "Gece boyunca kas gevşemesi, derin uyku kalitesi ve doğal hormon dengesini destekleyen yüksek emilimli kapsül form."
    },
    {
        id: 9,
        name: "APEX Crunch Protein Bar (12'li Kutu)",
        category: "Atıştırmalık",
        isCampaign: true,
        badge: "%20 İNDİRİM",
        badgeType: "sale",
        subtitle: "Fıstık Ezmesi & Karamel • Bar Başına 20g Protein • Şeker İlavesiz",
        price: 499.00,
        oldPrice: 620.00,
        rating: 4.9,
        reviews: 310,
        image: "img/Bar.jpg",
        macros: ["20g Protein", "7g Lif", "Şeker İlavesiz", "12 Adet Bar"],
        description: "Diyet bozmadan tatlı krizlerini bastıran, yüksek lifli ve çıtır katmanlı gurme protein bar."
    },
    {
        id: 10,
        name: "APEX Titan Pro Shaker 700ml",
        category: "Spor Aksesuarları",
        isCampaign: false,
        badge: "SIZDIRMAZ",
        badgeType: "default",
        subtitle: "Mat Siyah • BPA Free • Paslanmaz Çelik Karıştırıcı Toplu",
        price: 189.00,
        oldPrice: null,
        rating: 4.8,
        reviews: 267,
        image: "img/shaker.jpg",
        macros: ["700ml Kapasite", "BPA İçermez", "Ölçek Çizgili", "Bulaşık Makinesine Uygun"],
        description: "Topaklanmayı sıfıra indiren özel çelik teli ve kilitli kapak mekanizmasıyla çantanızda güvenle taşıyın."
    },
    {
        id: 11,
        name: "APEX Heavyweight Oversize Gym T-Shirt",
        category: "Giyim",
        isCampaign: false,
        badge: "ATHLETIC FIT",
        badgeType: "default",
        subtitle: "Antrasit Siyah • 280 GSM %100 Ağır Gramaj Pamuk",
        price: 599.00,
        oldPrice: null,
        rating: 4.9,
        reviews: 184,
        image: "img/tshirt.jpg",
        macros: ["%100 Pamuk", "280 GSM Kumaş", "Oversize Kalıp", "Nefes Alan Doku"],
        description: "Omuz ve göğüs hattını vurgulayan özel kesimi ve teri hapseden ağır gramajlı dokusuyla salonun yıldızı ol."
    },
    {
        id: 12,
        name: "APEX Super Greens & Detox 240g",
        category: "Mikrogıdalar",
        isCampaign: false,
        badge: "28 SÜPER GIDA",
        badgeType: "default",
        subtitle: "Spirulina + Chlorella + Buğday Çimi + Probiyotik",
        price: 469.00,
        oldPrice: null,
        rating: 4.7,
        reviews: 95,
        image: "img/Greens.jpg",
        macros: ["28 Yeşil Ekstre", "Sindirim Enzimi", "Antioksidan", "30 Servis"],
        description: "Bağışıklık sistemini ve bağırsak sağlığını güçlendiren konsantre sebze, meyve ve mikrogıda tozu."
    },
    {
        id: 13,
        name: "APEX Full Power Pro Kombinasyon Paketi",
        category: "Kampanyalar",
        isCampaign: true,
        badge: "DEV PAKET + SHAKER HEDİYE",
        badgeType: "sale",
        subtitle: "High Pro Whey 2kg + Creatine 300g + Smash Pre-Workout + Shaker",
        price: 2690.00,
        oldPrice: 3226.00,
        rating: 5.0,
        reviews: 476,
        image: "img/Bundle.jpg",
        macros: ["3 Ana Ürün", "Titan Shaker Hediye", "Ücretsiz Kargo", "Maksimum Tasarruf"],
        description: "Kas gelişimi, güç artışı ve antrenman enerjisi için ihtiyacın olan en güçlü 3 ürün tek pakette ve özel indirimle!"
    },
    { id: 14, name: "APEX Citrulline Malate 300g", category: "Amino Asit", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Antrenman öncesi nitrik oksit & pump formülü • 50 Servis", price: 599.00, oldPrice: null, rating: 4.8, reviews: 64, image: "img/Bcaa.jpg", macros: ["6000mg L-Sitrülin", "2:1 Malat Oranı", "0g Şeker", "50 Servis"], description: "Nitrik oksit üretimini destekleyerek antrenman sırasında kaslara kan akışını ve pump etkisini artıran saf L-Sitrülin Malat." },
    { id: 15, name: "APEX GH Up Night Recovery 120 Kapsül", category: "Amino Asit", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Arjinin + Ornitin + Lizin + B6 Gece Formülü", price: 649.00, oldPrice: null, rating: 4.8, reviews: 51, image: "img/Bcaa.jpg", macros: ["1500mg L-Arjinin", "750mg L-Ornitin", "750mg L-Lizin", "30 Servis"], description: "Gece toparlanmasını ve amino asit sentezini desteklemek üzere geliştirilmiş üçlü serbest form amino asit kompleksi." },
    { id: 16, name: "APEX Essential EAA Pro 360g", category: "Amino Asit", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "9 Esansiyel Amino Asit • Tropikal Meyveler • 30 Servis", price: 629.00, oldPrice: null, rating: 4.8, reviews: 73, image: "img/Bcaa.jpg", macros: ["8500mg EAA", "4000mg Lösin", "Elektrolit Desteği", "30 Servis"], description: "Vücudun kendi başına üretemediği 9 temel amino asidi klinik oranlarda sunan hızlı emilimli antrenman içi içecek." },
    { id: 17, name: "APEX L-Glutamine Micronized 300g", category: "Amino Asit", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Aromasız • %100 Saf L-Glutamin • 60 Servis", price: 579.00, oldPrice: null, rating: 4.9, reviews: 88, image: "img/Bcaa.jpg", macros: ["5000mg L-Glutamin", "0g Şeker", "Bağışıklık & Onarım", "60 Servis"], description: "Yoğun antrenman dönemlerinde kas onarımını ve bağırsak bariyer sağlığını destekleyen mikronize saf L-Glutamin." },
    { id: 18, name: "APEX Beta-Alanine Carnosine Boost 250g", category: "Amino Asit", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Dayanıklılık & Laktik Asit Tamponu • 62 Servis", price: 549.00, oldPrice: null, rating: 4.7, reviews: 49, image: "img/Bcaa.jpg", macros: ["4000mg Beta-Alanin", "Kafeinsiz", "Saf Toz Form", "62 Servis"], description: "Kas içi karnosin seviyesini artırarak yüksek yoğunluklu setlerde yorgunluk eşiğini geciktiren saf beta-alanin." },
    { id: 19, name: "APEX Vitargo Pure Carb Fuel 1500g", category: "Kilo ve Hacim", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Hızlı Glikojen Yüklemesi • Mideyi Yormayan Moleküler Yapı", price: 699.00, oldPrice: null, rating: 4.9, reviews: 57, image: "img/Gainer.jpg", macros: ["68g Kompleks Karbonhidrat", "0g Şeker", "Hızlı Mide Geçişi", "20 Servis"], description: "Antrenman öncesi ve sonrası kas glikojen depolarını hızla dolduran yüksek moleküler ağırlıklı patentli karbonhidrat." },
    { id: 20, name: "APEX Maltodextrin Energy Carb 2000g", category: "Kilo ve Hacim", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Ekonomik Kalori & Enerji Desteği • 40 Servis", price: 449.00, oldPrice: null, rating: 4.7, reviews: 62, image: "img/Gainer.jpg", macros: ["48g Karbonhidrat", "192 kcal / Servis", "Kolay Karışım", "40 Servis"], description: "Kilo alma döneminde günlük kalori ihtiyacını pratik şekilde tamamlamak isteyen sporcular için saf maltodekstrin." },
    { id: 21, name: "APEX CreaMax Multi-Creatine Complex 300g", category: "Kreatin", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Monohidrat + HCL + Malat • 3'lü Kreatin Matrisi", price: 599.00, oldPrice: null, rating: 4.8, reviews: 81, image: "img/Creatine.jpg", macros: ["5000mg Kreatin Matrisi", "Su Tutumu Yapmaz", "Yüksek Emilim", "50 Servis"], description: "Üç farklı kreatin formunu bir araya getirerek maksimum ATP sentezi ve kuvvet artışı sağlayan gelişmiş formül." },
    { id: 22, name: "APEX Crea500 Pure Monohydrate 500g", category: "Kreatin", isCampaign: false, badge: "EKONOMİK BOY", badgeType: "default", subtitle: "100 Servis • %100 Mikronize Kreatin Monohidrat", price: 649.00, oldPrice: null, rating: 4.9, reviews: 112, image: "img/Creatine.jpg", macros: ["5000mg Kreatin", "100 Servis", "Aromasız", "200 Mesh"], description: "Uzun süreli kürler için 100 servislik dev boyutta sunulan, katkısız ve laboratuvar onaylı kreatin monohidrat." },
    { id: 23, name: "APEX Protein Pudding Gourmet 400g", category: "Protein", isCampaign: false, badge: "YENİ", badgeType: "default", subtitle: "Belçika Çikolatası • Pişirmeden 1 Dakikada Hazır • 21g Protein", price: 289.00, oldPrice: null, rating: 4.9, reviews: 94, image: "img/Bar.jpg", macros: ["21g Protein", "Düşük Yağ", "İlave Şekersiz", "10 Porsiyon"], description: "Soğuk süt veya su ile çırpıldığında saniyeler içinde kıvam alan, yüksek proteinli fit tatlı alternatifi." },
    { id: 24, name: "APEX Pure Whey Isolate 1800g", category: "Protein", isCampaign: false, badge: "%90 SAF İZOLE", badgeType: "default", subtitle: "CFM Mikro-Filtre • 27g Protein • 0.4g Şeker • 60 Servis", price: 1899.00, oldPrice: null, rating: 4.9, reviews: 138, image: "img/Whey.jpg", macros: ["27g İzole Protein", "6.3g BCAA", "Laktozsuz", "60 Servis"], description: "Definasyon dönemleri ve laktoz hassasiyeti olan sporcular için minimum yağ ve karbonhidrat içeren saf whey izolesi." },
    { id: 25, name: "APEX Clear Whey Isolate 900g", category: "Protein", isCampaign: false, badge: "FERAHLATICI", badgeType: "default", subtitle: "Şeftali Buz Çayı • Meyve Suyu Kıvamında Hafif Protein", price: 1699.00, oldPrice: null, rating: 4.8, reviews: 76, image: "img/Whey.jpg", macros: ["23g Protein", "96 kcal", "Süt Tadı Yok", "30 Servis"], description: "Klasik sütlü shake yerine soğuk meyve suyu ferahlığında tüketilebilen hidrolize berrak whey protein izolesi." },
    { id: 26, name: "APEX High Pro Vegan Protein 1000g", category: "Protein", isCampaign: false, badge: "%100 BİTKİSEL", badgeType: "default", subtitle: "Bezelye + Pirinç + Kabak Çekirdeği Proteini • 22g Protein", price: 1399.00, oldPrice: null, rating: 4.7, reviews: 53, image: "img/Whey.jpg", macros: ["22g Bitkisel Protein", "Tam Amino Profil", "Laktozsuz & Glutensiz", "33 Servis"], description: "Hayvansal ürün tüketmeyen sporcular için tam amino asit profiline sahip pürüzsüz içimli vegan protein karışımı." },
    { id: 27, name: "APEX Pro Complex Multi-Phase Protein 1800g", category: "Protein", isCampaign: false, badge: "KADEMELİ SALINIM", badgeType: "default", subtitle: "Whey + Kazein + Yumurta Albumini • 7 Saate Kadar Besleme", price: 1599.00, oldPrice: null, rating: 4.8, reviews: 67, image: "img/Whey.jpg", macros: ["25g Çoklu Protein", "Hızlı + Yavaş Emilim", "5.8g BCAA", "54 Servis"], description: "Hem antrenman sonrası hızlı onarım hem de öğün aralarında uzun süreli tokluk ve anti-katabolik etki sağlayan çok fazlı protein." },
    { id: 28, name: "APEX Clear Whey Tropical 900g", category: "Protein", isCampaign: false, badge: "YENİ AROMA", badgeType: "default", subtitle: "Limonata & Mango • 23g İzole Protein • 30 Servis", price: 1799.00, oldPrice: null, rating: 4.8, reviews: 42, image: "img/Whey.jpg", macros: ["23g Protein", "0.2g Yağ", "0.3g Şeker", "30 Servis"], description: "Yaz ayları ve yoğun kardiyo seansları sonrası buz gibi tüketebileceğiniz tropikal aromalı berrak whey protein." },
    { id: 29, name: "APEX ProEspresso Coffee Protein 1000g", category: "Protein", isCampaign: false, badge: "80MG KAFEİN", badgeType: "default", subtitle: "Gerçek Arabica Kahve + 22g Whey Protein • Sabah Enerjisi", price: 1499.00, oldPrice: null, rating: 4.9, reviews: 89, image: "img/Whey.jpg", macros: ["22g Protein", "80mg Doğal Kafein", "Gerçek Kahve Özü", "33 Servis"], description: "Sabah kahvesi keyfi ile günlük protein ihtiyacını tek bardakta birleştiren soğuk ve sıcak tüketime uygun proteinli kahve." },
    { id: 30, name: "APEX Protein Iced Matcha Latte 1000g", category: "Protein", isCampaign: false, badge: "JAPON MATCHA", badgeType: "default", subtitle: "Törensel Sınıf Matcha Yeşil Çay + 22g İzole Whey", price: 1499.00, oldPrice: null, rating: 4.8, reviews: 61, image: "img/Whey.jpg", macros: ["22g Protein", "Antioksidan Matcha", "L-Theanine Odak", "33 Servis"], description: "Sakin odaklanma sağlayan Japon matcha yeşil çayı ile yüksek kaliteli whey proteinin buluştuğu gurme fit içecek." }
];

const PRODUCT_URL_MAP = {
    1: "urun-high-pro-whey-protein.html",
    2: "urun-creatine-monohydrate.html",
    3: "urun-smash-pro-pre-workout.html",
    4: "urun-bcaa-eaa-recovery.html",
    5: "urun-mass-gainer-pro.html",
    6: "urun-thermo-burn-l-carnitine.html",
    7: "urun-daily-multi-vitamin-pro.html",
    8: "urun-zma-magnezyum-bisglisinat.html",
    9: "urun-crunch-protein-bar.html",
    10: "urun-titan-pro-shaker.html",
    11: "urun-heavyweight-oversize-tshirt.html",
    12: "urun-super-greens-detox.html",
    13: "urun-full-power-pro-paketi.html",
    14: "urun-citrulline-14.html",
    15: "urun-gh-up-15.html",
    16: "urun-eaa-16.html",
    17: "urun-l-glutamine-17.html",
    18: "urun-beta-alanine-18.html",
    19: "urun-vitargo-19.html",
    20: "urun-maltodextri-n-20.html",
    21: "urun-creamax-21.html",
    22: "urun-crea500-22.html",
    23: "urun-protei-n-pudi-ng-23.html",
    24: "urun-pure-isolate-24.html",
    25: "urun-apexlear-25.html",
    26: "urun-high-pro-vegan-26.html",
    27: "urun-pro-complex-protei-n-27.html",
    28: "urun-apexlear-28.html",
    29: "urun-proespresso-29.html",
    30: "urun-protei-n-iced-matcha-latte-30.html"
};

const PRODUCT_EXTRA_INFO = {
    1: { variants: ["Belçika Çikolatası (2000g)", "Kurabiye & Krema (2000g)", "Çilek Beyaz Çikolata (2000g)"], usage: "Antrenman sonrası 30g (1 ölçek) ürünü 250-300 ml su veya az yağlı süt ile karıştırarak tüketiniz.", table: [["Protein", "24.0 g"], ["Karbonhidrat", "2.1 g"], ["Şeker", "1.2 g"], ["Yağ", "1.8 g"], ["BCAA", "5.5 g"], ["Enerji", "121 kcal"]] },
    2: { variants: ["Aromasız (300g)", "Aromasız (500g)", "Limon Ferahlığı (300g)"], usage: "Günde 1 ölçek (5g) ürünü 200 ml su ile karıştırarak antrenman öncesi veya sonrası tüketiniz.", table: [["Kreatin Monohidrat", "5000 mg"], ["Mikronize Form", "200 Mesh"], ["Şeker", "0.0 g"], ["Servis", "5 g"], ["Enerji", "0 kcal"]] },
    3: { variants: ["Orman Meyveleri (390g)", "Karpuz & Nane (390g)", "Yeşil Elma (390g)"], usage: "Antrenmandan 20-30 dakika önce 1 ölçek (13g) ürünü 250 ml soğuk su ile karıştırıp içiniz.", table: [["L-Sitrülin Malat", "6000 mg"], ["Beta-Alanin", "3200 mg"], ["Kafein Susuz", "210 mg"], ["Taurin", "1000 mg"], ["Enerji", "18 kcal"]] },
    4: { variants: ["Yeşil Elma (420g)", "Karpuz (420g)", "Şeftali Buz Çayı (420g)"], usage: "Antrenman sırasında veya sonrasında 1 ölçek (12g) ürünü 300 ml soğuk su ile karıştırarak tüketiniz.", table: [["BCAA (4:1:1)", "7000 mg"], ["EAA Kompleks", "3000 mg"], ["B6 Vitamini", "1.4 mg"], ["Elektrolit", "450 mg"], ["Enerji", "24 kcal"]] },
    5: { variants: ["Kurabiye & Krema (3000g)", "Çikolata Fındık (3000g)", "Muz & Vanilya (3000g)"], usage: "Gün içinde öğün aralarında veya antrenman sonrası 3 ölçek (200g) ürünü 400 ml su veya süt ile karıştırınız.", table: [["Enerji", "780 kcal"], ["Protein", "38.0 g"], ["Karbonhidrat", "145.0 g"], ["Kreatin Monohidrat", "3000 mg"], ["Enzim", "DigeZyme"]] },
    6: { variants: ["Limon & Ananas (1000ml)", "Kırmızı Meyveler (1000ml)"], usage: "Kardiyo veya antrenmandan 20 dakika önce 1 ölçek (30 ml) ürünü doğrudan veya su ile tüketiniz.", table: [["L-Karnitin", "3000 mg"], ["Yeşil Çay Ekstresi", "200 mg"], ["Kafein", "100 mg"], ["B5 Vitamini", "6.0 mg"], ["Enerji", "12 kcal"]] },
    7: { variants: ["90 Kapsül", "180 Kapsül"], usage: "Günde 1 kapsül tercihen ana öğünle birlikte bol su ile alınız.", table: [["C Vitamini", "180 mg"], ["D3 Vitamini", "1000 IU"], ["Çinko", "15 mg"], ["Koenzim Q10", "30 mg"], ["B-Kompleks", "Tam Spektrum"]] },
    8: { variants: ["120 Kapsül"], usage: "Yatmadan 30-45 dakika önce 2 kapsül su ile alınız.", table: [["Magnezyum Bisglisinat", "250 mg"], ["Çinko Pikolinat", "15 mg"], ["B6 Vitamini", "10 mg"], ["Kapsül", "Bitkisel"]] },
    9: { variants: ["Fıstık Ezmesi & Karamel (12'li)", "Çikolata Brownie (12'li)"], usage: "Ara öğünlerde, antrenman sonrası veya tatlı ihtiyacında günde 1-2 bar tüketebilirsiniz.", table: [["Protein", "20.0 g"], ["Diyet Lif", "7.0 g"], ["İlave Şeker", "0.0 g"], ["Net Ağırlık", "60 g / Bar"], ["Enerji", "215 kcal"]] },
    10: { variants: ["Mat Siyah (700ml)", "Kırmızı Detay Siyah (700ml)"], usage: "Sıvı ve toz takviyelerinizi koyup kapağı sıkıca kapattıktan sonra 10-15 saniye çalkalayınız.", table: [["Hacim", "700 ml"], ["Malzeme", "BPA-Free PP + Paslanmaz Çelik"], ["Sızdırmazlık", "Kilitli Kapak"]] },
    11: { variants: ["Antrasit Siyah - S", "Antrasit Siyah - M", "Antrasit Siyah - L", "Antrasit Siyah - XL"], usage: "30°C'de benzer renklerle ters çevirerek yıkayınız; kurutma makinesi önerilmez.", table: [["Kumaş", "%100 Pamuk"], ["Gramaj", "280 GSM Heavyweight"], ["Kalıp", "Oversize Athletic Fit"]] },
    12: { variants: ["Yeşil Elma & Nane (240g)", "Doğal Meyve (240g)"], usage: "Sabahları aç karnına veya gün içinde 1 ölçek (8g) ürünü 250 ml soğuk su ile karıştırıp içiniz.", table: [["Yeşil Kompleks", "28 Süper Gıda"], ["Probiyotik & Enzim", "Aktif Kültür"], ["Servis", "30 Servis"], ["Enerji", "22 kcal"]] },
    13: { variants: ["Çikolata + Orman Meyvesi Paket", "Kurabiye + Orman Meyvesi Paket"], usage: "Paket içeriğindeki Whey, Kreatin ve Pre-Workout ürünlerinin kendi kullanım talimatlarını takip ediniz.", table: [["Paket İçeriği", "High Pro Whey 2kg + Creatine 300g + Smash 390g"], ["Hediye", "APEX Titan Shaker 700ml"], ["Kargo", "Ücretsiz Kargo"]] }
};

// 2. UYGULAMA DURUMU (STATE)
let state = {
    selectedCategory: "Tümü",
    searchQuery: "",
    sortBy: "featured",
    cart: JSON.parse(localStorage.getItem("apex_cart")) || [],
    user: JSON.parse(localStorage.getItem("apex_user")) || null
};

function getApexLang() {
    return localStorage.getItem("apex_lang") === "en" ? "en" : "tr";
}

function formatPrice(value) {
    return value.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " ₺";
}

function getApexProductPage(productId) {
    return PRODUCT_URL_MAP[productId] || `urun-high-pro-whey-protein.html?id=${productId}`;
}

function showToast(message) {
    let container = document.getElementById("toastContainer");
    if (!container) {
        container = document.createElement("div");
        container.id = "toastContainer";
        container.className = "toast-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success); margin-right: 8px;"></i>${message}`;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// 3. ANA SAYFA KATALOĞU (Sadece index.html üzerinde çalışır)
function renderProducts() {
    const productsGrid = document.getElementById("productsGrid");
    if (!productsGrid) return;

    const resultCount = document.getElementById("resultCount");
    const currentCategoryTitle = document.getElementById("currentCategoryTitle");
    const lang = getApexLang();

    let filtered = PRODUCTS.filter(product => {
        const matchesCat =
            state.selectedCategory === "Tümü" ||
            (state.selectedCategory === "Kampanyalar" && product.isCampaign) ||
            product.category.toLowerCase() === state.selectedCategory.toLowerCase();

        const q = state.searchQuery.trim().toLowerCase();
        const matchesSearch =
            q === "" ||
            product.name.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q) ||
            product.subtitle.toLowerCase().includes(q);

        return matchesCat && matchesSearch;
    });

    if (state.sortBy === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (state.sortBy === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (state.sortBy === "rating") filtered.sort((a, b) => b.rating - a.rating);

    if (currentCategoryTitle) {
        currentCategoryTitle.textContent = state.searchQuery
            ? `"${state.searchQuery.toUpperCase()}" ${lang === "en" ? "SEARCH RESULTS" : "ARAMA SONUÇLARI"}`
            : state.selectedCategory.toUpperCase();
    }
    if (resultCount) {
        resultCount.textContent = lang === "en" ? `${filtered.length} products listed` : `${filtered.length} ürün listeleniyor`;
    }

    if (filtered.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px; background: var(--bg-secondary); border-radius: 12px; border: 1px solid var(--border-color);">
                <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 14px;"></i>
                <h3>${lang === "en" ? "No products found matching your criteria." : "Aradığınız kriterlere uygun ürün bulunamadı."}</h3>
                <p style="color: var(--text-secondary); margin: 8px 0 18px 0;">${lang === "en" ? "Try a different keyword or view all products." : "Farklı bir anahtar kelime deneyebilir veya tüm ürünleri görüntüleyebilirsiniz."}</p>
                <button class="btn btn-primary" onclick="resetFilters()">${lang === "en" ? "SHOW ALL PRODUCTS" : "TÜM ÜRÜNLERİ GÖSTER"}</button>
            </div>
        `;
        return;
    }

    productsGrid.innerHTML = filtered.map(p => `
        <article class="product-card">
            ${p.badge ? `<span class="product-badge ${p.badgeType === 'sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
            <a class="product-img-wrap" href="${getApexProductPage(p.id)}">
                <img src="${p.image}" alt="${p.name}" loading="lazy">
                <span class="quick-view-hint"><i class="fa-regular fa-eye"></i> ${lang === "en" ? "View Product" : "Ürünü İncele"}</span>
            </a>
            <div class="product-body">
                <span class="product-cat">${p.category}</span>
                <h3 class="product-title"><a href="${getApexProductPage(p.id)}">${p.name}</a></h3>
                <p class="product-subtitle">${p.subtitle}</p>
                <div class="product-meta">
                    <span class="rating-stars"><i class="fa-solid fa-star"></i> ${p.rating} (${p.reviews})</span>
                    <span><i class="fa-solid fa-check" style="color: var(--success);"></i> ${lang === "en" ? "In Stock" : "Stokta"}</span>
                </div>
                <div class="product-footer">
                    <div class="price-box">
                        ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
                        <span class="current-price">${formatPrice(p.price)}</span>
                    </div>
                    <button class="add-to-cart-btn" onclick="addToCart(${p.id})">
                        <i class="fa-solid fa-cart-plus"></i> ${lang === "en" ? "ADD TO CART" : "SEPETE EKLE"}
                    </button>
                </div>
            </div>
        </article>
    `).join("");
}

function filterByCategory(categoryName) {
    state.selectedCategory = categoryName;
    state.searchQuery = "";
    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    if (searchInput) searchInput.value = "";
    if (clearSearchBtn) clearSearchBtn.classList.remove("visible");

    document.querySelectorAll(".cat-item, .pill-btn").forEach(btn => {
        if (btn.dataset.category) {
            btn.classList.toggle("active", btn.dataset.category === categoryName);
        }
    });

    closeAllDrawers();
    renderProducts();

    const section = document.getElementById("productsSection");
    if (section) section.scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetFilters() {
    filterByCategory("Tümü");
}

function closeAllDrawers() {
    const categoryDrawer = document.getElementById("categoryDrawer");
    const cartPanel = document.getElementById("cartPanel");
    const drawerOverlay = document.getElementById("drawerOverlay");
    if (categoryDrawer) categoryDrawer.classList.remove("active");
    if (cartPanel) cartPanel.classList.remove("active");
    if (drawerOverlay) drawerOverlay.classList.remove("active");
}

// 4. SEPET YÖNETİMİ (Tüm sayfalarda güvenli çalışır)
function saveCart() {
    localStorage.setItem("apex_cart", JSON.stringify(state.cart));
    updateCartUI();
}

function addToCart(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = state.cart.find(item => item.id === productId);
    if (existing) existing.qty += 1;
    else state.cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, qty: 1 });

    saveCart();
    const lang = getApexLang();
    showToast(lang === "en"
        ? `<strong>${product.name}</strong> added to cart!`
        : `<strong>${product.name}</strong> sepete eklendi!`);
}

function changeCartQty(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter(i => i.id !== productId);
    saveCart();
}

function removeFromCart(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    saveCart();
}

function updateCartUI() {
    const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const freeShippingThreshold = 1000;
    const shippingCost = (subtotal === 0 || subtotal >= freeShippingThreshold) ? 0 : 49.90;
    const grandTotal = subtotal + shippingCost;

    const cartBadge = document.getElementById("cartBadge");
    const panelCartCount = document.getElementById("panelCartCount");
    const headerCartTotal = document.getElementById("headerCartTotal");
    const shippingFill = document.getElementById("shippingFill");
    const shippingText = document.getElementById("shippingText");
    const container = document.getElementById("cartItemsContainer");

    if (cartBadge) cartBadge.textContent = totalCount;
    if (panelCartCount) panelCartCount.textContent = totalCount;
    if (headerCartTotal) headerCartTotal.textContent = formatPrice(subtotal);

    if (shippingFill) {
        const progressPercent = Math.min(100, (subtotal / freeShippingThreshold) * 100);
        shippingFill.style.width = `${progressPercent}%`;
    }
    if (shippingText) {
        if (subtotal >= freeShippingThreshold) {
            shippingText.innerHTML = `<i class="fa-solid fa-circle-check" style="color: var(--success);"></i> Tebrikler! <strong>Ücretsiz Kargo</strong> kazandınız!`;
        } else {
            const remaining = freeShippingThreshold - subtotal;
            shippingText.innerHTML = `Ücretsiz kargo için <strong>${formatPrice(remaining)}</strong> daha ürün ekleyin!`;
        }
    }

    if (container) {
        if (state.cart.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 50px 10px; color: var(--text-secondary);">
                    <i class="fa-solid fa-bag-shopping" style="font-size: 2.5rem; color: var(--text-muted); margin-bottom: 12px;"></i>
                    <p>Sepetiniz şu anda boş.</p>
                    <small>Performansını artıracak ürünleri hemen keşfet!</small>
                </div>
            `;
        } else {
            container.innerHTML = state.cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}">
                    <div class="cart-item-info">
                        <h5>${item.name}</h5>
                        <div class="item-price">${formatPrice(item.price * item.qty)}</div>
                        <div class="qty-controls">
                            <button onclick="changeCartQty(${item.id}, -1)">-</button>
                            <span>${item.qty}</span>
                            <button onclick="changeCartQty(${item.id}, 1)">+</button>
                        </div>
                    </div>
                    <button class="remove-item-btn" onclick="removeFromCart(${item.id})" title="Ürünü Sil">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            `).join("");
        }
    }

    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartShipping = document.getElementById("cartShipping");
    const cartGrandTotal = document.getElementById("cartGrandTotal");
    const checkoutModalTotal = document.getElementById("checkoutModalTotal");
    if (cartSubtotal) cartSubtotal.textContent = formatPrice(subtotal);
    if (cartShipping) cartShipping.textContent = shippingCost === 0 ? "ÜCRETSİZ" : formatPrice(shippingCost);
    if (cartGrandTotal) cartGrandTotal.textContent = formatPrice(grandTotal);
    if (checkoutModalTotal) checkoutModalTotal.textContent = formatPrice(grandTotal);
}

// 5. HIZLI ÖNİZLEME & MODALLAR
function openProductDetail(productId) {
    const p = PRODUCTS.find(item => item.id === productId);
    if (!p) return;

    const detailContent = document.getElementById("productDetailContent");
    if (!detailContent) {
        window.location.href = getApexProductPage(productId);
        return;
    }

    const lang = getApexLang();
    detailContent.innerHTML = `
        <div class="detail-grid">
            <div>
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div>
                <span class="section-tag">${p.category.toUpperCase()}</span>
                <h2 style="font-family: var(--font-heading); font-size: 1.5rem; margin-bottom: 8px;">${p.name}</h2>
                <div style="color: var(--warning); font-size: 0.85rem; margin-bottom: 12px;">
                    <i class="fa-solid fa-star"></i> ${p.rating} / 5.0 (${p.reviews} ${lang === "en" ? "Verified Reviews" : "Doğrulanmış Sporcu Yorumu"})
                </div>
                <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 14px;">${p.description}</p>
                <div class="nutrition-pills">
                    ${p.macros.map(m => `<span><i class="fa-solid fa-check" style="color: var(--accent);"></i> ${m}</span>`).join("")}
                </div>
                <div style="margin: 18px 0;">
                    ${p.oldPrice ? `<span class="old-price" style="font-size: 0.95rem;">${formatPrice(p.oldPrice)}</span>` : ''}
                    <div class="current-price" style="font-size: 1.7rem;">${formatPrice(p.price)}</div>
                </div>
                <div style="display:flex; gap:10px; flex-wrap:wrap;">
                    <button class="btn btn-primary" onclick="addToCart(${p.id}); closeModal('productDetailModal');">
                        <i class="fa-solid fa-cart-plus"></i> ${lang === "en" ? "ADD TO CART" : "SEPETE EKLE"}
                    </button>
                    <a href="${getApexProductPage(p.id)}" class="btn btn-outline">
                        <i class="fa-solid fa-up-right-from-square"></i> ${lang === "en" ? "Open Full Page" : "Ürün Sayfasına Git"}
                    </a>
                </div>
            </div>
        </div>
    `;
    openModal("productDetailModal");
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");
    const tabLogin = document.getElementById("tabLogin");
    const tabRegister = document.getElementById("tabRegister");
    if (!loginForm || !registerForm) return;

    if (tab === "login") {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
        if (tabLogin) tabLogin.classList.add("active");
        if (tabRegister) tabRegister.classList.remove("active");
    } else {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
        if (tabLogin) tabLogin.classList.remove("active");
        if (tabRegister) tabRegister.classList.add("active");
    }
}

function logoutUser() {
    state.user = null;
    localStorage.removeItem("apex_user");
    updateAccountUI();
    showToast("Hesabınızdan güvenli çıkış yapıldı.");
}

function updateAccountUI() {
    const authFormsView = document.getElementById("authFormsView");
    const userProfileView = document.getElementById("userProfileView");
    const headerUserLabel = document.getElementById("headerUserLabel");
    if (!headerUserLabel) return;

    if (state.user) {
        if (authFormsView) authFormsView.style.display = "none";
        if (userProfileView) userProfileView.style.display = "block";
        const pName = document.getElementById("profileNameDisplay");
        const pEmail = document.getElementById("profileEmailDisplay");
        if (pName) pName.textContent = state.user.name;
        if (pEmail) pEmail.textContent = state.user.email;
        headerUserLabel.textContent = state.user.name;
    } else {
        if (authFormsView) authFormsView.style.display = "block";
        if (userProfileView) userProfileView.style.display = "none";
        headerUserLabel.textContent = getApexLang() === "en" ? "Account" : "Hesabım";
    }
}

const LEGAL_TEXTS = {
    kalite: { title: "Kalite ve Analiz Sertifikaları", body: "Üretim tesislerimiz ISO 22000 Gıda Güvenliği Yönetim Sistemi ve GMP (İyi Üretim Uygulamaları) sertifikalarına sahiptir. Her parti üretimde protein oranları ve aktif bileşen miktarları doğrulanır." },
    kariyer: { title: "Bize Katıl & Kariyer", body: "Sporu yaşam tarzı haline getirmiş gıda mühendisleri, spor diyetisyenleri ve dijital pazarlama uzmanları arıyoruz. Özgeçmişini kariyer@apexnutrition.com adresine iletebilirsin." },
    bayilik: { title: "Bayilik ve Kurumsal Satış", body: "Spor salonları, supplement mağazaları ve e-ticaret iş ortaklarımız için özel toptan fiyatlandırma ve stand desteği sunuyoruz." },
    uyelik: { title: "Üyelik Sözleşmesi", body: "APEX Nutrition web sitesine üye olan kullanıcılar, kişisel verilerinin güvenliği ve sipariş süreçlerinin yürütülmesi kapsamında işbu üyelik koşullarını kabul etmiş sayılır." },
    mesafeli: { title: "Mesafeli Satış Sözleşmesi", body: "6502 sayılı Tüketicinin Korunması Hakkında Kanun ve Mesafeli Sözleşmeler Yönetmeliği uyarınca alıcı ve satıcının hak ve yükümlülüklerini düzenler." },
    kvkk: { title: "KVKK ve Gizlilik Politikası", body: "6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında verileriniz 256-bit SSL şifreleme ile korunmakta olup üçüncü taraflarla izinsiz paylaşılmaz." },
    iade: { title: "İptal ve İade Koşulları", body: "Ambalajı açılmamış, güvenlik bandı zarar görmemiş tüm ürünleri teslim tarihinden itibaren 14 gün içerisinde koşulsuz iade edebilirsiniz." },
    cerez: { title: "Çerez (Cookie) Politikası", body: "Sepetinizin korunması ve size özel ürün önerileri sunulması amacıyla tarayıcı çerezleri kullanılmaktadır." }
};

function openLegalModal(key) {
    const item = LEGAL_TEXTS[key];
    if (!item) return;
    const titleEl = document.getElementById("legalModalTitle");
    const bodyEl = document.getElementById("legalModalBody");
    if (titleEl) titleEl.textContent = item.title;
    if (bodyEl) bodyEl.innerHTML = `<p style="color: var(--text-secondary); line-height: 1.7;">${item.body}</p>`;
    openModal("legalModal");
}

function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.add("active");
}

function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
}

// 6. TEMA & ÇOK DİLLİ ÇEVİRİ SİSTEMİ (TR / EN)
function applyApexTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-theme", isLight);
    localStorage.setItem("apex_theme", isLight ? "light" : "dark");
    const themeBtnText = document.getElementById("themeBtnText");
    if (themeBtnText) {
        const lang = getApexLang();
        themeBtnText.textContent = isLight
            ? (lang === "en" ? "Dark Mode" : "Koyu Tema")
            : (lang === "en" ? "Light Mode" : "Açık Tema");
    }
}

const I18N_DICTIONARY = {
    "Açık Tema": "Light Mode",
    "Koyu Tema": "Dark Mode",
    "Mağazaya Dön": "Back to Store",
    "Mağazaya dön": "Back to Store",
    "Kategoriye Dön": "Back to Category",
    "Ana Sayfa": "Home",
    "Kategoriler": "Categories",
    "Kategoriler Sayfası": "Categories Page",
    "Örnek Ürün Sayfası": "Sample Product Page",
    "Hakkında": "About",
    "Hakkımızda": "About Us",
    "Neden APEX?": "Why APEX?",
    "Taahhütlerimiz": "Our Commitments",
    "İletişim": "Contact",
    "Bize yaz": "Write to us",
    "Ad soyad": "Full name",
    "E-posta": "Email",
    "Konu": "Subject",
    "Mesaj": "Message",
    "Mesajı gönder": "Send message",
    "Sık sorulan sorular": "Frequently asked questions",
    "ÜRÜN LİSTESİ": "PRODUCT LIST",
    "ÜRÜNLER": "PRODUCTS",
    "TÜM ÜRÜNLER": "ALL PRODUCTS",
    "Tüm Ürünler": "All Products",
    "Kampanyalar": "Campaigns",
    "Protein": "Protein",
    "Kreatin": "Creatine",
    "Pre-Workout": "Pre-Workout",
    "Amino Asit": "Amino Acids",
    "Kilo ve Hacim": "Mass & Volume",
    "Yağ Yakımı": "Fat Loss",
    "Yağ Yakımı ve Kilo Vermek": "Fat Loss & Weight Control",
    "Vitaminler": "Vitamins",
    "Kapsül & Tablet": "Capsules & Tablets",
    "Kapsül ve Tabletler": "Capsules & Tablets",
    "Atıştırmalık": "Snacks",
    "Spor Aksesuarları": "Sports Accessories",
    "Aksesuarlar": "Accessories",
    "Giyim": "Apparel",
    "Mikrogıdalar": "Supergreens",
    "SEPETE EKLE": "ADD TO CART",
    "Öne Çıkanlar": "Featured",
    "Fiyat: Düşükten Yükseğe": "Price: Low to High",
    "Fiyat: Yüksekten Düşüğe": "Price: High to Low",
    "En Yüksek Puan": "Top Rated",
    "Hesabım": "Account",
    "Sepetim": "My Cart",
    "Giriş Yap / Üye Ol": "Sign In / Register",
    "KATEGORİLER": "CATEGORIES",
    "YENİ NESİL SPORCU BESLENMESİ": "NEXT-GEN SPORTS NUTRITION",
    "MAKSİMUM GÜÇ.": "MAXIMUM POWER.",
    "SIFIR BAHANE.": "ZERO EXCUSES.",
    "ÜRÜNLERİ KEŞFET": "EXPLORE PRODUCTS",
    "KOLEKSİYONLARI İNCELE": "VIEW COLLECTIONS",
    "Saf Hammadde": "Pure Raw Materials",
    "Özel Formülasyon": "Custom Formulations",
    "Mutlu Sporcu": "Happy Athletes",
    "HEDEFİNE GÖRE SEÇ": "CHOOSE BY GOAL",
    "APEX KOLEKSİYONLARINI KEŞFET": "DISCOVER APEX COLLECTIONS",
    "GÜÇ & HİPERTROFİ SERİSİ": "STRENGTH & HYPERTROPHY SERIES",
    "PRE-WORKOUT & FOCUS": "PRE-WORKOUT & FOCUS",
    "SERİYİ İNCELE": "EXPLORE SERIES",
    "POPÜLER KATEGORİLER": "POPULAR CATEGORIES",
    "KURUMSAL": "CORPORATE",
    "SÖZLEŞMELER & YASAL": "POLICIES & LEGAL"
};

function applyApexLang(lang) {
    const targetLang = lang === "en" ? "en" : "tr";
    localStorage.setItem("apex_lang", targetLang);
    document.documentElement.lang = targetLang;

    const langBtnText = document.getElementById("langBtnText");
    if (langBtnText) langBtnText.textContent = targetLang === "tr" ? "EN" : "TR";

    document.querySelectorAll("[data-tr][data-en]").forEach(el => {
        const value = el.getAttribute(`data-${targetLang}`);
        if (value !== null) el.textContent = value;
    });

    const reverseDict = Object.fromEntries(Object.entries(I18N_DICTIONARY).map(([tr, en]) => [en, tr]));
    const activeDict = targetLang === "en" ? I18N_DICTIONARY : reverseDict;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
        const raw = node.nodeValue.trim();
        if (raw && activeDict[raw]) {
            node.nodeValue = node.nodeValue.replace(raw, activeDict[raw]);
        }
    }

    document.querySelectorAll("option").forEach(opt => {
        const raw = opt.textContent.trim();
        if (activeDict[raw]) opt.textContent = activeDict[raw];
    });

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.placeholder = targetLang === "en"
            ? "Search anything... (e.g. Protein, Creatine, Smash)"
            : "Bir şeyler ara... (örn: Protein, Kreatin, Smash)";
    }

    applyApexTheme(localStorage.getItem("apex_theme") || "dark");
    renderProducts();
    updateAccountUI();
    renderSingleProductPageIfPresent();
    renderCategoryPageIfPresent();
}

// 7. TEKİL ÜRÜN DETAY SAYFASI DOLDURUCU (urun-*.html)
function renderSingleProductPageIfPresent() {
    const mount = document.getElementById("singleProductPageMount");
    if (!mount) return;

    const pid = Number(document.documentElement.getAttribute("data-product-id") || new URLSearchParams(window.location.search).get("id") || 1);
    const p = PRODUCTS.find(item => item.id === pid) || PRODUCTS[0];
    const lang = getApexLang();

    const extra = PRODUCT_EXTRA_INFO[p.id] || {
        variants: ["300g / 30 Servis", "500g / 50 Servis"],
        usage: "Antrenman öncesi veya sonrasında 1 ölçek ürünü 250-300 ml soğuk su ile karıştırarak tüketiniz.",
        table: p.macros.map((m, idx) => [`Aktif Bileşen ${idx + 1}`, m])
    };
    let selectedVariant = extra.variants[0];

    mount.innerHTML = `
        <div class="product-page-card">
            <div class="product-page-gallery">
                <img src="${p.image}" alt="${p.name}">
            </div>
            <div>
                <span class="section-tag">${p.category.toUpperCase()}</span>
                <h1 style="font-family: var(--font-heading); font-size: 1.8rem; margin: 6px 0 10px;">${p.name}</h1>
                <div style="color: var(--warning); font-size: 0.9rem; margin-bottom: 12px;">
                    <i class="fa-solid fa-star"></i> ${p.rating} / 5.0 (${p.reviews} ${lang === "en" ? "Verified Athlete Reviews" : "Doğrulanmış Sporcu Yorumu"})
                </div>
                <p style="color: var(--text-secondary); margin-bottom: 14px; line-height: 1.65;">${p.description}</p>
                <div class="nutrition-pills" style="margin-bottom: 16px;">
                    ${p.macros.map(m => `<span><i class="fa-solid fa-check" style="color: var(--accent);"></i> ${m}</span>`).join("")}
                </div>
                <div class="variant-group">
                    <label>${lang === "en" ? "Option / Flavor" : "Seçenek / Aroma"}</label>
                    <div class="variant-chips" id="variantChips">
                        ${extra.variants.map((v, i) => `<button type="button" class="variant-chip ${i === 0 ? 'active' : ''}" data-variant="${v}">${v}</button>`).join("")}
                    </div>
                </div>
                <div style="margin: 18px 0;">
                    ${p.oldPrice ? `<span class="old-price" style="font-size: 1rem; margin-right: 8px;">${formatPrice(p.oldPrice)}</span>` : ''}
                    <span class="current-price" style="font-size: 1.7rem;">${formatPrice(p.price)}</span>
                </div>
                <div style="display:flex; gap:12px; flex-wrap:wrap;">
                    <button type="button" class="add-to-cart-btn" id="detailPageAddBtn">
                        <i class="fa-solid fa-cart-plus"></i> ${lang === "en" ? "ADD TO CART" : "SEPETE EKLE"}
                    </button>
                    <a href="kategori-tumu.html" class="btn btn-outline">
                        ${lang === "en" ? "All Products" : "Tüm Ürünleri Gör"}
                    </a>
                </div>
                <p style="margin-top: 18px; color: var(--text-secondary); font-size: 0.92rem; line-height: 1.6;">
                    <strong>${lang === "en" ? "Suggested Use:" : "Kullanım Önerisi:"}</strong> ${extra.usage}
                </p>
                <div class="nutrition-table-wrap">
                    <table class="nutrition-table">
                        <thead>
                            <tr>
                                <th>${lang === "en" ? "Nutrition / Contents" : "Besin / İçerik"}</th>
                                <th>${lang === "en" ? "Value" : "Değer"}</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${extra.table.map(([k, v]) => `<tr><td>${k}</td><td><strong>${v}</strong></td></tr>`).join("")}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        <div class="calc-box">
            <h3>${lang === "en" ? "Daily Protein & Creatine Calculator" : "Günlük Protein & Kreatin İhtiyacı Hesaplayıcı"}</h3>
            <div class="calc-grid">
                <div>
                    <label>${lang === "en" ? "Your Weight (kg)" : "Kilonuz (kg)"}</label>
                    <input type="number" id="calcWeight" value="75" min="35" max="200">
                </div>
                <div>
                    <label>${lang === "en" ? "Goal" : "Hedef"}</label>
                    <select id="calcGoal">
                        <option value="1.8">${lang === "en" ? "Muscle Growth (1.8g/kg)" : "Kas Gelişimi (1.8g/kg)"}</option>
                        <option value="2.0">${lang === "en" ? "Intense Hypertrophy (2.0g/kg)" : "Yoğun Hipertrofi (2.0g/kg)"}</option>
                        <option value="1.6">${lang === "en" ? "Cutting / Fat Loss (1.6g/kg)" : "Definasyon (1.6g/kg)"}</option>
                    </select>
                </div>
                <div>
                    <button type="button" class="btn btn-primary" id="calcBtn">${lang === "en" ? "Calculate" : "Hesapla"}</button>
                </div>
            </div>
            <div class="calc-result" id="calcOutput">
                ${lang === "en"
                    ? "Estimated daily protein need: <strong>135 g</strong> • Recommended creatine: <strong>5 g</strong>"
                    : "Günlük tahmini protein ihtiyacın: <strong>135 g</strong> • Önerilen kreatin: <strong>5 g</strong>"}
            </div>
        </div>
    `;

    mount.querySelectorAll(".variant-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            mount.querySelectorAll(".variant-chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            selectedVariant = chip.dataset.variant;
        });
    });

    const addBtn = document.getElementById("detailPageAddBtn");
    if (addBtn) {
        addBtn.addEventListener("click", () => {
            addToCart(p.id);
            showToast(`${p.name} (${selectedVariant}) ${lang === "en" ? "added to cart!" : "sepete eklendi!"}`);
        });
    }

    const calcBtn = document.getElementById("calcBtn");
    if (calcBtn) {
        calcBtn.addEventListener("click", () => {
            const w = Number(document.getElementById("calcWeight").value) || 75;
            const mult = Number(document.getElementById("calcGoal").value) || 1.8;
            const prot = Math.round(w * mult);
            document.getElementById("calcOutput").innerHTML = lang === "en"
                ? `Estimated daily protein need: <strong>${prot} g</strong> • Recommended creatine: <strong>5 g</strong>`
                : `Günlük tahmini protein ihtiyacın: <strong>${prot} g</strong> • Önerilen kreatin: <strong>5 g</strong>`;
        });
    }
}

// 8. KATEGORİ SAYFALARI DOLDURUCU (kategori-*.html)
function renderCategoryPageIfPresent() {
    const grid = document.getElementById("categoryPageGrid");
    if (!grid) return;

    const lang = getApexLang();
    const catKey = document.documentElement.getAttribute("data-category-key") || "Tümü";
    let items = PRODUCTS.filter(p =>
        catKey === "Tümü" ||
        (catKey === "Kampanyalar" && p.isCampaign) ||
        p.category.toLowerCase() === catKey.toLowerCase()
    );

    const sortEl = document.getElementById("catSortSelect");
    const drawList = () => {
        const sorted = [...items];
        if (sortEl) {
            if (sortEl.value === "price-asc") sorted.sort((a, b) => a.price - b.price);
            else if (sortEl.value === "price-desc") sorted.sort((a, b) => b.price - a.price);
            else if (sortEl.value === "rating") sorted.sort((a, b) => b.rating - a.rating);
        }
        const countEl = document.getElementById("catResultCount");
        if (countEl) {
            countEl.textContent = lang === "en" ? `${sorted.length} products listed` : `${sorted.length} ürün listeleniyor`;
        }

        grid.innerHTML = sorted.map(p => `
            <article class="product-card">
                ${p.badge ? `<span class="product-badge ${p.badgeType === 'sale' ? 'sale' : ''}">${p.badge}</span>` : ''}
                <a class="product-img-wrap" href="${getApexProductPage(p.id)}">
                    <img src="${p.image}" alt="${p.name}" loading="lazy">
                    <span class="quick-view-hint"><i class="fa-regular fa-eye"></i> ${lang === "en" ? "Product Page" : "Ürün Sayfası"}</span>
                </a>
                <div class="product-body">
                    <span class="product-cat">${p.category}</span>
                    <h3 class="product-title"><a href="${getApexProductPage(p.id)}">${p.name}</a></h3>
                    <p class="product-subtitle">${p.subtitle}</p>
                    <div class="product-meta">
                        <span class="rating-stars"><i class="fa-solid fa-star"></i> ${p.rating} (${p.reviews})</span>
                        <span><i class="fa-solid fa-check" style="color: var(--success);"></i> ${lang === "en" ? "In Stock" : "Stokta"}</span>
                    </div>
                    <div class="product-footer">
                        <div class="price-box">
                            ${p.oldPrice ? `<span class="old-price">${formatPrice(p.oldPrice)}</span>` : ''}
                            <span class="current-price">${formatPrice(p.price)}</span>
                        </div>
                        <button type="button" class="add-to-cart-btn" onclick="addToCart(${p.id})">
                            <i class="fa-solid fa-cart-plus"></i> ${lang === "en" ? "ADD TO CART" : "SEPETE EKLE"}
                        </button>
                    </div>
                </div>
            </article>
        `).join("");
    };

    if (sortEl && !sortEl.dataset.bound) {
        sortEl.dataset.bound = "1";
        sortEl.addEventListener("change", drawList);
    }
    drawList();
}

// 9. BAŞLATMA VE OLAY DİNLEYİCİLERİ (TÜM SAYFALAR İÇİN GÜVENLİ)
document.addEventListener("DOMContentLoaded", () => {
    // Arama kutusu (varsa bağla)
    const searchInput = document.getElementById("searchInput");
    const clearSearchBtn = document.getElementById("clearSearchBtn");
    const searchDropdown = document.getElementById("searchDropdown");

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const val = e.target.value;
            state.searchQuery = val;
            if (val.trim().length > 0) {
                if (clearSearchBtn) clearSearchBtn.classList.add("visible");
                if (searchDropdown) {
                    const q = val.trim().toLowerCase();
                    const matches = PRODUCTS.filter(p =>
                        p.name.toLowerCase().includes(q) ||
                        p.category.toLowerCase().includes(q) ||
                        p.subtitle.toLowerCase().includes(q)
                    ).slice(0, 5);

                    searchDropdown.innerHTML = matches.length === 0
                        ? `<div style="padding: 14px; font-size: 0.84rem; color: var(--text-secondary);">"${q}" için eşleşen ürün bulunamadı.</div>`
                        : matches.map(m => `
                            <a class="search-result-item" href="${getApexProductPage(m.id)}">
                                <img src="${m.image}" alt="${m.name}">
                                <div class="search-result-info">
                                    <h5>${m.name}</h5>
                                    <span>${m.category} • <strong style="color: var(--accent);">${formatPrice(m.price)}</strong></span>
                                </div>
                                <i class="fa-solid fa-arrow-up-right-from-square" style="color: var(--text-muted); font-size: 0.8rem;"></i>
                            </a>
                        `).join("");
                    searchDropdown.classList.add("active");
                }
            } else {
                if (clearSearchBtn) clearSearchBtn.classList.remove("visible");
                if (searchDropdown) searchDropdown.classList.remove("active");
            }
            renderProducts();
        });
    }

    if (clearSearchBtn) {
        clearSearchBtn.addEventListener("click", () => {
            state.searchQuery = "";
            if (searchInput) searchInput.value = "";
            clearSearchBtn.classList.remove("visible");
            if (searchDropdown) searchDropdown.classList.remove("active");
            renderProducts();
        });
    }

    document.addEventListener("click", (e) => {
        if (searchDropdown && !e.target.closest(".search-wrapper")) {
            searchDropdown.classList.remove("active");
        }
    });

    const sortSelect = document.getElementById("sortSelect");
    if (sortSelect) {
        sortSelect.addEventListener("change", (e) => {
            state.sortBy = e.target.value;
            renderProducts();
        });
    }

    // Çekmeceler ve Modallar (varsa bağla)
    const drawerOverlay = document.getElementById("drawerOverlay");
    const categoryDrawer = document.getElementById("categoryDrawer");
    const cartPanel = document.getElementById("cartPanel");

    const openDrawerBtn = document.getElementById("openDrawerBtn");
    if (openDrawerBtn && categoryDrawer && drawerOverlay) {
        openDrawerBtn.addEventListener("click", () => {
            categoryDrawer.classList.add("active");
            drawerOverlay.classList.add("active");
        });
    }

    const closeDrawerBtn = document.getElementById("closeDrawerBtn");
    if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", closeAllDrawers);

    const openCartBtn = document.getElementById("openCartBtn");
    if (openCartBtn && cartPanel && drawerOverlay) {
        openCartBtn.addEventListener("click", () => {
            cartPanel.classList.add("active");
            drawerOverlay.classList.add("active");
        });
    }

    const closeCartBtn = document.getElementById("closeCartBtn");
    if (closeCartBtn) closeCartBtn.addEventListener("click", closeAllDrawers);
    if (drawerOverlay) drawerOverlay.addEventListener("click", closeAllDrawers);

    document.querySelectorAll(".cat-item, .pill-btn").forEach(btn => {
        if (btn.dataset.category) {
            btn.addEventListener("click", () => filterByCategory(btn.dataset.category));
        }
    });

    const resetHomeBtn = document.getElementById("resetHomeBtn");
    if (resetHomeBtn) {
        resetHomeBtn.addEventListener("click", (e) => {
            e.preventDefault();
            resetFilters();
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    const proceedCheckoutBtn = document.getElementById("proceedCheckoutBtn");
    if (proceedCheckoutBtn) {
        proceedCheckoutBtn.addEventListener("click", () => {
            if (state.cart.length === 0) {
                showToast("Ödeme adımına geçmek için önce sepetinize ürün eklemelisiniz.");
                return;
            }
            closeAllDrawers();
            openModal("checkoutModal");
        });
    }

    const checkoutForm = document.getElementById("checkoutForm");
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();
            state.cart = [];
            saveCart();
            closeModal("checkoutModal");
            showToast("Siparişiniz başarıyla alındı! APEX hazırlık ekibimiz paketinizi hazırlıyor.");
        });
    }

    const openAccountBtn = document.getElementById("openAccountBtn");
    if (openAccountBtn) {
        openAccountBtn.addEventListener("click", () => {
            updateAccountUI();
            openModal("accountModal");
        });
    }

    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("loginEmail").value;
            const name = email.split("@")[0].toUpperCase();
            state.user = { name, email };
            localStorage.setItem("apex_user", JSON.stringify(state.user));
            updateAccountUI();
            closeModal("accountModal");
            showToast(`Hoş geldin, ${name}!`);
        });
    }

    const registerForm = document.getElementById("registerForm");
    if (registerForm) {
        registerForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("regName").value;
            const email = document.getElementById("regEmail").value;
            state.user = { name, email };
            localStorage.setItem("apex_user", JSON.stringify(state.user));
            updateAccountUI();
            closeModal("accountModal");
            showToast(`APEX Club üyeliğin oluşturuldu, hoş geldin ${name}!`);
        });
    }

    const newsletterForm = document.getElementById("newsletterForm");
    if (newsletterForm) {
        newsletterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const email = document.getElementById("newsletterEmail").value;
            document.getElementById("newsletterEmail").value = "";
            showToast(`Tebrikler! ${email} adresine %15 indirim kodun (APEX15) gönderildi.`);
        });
    }

    // Tema ve Dil Butonları (Tüm sayfalarda çalışır)
    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const next = document.body.classList.contains("light-theme") ? "dark" : "light";
            applyApexTheme(next);
        });
    }

    const langBtn = document.getElementById("langToggleBtn");
    if (langBtn) {
        langBtn.addEventListener("click", () => {
            const cur = getApexLang();
            applyApexLang(cur === "tr" ? "en" : "tr");
        });
    }

    // Başlangıç durumunu uygula
    updateCartUI();
    applyApexTheme(localStorage.getItem("apex_theme") || "dark");
    applyApexLang(localStorage.getItem("apex_lang") || "tr");
});