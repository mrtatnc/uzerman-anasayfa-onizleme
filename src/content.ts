import duvar from './assets/duvar.webp';

// Sayfadaki tüm metin, bağlantı ve görseller burada. Kaynak: uzerman.com
const UPLOADS = 'https://www.uzerman.com/wp-content/uploads/';
export const SITE = 'https://www.uzerman.com/';

export const LOGO = `${UPLOADS}2024/10/logo-1-768x167.png`;
export const PHONE = { label: '0262 332 09 08', href: 'tel:+902623320908' };
export const EMAIL = 'info@uzerman.com';
export const MAPS = 'https://maps.google.com/?cid=13186858971059888352';
export const STORE = 'https://www.iklimuzmani.com.tr/';

const WHATSAPP = '905323697198';
export const whatsappLink = (text: string) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
export const WHATSAPP_DEFAULT = whatsappLink(
  'Merhaba Uzerman Mühendislik, web sitenizden ulaşıyorum. Hizmet ve teklif hakkında bilgi almak istiyorum.'
);

export const PRICE_LIST = `${SITE}fiyat-listesi/`;
export const WALL = { src: duvar, alt: 'Renkli duvarlarda asılı kombiler, klimalar ve klima dış ünitesi' };

// Sayılar uzerman.com/fiyat-listesi sayfasından (Aralık 2026)
export const PRICE_FACTS = '1.290 ürün, 11 marka. Nakit, tek çekim ve 12 taksit fiyatları KDV dahil.';
export const PRICE_CATEGORIES = [
  { name: 'Kombi', count: 21 },
  { name: 'Klima ve ısı pompası', count: 47 },
  { name: 'Radyatör', count: 158 },
  { name: 'Kazan', count: 31 },
  { name: 'Havlupan', count: 235 },
  { name: 'Boyler ve tanklar', count: 255 },
  { name: 'Pompa ve hidrofor', count: 128 },
  { name: 'Yerden ısıtma', count: 23 }
];

export const NAV = [
  { label: 'Hakkımızda', href: `${SITE}hakkimizda` },
  { label: 'Çalışmalarımız', href: `${SITE}calismalarimiz` },
  { label: 'Kombi seçim aracı', href: `${SITE}kombi-secim-araci/` },
  { label: 'Blog', href: `${SITE}blog/` },
  { label: 'İletişim', href: `${SITE}iletisim/` }
];

export const REFERENCES = [
  { file: '2025/07/turk-hava-yollari.png', alt: 'Türk Hava Yolları' },
  { file: '2025/08/imes-osb.png', alt: 'İMES OSB' },
  { file: '2025/08/karayollari.png', alt: 'Karayolları Genel Müdürlüğü' },
  { file: '2025/08/kocaeli-belediyesi.png', alt: 'Kocaeli Büyükşehir Belediyesi' },
  { file: '2025/08/kocaeli-emniyet-mudurlugu.png', alt: 'Kocaeli Emniyet Müdürlüğü' },
  { file: '2025/08/kocaeli-valiligi.png', alt: 'Kocaeli Valiliği' }
].map(r => ({ src: UPLOADS + r.file, alt: r.alt, width: 622, height: 160 }));

const photo = (name: string) => `${UPLOADS}2026/06/Uzerman-Muhendislik-${name}.webp`;

export const SERVICES = [
  {
    name: 'Isıtma',
    alt: 'Kombiler, kolektör hattı ve boylerden oluşan ısıtma tesisatı',
    text: 'Kombi montajı ve değişimi, petek ve yerden ısıtma tesisatı, ısı pompası uygulamaları.',
    image: photo('Isitma-Konfor-Tasarruf-Isitma-Sistemi-Calismalari'),
    href: `${SITE}isitma/`
  },
  {
    name: 'Klima ve VRF',
    alt: 'Bina terasında yan yana VRF klima dış üniteleri',
    text: 'Split, salon tipi ve VRF sistemlerin projesi ve kurulumu. Devreye almayı ölçümle tamamlıyoruz.',
    image: photo('VRF-ve-Iklimlendirme-Projeleri'),
    href: `${SITE}iklimlendirme-2/`
  },
  {
    name: 'Kazan dairesi',
    alt: 'Kazan dairesinde kazanlar ve boru hatları',
    text: 'Konut, ticari ve endüstriyel yapılar için kazan, pompa ve kolektör sistemleri.',
    image: photo('Kazan-Dairesi-Kurulumlari'),
    href: `${SITE}calismalarimiz`
  },
  {
    name: 'Havalandırma',
    alt: 'Tavanda galvaniz havalandırma kanalları',
    text: 'Kanal imalatı, taze hava ve egzoz hatları, ısı geri kazanım sistemleri.',
    image: photo('Havalandirma-Kanal-Uygulamalari'),
    href: `${SITE}calismalarimiz`
  },
  {
    name: 'Sıhhi tesisat',
    alt: 'Banyo arkasındaki temiz su ve pis su boruları',
    text: 'Temiz su, pis su, sıcak su ve yağmur suyu hatları. Projeden uygulamaya tek ekip.',
    image: photo('Sihhi-Tesisat-Uygulamalari'),
    href: `${SITE}tesisat/`
  },
  {
    name: 'Yangın tesisatı',
    alt: 'Koridorda yangın dolabı ve kırmızı sprinkler boruları',
    text: 'Sprinkler, yangın dolabı ve hidrant hatlarının kurulumu, testi ve periyodik bakımı.',
    image: photo('Yangin-Tesisati-Calismalari'),
    href: `${SITE}calismalarimiz`
  }
];

export const STEPS = [
  { name: 'Keşif', text: 'Yapının mevcut durumunu, ihtiyacınızı ve kullanım amacını yerinde değerlendiriyoruz.' },
  { name: 'Planlama', text: 'Isı kaybı ve kapasite hesabıyla cihazı, yöntemi ve malzemeyi netleştiriyoruz.' },
  { name: 'Uygulama', text: 'Saha çalışmasını teknik standartlara ve üretici kılavuzuna uygun yürütüyoruz.' },
  { name: 'Teslim', text: 'Kontrol ve devreye almanın ardından sistemin kullanımını size anlatıyoruz.' }
];

export const TOOLS = [
  { name: 'Kombi seçim aracı', text: 'Eviniz için uygun kombiyi birkaç soruda bulun.', href: `${SITE}kombi-secim-araci/` },
  { name: 'Mağaza', text: 'Cihazları iklimuzmani.com.tr üzerinden satın alın.', href: STORE }
];

export const FAQ = [
  {
    q: 'Hangi bölgelere hizmet veriyorsunuz?',
    a: 'İzmit merkez olmak üzere Kocaeli’nin tüm ilçelerinde hizmet veriyoruz. Büyük projelerde çevre illerde de çalışıyoruz.'
  },
  {
    q: 'Keşif için nasıl ulaşabilirim?',
    a: 'Keşif ve teklif için bizi telefonla veya WhatsApp üzerinden arayabilirsiniz. İşin kapsamına göre keşif planını birlikte belirliyoruz.'
  },
  {
    q: 'Kombi ve klima bakımı yapıyor musunuz?',
    a: 'Evet. Kombi, klima ve VRF sistemlerinin periyodik bakımını, arıza tespitini ve tesisat temizliğini yapıyoruz.'
  }
];

export const LEGAL = [
  { label: 'Hizmetlerimiz', href: `${SITE}hizmetlerimiz` },
  { label: 'Galeri', href: `${SITE}galeri` },
  { label: 'Sıkça sorulan sorular', href: `${SITE}sss` },
  { label: 'Kadromuz', href: `${SITE}kadromuz` },
  { label: 'KVKK metni', href: `${SITE}kvkk-metni/` },
  { label: 'Gizlilik sözleşmesi', href: `${SITE}gizlilik-sozlesmesi/` },
  { label: 'Mesafeli satış sözleşmesi', href: `${SITE}mesafeli-satis-sozlesmesi/` },
  { label: 'Üyelik sözleşmesi', href: `${SITE}uyelik-sozlesmesi/` }
];
