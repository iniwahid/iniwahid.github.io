{
// Alamat Apps Script untuk papan skor dan komentar
const PAPAN='https://script.google.com/macros/s/AKfycbzaQ_Y84zRBp1SQbCke9p6gXju3f1HMz1tPQ6rBD1r6S7SRcWyd4fHiHBKboKsMUVLWSA/exec';
const $=i=>document.getElementById(i),now=new Date(),T=[now.getFullYear(),now.getMonth(),now.getDate()];
const B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const rp=x=>'Rp'+Math.round(x).toLocaleString('id-ID');

// Libur nasional dan cuti bersama menurut SKB 3 Menteri. Tambahkan tahun baru di sini.
const LIBUR={
 2026:{'1-1':'Tahun Baru Masehi','1-16':'Isra Mikraj','2-17':'Tahun Baru Imlek','3-19':'Nyepi','3-21':'Idulfitri','3-22':'Idulfitri','4-3':'Wafat Yesus Kristus','4-5':'Paskah','5-1':'Hari Buruh','5-14':'Kenaikan Yesus Kristus','5-27':'Iduladha','5-31':'Waisak','6-1':'Hari Lahir Pancasila','6-16':'Tahun Baru Islam','8-17':'Hari Kemerdekaan','8-25':'Maulid Nabi','12-25':'Natal'},
 2027:{'1-1':'Tahun Baru Masehi','1-5':'Isra Mikraj','2-6':'Tahun Baru Imlek','3-8':'Nyepi','3-10':'Idulfitri','3-11':'Idulfitri','3-26':'Wafat Yesus Kristus','3-28':'Paskah','5-1':'Hari Buruh','5-6':'Kenaikan Yesus Kristus','5-17':'Iduladha','5-20':'Waisak','6-1':'Hari Lahir Pancasila','6-6':'Tahun Baru Islam','8-15':'Maulid Nabi','8-17':'Hari Kemerdekaan','12-25':'Natal','12-26':'Isra Mikraj'}};
const CUTI={2026:{'2-16':'Imlek','3-18':'Nyepi','3-20':'Idulfitri','3-23':'Idulfitri','3-24':'Idulfitri','5-15':'Kenaikan Yesus Kristus','5-28':'Iduladha','12-24':'Natal'},
 2027:{'2-5':'Imlek','3-9':'Idulfitri','3-12':'Idulfitri','3-15':'Idulfitri','3-25':'Wafat Yesus Kristus','5-18':'Iduladha','5-19':'Waisak','12-24':'Natal'}};
// Tenggat. Untuk siapa: k karyawan, f freelancer, u usaha. geser: mundur ke hari kerja berikutnya (PMK 81/2024 Pasal 100 dan 173)
const kerja=d=>{while(d.getDay()%6===0||LIBUR[d.getFullYear()]?.[`${d.getMonth()+1}-${d.getDate()}`]||CUTI[d.getFullYear()]?.[`${d.getMonth()+1}-${d.getDate()}`])d=new Date(d.getFullYear(),d.getMonth(),d.getDate()+1);return d};
const asal=(y,m)=>{const lalu=B[(m+11)%12],akhir=new Date(y,m+1,0).getDate(),th=y-1,
 d=[[15,'Setor PPh masa '+lalu,'PPh 21, unifikasi, PPh 25, dan PPh final 0,5%','fu',1],[15,'Setor dan lapor bea meterai '+lalu,'Khusus pemungut bea meterai','u',1],[20,'Lapor SPT Masa PPh '+lalu,'PPh 21 dan unifikasi','u',1],[20,'Unggah faktur pajak keluaran '+lalu,'Untuk Pengusaha Kena Pajak','u',0],[akhir,'Setor dan lapor PPN '+lalu,'Untuk Pengusaha Kena Pajak','u',1]];
 if(m===0)d.push([1,'SPT Tahunan '+th+' mulai bisa dilapor','Lapor lebih awal, lebih tenang','kfu',0,1],[31,'Bukti potong karyawan '+th+' paling lambat terbit','Belum terima? Tanya bagian HR atau keuangan','ku',0,1]);
 if(m===2)d.push([31,'Lapor SPT Tahunan orang pribadi '+th,'Pajak yang kurang dilunasi sebelum lapor','kfu',1,1],[31,'Pemberitahuan norma (NPPN) '+y,'Kalau mau menghitung pajak dengan norma','fu',0,1],[31,'Laporan investasi dividen '+th,'Untuk dividen yang ingin bebas pajak','kfu',0]);
 if(m===3)d.push([30,'Lapor SPT Tahunan badan '+th,'PT, CV, koperasi, yayasan','u',1,1]);
 if(m===11)d.push([31,'Batas lapor pengukuhan PKP','Kalau omzet '+y+' lewat Rp4,8 miliar','fu',0,1]);
 return d.map(([t,j,k,s,g,b])=>{const a=new Date(y,m,t),n=g?kerja(a):a;return{t:n,a:n>a?a:null,j,k,s,b}})};
// Tenggat yang jatuh di bulan ini, termasuk yang mundur dari bulan lalu
const tenggat=(y,m,s='')=>[...asal(m?y:y-1,(m+11)%12),...asal(y,m)].filter(x=>x.t.getFullYear()===y&&x.t.getMonth()===m&&x.s.includes(s)).sort((a,b)=>a.t-b.t);
const kalender=(el,y,m,s)=>{const akhir=new Date(y,m+1,0).getDate(),geser=(new Date(y,m,1).getDay()+6)%7,due=tenggat(y,m,s).map(x=>x.t.getDate());
 let h=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`<span class="w">${d}</span>`).join('')+'<span></span>'.repeat(geser);
 for(let d=1;d<=akhir;d++){const k=`${m+1}-${d}`,c=[];if(due.includes(d))c.push('d');if(y===T[0]&&m===T[1]&&d===T[2])c.push('t');if(LIBUR[y]?.[k]||(geser+d)%7===0)c.push('r');else if(CUTI[y]?.[k])c.push('cb');h+=`<span class="${c.join(' ')}">${d}</span>`};
 el.innerHTML=h};
const sisa=(y,m,d)=>Math.round((new Date(y,m,d)-new Date(...T))/864e5);

// Cuplikan di Home
const Q=[['SPT nihil tidak perlu dilaporkan.',0,'Nihil artinya tidak ada pajak yang kurang dibayar. Kewajiban lapornya tetap ada, kecuali kamu termasuk kelompok yang dikecualikan.'],
 ['Belum pernah disurati kantor pajak, berarti pajakku aman.',0,'Belum disurati bukan berarti sudah beres. Umumnya kekurangan pajak masih bisa ditagih sampai lima tahun ke belakang, lengkap dengan sanksinya.'],
 ['NIK dipakai sebagai NPWP untuk orang pribadi penduduk Indonesia.',1,'NIK yang sudah dipadankan berfungsi sebagai NPWP 16 digit.'],
 ['Naik lapisan tarif membuat seluruh penghasilan kena tarif lebih tinggi.',0,'Tarif PPh orang pribadi berlapis. Tarif lebih tinggi hanya mengenai bagian penghasilan yang melewati batas lapisannya.'],
 ['Kreator konten dan freelancer bisa pakai PPh final 0,5%.',0,'Penghasilan dari pekerjaan bebas tidak termasuk PPh final 0,5% menurut PP 20/2026. Pajaknya dihitung dengan tarif umum, bisa lewat pembukuan atau norma.'],
 ['Telat lapor SPT Tahunan pribadi kena denda Rp100.000.',1,'Itu denda administrasi untuk orang pribadi. Untuk badan, dendanya Rp1.000.000.'],
 ['PPN yang dipungut dari pelanggan adalah pendapatan usaha.',0,'PPN itu titipan untuk negara. Di pembukuan, PPN Keluaran dicatat sebagai utang, bukan penjualan.'],
 ['Catatan uang pribadi dan usaha sebaiknya dipisah.',1,'Kalau tercampur, laba usaha sulit dihitung dan angka di SPT sulit ditelusuri.']];
if($('sp')){const j=now.getHours(),[x,y]=j<4||j>17?['Selamat malam.','Jangan lupa istirahat, ya']:j<11?['Selamat pagi.','Udah ngopi belum?']:j<15?['Selamat siang.','Udah makan belum?']:['Selamat sore.','Masih semangat, kan?'];$('sp').textContent=x;$('sq').textContent=y;
 const {t:d,j:t}=[...tenggat(T[0],T[1]),...tenggat(T[1]===11?T[0]+1:T[0],(T[1]+1)%12)].find(x=>x.t>=new Date(...T)),s=sisa(d.getFullYear(),d.getMonth(),d.getDate());
 $('hs').textContent=s?s+' hari lagi':'Hari ini';$('ht').textContent=t+', '+d.getDate()+' '+B[d.getMonth()]}

// Ucapan di laman Kalender: [tampil berapa hari, kalimat, kalimat biru, kata-kata kecil]. Kunci: nama di LIBUR, atau bulan-tanggal.
// Urutan: libur hari ini, hari lain hari ini, batas SPT Tahunan, puasa, suasana beberapa hari, cuti bersama. Di luar itu kosong.
const UCAP={'Tahun Baru Masehi':[7,'Happy','New Year!','Semoga tahun ini uangnya rapi, tenggatnya nggak ada yang kelewat.'],
 'Isra Mikraj':[1,'Selamat memperingati','Isra Mikraj','Semoga harimu penuh ketenangan.'],
 'Tahun Baru Imlek':[3,'Selamat','Tahun Baru Imlek','Semoga rezekinya lancar dan keluarganya sehat.'],
 'Nyepi':[1,'Selamat','Hari Raya Nyepi','Semoga heningnya membawa damai.'],
 'Idulfitri':[7,'Selamat','Idulfitri','Mohon maaf lahir dan batin.'],
 'Wafat Yesus Kristus':[1,'Selamat memperingati','Jumat Agung','Semoga damai selalu menyertai.'],
 'Paskah':[1,'Selamat','Paskah','Semoga membawa harapan baru.'],
 'Hari Buruh':[1,'Selamat','Hari Buruh','Terima kasih buat semua yang sudah bekerja keras.'],
 'Kenaikan Yesus Kristus':[1,'Selamat memperingati','Kenaikan Yesus Kristus','Semoga damai selalu menyertai.'],
 'Iduladha':[3,'Selamat','Iduladha','Semoga ikhlasnya membawa berkah.'],
 'Waisak':[1,'Selamat','Hari Raya Waisak','Semoga semua makhluk berbahagia.'],
 'Hari Lahir Pancasila':[1,'Selamat','Hari Lahir Pancasila','Beda-beda, tapi tetap saling bantu.'],
 'Tahun Baru Islam':[2,'Selamat','Tahun Baru Islam','Semoga langkah barunya dimudahkan.'],
 'Maulid Nabi':[1,'Selamat memperingati','Maulid Nabi','Semoga kita bisa meneladani kejujurannya.'],
 'Hari Kemerdekaan':[3,'Dirgahayu','Indonesia!','Merdeka negaranya, semoga merdeka juga keuanganmu.'],
 'Natal':[2,'Selamat','Natal','Semoga hangat dan damai bareng keluarga.'],
 '4-6':[1,'Selamat','Hari Nelayan','Terima kasih, lauk kita datang dari kerja kerasmu.'],
 '4-20':[1,'Selamat','Hari Konsumen','Simpan notanya, kenali hakmu.'],
 '4-21':[1,'Selamat','Hari Kartini','Semua orang berhak paham keuangannya sendiri.'],
 '5-2':[1,'Selamat','Hari Pendidikan','Belajar pajak sedikit-sedikit juga termasuk, lho.'],
 '5-20':[1,'Selamat','Hari Kebangkitan Nasional','Yuk bangkit, mulai dari catatan yang rapi.'],
 '6-10':[1,'Selamat','Hari Kewirausahaan','Semoga usahanya jalan, catatannya juga.'],
 '7-5':[1,'Selamat','Hari Bank Indonesia','Yuk cinta, bangga, dan paham Rupiah.'],
 '7-12':[1,'Selamat','Hari Koperasi','Maju bareng-bareng itu lebih enak.'],
 '7-14':[2,'Selamat','Hari Pajak','Terima kasih sudah ikut membangun Indonesia.'],
 '8-10':[1,'Selamat ulang tahun,','Pasar Modal Indonesia','Kenali dulu, baru investasi.'],
 '8-12':[1,'Selamat','Hari UMKM','Usaha kecil, dampaknya besar.'],
 '8-20':[1,'Selamat','Hari Menabung','Sedikit dulu nggak apa-apa, yang penting rutin.'],
 '9-24':[1,'Selamat','Hari Tani','Terima kasih, nasi di piring kita berawal dari sawahmu.'],
 '10-1':[1,'Selamat','Hari Bea Cukai','Terima kasih sudah menjaga pintu perdagangan negeri.'],
 '10-2':[1,'Selamat','Hari Batik','Pakai batik apa hari ini?'],
 '10-24':[1,'Selamat','Hari Ekonomi Kreatif','Idemu berharga, hargai juga pencatatannya.'],
 '10-28':[1,'Selamat','Hari Sumpah Pemuda','Muda, kreatif, dan melek keuangan.'],
 '10-30':[1,'Selamat','Hari Oeang','Yuk rawat rupiahmu, mulai dari mencatat.'],
 '11-10':[1,'Selamat','Hari Pahlawan','Terima kasih untuk semua yang berjuang.'],
 '11-25':[1,'Selamat','Hari Guru','Terima kasih, ilmunya kepakai terus.'],
 '12-22':[1,'Selamat','Hari Ibu','Menteri keuangan terbaik di rumah.'],
 '12-31':[1,'Sampai jumpa,','tahun ini','Tutup bukunya pelan-pelan, besok mulai lembar baru.']},
// Ramadan pindah tiap tahun: [mulai, selesai]. Tambah tiap tahun bersama LIBUR
PUASA={2027:['2-8','3-9']},
// Libur yang tanggalnya sama tiap tahun, jalan walau LIBUR tahun itu belum diisi
TETAP={'1-1':'Tahun Baru Masehi','5-1':'Hari Buruh','6-1':'Hari Lahir Pancasila','8-17':'Hari Kemerdekaan','12-25':'Natal'};
const ucapan=(y,m,d)=>{const t=new Date(y,m,d),kun=x=>`${x.getMonth()+1}-${x.getDate()}`,k=kun(t),U=n=>UCAP[n]?.slice(1);
 const h=U(LIBUR[y]?.[k])||U(TETAP[k])||U(k);if(h)return h;
 const spt=tenggat(y,m).find(x=>+x.t===+t&&/^Lapor SPT Tahunan/.test(x.j));if(spt)return['Hari ini batas','lapor SPT Tahunan',`Buat ${/badan/.test(spt.j)?'badan usaha':'orang pribadi'}. Masih sempat, yuk selesaikan sekarang.`];
 const no=s=>{const[a,b]=s.split('-');return a*100+ +b},p=PUASA[y];if(p&&no(k)>=no(p[0])&&no(k)<=no(p[1]))return['Selamat menunaikan','ibadah puasa','Semoga lancar sampai hari kemenangan.'];
 for(let i=1;i<7;i++){const s=new Date(y,m,d-i),q=kun(s),n=LIBUR[s.getFullYear()]?.[q]||TETAP[q];for(const a of[n,q])if(UCAP[a]?.[0]>i)return U(a)}
 if(CUTI[y]?.[k])return['Selamat','cuti bersama','Istirahat dulu, kerjaan bisa nanti.']};
if($('ucap')){const u=ucapan(...T);if(u){const[a,b,c]=u;$('uc').textContent=a+' ';$('ub').textContent=b;$('us').textContent=c;$('ucap').hidden=false}}

// Kalender TaxTalk
if($('kcal')){let y=T[0],m=T[1],f='';
 const jarak=d=>{const s=sisa(d.getFullYear(),d.getMonth(),d.getDate());return s<0?'Sudah lewat':s?s+' hari lagi':'Hari ini'};
 const gambar=()=>{kalender($('kcal'),y,m,f);$('kbl').textContent=B[m]+' '+y;let ada='';
  $('kdue').innerHTML=tenggat(y,m,f).map(x=>{const d=x.t.getDate(),lw=x.t<new Date(...T),nx=!lw&&(!ada||ada===d)&&y===T[0]&&m===T[1];if(nx)ada=d;return`<li class="${nx?'nx':lw?'lw':''}"><b>${d}</b><span><strong>${x.j}</strong><span>${x.k}</span><span class="jr">${jarak(x.t)}${x.a?`, mundur dari ${x.a.getDate()} ${B[x.a.getMonth()]}`:''}</span></span></li>`}).join('')||'<li class="kos0"><span><strong>Nggak ada tenggat bulan ini</strong><span>Santai dulu, tapi catatannya tetap jalan ya.</span></span></li>';
  const L=[...Object.entries(LIBUR[y]||{}).map(x=>[...x,'']),...Object.entries(CUTI[y]||{}).map(x=>[...x,'Cuti bersama '])].map(([k,n,c])=>[...k.split('-').map(Number),c+n]).filter(x=>x[0]===m+1).sort((a,b)=>a[1]-b[1]);
  $('klib').innerHTML='<h3>Tanggal merah</h3><p>'+(LIBUR[y]?L.length?L.map(x=>`<span><b>${x[1]}</b> ${x[2]}</span>`).join(''):'Tidak ada selain hari Minggu.':'Daftar libur tahun ini belum tersedia.')+'</p>'};
 const pindah=n=>{const d=new Date(y,m+n,1);y=d.getFullYear();m=d.getMonth();gambar()};
 $('kprev').addEventListener('click',()=>pindah(-1));$('knext').addEventListener('click',()=>pindah(1));
 const kf=[...document.querySelectorAll('[data-k]')];kf.forEach(b=>b.addEventListener('click',()=>{f=b.dataset.k;kf.forEach(x=>x.setAttribute('aria-pressed',x===b));gambar()}));
 const bs=[];for(let q=0;bs.length<6&&q<14;q++){const d=new Date(T[0],T[1]+q,1);tenggat(d.getFullYear(),d.getMonth()).forEach(x=>{if(x.b&&x.t>=new Date(...T))bs.push(x)})}
 $('kbes').innerHTML=bs.slice(0,6).map(x=>`<li><b>${x.t.getDate()}</b><i>${B[x.t.getMonth()]} ${x.t.getFullYear()}</i><h3>${x.j}</h3><p>${x.k}</p><span>${jarak(x.t)}</span></li>`).join('');gambar()}

// Kalkulator, tahun pajak 2026
if($('calc')){
 const PTKP={'TK/0':54e6,'TK/1':58.5e6,'TK/2':63e6,'TK/3':67.5e6,'K/0':58.5e6,'K/1':63e6,'K/2':67.5e6,'K/3':72e6};
 const LAPIS=[[60e6,.05],[250e6,.15],[500e6,.25],[5e9,.3],[Infinity,.35]];
 const progresif=pkp=>{let bawah=0,p=0;for(const [atas,t] of LAPIS){if(pkp>bawah)p+=(Math.min(pkp,atas)-bawah)*t;bawah=atas}return p};
 const val=i=>Number($(i).value.replace(/\D/g,'').slice(0,13));
 const bulat=x=>Math.max(0,Math.floor(x/1e3)*1e3),pc=t=>(t*100).toLocaleString('id-ID',{maximumFractionDigits:2})+'%';
 // Tarif efektif bulanan, lampiran PP 58/2023: [batas atas dalam ribu rupiah, tarif %]
 const TER={A:'5400:0,5650:.25,5950:.5,6300:.75,6750:1,7500:1.25,8550:1.5,9650:1.75,10050:2,10350:2.25,10700:2.5,11050:3,11600:3.5,12500:4,13750:5,15100:6,16950:7,19750:8,24150:9,26450:10,28000:11,30050:12,32400:13,35400:14,39100:15,43850:16,47800:17,51400:18,56300:19,62200:20,68600:21,77500:22,89000:23,103000:24,125000:25,157000:26,206000:27,337000:28,454000:29,550000:30,695000:31,910000:32,1400000:33',
  B:'6200:0,6500:.25,6850:.5,7300:.75,9200:1,10750:1.5,11250:2,11600:2.5,12600:3,13600:4,14950:5,16400:6,18450:7,21850:8,26000:9,27700:10,29350:11,31450:12,33950:13,37100:14,41100:15,45800:16,49500:17,53800:18,58500:19,64000:20,71000:21,80000:22,93000:23,109000:24,129000:25,163000:26,211000:27,374000:28,459000:29,555000:30,704000:31,957000:32,1405000:33',
  C:'6600:0,6950:.25,7350:.5,7800:.75,8850:1,9800:1.25,10950:1.5,11200:1.75,12050:2,12950:3,14150:4,15550:5,17050:6,19500:7,22700:8,26600:9,28100:10,30100:11,32600:12,35400:13,38900:14,43000:15,47400:16,51200:17,55800:18,60400:19,66700:20,74500:21,83200:22,95600:23,110000:24,134000:25,169000:26,221000:27,390000:28,463000:29,561000:30,709000:31,965000:32,1419000:33'};
 for(const k in TER)TER[k]=[...TER[k].split(',').map(x=>x.split(':').map(Number)).map(([a,t])=>[a*1e3,t/100]),[Infinity,.34]];
 const golongan=s=>['TK/0','TK/1','K/0'].includes(s)?'A':s==='K/3'?'C':'B';
 const LAIN={sewa:[.1,'PPh final. Berlaku untuk sewa tanah dan bangunan, dihitung dari nilai sewa bruto. Kalau penyewanya bukan pemotong pajak, pemilik menyetor sendiri.'],jual:[.025,'PPh final yang ditanggung penjual, dihitung dari nilai pengalihan. BPHTB dibayar terpisah oleh pembeli. Rumah sederhana dari pengembang punya tarif berbeda.'],
  jasa:[.02,'PPh 23, dipotong oleh pembayar dari nilai sebelum PPN. Tanpa NPWP, tarifnya dua kali lipat. Kalau penerimanya orang pribadi, pakai menu Honor proyek.'],alat:[.02,'PPh 23 untuk sewa harta selain tanah dan bangunan, dipotong dari nilai sebelum PPN.'],
  deposito:[.2,'PPh final, umumnya langsung dipotong bank. Tidak dipotong kalau jumlah simpanan di bank itu tidak lebih dari Rp7,5 juta.'],dividen:[.1,'PPh final untuk dividen dalam negeri. Bisa bebas pajak kalau diinvestasikan lagi di Indonesia sesuai syarat dan dilaporkan.'],undian:[.25,'PPh final, dipotong penyelenggara undian dari nilai hadiah.']};
 const HIT={
  ter(){const b=val('bulan'),st=$('status2').value,k=golongan(st),up=$('skema').value==='up';let t,g=b;for(const [a,r] of TER[k]){g=up?b/(1-r):b;t=r;if(g<=a)break}const p=g*t;
   return['Perkiraan PPh 21 bulan ini',p,[['Penghasilan bruto bulan ini',b],...(up?[['Tunjangan pajak',p],['Bruto setelah tunjangan',g]]:[]),['Kategori TER',k+' ('+st+')'],['Tarif efektif',pc(t)],['Diterima setelah pajak',g-p]],'Untuk pegawai tetap, masa Januari sampai November. Di masa pajak terakhir, biasanya Desember, kantor menghitung ulang pajak setahun dengan tarif Pasal 17. Potongan lain seperti BPJS belum dihitung.']},
  norma(){const o=val('kotor');if(o>=4.8e9)return['Perlu pembukuan',null,[['Penghasilan bruto setahun',o],['Batas norma',4.8e9]],'Norma hanya untuk peredaran bruto di bawah Rp4,8 miliar setahun. Di atas itu, pajak dihitung dari laba menurut pembukuan.'];
   const n=o*$('persen').value/100,st=$('status3').value,pkp=bulat(n-PTKP[st]),p=progresif(pkp),c=val('potong'),s=p-c;
   return[s<0?'Perkiraan lebih bayar':'Perkiraan yang masih perlu dibayar',Math.abs(s),[['Penghasilan bruto setahun',o],['Penghasilan neto ('+$('persen').value+'%)',n],['PTKP '+st,-PTKP[st]],['Penghasilan Kena Pajak',pkp],['PPh setahun',p],['Sudah dipotong klien',-c]],'Persentase norma tergantung jenis pekerjaan dan wilayah, cek lampiran PER-17/PJ/2015. Pemberitahuan norma disampaikan paling lambat 31 Maret tahun pajak yang sama. Kalau kamu juga bergaji, penghasilannya digabung dan hasilnya akan berbeda.']},
  honor(){const h=val('honor'),d=h*.5,p=progresif(d);return['Perkiraan PPh 21 dipotong',p,[['Honor bruto',h],['Dasar pengenaan (50%)',d],['Diterima setelah pajak',h-p]],'Untuk tenaga ahli, freelancer, dan kreator yang bukan pegawai, dipotong oleh klien yang menjadi pemotong pajak. Minta bukti potongnya, karena bisa mengurangi pajakmu di SPT.']},
  badan(){const o=val('omzetb'),l=bulat(val('laba')),f=o>5e10?0:o?Math.min(1,4.8e9/o):1,a=l*f,b=l-a,p=a*.11+b*.22;
   return['Perkiraan PPh badan setahun',p,[['Omzet setahun',o],['Penghasilan Kena Pajak',l],['Bagian dengan tarif 11%',a],['Bagian dengan tarif 22%',b],['Tarif rata-rata',l?pc(p/l):'-']],'Tarif umum 22%. Badan dalam negeri dengan omzet sampai Rp50 miliar mendapat pengurangan tarif 50% untuk bagian laba dari omzet sampai Rp4,8 miliar (Pasal 31E UU PPh). Kredit pajak belum dikurangkan.']},
  lain(){const n=val('nilai'),[t,c]=LAIN[$('jenis').value],p=n*t;return['Perkiraan pajaknya',p,[['Nilai bruto',n],['Tarif',pc(t)],['Sisa setelah pajak',n-p]],c]},
  gaji(){const bruto=val('gaji')*12+val('bonus'),bj=Math.min(bruto*.05,6e6),iu=val('iuran'),ptkp=PTKP[$('status').value],pkp=bulat(bruto-bj-iu-ptkp),p=progresif(pkp);
   return['Perkiraan PPh 21 setahun',p,[['Penghasilan bruto setahun',bruto],['Biaya jabatan (5%, maksimal Rp6 juta)',-bj],...(iu?[['Iuran pensiun dan JHT',-iu]]:[]),['PTKP '+$('status').value,-ptkp],['Penghasilan Kena Pajak',pkp],['Rata-rata per bulan',p/12]],'Untuk pegawai tetap yang bekerja 12 bulan penuh. Potongan bulanan di slip gaji memakai tarif efektif (TER), jadi angkanya bisa berbeda.']},
  usaha(){const o=val('omzet');if(o>4.8e9)return['Di luar skema ini',null,[['Omzet setahun',o],['Batas omzet',4.8e9]],'PPh final 0,5% berlaku untuk omzet sampai Rp4,8 miliar setahun. Di atas itu dipakai ketentuan umum.'];
   const k=Math.max(0,o-5e8);return['Perkiraan PPh final setahun',k*.005,[['Omzet setahun',o],['Bagian yang tidak dikenai pajak',Math.min(o,5e8)],['Omzet yang dikenai pajak',k],['Tarif','0,5%']],'Untuk usaha orang pribadi yang memenuhi syarat PPh final. Tidak berlaku untuk jasa pekerjaan bebas dan badan usaha.']},
  ppn(){const h=val('harga'),dpp=h*11/12,p=Math.round(dpp*.12);return['PPN',p,[['Harga jual',h],['DPP nilai lain (11/12)',dpp],['Tarif','12%'],['Total dibayar pembeli',h+p]],'Untuk barang atau jasa nonmewah dari Pengusaha Kena Pajak, menurut PMK 131/2024.']}};
 let mode='gaji';
 const hitung=()=>{const [j,p,r,c]=HIT[mode]();$('rj').textContent=p===null?'Hasil':j;$('ro').textContent=p===null?j:rp(p);
  $('rd').innerHTML=r.map(([a,b])=>`<div><dt>${a}</dt><dd>${typeof b==='string'?b:(b<0?'-':'')+rp(Math.abs(b))}</dd></div>`).join('');$('rc').textContent=c};
 const tabs=[...document.querySelectorAll('[data-mode]')];
 const pilih=m=>{mode=m;tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===m));document.querySelectorAll('[data-form]').forEach(f=>f.hidden=f.dataset.form!==m);hitung()};
 tabs.forEach(b=>b.addEventListener('click',()=>pilih(b.dataset.mode)));
 $('calc').addEventListener('input',e=>{if(e.target.tagName==='INPUT')e.target.value=val(e.target.id).toLocaleString('id-ID');hitung()});pilih('gaji')}

// Kalkulator pengeluaran
if($('keluar')){
 const ang=e=>Number(e.value.replace(/\D/g,'').slice(0,13)),tab=[...document.querySelectorAll('[data-km]')],form=[...document.querySelectorAll('[data-kf]')];
 const isi=()=>{const f=form.find(x=>!x.hidden),[m,...k]=[...f.querySelectorAll('input')],masuk=ang(m),usaha=f.dataset.kf==='usaha';
  const d=k.map(e=>[e.closest('label').firstChild.textContent,ang(e)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]),tot=d.reduce((a,x)=>a+x[1],0),s=masuk-tot;
  $('uj').textContent=s<0?'Kurang sebulan':'Sisa sebulan';$('uo').textContent=rp(Math.abs(s));
  $('up').textContent=!masuk&&!tot?'Isi angkanya dulu, nanti hasilnya muncul di sini.':s<0?'Pengeluaranmu lebih besar dari pemasukan. Mulai cek dari yang paling besar.':s===0?'Pas-pasan, belum ada sisa untuk cadangan.':usaha?'Dari sini gajimu, dana cadangan, dan pajak disisihkan.':'Pindahkan ke tabungan di awal bulan, biar nggak keburu jajan.';
  $('ut').innerHTML=[[usaha?'Penjualan':'Pemasukan',rp(masuk)],['Total pengeluaran',rp(tot)],['Porsi pengeluaran',masuk?(tot/masuk*100).toLocaleString('id-ID',{maximumFractionDigits:0})+'%':'-']].map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
  $('ub').innerHTML=d.slice(0,4).map(([n,v])=>`<li><span>${n}</span><b>${Math.round(v/tot*100)}%</b><i style="width:${v/tot*100}%"></i></li>`).join('')||'<li><span>Belum ada pengeluaran.</span></li>'};
 tab.forEach(b=>b.addEventListener('click',()=>{tab.forEach(x=>x.setAttribute('aria-pressed',x===b));form.forEach(f=>f.hidden=f.dataset.kf!==b.dataset.km);isi()}));
 $('keluar').addEventListener('input',e=>{e.target.value=ang(e.target).toLocaleString('id-ID');isi()});
 $('kosong').addEventListener('click',()=>{form.find(x=>!x.hidden).querySelectorAll('input').forEach(e=>e.value='0');isi()});isi()}

// Cek kondisi pajak
if($('cek')){
 const WA='https://wa.me/6285111232046?text=',pri=a=>['gaji','jasa','usaha'].filter(x=>a.dari.includes(x)),NM={gaji:'karyawan',jasa:'freelancer',usaha:'pemilik usaha',badan:'pengurus perusahaan',belum:'belum berpenghasilan'};
 const T0=[
  {k:'dari',m:1,q:'Uangmu datang dari mana saja?',p:'Boleh pilih lebih dari satu.',o:[['gaji','Gaji dari kantor','Pegawai tetap atau kontrak'],['jasa','Freelance atau konten','Dibayar per proyek, endorse, honor'],['usaha','Usaha sendiri','Jualan atau jasa atas nama pribadi'],['badan','Perusahaan','PT, CV, atau badan lain'],['belum','Belum ada','Sekolah, kuliah, atau lagi cari kerja']],solo:'belum'},
  {k:'kantor',if:a=>a.dari.includes('gaji'),q:'Tahun ini kerja di berapa kantor?',o:[['1','Satu kantor saja'],['2','Lebih dari satu','Pindah kerja atau rangkap']]},
  {k:'ptkp',if:a=>pri(a).length,q:'Penghasilan bersihmu setahun lewat Rp54 juta?',p:'Itu batas bebas pajak untuk lajang. Kalau menikah atau punya tanggungan, batasnya lebih tinggi.',o:[['ya','Iya, lewat'],['tidak','Belum sampai'],['ragu','Nggak yakin']]},
  {k:'omzet',if:a=>['jasa','usaha','badan'].some(x=>a.dari.includes(x)),q:'Kira-kira omzet setahun masuk yang mana?',p:'Total uang masuk dari pekerjaan bebas atau usaha, sebelum dikurangi biaya.',o:[['s','Sampai Rp500 juta'],['m','Rp500 juta sampai Rp4,8 miliar'],['l','Di atas Rp4,8 miliar']]},
  {k:'tim',if:a=>['usaha','badan'].some(x=>a.dari.includes(x)),q:'Punya karyawan yang digaji?',o:[['ya','Punya'],['tidak','Belum, masih sendiri']]},
  {k:'lain',m:1,if:a=>!a.dari.includes('belum'),q:'Ada pemasukan lain tahun ini?',p:'Boleh pilih lebih dari satu.',o:[['sewa','Sewa rumah atau ruko'],['jual','Jual tanah atau rumah'],['inv','Investasi','Deposito, saham, dividen, kripto'],['no','Nggak ada']],solo:'no'},
  {k:'npwp',if:a=>pri(a).length,q:'NIK kamu sudah aktif sebagai NPWP?',o:[['ya','Sudah'],['tidak','Belum'],['ragu','Nggak tau']]}];
 let a={},n=0;const el=$('cek'),alur=()=>T0.filter(t=>!t.if||(a.dari&&t.if(a)));
 const hasil=()=>{const h=[],dok=new Set(),d=a.dari,p=pri(a),L=a.lain||[],jual=d.includes('jasa')||d.includes('usaha'),nol=a.ptkp==='tidak'&&p.length===1&&a.kantor!=='2'&&!L.some(x=>x!=='no')&&a.omzet!=='m'&&a.omzet!=='l';
  const w=(t,i,g)=>h.push([t,i,g]);
  if(d.includes('belum'))return[[['Belum ada yang perlu disetor','Belum punya penghasilan berarti belum ada PPh yang perlu dibayar.',''],['Kalau sudah punya NPWP','Cek statusnya di Coretax. Kalau memang belum berpenghasilan, kamu bisa mengajukan status nonaktif supaya nggak muncul kewajiban lapor.','']],['KTP dan Kartu Keluarga','Akun Coretax, kalau sudah punya']];
  if(p.length&&a.npwp!=='ya')w(a.npwp==='tidak'?'Aktifkan NIK sebagai NPWP':'Cek status NPWP-mu','Bisa dilakukan sendiri lewat Coretax DJP.','Sebelum mulai lapor');
  if(d.includes('gaji')){dok.add('Bukti potong dari kantor');w('PPh 21 dari gaji','Kantor yang memotong dan menyetor. Bagianmu, minta bukti potongnya.','Bukti potong terbit paling lambat 31 Januari');
   if(a.kantor==='2'){dok.add('Bukti potong dari setiap kantor');w('Gabungkan penghasilan dari semua kantor','Karena digabung, tarifnya bisa naik lapisan dan SPT-mu bisa kurang bayar. Siapkan dananya dari sekarang.','Dilunasi sebelum lapor SPT')}}
  if(d.includes('jasa')){dok.add('Bukti potong dari klien atau brand').add('Rekap penghasilan setahun');w('Pajak dari freelance atau konten','Dihitung dengan tarif umum, bukan PPh final 0,5%. Potongan dari klien nanti mengurangi pajakmu.','Dihitung di SPT Tahunan');
   if(a.omzet!=='l')w('Pemberitahuan norma (NPPN)','Perlu kalau kamu mau menghitung laba dengan persentase norma. Kalau tidak menyampaikan, kamu dianggap memilih pembukuan.','31 Maret, setiap tahun')}
  if(d.includes('usaha')){dok.add('Catatan omzet tiap bulan');if(a.omzet==='s')w('Omzet usaha masih bebas PPh final','Untuk usaha orang pribadi yang memenuhi syarat PPh final 0,5%, omzet sampai Rp500 juta setahun tidak dikenai pajak. Omzetnya tetap dicatat dan dilaporkan.','Dirangkum di SPT Tahunan');
   if(a.omzet==='m')w('PPh final 0,5%','Dihitung dari omzet di atas Rp500 juta, kalau usahamu memenuhi syaratnya.','Setor paling lambat tanggal 15 bulan berikutnya');
   if(a.omzet==='l')w('Pajak usaha dengan tarif umum','Omzet di atas Rp4,8 miliar tidak memakai PPh final. Pajaknya dihitung dari laba.','Dihitung di SPT Tahunan')}
  if(d.includes('badan')){dok.add('Laporan keuangan perusahaan').add('Akta dan NPWP perusahaan');w('SPT Tahunan badan','Perusahaan tetap lapor walaupun belum untung. Pembukuan wajib dan jadi dasar hitungannya.','30 April, setiap tahun')}
  if(a.omzet==='l'){if(!d.includes('badan'))dok.add('Laporan keuangan'),w('Wajib pembukuan','Catatan omzet saja tidak cukup lagi. Kamu perlu laporan posisi keuangan dan laba rugi.','Berjalan sepanjang tahun');w('Pengukuhan sebagai PKP','Setelah dikukuhkan, kamu memungut PPN mulai tahun berikutnya. Ada pengecualian untuk barang dan jasa yang tidak kena PPN.','Paling lambat akhir tahun saat omzet lewat Rp4,8 miliar')}
  if(a.tim==='ya'){dok.add('Daftar gaji karyawan');w('PPh 21 karyawan','Kamu perlu menghitung, memotong, dan melaporkannya.'+(d.includes('badan')?'':' Untuk usaha perorangan, cek dulu apakah kamu termasuk pemotong pajak.'),'Setor tanggal 15, lapor tanggal 20 bulan berikutnya')}
  if(L.includes('sewa')){dok.add('Perjanjian sewa');w('PPh final sewa 10%','Dipotong penyewa kalau penyewanya pemotong pajak. Kalau bukan, kamu yang menyetor.','Tanggal 15 bulan berikutnya')}
  if(L.includes('jual')){dok.add('Akta jual beli dan bukti setor');w('PPh final jual tanah atau rumah','Umumnya 2,5% dari nilai pengalihan, ditanggung penjual.','Sebelum akta ditandatangani')}
  if(L.includes('inv')){dok.add('Laporan tahunan dari bank atau sekuritas');w('Penghasilan investasi','Sebagian besar sudah dipotong final. Tetap masukkan ke SPT, termasuk nilai asetnya.','Dilaporkan di SPT Tahunan')}
  if(p.length){dok.add('Daftar harta dan utang akhir tahun');nol?w('Kemungkinan belum wajib lapor SPT Tahunan','Penghasilanmu masih di bawah batas bebas pajak. Pastikan lagi lewat notifikasi di akun Coretax.','Cek sebelum 31 Maret'):w('SPT Tahunan orang pribadi','Merangkum semua penghasilan, harta, dan utang selama setahun.','31 Maret, setiap tahun')}
  return[h,[...dok]]};
 const gambar=geser=>{const A=alur();
  if(n<A.length){const t=A[n],v=a[t.k]||(t.m?[]:'');
   el.innerHTML=`<div class="ckt"><span>Pertanyaan ${n+1}</span><div class="prg"><i style="width:${n/A.length*100+6}%"></i></div></div><h2 tabindex="-1">${t.q}</h2>${t.p?`<p class="lead">${t.p}</p>`:''}<div class="pil">${t.o.map(([k,j,s])=>`<button type="button" data-v="${k}" aria-pressed="${t.m?v.includes(k):v===k}"><strong>${j}</strong>${s?`<span>${s}</span>`:''}</button>`).join('')}</div><div class="btns">${n?'<button type="button" data-a="balik">Kembali</button>':''}${t.m?`<button type="button" class="btn cta" data-a="lanjut" ${v.length?'':'disabled'}>Lanjut</button>`:''}</div>`}
  else{const [h,k]=hasil(),b=!pri(a).length&&a.dari.includes('badan'),wa=WA+encodeURIComponent(b?'Halo Wahid, saya mau tanya soal pembukuan dan laporan keuangan perusahaan.':`Halo Wahid, saya baru cek kondisi pajak di website (${a.dari.map(x=>NM[x]).join(', ')}). Saya mau tanya lebih lanjut.`);
   el.innerHTML=`<div class="ckt"><span>Selesai</span><div class="prg"><i style="width:100%"></i></div></div><h2 tabindex="-1">${a.dari.includes('belum')?'Santai, belum ada yang mendesak':`Ada ${h.length} hal yang perlu kamu tau`}</h2><div class="hsl"><ol>${h.map(([t,i,g])=>`<li><h3>${t}</h3><p>${i}</p>${g?`<b>${g}</b>`:''}</li>`).join('')}</ol><aside class="dark"><h3>Siapkan ini</h3><ul>${k.map(x=>`<li>${x}</li>`).join('')}</ul><div class="btns"><a class="btn cta" href="${wa}">${b?'Tanya soal pembukuan':'Tanya soal hasil ini'}</a><button type="button" data-a="ulang">Ulangi</button></div></aside></div>`}
  if(geser){el.querySelector('h2').focus({preventScroll:true});if(el.getBoundingClientRect().top<70)el.scrollIntoView({behavior:'smooth'})}};
 el.addEventListener('click',e=>{const o=e.target.closest('[data-v]'),x=e.target.closest('[data-a]')?.dataset.a,t=alur()[n];
  if(o){const v=o.dataset.v;if(t.m){let s=a[t.k]||[];s=s.includes(v)?s.filter(z=>z!==v):v===t.solo?[v]:[...s.filter(z=>z!==t.solo),v];a[t.k]=s;gambar();el.querySelector(`[data-v="${v}"]`).focus({preventScroll:true})}else{a[t.k]=v;n++;gambar(1)}}
  if(x==='lanjut'){n++;gambar(1)}if(x==='balik'){n--;gambar(1)}if(x==='ulang'){a={};n=0;gambar(1)}});gambar()}

// Kamus
// Daftar di kotak bergulir: penyaring menyembunyikan yang tidak cocok, lalu kotaknya kembali ke atas
const kotak=(el,info)=>{const it=[...el.children],k=el.closest('.kotak'),n=document.createElement('p');n.className='ksg';n.hidden=true;n.textContent='Belum ada yang cocok. Coba kata lain, ya.';k.append(n);
 return f=>{let c=0;it.forEach(x=>{x.hidden=!f(x);c+=!x.hidden});n.hidden=c>0;k.scrollTop=0;info(c);return c}};
if($('kam')){let j='';const tb=[...document.querySelectorAll('#kjen button')],pilih=kotak($('kam'),k=>{$('kjum').textContent=k+' istilah';$('knol').hidden=k>0});
 const saring=()=>{const c=$('kcari').value.trim().toLowerCase();pilih(x=>(!j||x.dataset.j===j)&&(!c||(x.querySelector('dt').firstChild.textContent+' '+x.querySelector('dd').textContent).toLowerCase().includes(c)))};
 $('kcari').addEventListener('input',saring);tb.forEach(b=>b.addEventListener('click',()=>{j=b.dataset.j;tb.forEach(x=>x.setAttribute('aria-pressed',x===b));saring()}))}

// Kuis
if($('qt')){
 let q=0,ok=0;
 const show=()=>{$('qn').textContent=`${q+1} dari ${Q.length}`;$('qt').textContent=Q[q][0];$('jawab').hidden=$('next').hidden=true;$('mitos').hidden=$('fakta').hidden=false};
 const jawab=v=>{const r=v===Q[q][1];ok+=r;$('jawab').innerHTML=`<strong>${r?'Betul':'Belum tepat'}, ini ${Q[q][1]?'fakta':'mitos'}.</strong>${Q[q][2]}`;$('jawab').hidden=$('next').hidden=false;$('mitos').hidden=$('fakta').hidden=true;$('next').textContent=q<Q.length-1?'Lanjut':'Lihat skor';$('next').focus({preventScroll:true})};
 $('mitos').addEventListener('click',()=>jawab(0));$('fakta').addEventListener('click',()=>jawab(1));
 $('next').addEventListener('click',()=>{q++;if(q<Q.length)return show();if(q>Q.length){q=ok=0;return show()}
  $('qn').textContent='Selesai';$('qt').textContent=`Skormu ${ok} dari ${Q.length}.`;$('jawab').textContent=ok===Q.length?'Semua benar. Mantap!':'Yang belum tepat bisa dicoba lagi.';$('next').textContent='Ulangi kuis'})}

// Game di Home: Lari dari Denda
if($('gc')){
 const cv=$('gc'),x=cv.getContext('2d'),H=320,G=262,TIPS=['Simpan bukti potong sejak awal. Kamu yang di bulan Maret bakal berterima kasih.','Telat lapor SPT Tahunan pribadi dendanya Rp100.000. Lumayan buat ngopi.','Pisahkan rekening pribadi dan usaha, biar untungnya kelihatan.','Catat pengeluaran lima menit sebelum tidur. Besok sudah lupa soalnya.','Omzet bukan untung. Kurangi dulu semua modalnya.','SPT Tahunan pribadi umumnya paling lambat 31 Maret. Jangan nunggu tanggal 30.'];
 let W=900,X=92,akhir=0,k=1,on=false,raf=0,last=0,t=0,sp,y,vy,tahan,obs,it,poin,jarak2,nx,kota,pop,tip=Math.floor(Math.random()*TIPS.length),best=0;
 try{best=+localStorage.getItem('denda')||0}catch{}
 $('gb').textContent=best;
 const kotak=(a,b,c,d,r,f)=>{x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,r);x.fill()},teks=(s,a,b,z,f)=>{x.fillStyle=f;x.font=`800 ${z}px "Plus Jakarta Sans",sans-serif`;x.textAlign='center';x.fillText(s,a,b)};
 const ulang=()=>{t=0;sp=330;y=0;vy=0;tahan=false;obs=[];it=[];pop=[];poin=0;jarak2=0;nx=1.1};
 const ukur=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;k=r.height/H;W=r.width/k;X=W<520?58:92;cv.width=r.width*d;cv.height=r.height*d;x.setTransform(k*d,0,0,k*d,0,0);
  let s=7;const a=()=>(s=(s*16807)%2147483647)/2147483647;kota=[0,1].map(l=>{const o=[];let p=0;while(p<1500){const w=46+a()*60;o.push([p,w,(l?50:90)+a()*(l?75:110),a()]);p+=w+(l?14:6)}return{o,p}});gambar()};
 const latar=()=>{const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0a1d30');g.addColorStop(.75,'#17426d');g.addColorStop(1,'#2B6CB0');x.fillStyle=g;x.fillRect(0,0,W,H);
  const m=x.createRadialGradient(W*.8,66,4,W*.8,66,90);m.addColorStop(0,'#e3f1ff');m.addColorStop(.26,'#e3f1ff');m.addColorStop(.3,'#9ccaf74d');m.addColorStop(1,'#9ccaf700');x.fillStyle=m;x.fillRect(0,0,W,H);
  kota.forEach(({o,p},l)=>{const g=(jarak2*(l?.28:.12))%p;for(const n of[0,1])for(const [a,w,h,r] of o){const b=a-g+n*p;if(b>W||b+w<0)continue;kotak(b,G-h,w,h+4,[8,8,0,0],l?'#143a5f':'#112f4d');x.fillStyle=l?'#ffc65c':'#9ccaf7';x.globalAlpha=l?.75:.28;for(let i=0;i<Math.floor(w/16)-1;i++)for(let j=0;j<Math.floor(h/22)-1;j++)if((i*7+j*5+Math.floor(r*9))%4===0)x.fillRect(b+11+i*16,G-h+13+j*22,6,9);x.globalAlpha=1}});
  x.fillStyle='#0F2942';x.fillRect(0,G,W,H-G);x.shadowColor='#6de0ff';x.shadowBlur=12;x.fillStyle='#9fe9ff';x.fillRect(0,G,W,3);x.shadowBlur=0;x.fillStyle='#2B6CB0';for(let i=-(jarak2%90);i<W;i+=90)x.fillRect(i,G+26,42,4)};
 const kalku=()=>{const b=G-y,a=t*16,di=y>0,p=di?0:Math.abs(Math.sin(a))*3;x.save();x.translate(X,b-p);x.fillStyle='#0a1d3066';x.beginPath();x.ellipse(0,y+p+5,24-Math.min(y,140)*.08,4,0,0,7);x.fill();
  x.strokeStyle='#ffb733';x.lineWidth=6;x.lineCap='round';for(const s of[1,-1]){const q=di?s*9:Math.sin(a)*12*s;x.beginPath();x.moveTo(s*8,-16);x.lineTo(s*6+q,di?-4:-3-Math.max(0,Math.cos(a)*s)*7);x.stroke()}
  x.rotate(di?-.1:.05);kotak(-23,-70,46,56,11,'#e3f1ff');kotak(-23,-70,46,8,[11,11,0,0],'#fff');kotak(-17,-62,34,20,6,'#0F2942');
  x.fillStyle='#7ff0ff';const kd=t%3<.12;if(!on&&t>0){x.lineWidth=2.5;x.strokeStyle='#7ff0ff';for(const e of[-7,8]){x.beginPath();x.moveTo(e-3,-55);x.lineTo(e+3,-49);x.moveTo(e+3,-55);x.lineTo(e-3,-49);x.stroke()}}else for(const e of[-6,9]){x.beginPath();x.roundRect(e-3,kd?-53:-57,6,kd?2:10,3);x.fill()}
  for(let i=0;i<3;i++)for(let j=0;j<2;j++)kotak(-16+i*12,-37+j*10,8,7,2.5,i===2?'#D97706':'#2B6CB0');x.restore()};
 const rint=o=>{x.save();x.translate(o.x,G);if(o.j===0){kotak(0,-38,54,38,7,'#D92D20');x.strokeStyle='#ffb4ae';x.lineWidth=2.5;x.beginPath();x.moveTo(3,-34);x.lineTo(27,-18);x.lineTo(51,-34);x.stroke();teks('DENDA',27,-5,11,'#fff')}else if(o.j===1){kotak(0,-54,46,54,8,'#fff');kotak(0,-54,46,16,[8,8,0,0],'#D92D20');teks('31',23,-13,23,'#0F2942');kotak(9,-59,5,10,2.5,'#c5d5e5');kotak(32,-59,5,10,2.5,'#c5d5e5')}else{for(let i=0;i<3;i++)kotak(i%2*4,-22*(i+1),58,20,5,['#D97706','#ffb733','#D97706'][i]);teks('NUNGGAK',31,-28,10,'#0F2942')}x.restore()};
 const brg=o=>{const g=Math.sin(t*5+o.x*.01)*3;x.save();x.translate(o.x,G-o.y+g);if(o.n){kotak(-11,-15,22,30,4,'#fff');x.fillStyle='#2B6CB0';for(const i of[-8,-2,4])x.fillRect(-6,i,12,2.5)}else{x.scale(Math.max(.25,Math.abs(Math.cos(t*3+o.y))),1);x.fillStyle='#D97706';x.beginPath();x.arc(0,0,14,0,7);x.fill();x.fillStyle='#ffc65c';x.beginPath();x.arc(0,0,11,0,7);x.fill();teks('Rp',0,4,10,'#8a4b00')}x.restore()};
 const gambar=()=>{latar();it.forEach(brg);obs.forEach(rint);kalku();pop.forEach(p=>{x.globalAlpha=Math.max(0,1-p.t*1.6);teks(p.s,p.x,p.y-p.t*50,17,'#ffc65c');x.globalAlpha=1})};
 const LB=[54,46,62],TB=[38,54,66];
 // Papan rekor. Isi PAPAN dengan alamat Apps Script supaya terlihat semua pengunjung; kosong berarti hanya di perangkat ini.
 const MAKS=5,rapi=s=>String(s).normalize('NFC').replace(/[^\p{L}\p{N} ]/gu,'').replace(/\s+/g,' ').trim().slice(0,12),
 KASAR=['anjing','anjir','anjg','bangsat','kontol','memek','ngentot','entot','jancok','jancuk','goblok','goblog','tolol','bajingan','lonte','pelacur','pantek','kimak','fuck','bitch','jembut','porn','bokep'],KATA=['asu','tai','babi','bego','ngewe','perek','sex','dick','puki','kntl','mmk'],
 kasar=s=>{const r=t=>t.replace(/(.)\1+/g,'$1'),l=r(s.toLowerCase().replace(/[013457]/g,c=>({0:'o',1:'i',3:'e',4:'a',5:'s',7:'t'}[c])));return KASAR.some(k=>l.replace(/ /g,'').includes(r(k)))||l.split(' ').concat(l.replace(/ /g,'')).some(w=>KATA.includes(w))},
 susun=a=>{const m=new Map;(Array.isArray(a)?a:[]).forEach(o=>{const n=rapi(o?.n??''),s=Math.floor(+o?.s);if(!n||!(s>0)||kasar(n))return;const c=n.toLowerCase();if(!m.has(c)||m.get(c).s<s)m.set(c,{n,s})});return[...m.values()].sort((a,b)=>b.s-a.s).slice(0,MAKS)};
 let papan=[],siap=!PAPAN,skor=0;
 const lukis=ku=>{$('pl').replaceChildren(...Array.from({length:MAKS},(_,i)=>{const o=papan[i],li=document.createElement('li'),n=document.createElement('span'),s=document.createElement('b');n.textContent=o?o.n:i===papan.length?'Kamu?':'...';s.textContent=o?o.s:'';if(!o)li.className='ksg';else if(ku&&o.n.toLowerCase()===ku.toLowerCase())li.className='ku';li.append(n,s);return li}))},
 kirim=async isi=>{const c=new AbortController,w=setTimeout(()=>c.abort(),12000);try{const r=await fetch(PAPAN,isi?{method:'POST',body:JSON.stringify(isi),signal:c.signal}:{signal:c.signal}),d=await r.json();if(!d.ok)throw 0;papan=susun(d.papan);siap=true}finally{clearTimeout(w)}},
 catatan=()=>$('pk').textContent=!PAPAN?'di perangkat ini':siap?'':'belum bisa dibuka';
 if(PAPAN){$('pk').textContent='memuat...';kirim().catch(()=>{}).finally(()=>{catatan();lukis()})}else{try{papan=susun(JSON.parse(localStorage.getItem('papan')))}catch{}catatan()}lukis();
 const tanya=v=>{$('gf').hidden=!v;$('gl').hidden=v;$('gm').classList.toggle('cta',!v);if(v)$('gt').textContent='Skormu masuk top 5! Tinggalin nama, yuk.'};
 $('gf').addEventListener('submit',async e=>{e.preventDefault();const n=rapi($('gn').value);if(n.length<2){$('gp').textContent='Minimal dua huruf, ya.';return}if(kasar(n)){$('gp').textContent='Pakai nama yang lebih ramah, yuk.';return}
  $('gk').disabled=true;$('gp').textContent='Menyimpan...';try{if(PAPAN)await kirim({n,s:skor});else{papan=susun([...papan,{n,s:skor}]);localStorage.setItem('papan',JSON.stringify(papan))}try{localStorage.setItem('nama',n)}catch{}
   lukis(n);catatan();tanya(false);const i=papan.findIndex(o=>o.n.toLowerCase()===n.toLowerCase());$('gt').textContent=i<0?'Makasih sudah main. Papannya keburu penuh, coba lagi yuk.':`${n}, kamu di urutan ${i+1}. Mampir lagi buat jaga posisimu, ya.`;$('gp').textContent='';$('gm').focus({preventScroll:true})}
  catch{$('gp').textContent='Belum tersimpan. Coba sekali lagi, ya.'}$('gk').disabled=false});
 const selesai=()=>{on=false;akhir=performance.now();const s=Math.floor(poin),rk=s>best;if(rk){best=s;try{localStorage.setItem('denda',s)}catch{}$('gb').textContent=s}
  $('gh').textContent=rk?`Rekor baru, ${s}!`:`Kena juga. Skormu ${s}`;$('gt').textContent=TIPS[tip++%TIPS.length];$('gm').textContent='Lari lagi';$('gp').textContent='';skor=s;const msk=siap&&s>=30&&(papan.length<MAKS||s>papan[papan.length-1].s);tanya(msk);if(msk&&!$('gn').value)try{$('gn').value=localStorage.getItem('nama')||''}catch{}$('go').hidden=false};
 const jalan=n=>{if(!on)return;const d=Math.min((n-last)/1000,.034);last=n;t+=d;sp=Math.min(330+t*8,760)*Math.min(1,Math.max(.8,W/700));jarak2+=sp*d;poin+=d*10;
  vy-=(tahan&&vy>0?1900:3000)*d;y=Math.max(0,y+vy*d);if(!y)vy=0;
  nx-=d;if(nx<=0){const j=t<6?Math.floor(Math.random()*2):Math.floor(Math.random()*3);obs.push({x:W+20,j});nx=.95+Math.random()*.85;const u=W+20+sp*nx*.5,tg=Math.random()<.5?34:112;for(let i=0;i<3;i++)it.push({x:u+i*36-36,y:tg,n:i===1&&Math.random()<.4})}
  obs.forEach(o=>o.x-=sp*d);it.forEach(o=>o.x-=sp*d);obs=obs.filter(o=>o.x>-80);
  it=it.filter(o=>{if(Math.abs(o.x-X)<32&&Math.abs(o.y-(y+40))<46){const v=o.n?25:10;poin+=v;pop.push({x:o.x,y:G-o.y-16,t:0,s:'+'+v});return false}return o.x>-30});pop.forEach(p=>p.t+=d);pop=pop.filter(p=>p.t<.65);
  const kena=obs.some(o=>o.x+7<X+17&&o.x+LB[o.j]-7>X-17&&y<TB[o.j]-7);$('gs').textContent=Math.floor(poin);if(kena)selesai();gambar();if(on)raf=requestAnimationFrame(jalan)};
 const mulai=()=>{ulang();on=true;$('go').hidden=true;last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(jalan);cv.focus({preventScroll:true})};
 const lompat=()=>{if(on&&y<=0){vy=690;tahan=true}};
 $('gm').addEventListener('click',mulai);cv.addEventListener('pointerdown',e=>{if(on){e.preventDefault();lompat()}});addEventListener('pointerup',()=>tahan=false);addEventListener('pointercancel',()=>tahan=false);
 addEventListener('keydown',e=>{if(!['Space','ArrowUp'].includes(e.code)||!(on||document.activeElement===cv))return;e.preventDefault();if(on){if(!e.repeat)lompat()}else if(!e.repeat&&performance.now()-akhir>600)mulai()});addEventListener('keyup',e=>{if(['Space','ArrowUp'].includes(e.code))tahan=false});
 const jeda=()=>{if(!on)return;on=false;tanya(false);$('gp').textContent='';$('gh').textContent='Istirahat dulu';$('gt').textContent='Game berhenti karena kamu pindah. Mulai lagi kapan saja.';$('gm').textContent='Lari lagi';$('go').hidden=false};
 document.addEventListener('visibilitychange',()=>document.hidden&&jeda());new IntersectionObserver(e=>e[0].isIntersecting||jeda()).observe(cv);
 ulang();it=[{x:330,y:112},{x:366,y:112,n:1},{x:402,y:112}];obs=[{x:520,j:1}];new ResizeObserver(ukur).observe(cv);ukur();document.fonts?.ready.then(()=>on||gambar())}

// Grafik pasar, dimuat saat bagiannya hampir terlihat
document.querySelectorAll('.tv').forEach(el=>{const gagal=()=>{if(!el.querySelector('iframe'))el.innerHTML=`<div class="tvx"><p>Grafiknya belum bisa dimuat di sini.</p><a class="btn" href="${el.dataset.u}" target="_blank" rel="noopener">Lihat di TradingView</a></div>`};
 const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;o.disconnect();el.innerHTML='<div class="tradingview-widget-container"><div class="tradingview-widget-container__widget"></div></div>';
  const s=document.createElement('script');s.src='https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js';s.async=true;s.onerror=gagal;s.textContent=JSON.stringify({symbol:el.dataset.tv,width:'100%',height:'100%',locale:'id',dateRange:'3M',noTimeScale:true,colorTheme:'light',isTransparent:true,autosize:true,largeChartUrl:''});el.firstChild.append(s);setTimeout(gagal,8000)},{rootMargin:'300px'});o.observe(el)});

// Pintu ruang layanan terbuka saat terlihat
if($('pintu')&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const p=$('pintu');p.classList.add('rapat');const o=new IntersectionObserver(e=>{if(e[0].isIntersecting){p.classList.remove('rapat');o.disconnect()}},{threshold:.35});o.observe(p)}

// Baca Bentar: saring kategori dan salin tautan
document.querySelectorAll('.bbl[data-saring]').forEach(el=>{const nm=el.dataset.saring,sk=el.closest('section'),kt=el.closest('.kotak'),tb=[...sk.querySelectorAll('.bbf button')],sl=[...sk.querySelectorAll('select[data-f]')],j=document.createElement('p');j.className='jml';j.setAttribute('aria-live','polite');kt.before(j);let q=$('acari');
 if(nm!=='aturan'||!q){q=document.createElement('input');q.type='search';q.className='crt';q.placeholder='Cari tulisan, misalnya gaji atau laba';q.setAttribute('aria-label','Cari tulisan');j.before(q)}
 const pilih=kotak(el,c=>{j.textContent=`${c} ${nm}${nm==='aturan'?(w=>w&&w!=='Umum'?` khusus ${w}, yang terbaru di atas. Aturan yang kena semua orang ada di pilihan Umum.`:', yang terbaru di atas')($('asia').value):''}`}),saring=()=>{const t=tb.find(x=>x.getAttribute('aria-pressed')==='true')?.dataset.b||'',w=q.value.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean);pilih(x=>(!t||x.dataset.b===t)&&sl.every(s=>!s.value||x.dataset[s.dataset.f].split('|').includes(s.value))&&w.every(k=>x.textContent.toLowerCase().includes(k)))},
  topik=t=>{tb.forEach(x=>x.setAttribute('aria-pressed',x.dataset.b===t));saring()};
 tb.forEach(b=>b.addEventListener('click',()=>topik(b.dataset.b)));q.addEventListener('input',saring);sl.forEach(s=>s.addEventListener('change',saring));saring();
 sk.querySelectorAll('[data-pilih]').forEach(b=>b.addEventListener('click',()=>{topik(b.dataset.pilih);$('daftar').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}));
 if(nm==='aturan'){const dari=()=>{const m=location.hash.match(/^#aturan-(pajak|keuangan)$/);if(m)topik(m[1]==='pajak'?'Pajak':'Keuangan')};dari();addEventListener('hashchange',dari)}});
document.querySelectorAll('[data-salin]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.salin);b.textContent='Tautan tersalin'}catch{prompt('Salin tautan ini:',b.dataset.salin)}setTimeout(()=>b.textContent='Salin tautan',2500)}))
// Ukuran huruf bacaan, diingat di perangkat
{const pas=v=>{document.documentElement.classList.toggle('hbs',v==='1');document.querySelectorAll('[data-hrf]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.hrf===v))};let v='0';try{v=localStorage.getItem('huruf')||'0'}catch{}pas(v);
document.querySelectorAll('[data-hrf]').forEach(b=>b.addEventListener('click',()=>{pas(b.dataset.hrf);try{localStorage.setItem('huruf',b.dataset.hrf)}catch{}}))}
// Kata yang diketuk di Ruang Baca langsung dicari di Istilah
const kc=$('kcari'),cariKata=w=>{kc.value=w;kc.dispatchEvent(new Event('input',{bubbles:true}))};
document.querySelectorAll('[data-cari]').forEach(x=>x.addEventListener('click',()=>{if(kc)cariKata(x.dataset.cari);else try{sessionStorage.setItem('cari',x.dataset.cari)}catch{}}));
if(kc)try{const w=sessionStorage.getItem('cari');if(w){sessionStorage.removeItem('cari');cariKata(w)}}catch{}
document.querySelector('[data-naik]')?.addEventListener('click',()=>{scrollTo({top:0});document.querySelector('.top a').focus({preventScroll:true})});
// Submenu yang sedang dibuka selalu terlihat di layar sempit
const geserSub=()=>document.querySelectorAll('.sub [aria-current]').forEach(x=>{const s=x.parentNode;s.scrollLeft=x.offsetLeft-s.offsetLeft-(s.clientWidth-x.offsetWidth)/2});
geserSub();setTimeout(geserSub);addEventListener('hashchange',()=>setTimeout(geserSub));
// Komentar tulisan, tersimpan di Google Sheet yang sama dengan papan skor dan tampil setelah disetujui
document.querySelectorAll('.kom').forEach(s=>{const f=s.querySelector('form'),l=s.querySelector('.kml'),m=s.querySelector('.kms'),b=f.querySelector('button'),
  baris=(k,x)=>{const e=document.createElement(k);e.textContent=x;return e},
  minta=async o=>{const c=new AbortController,w=setTimeout(()=>c.abort(),15000);try{return await(await fetch(PAPAN+(o?'':'?k='+s.dataset.k),o?{method:'POST',body:JSON.stringify(o),signal:c.signal}:{signal:c.signal})).json()}finally{clearTimeout(w)}},
  muat=async()=>{try{const d=await minta();if(!Array.isArray(d.komentar))throw 0;l.replaceChildren(...d.komentar.map(o=>{const i=document.createElement('li');i.append(baris('strong',o.n),baris('time',o.w),baris('p',o.t));if(o.b){const q=document.createElement('div');q.append(baris('strong','Balasan Wahid'),baris('p',o.b));i.append(q)}return i}));l.hidden=!d.komentar.length;s.hidden=false}catch{}};
  // Bagian ini baru muncul kalau kode di Apps Script sudah bisa menjawab komentar
  muat();
  f.addEventListener('submit',async e=>{e.preventDefault();b.disabled=true;m.textContent='Mengirim...';const P={nama:'Nama itu belum bisa dipakai. Coba nama panggilan lain.',isi:'Komentarnya belum bisa dikirim. Coba pakai kata yang lebih enak dibaca.',tautan:'Komentar belum bisa memuat tautan. Tulis tanpa alamat web, ya.',ramai:'Lagi ramai. Coba lagi sebentar.',sibuk:'Lagi ramai. Coba lagi sebentar.'};
   try{const d=await minta({k:s.dataset.k,n:f.n.value,t:f.t.value,w:f.w.value});if(d.ok&&d.masuk){m.textContent='Makasih! Komentarmu sudah masuk dan tampil setelah saya baca.';f.t.value=''}else m.textContent=P[d.pesan]||'Belum terkirim. Coba lagi, ya.'}catch{m.textContent='Belum terkirim. Cek internetmu, lalu coba lagi.'}b.disabled=false})});
}
