/**
 * Article bodies of the public blog, keyed by slug (see blog-posts.ts).
 * Plain HTML rendered through Angular's sanitizer: use only p, h2, h3, ul, ol,
 * li, strong, em and a tags. No prices in these texts.
 */
export const BLOG_CONTENT: Readonly<Record<string, string>> = {
  'guzellik-merkezi-randevu-programi-nasil-secilir': `
<p>Randevu defteri, birkaç WhatsApp grubu ve bir Excel dosyası çoğu salonun başlangıç noktasıdır. Müşteri sayısı arttıkça bu düzen çakışan randevulara, unutulan seanslara ve “kaçıncı seanstaydım?” sorusuna dakikalarca cevap aramaya dönüşür. Doğru <strong>güzellik merkezi randevu programı</strong> bu yükü alır; yanlışı ise ekibinize bir iş daha ekler. Seçim yaparken bakmanız gereken 10 kriteri derledik.</p>

<h2>1. Uzman, oda ve cihaz bazlı takvim</h2>
<p>Güzellik merkezinde randevu yalnızca bir saat dilimi değildir: bir uzman, bir oda ve çoğu zaman bir cihaz aynı anda ayrılır. Program bu üçünü birlikte planlayabilmeli ve <strong>çakışmaları kendisi yakalamalıdır</strong>. Aynı lazer cihazına aynı saatte iki randevu verilmesi, ekibin dikkatine bırakılmamalı.</p>

<h2>2. Müşterinin kendi aldığı online randevu</h2>
<p>Müşterilerinizin büyük kısmı randevu almayı mesai dışında düşünür. Size özel bir <strong>online randevu linki</strong>, müşterinin hizmeti, uzmanı ve boş saati kendisinin seçmesini sağlar. Burada iki şeye dikkat edin: müşteriden üyelik ya da uygulama indirmesi istenmemeli ve gösterilen saatler çalışma saatleri, izinler ve mevcut randevulara göre <em>gerçekten boş</em> saatler olmalı.</p>

<h2>3. Paket ve seans takibi</h2>
<p>Lazer epilasyon, cilt bakımı ve bölgesel incelme gibi hizmetler paket olarak satılır. Programın satılan paketi, kalan seans sayısını, bitiş tarihini ve varsa taksitleri otomatik izlemesi gerekir. Seans kullanıldığında paket kendiliğinden düşmeli; resepsiyonun ayrı bir listede işaretleme yapmasına gerek kalmamalı.</p>

<h2>4. Müşteri kartı (CRM)</h2>
<p>İyi bir müşteri kartında iletişim bilgilerinin yanında cilt tipi, sağlık beyanı, alerjiler, geçmiş işlemler, notlar ve satın alınan paketler bulunur. Segment ve etiketlerle VIP müşterilerinizi ya da uzun süredir gelmeyenleri ayırabilmek, kampanyalarınızı da isabetli hale getirir.</p>

<h2>5. KVKK uyumu ve dijital onam</h2>
<p>Sağlık beyanı ve uygulama onamları kişisel veri, hatta özel nitelikli kişisel veri içerir. Kâğıt formları klasörlerde saklamak hem riskli hem de aranması zordur. Program onamları <strong>dijital olarak alıp müşteri profilinde saklamalı</strong>, kimin hangi veriye eriştiğini kayıt altına almalıdır.</p>

<h2>6. Rol ve yetkiler</h2>
<p>Resepsiyon, uzman, kasiyer ve yönetici aynı ekranları görmemeli. Örneğin bir uzmanın kasa raporlarını ya da tüm müşteri telefonlarını dışa aktarabilmesi istenmeyen bir durumdur. Rol bazlı yetki ve işlem kayıtları (kim, ne zaman, neyi değiştirdi) güven için şarttır.</p>

<h2>7. Kasa, tahsilat ve prim</h2>
<p>Randevu, satış ve tahsilat birbirinden kopuk olursa gün sonunda kasa tutmaz. Nakit, kart ve havale tahsilatlarını randevuya bağlayan, giderleri kaydeden ve uzman primlerini otomatik hesaplayan bir yapı, ay sonu hesaplarında saatler kazandırır.</p>

<h2>8. Raporlar</h2>
<p>Ciro, doluluk, uzman performansı, en çok satan hizmetler ve ön görüşmeden satışa dönüşüm oranı, işletmenizi sezgiyle değil veriyle yönetmenizi sağlar. Raporların Excel'e aktarılabilmesi muhasebeciniz için de işinizi kolaylaştırır.</p>

<h2>9. Kurulum ve kullanım kolaylığı</h2>
<p>Bulut tabanlı bir program bilgisayara kurulum gerektirmez; bilgisayar, tablet ve telefondan aynı verilerle çalışırsınız. Hazır hizmet şablonları ve bir kurulum sihirbazı, ilk gün randevu almaya başlamanızı sağlar. Ekibinizin programı eğitim almadan kullanabilmesi en önemli testtir.</p>

<h2>10. Çoklu şube ve büyüme</h2>
<p>Bugün tek şubeniz olabilir; ancak ikinci şubeyi açtığınızda programı değiştirmek, tüm müşteri geçmişini taşımak demektir. Baştan çoklu şubeyi destekleyen ve şube bazında rapor veren bir sistem seçin.</p>

<h2>Karar vermeden önce mutlaka deneyin</h2>
<p>Demo videoları yerine programı kendi hizmetleriniz ve ekibinizle birkaç gün kullanın. Bir hafta boyunca gerçek randevularınızı girin, online randevu linkinizi birkaç müşteriyle paylaşın ve gün sonu kasasını programdan alın. Sorunsuz geçen bir hafta, doğru seçimin en iyi göstergesidir.</p>
<p>OdivonPro Beauty yukarıdaki kriterlerin hepsini tek panelde sunar. <a href="/register">14 gün ücretsiz deneyebilirsiniz</a>; kredi kartı gerekmez.</p>
`,

  'lazer-epilasyon-paket-seans-takibi': `
<p>Lazer epilasyon, güzellik merkezlerinin en çok paket olarak satılan hizmetidir. Müşteri genellikle 6, 8 ya da 10 seanslık paket alır ve seanslar aylara yayılır. Bu süreçte en sık yaşanan sorunlar aynıdır: kalan seansın bilinmemesi, seans aralığının kaçırılması, taksitlerin takip edilememesi ve cihaz takviminin dolup taşması. Bu yazıda <strong>lazer epilasyon seans takibini</strong> düzenli hale getirmenin yollarını anlatıyoruz.</p>

<h2>Neden defter ve Excel yetmiyor?</h2>
<p>Bir müşterinin paketi, ödemesi ve randevuları üç ayrı yerde tutulduğunda her seans sonrası üç ayrı güncelleme gerekir. Yoğun bir günde bunlardan biri atlanır; birkaç ay sonra “Benim bir seansım daha vardı” tartışması başlar. Sorun ekibin dikkatsizliği değil, bilginin dağınık olmasıdır.</p>

<h2>1. Paketi satış anında sisteme bağlayın</h2>
<p>Paket satıldığı anda müşteri kartına işlenmeli: hangi bölge(ler), kaç seans, başlangıç tarihi, geçerlilik süresi ve ödeme planı. Böylece müşteri kartını açan herkes aynı bilgiyi görür.</p>

<h2>2. Seans kullanımını randevuya bağlayın</h2>
<p>Randevu “tamamlandı” olarak işaretlendiğinde paketten bir seans otomatik düşmelidir. Ayrı bir listede elle işaretleme yapmak, hatanın ana kaynağıdır. Müşteri “kaçıncı seanstayım?” diye sorduğunda cevap iki saniyede ekranda olmalı.</p>

<h2>3. Seans aralıklarını takip edin</h2>
<p>Lazer epilasyonda bölgeye göre önerilen seans aralıkları vardır. Bir sonraki seansın tarihi, mevcut seans biterken planlanmalı ve müşteri çıkmadan randevusu verilmelidir. Aralığı geçen müşterileri listeleyip aramak, hem sonucu hem de müşteri memnuniyetini korur.</p>

<h2>4. Cihaz ve oda planlaması</h2>
<p>Lazer cihazı genellikle salondaki en değerli ekipmandır ve kapasitenizi belirler. Randevu takviminde cihazı ayrı bir kaynak olarak tanımlarsanız aynı saate iki randevu verilmesi engellenir, cihazın doluluk oranını da raporlardan görebilirsiniz. Boş kalan saatler, kampanya planlaması için değerli bir veridir.</p>

<h2>5. Taksit ve bakiye takibi</h2>
<p>Paketler çoğu zaman taksitle ya da peşinat + kalan şeklinde ödenir. Müşteri kartında ödenen tutar, kalan bakiye ve sıradaki taksit görünmelidir. Seans öncesi resepsiyonun bakiyeyi görmesi, ödeme konuşmasını doğal ve nazik bir şekilde yapmayı kolaylaştırır.</p>

<h2>6. Sağlık beyanı ve onam</h2>
<p>Lazer uygulamalarından önce sağlık beyanı ve uygulama onamı alınması önemlidir. Bu formların dijital olarak alınması, müşteri profilinde saklanması ve gerektiğinde güncellenmesi hem KVKK hem de olası anlaşmazlıklar açısından sizi korur.</p>

<h2>7. Paket bitişlerini fırsata çevirin</h2>
<p>Paketinin son seansına gelen müşteri, yeni bir bölge ya da bakım paketi için en uygun adaydır. Kalan seansı 1 ya da 2 olan müşterileri listeleyip kişiye özel teklif sunmak, yeni müşteri bulmaktan çok daha düşük maliyetlidir.</p>

<h2>Kısa kontrol listesi</h2>
<ul>
  <li>Her paket satışı müşteri kartında, seans sayısı ve geçerlilik süresiyle kayıtlı mı?</li>
  <li>Tamamlanan randevu paketten otomatik düşüyor mu?</li>
  <li>Bir sonraki seans, müşteri salondan çıkmadan planlanıyor mu?</li>
  <li>Cihaz takvimde ayrı bir kaynak olarak tanımlı mı?</li>
  <li>Bakiye ve taksitler seans öncesi görülebiliyor mu?</li>
  <li>Sağlık beyanı ve onamlar dijital olarak saklanıyor mu?</li>
</ul>

<p>OdivonPro Beauty paket, seans, cihaz, taksit ve onam takibini tek müşteri kartında birleştirir. <a href="/register">14 gün ücretsiz deneyin</a>, ilk lazer paketinizi bugün sisteme girin.</p>
`,

  'randevuya-gelmeyen-musteri-iptal-oranini-dusurme': `
<p>Randevuya haber vermeden gelmeyen bir müşteri, salonunuzda boş kalan bir uzman, kullanılmayan bir cihaz ve kaybedilen bir gelir demektir. Son dakika iptalleri de çoğu zaman yerine başka müşteri alınamadığı için aynı etkiyi yapar. İyi haber şu ki bu oranı düşürmek için büyük yatırımlara gerek yok. İşte uygulaması kolay <strong>7 yöntem</strong>.</p>

<h2>1. Randevuyu hatırlatın</h2>
<p>Gelmeyen müşterilerin büyük kısmı randevuyu kötü niyetle değil, unuttuğu için kaçırır. Randevudan bir gün önce gönderilen kısa bir SMS ya da WhatsApp mesajı bu oranı belirgin şekilde düşürür. Mesajda tarih, saat, uzman adı ve iptal/değişiklik için nasıl ulaşılacağı yer almalı.</p>
<p><em>Örnek mesaj:</em> “Merhaba Ayşe Hanım, yarın 14:30'da Elif Hanım ile cilt bakımı randevunuz var. Değişiklik için bu mesaja yanıt verebilirsiniz.”</p>

<h2>2. İptali kolaylaştırın</h2>
<p>Paradoks gibi görünse de iptal etmek kolaylaştıkça gelmeme oranı düşer. Müşteri arayıp açıklama yapmak zorunda kalmadan randevusunu iptal edebiliyorsa bunu önceden yapar; siz de o saati başka birine verebilirsiniz.</p>

<h2>3. Net bir iptal kuralı belirleyin</h2>
<p>“Randevudan en az 24 saat önce haber verin” gibi açık ve yazılı bir kural, müşterinin de sizin de işini kolaylaştırır. Kuralı randevu onay mesajında, online randevu sayfanızda ve salonda görünür bir yerde paylaşın. Kuralı tutarlı uygulamak, istisnaları ise sadık müşterilerinize jest olarak sunmak dengeli bir yaklaşımdır.</p>

<h2>4. Kapora ya da ön ödeme alın</h2>
<p>Uzun süren ve yüksek değerli işlemlerde (ör. kalıcı makyaj, uzun cilt bakımı protokolleri) küçük bir kapora, randevunun ciddiye alınmasını sağlar. Online ödeme linkiyle kaporayı randevu anında almak, resepsiyonun takip yükünü de ortadan kaldırır.</p>

<h2>5. Bekleme listesi tutun</h2>
<p>Popüler saatler ve uzmanlar için bekleme listesi oluşturun. Bir iptal geldiğinde listedeki müşteriye hemen haber verilirse boşalan saat çoğu zaman aynı gün dolar. Böylece iptal, gelir kaybı olmaktan çıkar.</p>

<h2>6. Tekrar eden “gelmeyen”leri tanıyın</h2>
<p>Müşteri kartında geçmiş randevu durumlarını (geldi, gelmedi, son dakika iptal) görmek, sürekli gelmeyen birkaç müşteriyi fark etmenizi sağlar. Bu müşterilerden randevu için kapora istemek ya da en yoğun saatleri onlara vermemek adil bir çözümdür.</p>

<h2>7. Bir sonraki randevuyu salonda verin</h2>
<p>İşlem biter bitmez bir sonraki randevuyu planlamak, müşterinin kendi takviminde de yer ayırmasını sağlar. Özellikle seanslı hizmetlerde bu alışkanlık hem gelmeme oranını düşürür hem de paket tamamlanma oranını artırır.</p>

<h2>Ölçmeden iyileştiremezsiniz</h2>
<p>Ay sonunda toplam randevu, gelmeyen ve son dakika iptal sayılarını karşılaştırın. Hangi gün, saat ya da hizmette oranın yüksek olduğunu görmek, hangi yöntemi önce uygulamanız gerektiğini gösterir.</p>

<p>OdivonPro Beauty ile randevu durumlarını, bekleme listesini ve müşteri geçmişini tek ekranda takip edebilir, SMS sağlayıcınızı bağlayarak hatırlatma gönderebilirsiniz. <a href="/register">14 gün ücretsiz deneyin</a>.</p>
`,

  'instagram-whatsapp-online-randevu-alma': `
<p>Salonunuzun Instagram hesabı müşterilerin sizi bulduğu yer, WhatsApp ise randevu konuştuğunuz yer olabilir. Ancak gün içinde gelen “Cumartesi boş saatiniz var mı?”, “Fiyat ne kadar?”, “Elif Hanım hangi gün çalışıyor?” mesajları resepsiyonun saatlerini alır. Bu rehberde <strong>Instagram ve WhatsApp üzerinden online randevu</strong> almayı nasıl düzenleyeceğinizi anlatıyoruz.</p>

<h2>Neden randevu linki?</h2>
<p>Mesajlaşarak randevu vermek ortalama 5-10 mesaj sürer: hizmet sorulur, gün önerilir, saat uymaz, başka gün denenir. Randevu linkinde ise müşteri hizmeti, uzmanı, günü ve gerçekten boş olan saati kendisi seçer; randevu doğrudan takviminize düşer. Üstelik bunu gece yarısı da yapabilir.</p>

<h2>Adım 1: Randevu sayfanızı hazırlayın</h2>
<ul>
  <li>Hizmetlerinizi süreleriyle birlikte tanımlayın (süre, takvimdeki boşluğu doğru hesaplamak için önemlidir).</li>
  <li>Uzmanlarınızı ve hangi hizmetleri verdiklerini ekleyin.</li>
  <li>Çalışma saatlerinizi, molaları ve izin günlerini girin.</li>
  <li>Online randevuya açmak istemediğiniz hizmetleri (ör. ön görüşme gerektirenler) kapatın.</li>
</ul>

<h2>Adım 2: Linki Instagram'a ekleyin</h2>
<ul>
  <li><strong>Biyografi linki:</strong> Profil → Profili düzenle → Bağlantılar → Harici bağlantı ekle. Başlık olarak “Online Randevu” yazın.</li>
  <li><strong>Hikâye öne çıkanı:</strong> “Randevu” adında bir öne çıkan oluşturun; link çıkartmasıyla randevu sayfanıza yönlendirin.</li>
  <li><strong>Gönderi açıklamaları:</strong> “Randevu için profildeki linke tıklayın” cümlesini düzenli kullanın.</li>
</ul>

<h2>Adım 3: WhatsApp'a ekleyin</h2>
<ul>
  <li><strong>WhatsApp Business profili:</strong> Ayarlar → İşletme araçları → İşletme profili → Web sitesi alanına randevu linkinizi ekleyin.</li>
  <li><strong>Karşılama mesajı:</strong> İlk kez yazan müşterilere otomatik giden bir mesaj tanımlayın.</li>
  <li><strong>Hızlı yanıt:</strong> “/randevu” yazınca linki gönderen bir hızlı yanıt hazırlayın.</li>
</ul>
<p><em>Örnek karşılama mesajı:</em> “Merhaba, salonumuza hoş geldiniz! Uygun saatleri görmek ve hemen randevu almak için: [randevu linkiniz]. Sorularınız için buradayız.”</p>

<h2>Adım 4: Google İşletme Profilinize ekleyin</h2>
<p>Google Haritalar'da salonunuzu bulan müşteriler de randevu alabilmeli. İşletme Profilinizde “Randevu” bağlantısı alanına aynı linki ekleyin.</p>

<h2>Bir adım ileri: mesajları yapay zekâ yanıtlasın</h2>
<p>Bazı müşteriler link yerine yazmayı tercih eder. Hizmetlerinizi ve boş saatlerinizi bilen bir <strong>yapay zekâ randevu asistanı</strong>, WhatsApp hattınıza ve randevu sayfanıza gelen mesajlara doğal bir dille yanıt verebilir, uygun saati önerir ve müşteri onaylayınca randevuyu takvime işler. Siz yalnızca takviminize bakarsınız.</p>

<h2>Sık yapılan hatalar</h2>
<ul>
  <li>Takvimi güncel tutmamak: izin günü girilmezse müşteri olmayan bir saate randevu alır.</li>
  <li>Hizmet sürelerini yanlış girmek: 90 dakikalık işlem 30 dakika görünürse takvim çakışır.</li>
  <li>Linki sadece bir kez paylaşmak: hikâyelerde ve gönderilerde düzenli hatırlatın.</li>
  <li>Online randevuları onaylamayı unutmak: onay gerektiren bir akış seçtiyseniz bildirimleri takip edin.</li>
</ul>

<p>OdivonPro Beauty size özel randevu linki ve WhatsApp ile çalışan AI randevu asistanı sunar. <a href="/register">14 gün ücretsiz deneyin</a>, linkinizi bugün Instagram profilinize ekleyin.</p>
`,
};
