var IMGS = {
  "Situs Sangiran": "images/situs-sangiran.jpg",
  "Candi Dieng": "images/candi-dieng.jpg",
  "Candi Gedong Songo": "images/candi-gedong-songo.jpg",
  "Candi Borobudur": "images/candi-borobudur.jpg",
  "Candi Prambanan": "images/candi-prambanan.jpg",
  "Masjid Agung Demak": "images/masjid-agung-demak.jpg",
  "Candi Sukuh": "images/candi-sukuh.jpg",
  "Menara Kudus": "images/menara-kudus.jpg",
  "Keraton Surakarta": "images/keraton-surakarta.jpg",
  "Pura Mangkunegaran": "images/pura-mangkunegaran.jpg",
  "Benteng Willem I Ambarawa": "images/benteng-willem-i-ambarawa.jpg",
  "Lawang Sewu": "images/lawang-sewu.jpg"
};
var DATA=[
 {n:"Situs Sangiran",w:"Sragen dan Karanganyar",e:"1,5 juta tahun lalu",t:"Prasejarah",u:1,d:"Salah satu situs manusia purba terpenting di dunia. Ratusan fosil Homo erectus ditemukan di sini, dan kawasan ini diakui UNESCO pada 1996."},
 {n:"Candi Dieng",w:"Banjarnegara dan Wonosobo",e:"Abad ke-7 sampai 8",t:"Candi",d:"Kompleks candi Hindu di dataran tinggi, di antaranya Candi Arjuna dan Candi Bima, termasuk yang tertua di Jawa."},
 {n:"Candi Gedong Songo",w:"Kabupaten Semarang",e:"Abad ke-8 sampai 9",t:"Candi",d:"Sembilan kelompok candi Hindu tersebar di lereng Gunung Ungaran, dihubungkan jalur pendakian ringan dengan pemandangan luas."},
 {n:"Candi Borobudur",w:"Magelang",e:"Abad ke-8 sampai 9",t:"Candi",u:1,d:"Candi Buddha terbesar di dunia, dibangun pada masa Dinasti Syailendra. Relief dan stupanya menjadi Warisan Dunia UNESCO sejak 1991."},
 {n:"Candi Prambanan",w:"Klaten, perbatasan DI Yogyakarta",e:"Abad ke-9",t:"Candi",u:1,d:"Kompleks candi Hindu yang dipersembahkan untuk Trimurti, dengan menara tinggi untuk Siwa. Diakui UNESCO pada 1991."},
 {n:"Masjid Agung Demak",w:"Demak",e:"Abad ke-15",t:"Islam",d:"Masjid tertua di Jawa dari masa Kesultanan Demak. Atap tumpangnya yang bertingkat tiga dan tiang soko guru kayu menjadi cirinya."},
 {n:"Candi Sukuh",w:"Karanganyar",e:"Abad ke-15",t:"Candi",d:"Candi dari masa akhir Majapahit dengan bentuk piramida berundak dan relief yang tidak lazim, berada di lereng Gunung Lawu."},
 {n:"Menara Kudus",w:"Kudus",e:"1549",t:"Islam",d:"Menara masjid peninggalan Sunan Kudus yang memadukan bentuk candi Jawa-Hindu dengan fungsi Islam."},
 {n:"Keraton Surakarta",w:"Surakarta (Solo)",e:"1745",t:"Keraton",d:"Dibangun Pakubuwono II setelah pindah dari Kartasura. Keraton ini masih menjadi pusat adat dan budaya Jawa."},
 {n:"Pura Mangkunegaran",w:"Surakarta (Solo)",e:"1757",t:"Keraton",d:"Istana yang berdiri setelah Perjanjian Salatiga, terkenal dengan pendapa yang luas dan koleksi budayanya."},
 {n:"Benteng Willem I Ambarawa",w:"Ambarawa, Kab. Semarang",e:"Abad ke-19",t:"Kolonial",d:"Benteng Belanda yang dibangun sekitar 1830-an, sering disebut Benteng Pendem. Bentuknya persegi dengan halaman tengah."},
 {n:"Lawang Sewu",w:"Semarang",e:"1907",t:"Kolonial",d:"Bekas kantor perusahaan kereta api Hindia Belanda, dikenal karena pintu dan jendelanya yang sangat banyak."}
];
var cats=["Semua","Prasejarah","Candi","Islam","Keraton","Kolonial"],cur="Semua";
var f=document.getElementById("filters"),l=document.getElementById("list");
function draw(){
  f.innerHTML="";
  cats.forEach(function(c){
    var b=document.createElement("button");b.textContent=c;b.setAttribute("aria-pressed",c===cur);
    b.onclick=function(){cur=c;draw()};f.appendChild(b);
  });
  l.innerHTML="";
  DATA.filter(function(s){return cur==="Semua"||s.t===cur}).forEach(function(s){
    var li=document.createElement("li");li.className="site";
    li.innerHTML='<div class="era">'+s.e+'<small>'+s.t+'</small></div><div><h3>'+s.n+'</h3><div class="where">'+s.w+'</div><p>'+s.d+'</p>'+(s.u?'<span class="tag unesco">Warisan Dunia UNESCO</span>':'')+'</div><figure class="foto"><img loading="lazy" src="'+IMGS[s.n]+'" alt="Foto '+s.n+'"></figure>';
    l.appendChild(li);
  });
}
draw();
