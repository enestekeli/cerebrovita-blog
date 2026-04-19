import type { PublicPost } from "@/lib/content";

export type MockCategory = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  color: string;
  createdAt: Date;
};

export type MockVideo = {
  id: number;
  title: string;
  description: string | null;
  youtubeId: string;
  thumbnail: string | null;
  category: string;
  speaker: string;
  broadcastDate: Date;
};

export const mockCategories: MockCategory[] = [
  {
    id: 1,
    name: "Bilişsel Destek",
    slug: "bilissel-destek",
    description: "Beyin sağlığı, odak, hafıza ve nörolojik destek başlıklarını bir araya getiren içerikler.",
    color: "#3A8FBF",
    createdAt: new Date("2025-09-22T09:00:00.000Z"),
  },
  {
    id: 2,
    name: "Beslenme & Diyet",
    slug: "beslenme-diyet",
    description: "Kanıta dayalı beslenme stratejileri, diyet modelleri ve günlük besin seçimleri üzerine editoryal içerikler.",
    color: "#2E7D5E",
    createdAt: new Date("2025-10-05T09:00:00.000Z"),
  },
  {
    id: 3,
    name: "Vitamin & Mineral",
    slug: "vitamin-mineral",
    description: "Temel vitamin ve minerallerin vücut üzerindeki rolleri, eksiklik belirtileri ve takviye yaklaşımları.",
    color: "#B45309",
    createdAt: new Date("2025-10-10T09:00:00.000Z"),
  },
];

const author = { name: "Cerebrovita Ekibi" };
const category = mockCategories[0];
const catBeslenme = mockCategories[1];
const catVitamin = mockCategories[2];

export const mockPosts: PublicPost[] = [
  {
    id: 100,
    title: "Kıril Yağı Nedir, Nasıl Kullanılır ve Faydaları",
    slug: "kiril-yagi-nedir-nasil-kullanilir-ve-faydalari",
    content: `
      <p>Kıril yağı, Antarktika'nın temiz sularında yaşayan karides benzeri küçük deniz canlılarından (<em>Euphausia superba</em>) elde edilen besin kaynağıdır. Vücudun üretemediği Omega-3 çoklu doymamış yağ asitleri (EPA ve DHA) bakımından zengindir.</p>
      <h2>Kıril Yağı Nedir ve Temel Bileşenleri Nelerdir?</h2>
      <ul>
        <li><strong>Fosfolipid Formunda EPA ve DHA:</strong> Beyin dokusunun ve hücre zarlarının temel yapı taşı olan fosfolipidlere bağlı Omega-3.</li>
        <li><strong>Astaksantin:</strong> Doğadaki en güçlü antioksidanlardan biri olarak kabul edilen pigment.</li>
        <li><strong>Kolin:</strong> Sinir iletimi, beyin gelişimi ve hafıza fonksiyonları için kritik bileşen.</li>
      </ul>
      <h2>Balık Yağıyla Arasındaki Fark Nedir?</h2>
      <p>Balık yağında Omega-3 trigliserit formunda bulunurken, kıril yağında ağırlıklı olarak <strong>fosfolipid</strong> formundadır. Bu sayede hücre zarlarıyla yapısal uyum sağlayan kıril yağı, kana-beyin bariyerini aşarak beyne çok daha hızlı entegre olur. Suda çözünebilme özelliği sayesinde mide yanması veya reflü gibi şikayetlere yol açmaz.</p>
      <h2>Beyin Gelişimi ve Bilişsel Fonksiyonlar</h2>
      <p>Yapılan plasebo kontrollü klinik çalışmalar, kıril yağı takviyesinin çalışma belleği görevleri sırasında beynin prefrontal korteksini aktif hale getirdiğini göstermiştir. Beyindeki oksidatif stresi ve nöronal hücre ölümünü azaltarak hafıza ve öğrenme yetilerini korur.</p>
      <h2>Astaksantin: Güçlü Antioksidan Kalkanı</h2>
      <p>E vitamininden yüzlerce kat daha güçlü bir antioksidan olan astaksantin, hücreleri serbest radikallerin zararlı etkilerinden korur ve formülasyonun oksitlenmesini doğal olarak engeller.</p>
    `,
    excerpt: '"Yeni nesil beyin besini" olarak tanımlanan kıril yağının zihinsel ve fiziksel gelişimi destekleme rolü ele alınmaktadır.',
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/8895eb3d-5289-47a1-9a64-bf3c846a211c/image_3840.webp",
    status: "PUBLISHED",
    views: 211,
    deletedAt: null,
    createdAt: new Date("2026-03-25T09:00:00.000Z"),
    updatedAt: new Date("2026-03-25T09:00:00.000Z"),
    categoryId: 1,
    authorId: 1,
    category: mockCategories[0],
    author,
  },
  {
    id: 101,
    title: "Safran Nedir?",
    slug: "safran-nedir",
    content: `
      <p>Safran, <strong>Crocus sativus</strong> bitkisinin özenle toplanan çiçeklerinden elde edilen ve tarih boyunca hem mutfakta hem de geleneksel destek amaçlı kullanılan çok değerli bir bitkisel içeriktir. Günümüzde safrana olan ilgi yalnızca aroması ve rengiyle sınırlı değildir; zihinsel canlılık, duygudurum ve antioksidan kapasiteyle ilişkilendirilen aktif bileşenleri nedeniyle de öne çıkar.</p>
      <h2>Safran neden bu kadar özel kabul edilir?</h2>
      <p>Safranın değerli görülmesinin temel nedenlerinden biri, yüksek emek gerektiren üretim sürecidir. Ancak asıl önemli nokta, içinde bulunan biyolojik olarak aktif bileşiklerdir. Özellikle <strong>safranal</strong>, <strong>crocin</strong> ve <strong>picrocrocin</strong> safranın karakteristik özelliklerini belirleyen üç temel bileşen olarak öne çıkar.</p>
      <p>Bu bileşenler sayesinde safran yalnızca aromatik bir içerik değil, aynı zamanda destekleyici yaşam tarzı ürünlerinde de kullanılan fonksiyonel bir bileşen haline gelmiştir.</p>
      <h2>Öne çıkan fayda başlıkları</h2>
      <ul>
        <li>Doğal antioksidan destek potansiyeli</li>
        <li>Duygudurum ve zihinsel canlılık ile ilişkilendirilen kullanım alanları</li>
        <li>Odaklanma ve günlük mental enerji başlıklarında ilgi görmesi</li>
        <li>Takviye formunda standardize içerikle daha kontrollü kullanım imkanı</li>
      </ul>
      <h2>Safranal nedir?</h2>
      <p>Safranal, safranın kendine özgü kokusunu veren en önemli aromatik bileşiklerden biridir. Teknik olarak uçucu yağ yapısında bir bileşiktir ve safranın kurutulması sırasında picrocrocin adlı öncü bileşiğin parçalanmasıyla oluşur.</p>
      <p>Bilimsel yayınlarda safranal için sık vurgulanan başlıklar; antioksidan özellikleri, sinir hücrelerini oksidatif strese karşı koruma potansiyeli ve duygudurum ya da odak süreçleriyle ilişkili olası katkılarıdır.</p>
      <h2>Crocin nedir?</h2>
      <p>Crocin, safrana parlak kırmızı rengini veren karotenoid yapılı bir bileşiktir. Renk verici özelliğinin ötesinde, güçlü antioksidan özellikleri nedeniyle dikkat çeker. Bazı araştırmalar crocin’in öğrenme, hafıza ve zihinsel performans üzerinde destekleyici etkilerle ilişkilendirilebildiğini göstermektedir.</p>
      <h2>Picrocrocin nedir?</h2>
      <p>Picrocrocin, safranın hafif acımsı tadından sorumlu bileşendir. Kurutma sürecinde parçalanarak safranala dönüşür. Bu nedenle tadı ve aromayı birbirine bağlayan önemli yapı taşlarından biri olarak görülebilir.</p>
      <h2>Kısaca nasıl düşünülmeli?</h2>
      <p>Safranın öne çıkan kimyasal karakteri üç temel başlıkta özetlenebilir: <strong>renk crocin</strong>, <strong>tat picrocrocin</strong>, <strong>koku ise safranal</strong>. Bu üçlü birlikte safranın benzersiz profilini oluşturur.</p>
      <p>Günlük yaşamda yeterli ve güvenilir safran tüketimi her zaman kolay olmadığı için standardize takviyeler daha pratik bir yol sunabilir. Buna rağmen, safran veya safran içeren ürünler tıbbi tedavinin yerine geçmez; bireysel sağlık koşullarına göre değerlendirilmelidir.</p>
    `,
    excerpt:
      "Safranın safranal, crocin ve picrocrocin gibi bileşenleriyle ruh hali, zihinsel canlılık ve antioksidan destek üzerindeki potansiyelini özetleyen bir giriş rehberi.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/ab9df20c-9e54-4b5c-8ff4-f86b032b0a6a/image_3840.webp",
    status: "PUBLISHED",
    views: 124,
    deletedAt: null,
    createdAt: new Date("2025-09-30T09:00:00.000Z"),
    updatedAt: new Date("2025-09-30T09:00:00.000Z"),
    categoryId: category.id,
    authorId: 1,
    category,
    author,
  },
  {
    id: 102,
    title: "Balık Yağı ve Omega-3: Aileler İçin Kapsamlı Bilimsel Rehber",
    slug: "balik-yagi-ve-omega-3-aileler-icin-kapsamli-bilimsel-rehber",
    content: `
      <p>Balık yağı, özellikle somon, sardalya, uskumru ve ringa gibi soğuk su balıklarından elde edilen; <strong>Omega-3 çoklu doymamış yağ asitleri</strong> bakımından zengin doğal bir kaynaktır. Çocukların gelişiminden yetişkinlerin kalp-damar sağlığına kadar uzanan geniş kullanım alanı nedeniyle aileler tarafından sık araştırılır.</p>
      <h2>Balık yağının temel bileşenleri nelerdir?</h2>
      <p>Balık yağında öne çıkan iki ana bileşen <strong>DHA</strong> ve <strong>EPA</strong>’dır. DHA; beyin, sinir sistemi ve göz retinasının yapısal bütünlüğü açısından kritik görülür. EPA ise inflamasyonun düzenlenmesi, dolaşım sistemi desteği ve ruh sağlığıyla ilişkili başlıklarda öne çıkar.</p>
      <p>Bazı doğal balık yağı türleri ayrıca A ve D vitamini içeriğiyle de dikkat çekebilir. Bunun yanında krill yağı ve alg yağı gibi alternatif Omega-3 kaynakları da mevcuttur.</p>
      <h2>Aileler için neden önemlidir?</h2>
      <p>Beyin gelişimi anne karnından başlayıp çocukluk ve ergenlik boyunca devam eden dinamik bir süreçtir. Bu dönemde DHA, sinir hücrelerinin zar yapısında önemli rol oynar; bu da dikkat, öğrenme ve hafıza süreçleri açısından önemlidir.</p>
      <p>Bu nedenle Omega-3 yalnızca bir “takviye başlığı” değil, aynı zamanda ailelerin çocuk gelişimi, günlük beslenme kalitesi ve uzun vadeli sağlık kararlarıyla bağlantılı bir konudur.</p>
      <h2>Öne çıkan kullanım başlıkları</h2>
      <ul>
        <li>DHA ve EPA'nın beyin ve sinir sistemi üzerindeki rolleri</li>
        <li>Dikkat, konsantrasyon ve öğrenme süreçleriyle ilişkisi</li>
        <li>Kalp ve damar sağlığını destekleyici etkileri</li>
        <li>Ruh sağlığı ve inflamasyon yönetimiyle ilgili araştırma alanları</li>
      </ul>
      <h2>Bilişsel işlevler ve dikkat</h2>
      <p>Omega-3 üzerine yapılan kapsamlı çalışmalar, özellikle dikkat süreçleri ve dürtü kontrolü gibi başlıklarda olumlu etkiler olabileceğini göstermektedir. Bu nedenle DEHB belirtileri yaşayan çocuklarda da sıkça araştırılan bir destek alanıdır.</p>
      <p>Ayrıca okul çağı çocuklarında okuma ve öğrenme performansına dair umut verici veriler bulunur. Bu bulgular, Omega-3’ün eğitim çağındaki çocuklarda neden popüler hale geldiğini açıklamaktadır.</p>
      <h2>Kalp-damar ve genel sağlık</h2>
      <p>Omega-3 yalnızca beyin odaklı değildir. Trigliserid düzeylerinin dengelenmesi, dolaşım sisteminin desteklenmesi ve inflamatuar yükün azaltılması gibi başlıklarda da dikkat çeker. Bu nedenle ailede sadece çocuklar değil, yetişkinler ve ileri yaş grupları için de değerlendirilir.</p>
      <h2>Kullanım yaklaşımı</h2>
      <p>Balık tüketimi, doğal bir Omega-3 kaynağıdır. Ancak düzenli balık tüketiminin zor olduğu durumlarda takviyeler pratik bir çözüm sunabilir. Doğru ürün seçimi yapılırken toplam DHA/EPA miktarı, saflık, yaş grubu ve kullanım amacı birlikte düşünülmelidir.</p>
      <p>Sonuç olarak balık yağı ve Omega-3, aile sağlığı açısından geniş kapsamlı ve çok yönlü bir konudur. Ancak her bireyin ihtiyacı farklı olduğu için, özellikle çocuklar ve kronik sağlık durumu olan bireylerde kullanım kararı profesyonel değerlendirmeyle desteklenmelidir.</p>
    `,
    excerpt:
      "Omega-3'ün çocukların beyin gelişiminden kalp sağlığına kadar aile bireyleri için neden önemli olduğunu özetleyen kapsamlı bir giriş içeriği.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/386900c9-d345-4cfe-8e2c-cd8f5dbe8979/image_3840.webp",
    status: "PUBLISHED",
    views: 188,
    deletedAt: null,
    createdAt: new Date("2025-09-29T09:00:00.000Z"),
    updatedAt: new Date("2025-09-29T09:00:00.000Z"),
    categoryId: category.id,
    authorId: 1,
    category,
    author,
  },
  {
    id: 103,
    title: "Fosfatidilserin: Nedir, Nasıl Kullanılır ve Faydaları",
    slug: "fosfatidilserin",
    content: `
      <p>Fosfatidilserin (PS), hücre zarlarında yer alan doğal bir fosfolipittir ve özellikle beyin hücrelerinin yapısal bütünlüğü ile hücreler arası iletişim açısından önemlidir. Vücut tarafından doğal olarak üretilebilse de yaş, stres ve bazı fizyolojik koşullar bu düzeyleri etkileyebilir. Bu nedenle fosfatidilserin takviyeleri bilişsel destek alanında sık gündeme gelir.</p>
      <h2>Fosfatidilserin neden önemlidir?</h2>
      <p>PS’nin en çok öne çıktığı alan, sinir hücreleri arasındaki bilgi akışına katkı sağlayan hücre zar yapısıdır. Beyin hücrelerinin esnekliğini ve işlevsel bütünlüğünü destekleyen bu yapı; dikkat, hafıza, öğrenme ve zihinsel performans gibi başlıklarla ilişkilendirilir.</p>
      <h2>Potansiyel fayda başlıkları</h2>
      <ul>
        <li>Bilişsel performansın desteklenmesi</li>
        <li>Hafıza, dikkat ve öğrenme süreçleriyle ilişkilendirilen etkiler</li>
        <li>Stres ve kortizol yönetimi başlıklarında ilgi görmesi</li>
        <li>Egzersiz sonrası toparlanma ve dayanıklılık alanında araştırılması</li>
        <li>DEHB belirtileri olan çocuklarda dikkat süresi ve dürtü kontrolü ile ilişkilendirilmesi</li>
      </ul>
      <h2>Bilişsel fonksiyonlar üzerindeki rolü</h2>
      <p>Çalışmalar, fosfatidilserin takviyesinin özellikle yaşa bağlı bilişsel gerileme yaşayan bireylerde hafıza ve dikkat alanlarında destek sağlayabileceğini göstermektedir. Alzheimer ve hafif bilişsel bozukluk gibi başlıklarda da bu nedenle araştırılmıştır.</p>
      <h2>Stres ve kortizol ilişkisi</h2>
      <p>PS’nin bir diğer dikkat çekici yönü, stres hormonu olarak bilinen kortizol seviyeleri üzerindeki potansiyel düzenleyici etkisidir. Yoğun zihinsel yük, sınav dönemleri veya yüksek antrenman temposu yaşayan bireylerde bu konu özellikle ön plana çıkar.</p>
      <h2>Egzersiz ve performans</h2>
      <p>Fosfatidilserin yalnızca bilişsel değil, fiziksel performans alanında da incelenir. Egzersiz sonrası yorgunluğun azaltılması ve toparlanma süreçlerinin desteklenmesi gibi başlıklar, sporcu popülasyonunda neden ilgi gördüğünü açıklar.</p>
      <h2>DEHB ve odaklanma</h2>
      <p>Fosfatidilserin, dikkat eksikliği ve hiperaktivite bozukluğu olan çocuklarda da umut verici sonuçlar nedeniyle araştırılmıştır. Özellikle dikkat süresi, kısa süreli hafıza ve dürtü kontrolü üzerinde destekleyici etkiler bildiren çalışmalar bulunmaktadır.</p>
      <h2>Kullanım ve doz yaklaşımı</h2>
      <p>Genel kullanımda 100–300 mg aralığı sık görülür. Stres başlıklarında 200–400 mg, bilişsel destek alanında ise yetişkinlerde 200–300 mg seviyeleri literatürde daha sık karşımıza çıkar. Çocuklarda ve özel ihtiyaç gruplarında doz yaklaşımı mutlaka uzman görüşüyle belirlenmelidir.</p>
      <h2>Yan etkiler ve dikkat edilmesi gerekenler</h2>
      <p>Fosfatidilserin çoğu zaman iyi tolere edilir. Bununla birlikte yüksek dozlarda mide rahatsızlığı, baş ağrısı veya uyku düzeninde değişiklik görülebilir. Kan sulandırıcı ilaç kullanan kişilerde ve alerjik yatkınlığı olan bireylerde dikkatli olunmalıdır.</p>
      <p>Özetle fosfatidilserin; hücre zarı bütünlüğü, bilişsel işlevler, stres yönetimi ve odaklanma başlıklarında en çok öne çıkan fosfolipitlerden biridir. Ancak takviye yaklaşımı her zaman bireysel ihtiyaçlara göre ele alınmalıdır.</p>
    `,
    excerpt:
      "Sinir sistemi işleyişi için önemli olan fosfatidilserinin ne olduğu, nasıl kullanıldığı ve hangi başlıklarda öne çıktığına dair özet bir rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/a39bad07-5866-471b-8167-2991e474f0b5/image_3840.webp",
    status: "PUBLISHED",
    views: 142,
    deletedAt: null,
    createdAt: new Date("2025-09-29T08:00:00.000Z"),
    updatedAt: new Date("2025-09-29T08:00:00.000Z"),
    categoryId: category.id,
    authorId: 1,
    category,
    author,
  },
  {
    id: 104,
    title: "Sitikolin Nedir ve Ne İşe Yarar?",
    slug: "sitikolin",
    content: `
      <p>Sitikolin, diğer adıyla <strong>CDP-kolin</strong>, vücutta doğal olarak bulunan ve özellikle beyin sağlığı ile ilişkilendirilen önemli bir bileşiktir. Kolin ve sitidin içeren bu molekül, hücre zarlarının yapı taşlarının oluşumuna katkıda bulunur ve sinir sistemi işlevleriyle ilgili çok sayıda başlıkta incelenir.</p>
      <h2>Sitikolin neden önemlidir?</h2>
      <p>Fosfolipidler, hücre zarlarının temel bileşenleri arasında yer alır. Sitikolin ise bu yapı taşlarının sürdürülebilmesi açısından öne çıkan moleküllerden biridir. Özellikle nöronların onarımı, korunması ve sinir iletimi gibi süreçlerle ilişkilendirilmesi, onu bilişsel destek alanında dikkat çekici hale getirir.</p>
      <h2>Hangi alanlarda öne çıkar?</h2>
      <ul>
        <li>Beyin enerji metabolizmasını destekleme potansiyeli</li>
        <li>Merkezi sinir iletimine katkı sağlama</li>
        <li>Hücre onarım mekanizmalarıyla ilişkilendirilen rol</li>
        <li>Hafıza ve zihinsel performans başlıklarında kullanım alanı</li>
        <li>Nöroproteksiyon ve görme sağlığıyla ilişkili araştırma alanları</li>
      </ul>
      <h2>Bilişsel fonksiyonlar ve hafıza</h2>
      <p>Sitikolin özellikle yaşla birlikte görülen hafıza gerilemesi, dikkat performansı ve genel zihinsel verim gibi başlıklarda araştırılmıştır. Sağlıklı yaşlı bireylerde yapılan bazı çalışmalar, kısa süreli hafıza ve genel bilişsel performans üzerinde olumlu etkiler bildirmiştir.</p>
      <h2>Nörolojik destek potansiyeli</h2>
      <p>Felç sonrası toparlanma, demans ve Alzheimer gibi nörolojik başlıklarda sitikolinle ilgili umut verici veriler bulunur. Bununla birlikte bu alan hâlâ klinik değerlendirme gerektirir; sitikolin tıbbi tedavinin yerine konumlandırılmamalıdır.</p>
      <h2>Nöroproteksiyon</h2>
      <p>Literatürde sitikolinin sinir hücrelerini oksidatif stres, glutamat toksisitesi ve düşük oksijen koşulları gibi olumsuz durumlara karşı koruyucu etkiler gösterebileceği ifade edilir. Bu nedenle yalnızca performans değil, koruyucu yaklaşım çerçevesinde de değerlendirilir.</p>
      <h2>Göz ve görme sağlığı</h2>
      <p>Bazı çalışmalarda sitikolinin özellikle görme fonksiyonları üzerinde destekleyici etkileri olabileceği belirtilmiştir. Glokom gibi alanlarda bu konu ayrıca incelenmektedir.</p>
      <h2>Kullanım şekli ve güvenlik</h2>
      <p>Klinik çalışmalarda 500–2000 mg aralığında dozlar kullanılmıştır. Uygulama süresi genellikle birkaç haftadan birkaç aya kadar değişebilir. Mevcut veriler sitikolinin çoğu bireyde iyi tolere edildiğini düşündürse de, özellikle gebelik, emzirme ve özel sağlık durumlarında uzman görüşü önemlidir.</p>
      <h2>Beslenme ile ilişkisi</h2>
      <p>Sitikolin doğrudan yüksek miktarda besinlerden alınan bir bileşik değildir; vücutta kolin ve sitidin gibi öncü maddelerden sentezlenir. Bu nedenle yumurta sarısı, karaciğer, balık, kırmızı et, soya ürünleri ve bazı baklagiller dolaylı destek açısından öne çıkar.</p>
      <p>Özetle sitikolin; beyin metabolizması, sinir iletimi, hafıza ve hücre koruma mekanizmalarıyla ilişkisi nedeniyle bilişsel destek alanında önemli konulardan biridir. Ancak kullanım kararı bireysel ihtiyaç ve profesyonel değerlendirme ile verilmelidir.</p>
    `,
    excerpt:
      "Sitikolinin beyin enerji metabolizması, sinir iletimi ve bilişsel destek başlıklarında neden öne çıktığını anlatan özet giriş yazısı.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/369116c5-6e82-4a3d-b9d5-f0c01fe81c5c/image_3840.webp",
    status: "PUBLISHED",
    views: 167,
    deletedAt: null,
    createdAt: new Date("2025-09-22T09:00:00.000Z"),
    updatedAt: new Date("2025-09-22T09:00:00.000Z"),
    categoryId: category.id,
    authorId: 1,
    category,
    author,
  },

  // ── Beslenme & Diyet ──────────────────────────────────────────────────────

  {
    id: 105,
    title: "Akdeniz Diyeti: Beyin ve Kalp Sağlığı İçin Bilimsel Temeller",
    slug: "akdeniz-diyeti-beyin-ve-kalp-sagligi",
    content: `
      <p>Akdeniz diyeti; zeytinyağı, sebze, meyve, tam tahıl, baklagil, balık ve az miktarda kırmızı etle şekillenen bir beslenme modelidir. Onlarca yıllık epidemiyolojik araştırma, bu modeli kardiyovasküler sağlık ve bilişsel işlevler açısından en güçlü kanıt tabanına sahip diyet örüntülerinden biri olarak tanımlamaktadır.</p>
      <h2>Temel bileşenler ve özellikleri</h2>
      <ul>
        <li><strong>Zeytinyağı:</strong> Tekli doymamış yağ asitleri ve polifenoller bakımından zengin; oksidatif stres ve inflamasyonla ilişkilendirilmiştir.</li>
        <li><strong>Balık ve deniz ürünleri:</strong> EPA ve DHA kaynakları; nöronal membran bütünlüğü ve kardiyoprotektif etkilerle öne çıkar.</li>
        <li><strong>Baklagiller ve tam tahıllar:</strong> Diyet lifi; bağırsak mikrobiyotasını besler, kan şekeri dalgalanmalarını sınırlar.</li>
        <li><strong>Ceviz ve badem:</strong> Antioksidan E vitamini, magnezyum ve omega-3 içeriği ile nörokognitif destek alanında araştırılır.</li>
      </ul>
      <h2>Beyin sağlığı üzerindeki etkileri</h2>
      <p>MIND diyeti (Mediterranean-DASH Intervention for Neurodegenerative Delay), Akdeniz diyetinin bilişsel gerilemeyi hedefleyen uyarlanmış versiyonudur. Yapılan prospektif çalışmalar, bu modeli sıkı uygulayan bireylerde Alzheimer riskinin yaklaşık %53 oranında azalabileceğini bildirmiştir. Hipokampal hacim, bilişsel esneklik ve bellek testleri üzerinde de tutarlı olumlu bulgular mevcuttur.</p>
      <h2>Kardiyovasküler koruma</h2>
      <p>PREDIMED çalışması, Akdeniz diyetinin büyük kardiyovasküler olayları (miyokart enfarktüsü, inme, kardiyovasküler ölüm) yaklaşık %30 oranında azalttığını göstermiştir. Zeytinyağındaki oleokantal bileşiği, COX-1 ve COX-2 enzimlerini inhibe ederek ibuprofen benzeri anti-inflamatuar bir profil sergilemektedir.</p>
      <h2>Bağırsak-beyin ekseni ve mikrobiyota</h2>
      <p>Diyet lifi açısından zengin Akdeniz örüntüsü, bağırsak mikrobiyotasının çeşitliliğini artırır. Butirat üreten bakterilerin desteklenmesi kolon bütünlüğünü güçlendirir; mikrobiyota-beyin ekseninin ruh hali ve bilişsel sağlıkla olan ilişkisi giderek daha fazla belgelenmektedir.</p>
      <h2>Pratik başlangıç önerileri</h2>
      <p>Akdeniz diyetine geçiş kademeli bir süreçtir. Günlük zeytinyağı kullanımı, haftada en az iki kez balık tüketimi, rafine karbonhidrat yerine tam tahıl tercihi ve kırmızı et porsiyonlarının azaltılması temel adımlar olarak öne çıkar. Sosyal yemek kültürü ve hareket de bu yaşam biçiminin ayrılmaz parçalarıdır.</p>
    `,
    excerpt: "Onlarca yıllık araştırmanın önerdiği Akdeniz diyetinin beyin ve kalp sağlığı üzerindeki kanıta dayalı etkilerini ele alan kapsamlı bir giriş.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/386900c9-d345-4cfe-8e2c-cd8f5dbe8979/image_3840.webp",
    status: "PUBLISHED",
    views: 304,
    deletedAt: null,
    createdAt: new Date("2025-10-08T09:00:00.000Z"),
    updatedAt: new Date("2025-10-08T09:00:00.000Z"),
    categoryId: catBeslenme.id,
    authorId: 1,
    category: catBeslenme,
    author,
  },
  {
    id: 106,
    title: "Şeker Tüketimi ve Beyin: Bilişsel Performansa Etkileri",
    slug: "seker-tuketimi-ve-beyin",
    content: `
      <p>Yüksek şeker tüketiminin vücut ağırlığı ve metabolizma üzerindeki etkileri uzun süredir bilinmektedir. Ancak son on yılda yapılan nörobilim araştırmaları, aşırı şeker alımının beyin sağlığını da doğrudan etkileyebileceğini ortaya koymaktadır. Özellikle serbest şekerler ve fruktoz ağırlıklı tatlandırıcılar, hipokampal plastisite, öğrenme kapasitesi ve ruh hali üzerinde ölçülebilir etkiler bırakabilmektedir.</p>
      <h2>Kan şekeri dalgalanmaları ve zihinsel bulanıklık</h2>
      <p>Rafine karbonhidrat veya şeker ağırlıklı bir öğünün ardından yaşanan hızlı kan şekeri yükselişi, kaçınılmaz bir düşüşün habercisidir. Bu hipoglisemik dönem; konsantrasyon güçlüğü, sinirlilik, halsizlik ve "zihinsel sis" olarak tanımlanan bilişsel donuklaşmayla ilişkilendirilmektedir.</p>
      <h2>Fruktoz ve hipokampal işlev</h2>
      <p>Hayvan modellerinde yüksek fruktoz alımı, hipokampal sinaptik plastisite üzerinde olumsuz etkiler göstermiş; öğrenme ve hafıza görevlerinde performans düşüşlerine yol açmıştır. İnsanlarda ise yüksek fruktoz içerikli içecek tüketimiyle çalışma belleği arasında negatif bir ilişki saptanmıştır.</p>
      <h2>Nöroinflasyon bağlantısı</h2>
      <p>Kronik yüksek şeker maruziyeti, beyin dokusunda düşük düzeyli inflamatuar süreçleri tetikleyebilir. Mikroglia aktivasyonu ve oksidatif stres aracılı nöronal hasar, bu bağlantının biyolojik mekanizmaları arasında yer almaktadır. Demans riski ile diyabet arasındaki ilişki de kısmen bu yolaklar üzerinden açıklanmaktadır.</p>
      <h2>Şeker bağımlılığı ve dopamin sistemi</h2>
      <p>Şekerin beyin ödül devresi üzerindeki etkisi, madde bağımlılığı mekanizmalarıyla örtüşen nörobiyolojik bir örüntü sergilemektedir. Nucleus accumbens'te aşırı dopamin salınımı izlenmiş; azaltma denemelerinde tolerans gelişimi ve çekilme belirtilerine benzer örüntüler rapor edilmiştir.</p>
      <h2>Pratikte ne yapılabilir?</h2>
      <ul>
        <li>Rafine şeker yerine düşük glisemik indeksli karbonhidrat kaynakları tercih edilmeli</li>
        <li>Öğün zamanlaması ve protein-lif dengesi kan şekeri dalgalanmalarını sınırlar</li>
        <li>Meyveler bütün haliyle tüketildiğinde lif içeriği şekerin absorpsiyon hızını yavaşlatır</li>
        <li>Şekerli içecekler yerine su, bitki çayı veya mineral suyu tercih edilmeli</li>
      </ul>
    `,
    excerpt: "Aşırı şeker tüketiminin bilişsel performans, hipokampal işlev ve nöroinflasyon üzerindeki etkilerini inceleyen kanıta dayalı bir genel bakış.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/8895eb3d-5289-47a1-9a64-bf3c846a211c/image_3840.webp",
    status: "PUBLISHED",
    views: 256,
    deletedAt: null,
    createdAt: new Date("2025-10-12T09:00:00.000Z"),
    updatedAt: new Date("2025-10-12T09:00:00.000Z"),
    categoryId: catBeslenme.id,
    authorId: 1,
    category: catBeslenme,
    author,
  },
  {
    id: 107,
    title: "Probiyotikler ve Bağırsak-Beyin Ekseni: Güncel Araştırmalar",
    slug: "probiyotikler-ve-bagirsak-beyin-ekseni",
    content: `
      <p>Bağırsak mikrobiyotası ve merkezi sinir sistemi arasındaki çift yönlü iletişim ağı, son yıllarda nörobilim ve gastroenteroloji araştırmalarının kesişim noktasına oturmuştur. "Bağırsak-beyin ekseni" olarak adlandırılan bu ağ; vagal sinir yolakları, immün sinyaller, nörotransmitter öncüleri ve kısa zincirli yağ asitleri aracılığıyla işlev görmektedir.</p>
      <h2>Bağırsak mikrobiyotası neden önemlidir?</h2>
      <p>Yaklaşık 100 trilyon mikroorganizmadan oluşan bağırsak mikrobiyotası, sindirim enzimlerinin sentezinden bağışıklık düzenlemesine, bariyer bütünlüğünden nörotransmitter metabolizmasına kadar geniş bir işlev yelpazesine sahiptir. Serotoninin yaklaşık %90'ı bağırsak enteroendokrin hücrelerinde sentezlenmektedir; bu bulgu, ruh hali ile bağırsak sağlığı arasındaki biyolojik köprüyü somutlaştırmaktadır.</p>
      <h2>Probiyotiklerin beyin sağlığıyla ilişkisi</h2>
      <p>Klinik çalışmalarda <em>Lactobacillus helveticus</em> ve <em>Bifidobacterium longum</em> kombinasyonunun anksiyete ve depresif belirtiler üzerinde ölçülebilir azalmalar sağladığı bildirilmiştir. "Psikobiyotik" olarak adlandırılan bu bakteri suşları, beyin sağlığına yönelik fonksiyonel etkileriyle araştırılmaya devam etmektedir.</p>
      <h2>Prebiyotiklerle sinerjik etki</h2>
      <p>Probiyotikler tek başına değil, onları besleyen prebiyotik liflerle birlikte en etkili sonuçları vermektedir. İnülin, fruktooligosakkaritler (FOS) ve galaktooligosakkaritler (GOS) bu alandaki en iyi çalışılmış prebiyotiklerdir. Simbiyotik ürünler (probiyotik + prebiyotik kombinasyonu) bu nedenle giderek daha fazla ilgi görmektedir.</p>
      <h2>Fermente gıdalar: Doğal probiyotik kaynakları</h2>
      <ul>
        <li><strong>Yoğurt ve kefir:</strong> Canlı kültür içeren süt ürünleri</li>
        <li><strong>Turşu ve kimchi:</strong> Laktofermentasyon ile üretilen sebze kaynaklı probiyotikler</li>
        <li><strong>Miso ve tempeh:</strong> Fermente soya ürünleri; aynı zamanda bitkisel protein kaynağı</li>
        <li><strong>Kombucha:</strong> Fermente çay; sınırlı kanıt olmakla birlikte ilgi gören bir içecek</li>
      </ul>
      <h2>Dikkat edilmesi gerekenler</h2>
      <p>Probiyotik suş spesifikliği kritiktir; her suş her durumda aynı etkiyi göstermez. Bağışıklık yetmezliği olan bireylerde uzman görüşü alınmalıdır. Raf ömrü, depolama koşulları ve koloni oluşturan birim (KOB) sayısı ürün seçiminde belirleyici faktörlerdir.</p>
    `,
    excerpt: "Bağırsak-beyin ekseninin nasıl çalıştığını, probiyotiklerin ruh hali ve bilişsel sağlıkla ilişkisini anlatan güncel bir araştırma özeti.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/ab9df20c-9e54-4b5c-8ff4-f86b032b0a6a/image_3840.webp",
    status: "PUBLISHED",
    views: 193,
    deletedAt: null,
    createdAt: new Date("2025-10-18T09:00:00.000Z"),
    updatedAt: new Date("2025-10-18T09:00:00.000Z"),
    categoryId: catBeslenme.id,
    authorId: 1,
    category: catBeslenme,
    author,
  },
  {
    id: 108,
    title: "Bitkisel mi, Hayvansal mı? Protein Kalitesini Doğru Okumak",
    slug: "bitkisel-ve-hayvansal-protein-kalitesi",
    content: `
      <p>Protein tartışmaları çoğunlukla "bitkisel iyi mi, hayvansal mı?" gibi ikili bir çerçevede yürütülür. Oysa bu sorunun yanıtı, amino asit profili, sindirim katsayısı, beraberinde gelen besin yükü ve kişisel sağlık hedefleri gibi çok sayıda değişkene bağlıdır.</p>
      <h2>Protein kalitesi nasıl ölçülür?</h2>
      <p>Gıdaların protein kalitesini değerlendirmede bugün kullanılan en yaygın yöntem <strong>DIAAS</strong>'tır (Digestible Indispensable Amino Acid Score). Bu skor, bir gıdanın sindirilebilir amino asit içeriğini insan ihtiyacıyla karşılaştırır. Yumurta beyazı, süt proteini (kazein ve whey) ve soya proteini en yüksek DIAAS değerlerine sahip gıdalar arasında yer alır.</p>
      <h2>Esansiyel amino asitler ve tam protein kavramı</h2>
      <p>Dokuz esansiyel amino asidin tamamını yeterli miktarda içeren gıdalar "tam protein" olarak adlandırılır. Hayvansal kaynaklar genel olarak bu tanıma uymaktadır. Bitkisel kaynaklarda ise — soya ve kinoa istisna olmak üzere — sınırlayıcı amino asit bulunma olasılığı daha yüksektir; bu nedenle çeşitli bitkisel kaynak kombinasyonları önem kazanır.</p>
      <h2>Bitkisel proteinin güçlü yönleri</h2>
      <ul>
        <li>Diyet lifi ve fitobesinler açısından zengindir</li>
        <li>Doymuş yağ içeriği düşüktür</li>
        <li>Bağırsak mikrobiyotasını olumlu etkileyen prebiyotik lif sunar</li>
        <li>Çevresel sürdürülebilirlik açısından avantajlıdır</li>
      </ul>
      <h2>Hayvansal proteinin güçlü yönleri</h2>
      <ul>
        <li>Yüksek biyoyararlanım ve tam amino asit profili</li>
        <li>Kas protein sentezini destekleyen lösin içeriği</li>
        <li>B12, demir ve çinko gibi kritik mikro besinlerle birlikte gelir</li>
        <li>Özellikle yaşlılık döneminde sarkopeni riskine karşı önemlidir</li>
      </ul>
      <h2>Hibrit yaklaşım: En güncel öneriler</h2>
      <p>Güncel beslenme rehberleri, protein kaynaklarını çeşitlendirmeyi önermektedir. Haftada birkaç kez baklagil, haftada en az iki kez balık, sınırlı kırmızı et ve kaliteli süt ürünlerini içeren bir örüntü hem besin yoğunluğunu hem de çevresel sürdürülebilirliği gözetir. Vegan ve vejetaryen beslenenler için planlı tamamlama stratejileri ve B12 takviyesi büyük önem taşır.</p>
    `,
    excerpt: "Bitkisel ve hayvansal proteinlerin amino asit profili, sindirim katsayısı ve sağlık etkileri açısından karşılaştırmalı değerlendirmesi.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/369116c5-6e82-4a3d-b9d5-f0c01fe81c5c/image_3840.webp",
    status: "PUBLISHED",
    views: 178,
    deletedAt: null,
    createdAt: new Date("2025-10-22T09:00:00.000Z"),
    updatedAt: new Date("2025-10-22T09:00:00.000Z"),
    categoryId: catBeslenme.id,
    authorId: 1,
    category: catBeslenme,
    author,
  },
  {
    id: 109,
    title: "Aralıklı Oruç: Metabolik Sağlık ve Bilimsel Kanıtlar",
    slug: "aralikli-oruc-metabolik-saglik",
    content: `
      <p>Aralıklı oruç (intermittent fasting), kalori kısıtlamasından ziyade yeme ve oruç sürelerinin zamansal düzenlenmesine dayanan bir beslenme yaklaşımıdır. En yaygın protokoller 16:8 (günlük 16 saat oruç / 8 saat yeme penceresi), 5:2 (haftada 5 normal gün / 2 sınırlı kalori günü) ve OMAD (günde tek öğün) şeklinde sıralanabilir.</p>
      <h2>Metabolik adaptasyonlar</h2>
      <p>Oruç süresince karaciğer glikojeni tükendikten sonra vücut lipoliz yolağına geçer; yağ asitlerinden keton cisimleri sentezlenir. Beta-hidroksibutirat başta olmak üzere ketonlar, beyin için alternatif ve verimli bir enerji substratı oluşturur. Bu süreç aynı zamanda insülin duyarlılığını artırır ve açlık insülin düzeylerini düşürür.</p>
      <h2>Otofaji ve hücresel yenileme</h2>
      <p>Yeme aralarının uzaması, hücresel temizlik mekanizması olan otofajiyi aktive eder. Hasarlı organeller ve yanlış katlanmış proteinlerin geri dönüştürüldüğü bu süreç, yaşlanmayla ilişkili hastalıklar ve nörodejeneratif bozukluklar açısından koruyucu bir rol üstlenebilir. 2016 Nobel Tıp Ödülü bu alanda kazanılmıştır.</p>
      <h2>Ağırlık yönetimi ve yağ kaybı</h2>
      <p>Meta-analizler, aralıklı orucun kalorik kısıtlamayla karşılaştırıldığında benzer kilo kaybı sağladığını, ancak yağsız kütlenin korunması açısından daha avantajlı olabileceğini göstermektedir. Bu etkide büyüme hormonu pulsasyonlarının artışı ve insülin seviyelerinin düşmesi belirleyici rol oynamaktadır.</p>
      <h2>Kime uygun, kime uygun değil?</h2>
      <ul>
        <li><strong>Uygun olabilir:</strong> İnsülin direnci, metabolik sendrom veya tip 2 diyabet riski taşıyanlarda, hekim gözetiminde</li>
        <li><strong>Dikkat gerektiren durumlar:</strong> Hamilelik, emzirme, yeme bozukluğu öyküsü, tip 1 diyabet, düşük kilolu bireyler</li>
        <li><strong>Bireysel uyum:</strong> Sosyal yeme alışkanlıkları, iş rutini ve fiziksel aktivite düzeyi protokol seçimini etkiler</li>
      </ul>
      <h2>Bilişsel etkiler</h2>
      <p>Hayvan modelleri ve bazı insan çalışmaları, aralıklı orucun BDNF (beyin kaynaklı nörotrofik faktör) seviyelerini artırabileceğini ve nöroplastisiteyi destekleyebileceğini öne sürmektedir. Ancak bu alanda büyük ölçekli randomize kontrollü insan çalışmaları hâlâ sınırlıdır.</p>
    `,
    excerpt: "Aralıklı orucun metabolik adaptasyonlar, otofaji, ağırlık yönetimi ve bilişsel etkiler açısından bilimsel kanıtlarını özetleyen bir rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/a39bad07-5866-471b-8167-2991e474f0b5/image_3840.webp",
    status: "PUBLISHED",
    views: 221,
    deletedAt: null,
    createdAt: new Date("2025-10-28T09:00:00.000Z"),
    updatedAt: new Date("2025-10-28T09:00:00.000Z"),
    categoryId: catBeslenme.id,
    authorId: 1,
    category: catBeslenme,
    author,
  },

  // ── Vitamin & Mineral ─────────────────────────────────────────────────────

  {
    id: 110,
    title: "D Vitamini Eksikliği: Belirtileri, Riskleri ve Destek Yolları",
    slug: "d-vitamini-eksikligi-belirtileri-ve-destegi",
    content: `
      <p>D vitamini, güneş ışığına maruziyetle deride sentezlenen ve aynı zamanda bazı gıdalardan alınabilen yağda çözünen bir vitamindir. Bununla birlikte pek çok bölgede, özellikle güneş açısı düşük mevsimlerde ve kapalı yaşam tarzlarında, D vitamini eksikliği sık görülen bir halk sağlığı sorununa dönüşmüştür.</p>
      <h2>D vitamini ne işe yarar?</h2>
      <p>D vitamini bağırsak ve böbrekten kalsiyum ve fosfor emilimini düzenleyerek kemik mineralizasyonunun temel taşıdır. Bunun ötesinde; bağışıklık hücrelerinin (T lenfosit ve makrofaj) aktivasyonu, inflamatuar yanıtların modülasyonu, kas fonksiyonu ve nöroplastisite gibi sistemik işlevlerde de yer alır.</p>
      <h2>Eksiklik belirtileri</h2>
      <ul>
        <li>Yorgunluk ve genel halsizlik</li>
        <li>Kas güçsüzlüğü ve kemik ağrısı</li>
        <li>Sık tekrarlayan üst solunum yolu enfeksiyonları</li>
        <li>Ruh hali değişiklikleri ve depresif belirtiler</li>
        <li>Saç dökülmesi (yüksek eksiklikte)</li>
      </ul>
      <h2>Risk grupları kimlerdir?</h2>
      <p>Yaşlılar (deri sentez kapasitesi azalmış), koyu tenli bireyler (melanin güneş koruyucu etki gösterir), obez bireyler (yağ dokusunda birikim), kapalı ortamda çalışanlar ve emziren bebekler başlıca risk gruplarını oluşturur. Türkiye'de yapılan kesitsel çalışmalar, toplumun önemli bir kısmında yetersiz D vitamini düzeyleri saptamıştır.</p>
      <h2>25-OH D vitamini testi</h2>
      <p>Serum 25-hidroksivitamin D düzeyi D vitamini statüsünün en güvenilir göstergesidir. Genel kabul gören eşikler: &lt;20 ng/mL eksiklik, 20–30 ng/mL yetersizlik, 30–100 ng/mL yeterli aralık. Toksisite riski (&gt;150 ng/mL) yalnızca aşırı takviye kullanımında görülmektedir.</p>
      <h2>Takviye ve güneş dengesi</h2>
      <p>Genel erişkin popülasyonu için 1500–2000 IU/gün D3 vitamini sıklıkla önerilen başlangıç dozudur; ancak eksikliği belgelenmiş bireylerde doz bireysel olarak belirlenmeli ve düzey takibi yapılmalıdır. D3 formunun D2'ye kıyasla serum düzeyini daha etkili biçimde yükselttiği bilinmektedir. Yağlı bir öğünle alım biyoyararlanımı artırır.</p>
    `,
    excerpt: "D vitamini eksikliğinin belirtilerini, risk gruplarını, test yorumunu ve takviye yaklaşımlarını özetleyen kapsamlı bir rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/8895eb3d-5289-47a1-9a64-bf3c846a211c/image_3840.webp",
    status: "PUBLISHED",
    views: 389,
    deletedAt: null,
    createdAt: new Date("2025-11-03T09:00:00.000Z"),
    updatedAt: new Date("2025-11-03T09:00:00.000Z"),
    categoryId: catVitamin.id,
    authorId: 1,
    category: catVitamin,
    author,
  },
  {
    id: 111,
    title: "Magnezyum: Stres, Uyku ve Kas Fonksiyonu Üzerindeki Rolleri",
    slug: "magnezyum-stres-uyku-ve-kas-fonksiyonu",
    content: `
      <p>Magnezyum, vücuttaki 300'ü aşkın enzimatik reaksiyonun kofaktörü olan, ancak Batı tarzı beslenmede en sık yetersiz kalan minerallerden biridir. Enerji metabolizması, protein sentezi, nöromüsküler iletim ve kardiyovasküler ritim gibi temel süreçlerde kilit bir rol üstlenir.</p>
      <h2>Eksikliğin ne kadar yaygın olduğu</h2>
      <p>Ulusal beslenme araştırmaları, yetişkin popülasyonun yaklaşık yarısının önerilen günlük magnezyum miktarını karşılamadığını göstermektedir. Rafine gıdaların işleme sürecinde magnezyumun büyük bölümü kaybolmaktadır; toprak tükenmesi de tarımsal ürünlerdeki içeriği azaltmaktadır.</p>
      <h2>Stres yanıtı ve HPA ekseni</h2>
      <p>Stres, kortizol ve adrenalin salınımı yoluyla magnezyum atılımını artırır; düşen magnezyum düzeyi ise HPA eksenini daha reaktif hale getirerek kısır döngü oluşturur. Yeterli magnezyum düzeyinin GABA reseptör aktivitesini desteklediği ve böylece nöronal uyarılabilirliği azalttığı bilinmektedir.</p>
      <h2>Uyku kalitesi</h2>
      <p>Magnezyum, NMDA reseptörlerini bloke ederek ve GABA'yı aktive ederek sinir sistemini sakinleştirir. Klinik çalışmalar, magnezyum takviyesinin özellikle yaşlı bireylerde uyku verimliliğini ve toplam uyku süresini anlamlı biçimde iyileştirebildiğini göstermektedir. Melatonin sentezi için de magnezyum gereklidir.</p>
      <h2>Kas kramplara ve performansa etkisi</h2>
      <p>Nöromüsküler iletimde kalsiyumun antagonisti olan magnezyum, kasın gevşeme evresinde kritik rol oynar. Geceleri gelen baldır krampları ve egzersiz sonrası yorgunluk, magnezyum yetersizliğinin sık görülen klinik ipuçlarındandır.</p>
      <h2>Form seçimi önemlidir</h2>
      <ul>
        <li><strong>Magnezyum glisinnat:</strong> Yüksek biyoyararlanım, sindirimi iyi tolere edilir, uyku ve stres için tercih edilir</li>
        <li><strong>Magnezyum malat:</strong> Enerji metabolizması ve kas yorgunluğunda öne çıkar</li>
        <li><strong>Magnezyum L-treonat:</strong> Kan-beyin bariyerini aşma kapasitesiyle bilişsel başlıklarda araştırılmaktadır</li>
        <li><strong>Magnezyum oksit:</strong> Biyoyararlanım düşük; kabızlık için kullanılabilir</li>
      </ul>
      <p>Genel yetişkin dozu 200–400 mg/gün magnezyum elementi şeklindedir; gece alımı uyku desteği için daha uygundur.</p>
    `,
    excerpt: "Magnezyumun stres yanıtı, uyku kalitesi ve kas fonksiyonundaki rolünü, eksikliğin yaygınlığını ve doğru form seçimini ele alan bir rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/386900c9-d345-4cfe-8e2c-cd8f5dbe8979/image_3840.webp",
    status: "PUBLISHED",
    views: 312,
    deletedAt: null,
    createdAt: new Date("2025-11-10T09:00:00.000Z"),
    updatedAt: new Date("2025-11-10T09:00:00.000Z"),
    categoryId: catVitamin.id,
    authorId: 1,
    category: catVitamin,
    author,
  },
  {
    id: 112,
    title: "B12 Vitamini: Eksiklik Belirtileri, Kaynakları ve Takviye Rehberi",
    slug: "b12-vitamini-eksiklik-belirtileri-ve-kaynaklari",
    content: `
      <p>B12 vitamini (kobalamin), sinir sistemi sağlığı, kırmızı kan hücresi üretimi ve DNA sentezi için vazgeçilmez suda çözünen bir vitamindir. Yalnızca hayvansal ürünlerde doğal olarak bulunması nedeniyle vejetaryenler, veganlar ve emilim güçlüğü yaşayan bireyler başta olmak üzere geniş bir nüfusu etkileyen bir eksiklik sorunudur.</p>
      <h2>Biyolojik işlevleri</h2>
      <p>B12, homosistein metabolizmasında metil donörü olarak görev alır. Yüksek homosistein kardiyovasküler risk ve bilişsel gerilemeyle ilişkilidir. Miyelin kılıf sentezindeki rolü nedeniyle periferik nöropati ve nörolojik bozuklukların geri dönüşümlü nedenleri arasında yer alır.</p>
      <h2>Eksikliğin belirtileri</h2>
      <ul>
        <li>Yorgunluk ve halsizlik (megaloblastik anemi)</li>
        <li>Ellerde ve ayaklarda uyuşma veya karıncalanma</li>
        <li>Denge sorunları ve yürüme güçlüğü</li>
        <li>Hafıza problemleri ve konsantrasyon güçlüğü</li>
        <li>Dilde kızarıklık ve ağız yaraları (glossit)</li>
        <li>Ruh hali değişiklikleri, depresif belirtiler</li>
      </ul>
      <h2>Risk grupları</h2>
      <p>Vegan ve vejetaryen beslenme biçimini benimseyenler en yüksek risk grubunu oluştururken; 50 yaş üzeri bireyler (gastrik asit azalması nedeniyle emilim güçlüğü), uzun süreli metformin kullananlar, proton pompa inhibitörü (PPI) kullanıcıları ve otoimmün gastrit tanısı olanlar da dikkatli takip gerektirir.</p>
      <h2>Serum B12 testi ve yorumu</h2>
      <p>Serum B12 &lt;200 pg/mL eksiklik, 200–300 pg/mL sınır değer olarak kabul edilmektedir. Ancak serum B12 doku düzeyini tam yansıtmayabilir; metilmalonik asit (MMA) ve homosistein ölçümleri fonksiyonel eksikliğin daha duyarlı göstergeleridir.</p>
      <h2>Takviye formları</h2>
      <ul>
        <li><strong>Siyanokobalamin:</strong> En yaygın ve ekonomik form; karaciğerde metilkobalamine dönüştürülür</li>
        <li><strong>Metilkobalamin:</strong> Aktif form; özellikle nörolojik başlıklarda tercih edilebilir</li>
        <li><strong>Hidroksokobalamin:</strong> Enjeksiyonlarda kullanılan, uzun etkili form</li>
      </ul>
      <p>Ağızdan yüksek doz (1000–2000 mcg/gün) takviye, emilim bozukluklarında bile pasif difüzyon yoluyla yeterli etki sağlayabilmektedir.</p>
    `,
    excerpt: "B12 vitamini eksikliğinin belirtilerini, risk gruplarını ve doğru takviye stratejisini kanıta dayalı biçimde ele alan kapsamlı bir rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/ab9df20c-9e54-4b5c-8ff4-f86b032b0a6a/image_3840.webp",
    status: "PUBLISHED",
    views: 267,
    deletedAt: null,
    createdAt: new Date("2025-11-17T09:00:00.000Z"),
    updatedAt: new Date("2025-11-17T09:00:00.000Z"),
    categoryId: catVitamin.id,
    authorId: 1,
    category: catVitamin,
    author,
  },
  {
    id: 113,
    title: "Çinko: Bağışıklık, Hormon Dengesi ve Yara İyileşmesi",
    slug: "cinko-bagisiklik-ve-hormon-dengesi",
    content: `
      <p>Çinko, vücutta depo edilemeyen ve dolayısıyla düzenli alım gerektiren esansiyel bir iz elementtir. 300'ü aşkın enzimin yapısal veya katalitik komponenti olarak; bağışıklık savunması, protein sentezi, yara iyileşmesi, DNA onarımı ve üreme sağlığı gibi kritik süreçlerde görev alır.</p>
      <h2>Bağışıklık sistemi üzerindeki rolü</h2>
      <p>Çinko, T lenfosit olgunlaşması ve proliferasyonu, doğal öldürücü (NK) hücre aktivitesi ve sitokin üretiminin düzenlenmesi açısından merkezi bir öneme sahiptir. Çinko eksikliği timus involüsyonuna ve belirgin immünsüpresyona yol açabilir. Soğuk algınlığının erken döneminde 24 saat içinde başlanan çinko pastilleri semptom süresini kısaltabileceğini gösteren meta-analizler mevcuttur.</p>
      <h2>Hormon dengesi ve üreme sağlığı</h2>
      <p>Çinko, testosteron ve LH (lüteinizan hormon) sentezi için gereklidir. Erkeklerde çinko eksikliği hipogonadizm ve sperm kalitesinde bozulmayla ilişkilidir. Kadınlarda follikül gelişimi ve progesteron sentezinde de rol oynamaktadır. Tiroid hormon metabolizması üzerinde de dolaylı etkisi vardır.</p>
      <h2>Cilt, yara iyileşmesi ve antioksidan kapasite</h2>
      <ul>
        <li>Kolajen sentezi ve hücre proliferasyonu için gereklidir</li>
        <li>SOD (süperoksit dismutaz) enziminin kofaktörü olarak oksidatif strese karşı savunmada görev alır</li>
        <li>Akne tedavisinde topikal ve oral çinkonun etkinliğini gösteren klinik çalışmalar bulunmaktadır</li>
      </ul>
      <h2>Besin kaynakları ve emilim</h2>
      <p>En iyi çinko kaynakları istiridye, kırmızı et, kümes hayvanları, deniz ürünleri, baklagil ve kabak çekirdeğidir. Bitkisel kaynaklardaki fitat içeriği çinko biyoyararlanımını azaltır; bu nedenle vegan ve vejetaryen beslenenler daha yüksek alım hedeflemeli veya takviye değerlendirmelidir.</p>
      <h2>Takviye ve dozaj</h2>
      <p>Önerilen günlük alım erkekler için 11 mg, kadınlar için 8 mg'dır. Takviye formları arasında çinko bisglisinnat ve çinko pirolidon karboksilat biyoyararlanım açısından çinko oksit ve sülfata göre üstündür. Bakır dengesi gözetilmeli; uzun süreli yüksek doz çinko takviyesi bakır emilimini olumsuz etkileyebilir.</p>
    `,
    excerpt: "Çinkonun bağışıklık, hormon dengesi, cilt sağlığı ve yara iyileşmesindeki rollerini; besin kaynaklarını ve doğru takviye yaklaşımını özetleyen rehber.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/a39bad07-5866-471b-8167-2991e474f0b5/image_3840.webp",
    status: "PUBLISHED",
    views: 198,
    deletedAt: null,
    createdAt: new Date("2025-11-24T09:00:00.000Z"),
    updatedAt: new Date("2025-11-24T09:00:00.000Z"),
    categoryId: catVitamin.id,
    authorId: 1,
    category: catVitamin,
    author,
  },
  {
    id: 114,
    title: "K2 Vitamini: Kemik Sağlığı ve Kardiyovasküler Korumadaki Rolü",
    slug: "k2-vitamini-kemik-ve-kardiyovaskuler-saglik",
    content: `
      <p>K2 vitamini (menakinon), uzun süre K1'in gölgesinde kalmış; ancak son on yılda kemik ve kalp-damar sağlığındaki ayrışık rolü netleştikçe bağımsız bir araştırma alanı haline gelmiştir. K1'den farklı olarak K2, dokular arası taşınma ve biyolojik yarı ömür açısından belirgin avantajlar sunar.</p>
      <h2>K vitamini ailesi: K1 ve K2 arasındaki fark</h2>
      <p>K1 (filokinon) ağırlıklı olarak pıhtılaşma faktörlerinin aktivasyonunda görev alır ve yoğun biçimde karaciğerde tutulur. K2 (menakinon), MK-4 ve MK-7 alt tipleriyle kemik ve damar duvarı dokuları dahil ekstrahepatik dokulara daha etkili biçimde dağılır.</p>
      <h2>Kemik sağlığı: Kalsiyumu doğru yere yönlendirmek</h2>
      <p>K2'nin en kritik işlevlerinden biri, osteokalsin ve matrix-Gla protein (MGP) adlı proteinleri aktive etmesidir. Karboksilasyon yoluyla aktif hale gelen osteokalsin, kalsiyumu kemik matriksine bağlayarak mineralizasyonu güçlendirir. Aktif MGP ise kalsiyumun damar duvarlarına birikmesini engeller; bu da K2'nin hem kemik hem de kardiyovasküler sağlıkla ilişkisini açıklar.</p>
      <h2>Arteryel kalsifikasyon ve kalp-damar riski</h2>
      <p>Rotterdam çalışması, yüksek K2 alımının kardiyovasküler mortaliteyi ve aortik kalsifikasyonu anlamlı biçimde azalttığını göstermiştir. Bu etki K1 alımıyla ilişkili bulunmamış; K2'ye özgü olduğu vurgulanmıştır. MK-7 formunun uzun biyolojik yarı ömrü (yaklaşık 3 gün), günlük tek dozla sürekli aktif düzey sağlamasına olanak tanır.</p>
      <h2>D vitamini ile sinerjik etki</h2>
      <p>D vitamini kalsiyum emilimini artırırken, K2 bu kalsiyumun nereye gideceğini yönlendirir. İkisi birlikte; kemik yoğunluğunu artırma ve damar kalsifikasyonunu önleme açısından sinerjik çalışır. Bu nedenle yüksek doz D vitamini takviyelerinde K2 eklenmesi yaygın bir klinik öneri haline gelmiştir.</p>
      <h2>Besin kaynakları ve takviye</h2>
      <ul>
        <li><strong>MK-4 kaynakları:</strong> Tavuk, yumurta sarısı, tereyağı (kısa yarı ömür)</li>
        <li><strong>MK-7 kaynakları:</strong> Natto (fermente soya), bazı peynir çeşitleri (uzun yarı ömür)</li>
        <li><strong>Takviye:</strong> MK-7 formu 90–200 mcg/gün aralığında sıkça kullanılmaktadır</li>
      </ul>
      <p>Warfarin gibi K vitamini antagonisti ilaç kullanan bireylerde K2 takviyesi hekimle değerlendirilmelidir.</p>
    `,
    excerpt: "K2 vitamininin kemik mineralizasyonu ve arteryel kalsifikasyonun önlenmesindeki mekanizmalarını, D vitamini ile sinerjisini ve takviye yaklaşımını ele alan özet.",
    featuredImage:
      "https://cdn.myikas.com/images/26b3e905-47db-4a22-82e6-a8a9b268cb45/369116c5-6e82-4a3d-b9d5-f0c01fe81c5c/image_3840.webp",
    status: "PUBLISHED",
    views: 174,
    deletedAt: null,
    createdAt: new Date("2025-12-01T09:00:00.000Z"),
    updatedAt: new Date("2025-12-01T09:00:00.000Z"),
    categoryId: catVitamin.id,
    authorId: 1,
    category: catVitamin,
    author,
  },
];

export const mockVideos: MockVideo[] = [
  {
    id: 1,
    title: "Nöroinflamasyonda Beslenmenin Rolü ve Güncel Yaklaşımlar",
    description: "Beyin sağlığı ve kronik inflamasyon arasındaki bilimsel köprüler üzerine kapsamlı bir inceleme.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Nöroloji",
    speaker: "Prof. Dr. Deniz Yılmaz",
    broadcastDate: new Date("2026-03-10T14:00:00.000Z"),
  },
  {
    id: 2,
    title: "Bağışıklık Sistemi ve Mikrobiyota İlişkisi",
    description: "Probiyotiklerin ve beslenme alışkanlıklarının immün yanıt üzerindeki etkileri.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Bağışıklık",
    speaker: "Doç. Dr. Selin Ergun",
    broadcastDate: new Date("2026-03-15T15:30:00.000Z"),
  },
  {
    id: 3,
    title: "Fosfolipitlerin Bilişsel Performans Üzerindeki Etkileri",
    description: "Krill yağı ve fosfatidilserin kullanımının klinik çalışma sonuçları.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Beslenme",
    speaker: "Dr. Murat Aydın",
    broadcastDate: new Date("2026-03-22T10:00:00.000Z"),
  },
  {
    id: 4,
    title: "Alzheimer ve Erken Teşhis Yöntemlerinde Besleme Faktörü",
    description: "MIND diyeti ve kognitif gerileme riskini azaltan besin bileşenleri.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Nöroloji",
    speaker: "Prof. Dr. Ayşe Kaya",
    broadcastDate: new Date("2026-04-02T16:00:00.000Z"),
  },
  {
    id: 5,
    title: "Vitamin D ve K2 Sinerjisi: Kemik ve Damar Sağlığı",
    description: "Kalsiyum regülasyonunda D3 ve K2 vitaminlerinin birlikte kullanımı.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Beslenme",
    speaker: "Doç. Dr. Kenan Şahin",
    broadcastDate: new Date("2026-04-10T11:00:00.000Z"),
  },
  {
    id: 6,
    title: "Odaklanma ve Mental Enerji İçin Doğal Destekler",
    description: "Safran ve sitikolin bileşenlerinin zihinsel canlılık üzerindeki rolleri.",
    youtubeId: "dQw4w9WgXcQ",
    thumbnail: null,
    category: "Bilişsel Destek",
    speaker: "Dr. Elif Demir",
    broadcastDate: new Date("2026-04-15T14:00:00.000Z"),
  },
];
