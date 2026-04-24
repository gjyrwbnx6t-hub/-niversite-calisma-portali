// icerikler.js dosyası
const dersIcerikleri = {
    
    "Makasıdü'ş-Şeria": [
        { arapca: "المقاصد", turkce: "Gayeler / Maksatlar" },
        { arapca: "المصلحة", turkce: "Maslahat / Fayda" },
        { arapca: "المفسدة", turkce: "Mefsedet / Zarar" },
        { arapca: "جلب المصالح", turkce: "Faydaları Çekmek (Sağlamak)" },
        { arapca: "درء المفاسد", turkce: "Zararları Uzaklaştırmak" },
        { arapca: "الضرورة", turkce: "Zaruret / Zorunluluk" },
        { arapca: "حفظ الدين", turkce: "Dinin Korunması" },
        { arapca: "حفظ النفس", turkce: "Canın Korunması" },
        { arapca: "حفظ العقل", turkce: "Aklın Korunması" },
        { arapca: "حفظ النسل", turkce: "Neslin Korunması" },
        { arapca: "حفظ المال", turkce: "Malın Korunması" },
        { arapca: "الضروريات الخمس", turkce: "Zaruriyyat-ı Hamse" }
    ],

    "İslam ve Çevre": [
        { arapca: "البيئة", turkce: "Çevre" },
        { arapca: "الاستخلاف", turkce: "Halifelik / Yeryüzü Sorumluluğu" },
        { arapca: "التوازن", turkce: "Denge" },
        { arapca: "إعمار الأرض", turkce: "Yeryüzünü İmar Etmek" },
        { arapca: "النظافة", turkce: "Temizlik" },
        { arapca: "التلوث", turkce: "Kirlilik" },
        { arapca: "الإسراف", turkce: "İsraf / Savurganlık" },
        { arapca: "التبذير", turkce: "Gereksiz Harcama" },
        { arapca: "استنزاف الموارد", turkce: "Kaynakların Tüketilmesi" },
        { arapca: "الفساد في الأرض", turkce: "Yeryüzünde Fesat Çıkarmak" }
    ],

    "İslam ve Gençlik": [
        { arapca: "الشَّبَابُ", turkce: "Gençlik Dönemi" },
        { arapca: "الاسْتِخْلَافُ", turkce: "Yeryüzü Sorumluluğu / Temsilcilik" },
        { arapca: "النِّعَمُ", turkce: "Lütuflar / İhsanlar" },
        { arapca: "التَّكْلِيفُ", turkce: "Sorumluluk Yüklenme" },
        { arapca: "الْفِطْرَةُ السَّلِيمَةُ", turkce: "Bozulmamış İnsan Doğası" },
        { arapca: "اتِّبَاعُ الْهَوَى", turkce: "Nefsi Arzulara Uymak" },
        { arapca: "الْقُدْوَةُ", turkce: "Örnek Alınacak Kişi" },
        { arapca: "التَّقْوَى", turkce: "Allah'a Karşı Sorumluluk Bilinci" },
        { arapca: "مَكَارِمُ الأَخْلَاقِ", turkce: "Üstün Ahlaki Nitelikler" },
        { arapca: "تَزْكِيَةُ النَّفْسِ", turkce: "Nefsi Arındırma / Temizleme" },
        { arapca: "الطَّمْأَنِينَةُ", turkce: "İç Huzuru / Gönül Rahatlığı" },
        { arapca: "الْعِبَادَةُ", turkce: "Kulluk Görevi" },
        { arapca: "الذِّكْرُ", turkce: "Allah'ı Anma" },
        { arapca: "النَّافِلَةُ", turkce: "Farz Olmayan İbadet" },
        { arapca: "الإِخْلَاصُ", turkce: "Samimiyet / Sadece Allah Rızası Gütmek" },
        { arapca: "الاعْتِدَالُ", turkce: "Ölçülülük / Aşırıya Kaçmamak" },
        { arapca: "الْعِفَّةُ", turkce: "Helal Olmayandan Sakınma" },
        { arapca: "الصَّبْرُ", turkce: "Zorluklara Karşı Direnç Gösterme" },
        { arapca: "التَّوَكُّلُ", turkce: "Allah'a Güvenip Dayanma" },
        { arapca: "الْوَسَطِيَّةُ", turkce: "Dengeli ve Ölçülü Yol" }
    ],

    "İslam ve Aile": [
        { arapca: "النكاح", turkce: "Nikah / Evlilik" },
        { arapca: "المودة والرحمة", turkce: "Sevgi ve Merhamet" },
        { arapca: "القوامة", turkce: "Kavvamlık" },
        { arapca: "الميثاق الغليظ", turkce: "Sağlam Sözleşme" },
        { arapca: "النفقة", turkce: "Nafaka / Geçimi Sağlama" },
        { arapca: "الطلاق", turkce: "Boşanma" },
        { arapca: "عقوق الوالدين", turkce: "Anne-Babaya İtaatsizlik" },
        { arapca: "التفكك الأسري", turkce: "Aile İçi Parçalanma" },
        { arapca: "النسوية", turkce: "Feminizm" },
        { arapca: "صراع الأجيال", turkce: "Kuşak Çatışması" }
    ],

    "İslam ve Ekonomi": [
        { arapca: "الاقتصاد", turkce: "Ekonomi" },
        { arapca: "الملكية الخاصة", turkce: "Özel Mülkiyet" },
        { arapca: "الزكاة", turkce: "Zekat" },
        { arapca: "الوقف", turkce: "Vakıf" },
        { arapca: "التكافل الاجتماعي", turkce: "Sosyal Dayanışma" },
        { arapca: "الربا", turkce: "Faiz" },
        { arapca: "المرابحة", turkce: "Murabaha" },
        { arapca: "المضاربة", turkce: "Mudaraba" },
        { arapca: "الصيرفة الإسلامية", turkce: "İslami Bankacılık" },
        { arapca: "الاحتكار", turkce: "Karaborsacılık / Tekelleşme" }
    ],

    "İslam ve Siyaset": [
        { arapca: "السياسة الشرعية", turkce: "Şer'i Siyaset" },
        { arapca: "الشورى", turkce: "Şura / Danışma" },
        { arapca: "العدالة", turkce: "Adalet" },
        { arapca: "البيعة", turkce: "Biat" },
        { arapca: "طاعة أولي الأمر", turkce: "Yöneticilere İtaat" },
        { arapca: "حقوق الإنسان", turkce: "İnsan Hakları" },
        { arapca: "الكرامة الإنسانية", turkce: "İnsan Onuru" },
        { arapca: "الحرية", turkce: "Özgürlük" },
        { arapca: "المساواة", turkce: "Eşitlik" },
        { arapca: "الأقلية", turkce: "Azınlık" }
    ],

    "İslam ve Terör": [
        { arapca: "الجهاد", turkce: "Cihad" },
        { arapca: "الإرهاب", turkce: "Terör" },
        { arapca: "التطرف", turkce: "Aşırılık / Radikalizm" },
        { arapca: "الغلو", turkce: "Dinde Aşırıya Gitmek" },
        { arapca: "العنف", turkce: "Şiddet" },
        { arapca: "الإسلاموفوبيا", turkce: "İslamofobi" },
        { arapca: "التعصب", turkce: "Bağnazlık / Fanatizm" },
        { arapca: "الإعلام", turkce: "Medya" },
        { arapca: "صراع الحضارات", turkce: "Medeniyetler Çatışması" },
        { arapca: "التسامح", turkce: "Hoşgörü" }
    ]
};