{
const $=i=>document.getElementById(i),now=new Date(),T=[now.getFullYear(),now.getMonth(),now.getDate()];
const B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const rp=x=>'Rp'+Math.round(x).toLocaleString('id-ID');

// Tenggat menurut PMK 81/2024 dan batas umum SPT Tahunan
const tenggat=(y,m)=>{const lalu=B[(m+11)%12],akhir=new Date(y,m+1,0).getDate(),
 d=[[15,'Setor PPh masa '+lalu],[20,'Lapor SPT Masa PPh '+lalu],[akhir,'Setor dan lapor PPN '+lalu]];
 if(m===2)d.push([31,'Lapor SPT Tahunan orang pribadi']);
 if(m===3)d.push([30,'Lapor SPT Tahunan badan']);
 return d};
// Libur nasional dan cuti bersama menurut SKB 3 Menteri. Tambahkan tahun baru di sini.
const LIBUR={
 2026:{'1-1':'Tahun Baru Masehi','1-16':'Isra Mikraj','2-17':'Tahun Baru Imlek','3-19':'Nyepi','3-21':'Idulfitri','3-22':'Idulfitri','4-3':'Wafat Yesus Kristus','4-5':'Paskah','5-1':'Hari Buruh','5-14':'Kenaikan Yesus Kristus','5-27':'Iduladha','5-31':'Waisak','6-1':'Hari Lahir Pancasila','6-16':'Tahun Baru Islam','8-17':'Hari Kemerdekaan','8-25':'Maulid Nabi','12-25':'Natal'},
 2027:{'1-1':'Tahun Baru Masehi','1-5':'Isra Mikraj','2-6':'Tahun Baru Imlek','3-8':'Nyepi','3-10':'Idulfitri','3-11':'Idulfitri','3-26':'Wafat Yesus Kristus','3-28':'Paskah','5-1':'Hari Buruh','5-6':'Kenaikan Yesus Kristus','5-17':'Iduladha','5-20':'Waisak','6-1':'Hari Lahir Pancasila','6-6':'Tahun Baru Islam','8-15':'Maulid Nabi','8-17':'Hari Kemerdekaan','12-25':'Natal','12-26':'Isra Mikraj'}};
const CUTI={2026:{'2-16':'Imlek','3-18':'Nyepi','3-20':'Idulfitri','3-23':'Idulfitri','3-24':'Idulfitri','5-15':'Kenaikan Yesus Kristus','5-28':'Iduladha','12-24':'Natal'},
 2027:{'2-5':'Imlek','3-9':'Idulfitri','3-12':'Idulfitri','3-15':'Idulfitri','3-25':'Wafat Yesus Kristus','5-18':'Iduladha','5-19':'Waisak','12-24':'Natal'}};
const kalender=(el,y,m)=>{const akhir=new Date(y,m+1,0).getDate(),geser=(new Date(y,m,1).getDay()+6)%7,due=tenggat(y,m).map(x=>x[0]);
 let h=['Sen','Sel','Rab','Kam','Jum','Sab','Min'].map(d=>`<span class="w">${d}</span>`).join('')+'<span></span>'.repeat(geser);
 for(let d=1;d<=akhir;d++){const k=`${m+1}-${d}`,c=[];if(due.includes(d))c.push('d');if(y===T[0]&&m===T[1]&&d===T[2])c.push('t');if(LIBUR[y]?.[k]||(geser+d)%7===0)c.push('r');else if(CUTI[y]?.[k])c.push('cb');h+=`<span class="${c.join(' ')}">${d}</span>`};
 el.innerHTML=h};
const sisa=(y,m,d)=>Math.round((new Date(y,m,d)-new Date(...T))/864e5);

// Cuplikan di Home
if($('hcal')){kalender($('hcal'),T[0],T[1]);$('hbl').textContent=B[T[1]]+' '+T[0];
 const [d,t]=tenggat(T[0],T[1]).find(x=>x[0]>=T[2]),s=sisa(T[0],T[1],d);
 $('hs').textContent=s?s+' hari':'Hari ini';$('ht').textContent=t}

// Kalender TaxTalk
if($('kcal')){let y=T[0],m=T[1];
 const gambar=()=>{kalender($('kcal'),y,m);$('kbl').textContent=B[m]+' '+y;let ada=0;
  $('kdue').innerHTML=tenggat(y,m).map(([d,t])=>{const s=sisa(y,m,d),nx=s>=0&&!ada&&y===T[0]&&m===T[1];if(nx)ada=1;return`<li class="${nx?'nx':''}"><b>${d}</b><span><strong>${t}</strong><span>${s<0?'Sudah lewat':s?s+' hari lagi':'Hari ini'}</span></span></li>`}).join('');
  const L=[...Object.entries(LIBUR[y]||{}).map(x=>[...x,'']),...Object.entries(CUTI[y]||{}).map(x=>[...x,'Cuti bersama '])].map(([k,n,c])=>[...k.split('-').map(Number),c+n]).filter(x=>x[0]===m+1).sort((a,b)=>a[1]-b[1]);
  $('klib').innerHTML='<h3>Tanggal merah</h3><p>'+(LIBUR[y]?L.length?L.map(x=>`<span><b>${x[1]}</b> ${x[2]}</span>`).join(''):'Tidak ada selain hari Minggu.':'Daftar libur tahun ini belum tersedia.')+'</p>'};
 const pindah=n=>{const d=new Date(y,m+n,1);y=d.getFullYear();m=d.getMonth();gambar()};
 $('kprev').addEventListener('click',()=>pindah(-1));$('knext').addEventListener('click',()=>pindah(1));gambar()}

// Kalkulator, tahun pajak 2026
if($('calc')){
 const PTKP={'TK/0':54e6,'TK/1':58.5e6,'TK/2':63e6,'TK/3':67.5e6,'K/0':58.5e6,'K/1':63e6,'K/2':67.5e6,'K/3':72e6};
 const LAPIS=[[60e6,.05],[250e6,.15],[500e6,.25],[5e9,.3],[Infinity,.35]];
 const progresif=pkp=>{let bawah=0,p=0;for(const [atas,t] of LAPIS){if(pkp>bawah)p+=(Math.min(pkp,atas)-bawah)*t;bawah=atas}return p};
 const val=i=>Number($(i).value.replace(/\D/g,'').slice(0,13));
 const HIT={
  gaji(){const bruto=val('gaji')*12+val('bonus'),bj=Math.min(bruto*.05,6e6),ptkp=PTKP[$('status').value],pkp=Math.max(0,Math.floor((bruto-bj-ptkp)/1e3)*1e3),p=progresif(pkp);
   return['Perkiraan PPh 21 setahun',p,[['Penghasilan bruto setahun',bruto],['Biaya jabatan (5%, maksimal Rp6 juta)',-bj],['PTKP '+$('status').value,-ptkp],['Penghasilan Kena Pajak',pkp],['Rata-rata per bulan',p/12]],'Untuk pegawai tetap yang bekerja 12 bulan penuh. Iuran pensiun dan JHT belum dikurangkan. Potongan bulanan di slip gaji memakai tarif efektif (TER), jadi angkanya bisa berbeda.']},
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

// Kuis
if($('qt')){
 const Q=[['SPT nihil tidak perlu dilaporkan.',0,'Nihil artinya tidak ada pajak yang kurang dibayar. Kewajiban lapornya tetap ada, kecuali kamu termasuk kelompok yang dikecualikan.'],
 ['NIK dipakai sebagai NPWP untuk orang pribadi penduduk Indonesia.',1,'NIK yang sudah dipadankan berfungsi sebagai NPWP 16 digit.'],
 ['Naik lapisan tarif membuat seluruh penghasilan kena tarif lebih tinggi.',0,'Tarif PPh orang pribadi berlapis. Tarif lebih tinggi hanya mengenai bagian penghasilan yang melewati batas lapisannya.'],
 ['PPN yang dipungut dari pelanggan adalah pendapatan usaha.',0,'PPN itu titipan untuk negara. Di pembukuan, PPN Keluaran dicatat sebagai utang, bukan penjualan.'],
 ['Catatan uang pribadi dan usaha sebaiknya dipisah.',1,'Kalau tercampur, laba usaha sulit dihitung dan angka di SPT sulit ditelusuri.']];
 let q=0,ok=0;
 const show=()=>{$('qn').textContent=`${q+1} dari ${Q.length}`;$('qt').textContent=Q[q][0];$('jawab').hidden=$('next').hidden=true;$('mitos').hidden=$('fakta').hidden=false};
 const jawab=v=>{const r=v===Q[q][1];ok+=r;$('jawab').innerHTML=`<strong>${r?'Betul':'Belum tepat'}, ini ${Q[q][1]?'fakta':'mitos'}.</strong>${Q[q][2]}`;$('jawab').hidden=$('next').hidden=false;$('mitos').hidden=$('fakta').hidden=true;$('next').textContent=q<Q.length-1?'Lanjut':'Lihat skor';$('next').focus({preventScroll:true})};
 $('mitos').addEventListener('click',()=>jawab(0));$('fakta').addEventListener('click',()=>jawab(1));
 $('next').addEventListener('click',()=>{q++;if(q<Q.length)return show();if(q>Q.length){q=ok=0;return show()}
  $('qn').textContent='Selesai';$('qt').textContent=`Skormu ${ok} dari ${Q.length}.`;$('jawab').textContent=ok===Q.length?'Semua benar. Mantap!':'Yang belum tepat bisa dicoba lagi.';$('next').textContent='Ulangi kuis'})}
}
