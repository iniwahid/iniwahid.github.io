{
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
if($('hcal')){kalender($('hcal'),T[0],T[1]);$('hbl').textContent=B[T[1]]+' '+T[0];
 const {t:d,j:t}=[...tenggat(T[0],T[1]),...tenggat(T[1]===11?T[0]+1:T[0],(T[1]+1)%12)].find(x=>x.t>=new Date(...T)),s=sisa(d.getFullYear(),d.getMonth(),d.getDate());
 $('hs').textContent=s?s+' hari':'Hari ini';$('ht').textContent=t}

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
if($('kam')){let j='';const it=[...$('kam').children],tb=[...document.querySelectorAll('#kjen button')];
 const saring=()=>{const c=$('kcari').value.trim().toLowerCase();let k=0;it.forEach(x=>{const ok=(!j||x.dataset.j===j)&&(!c||(x.querySelector('dt').firstChild.textContent+' '+x.querySelector('dd').textContent).toLowerCase().includes(c));x.hidden=!ok;k+=ok});$('kjum').textContent=k+' istilah';$('knol').hidden=k>0};
 $('kcari').addEventListener('input',saring);tb.forEach(b=>b.addEventListener('click',()=>{j=b.dataset.j;tb.forEach(x=>x.setAttribute('aria-pressed',x===b));saring()}))}

// Kuis
if($('qt')){
 const Q=[['SPT nihil tidak perlu dilaporkan.',0,'Nihil artinya tidak ada pajak yang kurang dibayar. Kewajiban lapornya tetap ada, kecuali kamu termasuk kelompok yang dikecualikan.'],
 ['Belum pernah disurati kantor pajak, berarti pajakku aman.',0,'Belum disurati bukan berarti sudah beres. Umumnya kekurangan pajak masih bisa ditagih sampai lima tahun ke belakang, lengkap dengan sanksinya.'],
 ['NIK dipakai sebagai NPWP untuk orang pribadi penduduk Indonesia.',1,'NIK yang sudah dipadankan berfungsi sebagai NPWP 16 digit.'],
 ['Naik lapisan tarif membuat seluruh penghasilan kena tarif lebih tinggi.',0,'Tarif PPh orang pribadi berlapis. Tarif lebih tinggi hanya mengenai bagian penghasilan yang melewati batas lapisannya.'],
 ['Kreator konten dan freelancer bisa pakai PPh final 0,5%.',0,'Penghasilan dari pekerjaan bebas tidak termasuk PPh final 0,5% menurut PP 20/2026. Pajaknya dihitung dengan tarif umum, bisa lewat pembukuan atau norma.'],
 ['Telat lapor SPT Tahunan pribadi kena denda Rp100.000.',1,'Itu denda administrasi untuk orang pribadi. Untuk badan, dendanya Rp1.000.000.'],
 ['PPN yang dipungut dari pelanggan adalah pendapatan usaha.',0,'PPN itu titipan untuk negara. Di pembukuan, PPN Keluaran dicatat sebagai utang, bukan penjualan.'],
 ['Catatan uang pribadi dan usaha sebaiknya dipisah.',1,'Kalau tercampur, laba usaha sulit dihitung dan angka di SPT sulit ditelusuri.']];
 let q=0,ok=0;
 const show=()=>{$('qn').textContent=`${q+1} dari ${Q.length}`;$('qt').textContent=Q[q][0];$('jawab').hidden=$('next').hidden=true;$('mitos').hidden=$('fakta').hidden=false};
 const jawab=v=>{const r=v===Q[q][1];ok+=r;$('jawab').innerHTML=`<strong>${r?'Betul':'Belum tepat'}, ini ${Q[q][1]?'fakta':'mitos'}.</strong>${Q[q][2]}`;$('jawab').hidden=$('next').hidden=false;$('mitos').hidden=$('fakta').hidden=true;$('next').textContent=q<Q.length-1?'Lanjut':'Lihat skor';$('next').focus({preventScroll:true})};
 $('mitos').addEventListener('click',()=>jawab(0));$('fakta').addEventListener('click',()=>jawab(1));
 $('next').addEventListener('click',()=>{q++;if(q<Q.length)return show();if(q>Q.length){q=ok=0;return show()}
  $('qn').textContent='Selesai';$('qt').textContent=`Skormu ${ok} dari ${Q.length}.`;$('jawab').textContent=ok===Q.length?'Semua benar. Mantap!':'Yang belum tepat bisa dicoba lagi.';$('next').textContent='Ulangi kuis'})}
}
