var m = document.getElementById('mainArea');
var h = '';
h += '<div class="top-bar no-print"><div><h2 id="lblSekolah" style="font-size:1.1rem;">SDN 4 PULUBALA</h2><p id="lblSub" style="font-size:.78rem;color:var(--mt);">Menghubungkan ke Firebase Cloud...</p></div>';
h += '<div style="display:flex;gap:8px;"><button type="button" class="btn btn-teal" onclick="eksporCSV()">Unduh Excel</button><button type="button" class="btn btn-dark" onclick="window.print()">Cetak / PDF</button></div></div>';

h += '<section id="p1" class="page active"><div class="box"><form onsubmit="simpanSekolah(event)">';
h += '<div class="sec">Identitas Satuan Pendidikan &amp; Pagu Dana BOSP</div>';
h += '<div class="grid2"><div class="fg"><label>Nama Sekolah</label><input type="text" id="sNama" value="SDN 4 Pulubala" required></div><div class="fg"><label>Alamat / Kec / Kab</label><input type="text" id="sAlamat"></div></div>';
h += '<div class="grid3"><div class="fg"><label>NPSN</label><input type="text" id="sNpsn"></div><div class="fg"><label>Status</label><select id="sStatus"><option value="negeri">Negeri (Honor 20%)</option><option value="swasta">Swasta (Honor 40%)</option></select></div><div class="fg"><label>Tahun Anggaran</label><input type="number" id="sTahun" value="2026"></div><div class="fg"><label>Total Pagu (Rp)</label><input type="number" id="sPagu" placeholder="0"></div></div>';
h += '<div class="sec">1. Kepala Sekolah &amp; Bendahara BOSP</div>';
h += '<div class="grid2"><div class="fg"><label>Nama Kepala Sekolah</label><input type="text" id="sKepsek"></div><div class="fg"><label>NIP Kepsek</label><input type="text" id="sNipKepsek"></div><div class="fg"><label>Nama Bendahara</label><input type="text" id="sBendahara"></div><div class="fg"><label>NIP Bendahara</label><input type="text" id="sNipBendahara"></div></div>';
h += '<div class="sec">2. Pemeriksa Barang &amp; Penerima Barang</div>';
h += '<div class="grid2"><div class="fg"><label>Nama Pemeriksa Barang</label><input type="text" id="sPemeriksa"></div><div class="fg"><label>NIP Pemeriksa</label><input type="text" id="sNipPemeriksa"></div><div class="fg"><label>Nama Penerima Barang</label><input type="text" id="sPenerima"></div><div class="fg"><label>NIP Penerima</label><input type="text" id="sNipPenerima"></div></div>';
h += '<div class="sec">3. Komite Sekolah &amp; Verifikator RKAS</div><div class="grid3"><div class="fg"><label>Nama Ketua Komite Sekolah</label><input type="text" id="sKomite"></div><div class="fg"><label>Nama Verifikator RKAS</label><input type="text" id="sVerifikator" placeholder="Contoh: SRI KILAN PAKAYA, S.Pd.M.Pd"></div><div class="fg"><label>NIP Verifikator</label><input type="text" id="sNipVerifikator" placeholder="Contoh: 198104272009012003"></div></div>';
h += '<button type="submit" class="btn btn-blue">Simpan Data Sekolah ke Firebase</button></form></div></section>';

h += '<section id="p2" class="page"><div id="bannerTahapRkas" class="box no-print" style="background:#eff6ff;border-left:4px solid #1d4ed8;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;"><div><strong id="lblTahapAktif">TAHAP AKTIF: RKAS AWAL (MURNI)</strong><br><small id="ketTahapAktif" style="color:#475569;">Seluruh inputan &amp; editan di bawah ini tersimpan khusus untuk RKAS Awal.</small></div><div id="wadahSalinTahap"></div></div><div class="box"><form onsubmit="simpanRkas(event)">';
h += '<input type="hidden" id="rEditId" value="">';
h += '<div class="sec">1. Kode Rekening &amp; Kelompok Belanja (Format ARKAS)</div>';
h += '<div class="grid-4"><div class="fg"><label>Kelompok Belanja Utama</label><select id="rKelompok"><option value="5.2.1|BELANJA PEGAWAI|5.2.1.1|Belanja Pegawai Dana BOS">I. 5.2.1 - BELANJA PEGAWAI</option><option value="5.2.2|BELANJA BARANG DAN JASA|5.2.2.1|Belanja Barang dan Jasa">II. 5.2.2 - BELANJA BARANG & JASA</option><option value="5.2.3|BELANJA MODAL|5.2.3.1|Belanja Modal Peralatan, Mesin & Buku">III. 5.2.3 - BELANJA MODAL</option></select></div>';
h += '<div class="fg"><label>Kode Rekening 13 Angka (RKAS 2)</label><input type="text" id="rKode" placeholder="Contoh: 5.1.02.01.01.0012" required></div>';
h += '<div class="fg"><label>Program Kegiatan (8 SNP)</label><select id="rStandar">'
  + '<option value="Pengembangan Standar Kompetensi Lulusan">01.01.01 - Pengembangan Standar Kompetensi Lulusan</option>'
  + '<option value="Pengembangan Standar Isi">02.02.01 - Pengembangan Standar Isi</option>'
  + '<option value="Pengembangan Standar Proses">03.03.01 - Pengembangan Standar Proses</option>'
  + '<option value="Pengembangan Pendidik dan Tenaga Kependidikan">04.06.01 - Pengembangan Pendidik dan Tenaga Kependidikan</option>'
  + '<option value="Pengembangan Sarana dan Prasarana">05.08.01 - Pengembangan Sarana dan Prasarana</option>'
  + '<option value="Pengembangan Standar Pengelolaan">06.05.01 - Pengembangan Standar Pengelolaan</option>'
  + '<option value="Pengembangan Standar Pembiayaan">07.12.01 - Pengembangan Standar Pembiayaan</option>'
  + '<option value="Pengembangan Standar Penilaian Pendidikan">08.04.01 - Pengembangan Standar Penilaian Pendidikan</option>'
 + '</select></div></div>';
  h += '<div class="fg" style="margin-top:8px;"><label>Nama Kegiatan ARKAS (Judul Induk Kegiatan di atas ATK / Cetak)</label><input type="text" id="rKegiatan" placeholder="Contoh: Workshop/IHT Penyusunan KOSP & Modul Ajar"></div>';
h += '<div class="sec">2. Uraian Kegiatan, Nama Barang &amp; Rincian Perhitungan</div>';
h += '<div class="grid2"><div class="fg"><label>Uraian Kegiatan</label><input type="text" id="rUraian" placeholder="Contoh: Belanja Alat Tulis Kantor (ATK)" required></div>';
h += '<div class="fg"><label>Nama Barang / Rincian Belanja</label><input type="text" id="rBarang" placeholder="Contoh: Kertas HVS A4 80gr" required></div></div>';
h += '<div class="grid3"><div class="fg"><label>Volume</label><input type="number" id="rVol" value="1" min="1" oninput="hitungRkas()" required></div>';
h += '<div class="fg"><label>Satuan</label><input type="text" id="rSatuan" placeholder="Rim / Paket / Unit" required></div>';
h += '<div class="fg"><label>Harga Satuan (Rp)</label><input type="number" id="rHarga" placeholder="0" oninput="hitungRkas()" required></div>';
h += '<div class="fg"><label>Total Jumlah (Rp)</label><input type="text" id="rPrev" value="Rp 0" readonly style="background:#f1f5f9;font-weight:700;color:var(--p);"></div></div>';
h += '<div class="fg" style="margin:10px 0;"><label>Centang Bulan Pelaksanaan, Isi Volume &amp; Harga/Nominal Per Bulan (Bisa beda nominal tiap bulan, misal Listrik)</label><div id="rBulanGrid" style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;background:#f8fafc;padding:8px;border:1px solid #cbd5e1;border-radius:6px;">' + ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'].map(function(nm, idx){ return '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;background:#fff;border:1px solid #cbd5e1;padding:4px 6px;border-radius:4px;font-size:.78rem;"><label style="display:flex;align-items:center;gap:4px;margin:0;cursor:pointer;min-width:48px;"><input type="checkbox" id="rChk' + idx + '" onchange="toggleBlnRkas(' + idx + ')"> <b>' + nm.substring(0,3) + '</b></label><input type="number" id="rVolBln' + idx + '" min="0" value="0" disabled oninput="hitungRkas()" title="Volume bulan ' + nm + '" style="width:44px;padding:2px 3px;text-align:center;font-size:.76rem;"><input type="number" id="rHrgBln' + idx + '" min="0" value="0" disabled oninput="hitungRkas(true)" title="Harga satuan / Nominal bulan ' + nm + '" placeholder="Rp" style="width:88px;padding:2px 4px;text-align:right;font-size:.76rem;"></div>'; }).join('') + '</div></div>';
h += '<div style="display:flex;gap:8px;"><button type="submit" id="btnSimpanRkas" class="btn btn-blue">+ Simpan ke ARKAS Cloud</button><button type="button" id="btnBatalEdit" class="btn btn-dark" style="display:none;" onclick="batalEditRkas()">Batal Edit</button></div></form></div>';
h += '<div class="box" style="overflow-x:auto;"><div class="sec">Daftar Rincian Isian RKAS (Januari - Desember)</div><div id="tabelIsianRkas"></div></div></section>';
h += '<section id="p3" class="page"><div class="cards no-print"><div class="card"><small>TOTAL PAGU</small><h3 id="rkPagu">Rp 0</h3></div><div class="card" style="border-left-color:var(--s)"><small>TOTAL ANGGARAN RKAS</small><h3 id="rkTotal">Rp 0</h3></div><div class="card" style="border-left-color:#f59e0b"><small>SISA PAGU</small><h3 id="rkSisa">Rp 0</h3></div></div><div class="tabs no-print"><button type="button" class="t-btn active" onclick="gantiRkas(\'rkas1\',this)">RKAS 1 (Per Kegiatan)</button><button type="button" class="t-btn" onclick="gantiRkas(\'rkas2\',this)">RKAS 2 (Rekap Jenis Belanja)</button><button type="button" class="t-btn" onclick="gantiRkas(\'standar\',this)">Rekap Per Standar (8 SNP)</button></div><div class="box" id="cetakRkas"></div></section>';
h += '<section id="p4" class="page"><div class="cards no-print"><div class="card"><small>TOTAL SALDO KAS</small><h3 id="bkTotal">Rp 0</h3></div><div class="card" style="border-left-color:#0284c7;"><small>SALDO BANK</small><h3 id="bkBank">Rp 0</h3></div><div class="card" style="border-left-color:#059669;"><small>SALDO TUNAI</small><h3 id="bkTunai">Rp 0</h3></div><div class="card" style="border-left-color:#d97706;"><small>SALDO PAJAK</small><h3 id="bkPajak">Rp 0</h3></div></div>';
h += '<div class="box no-print"><form onsubmit="simpanBuku(event)"><div class="sec">Input Transaksi Pembukuan</div>';
h += '<div class="grid3"><div class="fg"><label>Tanggal</label><input type="date" id="bTgl" required></div><div class="fg"><label>No. Bukti</label><input type="text" id="bBukti" placeholder="BBU-01 / BPU-01" required></div><div class="fg"><label>Jenis Transaksi</label><select id="bJenis" onchange="aturBuku()"><option value="keluar">Belanja / Pengeluaran</option><option value="masuk">Penerimaan Dana</option><option value="tarik">Tarik Tunai (Bank ke Tunai)</option><option value="pajak_pungut">Pungut Pajak (Terima)</option><option value="pajak_setor">Setor Pajak ke Kas Negara</option></select></div></div>';
h += '<div class="grid3"><div class="fg" id="gMetode"><label>Jalur Kas</label><select id="bMetode"><option value="bank">Rekening Bank</option><option value="tunai">Kas Tunai</option></select></div>';
h += '<div class="fg" id="gRkas"><label>Item RKAS (Realisasi &amp; ROB)</label><select id="bRkas" onchange="pilihRkas()"><option value="">-- Pilih Item RKAS --</option></select></div>';
h += '<div class="fg" id="gPajak" style="display:none;"><label>Pajak &amp; NTPN</label><div style="display:flex;gap:5px;"><select id="bJp"><option value="PPN">PPN</option><option value="PPh21">PPh 21</option><option value="PPh23">PPh 23</option><option value="MBLB">MBLB (Galian C)</option><option value="SSPD">SSPD</option></select><input type="text" id="bNtpn" placeholder="NTPN"></div></div></div>';
h += '<div class="grid2"><div class="fg"><label>Uraian</label><input type="text" id="bUraian" required></div><div class="fg"><label>Nominal (Rp)</label><input type="number" id="bNominal" min="1" required></div></div><button type="submit" class="btn btn-blue">Simpan Transaksi ke Firebase</button></form></div>';
h += '<div class="tabs no-print"><button type="button" class="t-btn active" onclick="gantiBuku(\'bku\',this)">Kas Umum</button><button type="button" class="t-btn" onclick="gantiBuku(\'pajak\',this)">Buku Pajak</button><button type="button" class="t-btn" onclick="gantiBuku(\'bank\',this)">Buku Bank</button><button type="button" class="t-btn" onclick="gantiBuku(\'realisasi\',this)">Realisasi</button><button type="button" class="t-btn" onclick="gantiBuku(\'rob\',this)">ROB</button></div><div class="box" id="cetakBuku"></div></section>';

h += '<section id="p5" class="page"><div class="tabs no-print"><button type="button" class="t-btn active" onclick="gantiSpjTab(\'spj1\',this)">A. Barang &amp; Foto</button><button type="button" class="t-btn" onclick="gantiSpjTab(\'spj2\',this)">B. Upah &amp; Daftar Hadir</button><button type="button" class="t-btn" onclick="gantiSpjTab(\'spj3\',this)">C. Perjalanan Dinas</button></div>';
h += '<div id="spj1" class="box no-print"><div class="grid3" style="display:none;"><div class="fg"><label>No. Bukti</label><input type="text" id="sNo" value="BPU-01"></div><div class="fg"><label>Tanggal</label><input type="date" id="sTgl"></div><div class="fg"><label>Nama Toko</label><input type="text" id="sToko"></div><div class="fg"><label>Pemilik/Kurir</label><input type="text" id="sPemilik"></div><div class="fg"><label>Keperluan</label><input type="text" id="sPerlu"></div></div><div class="fg"><label>Foto (Maks 3)</label><input type="file" id="sFoto" accept="image/*" multiple onchange="muatFoto(event)"></div>';
h += '<div class="fg" style="display:none;"><label>Rincian Barang (Nama | Vol | Satuan | Harga)</label><textarea id="sBarang" placeholder="Kertas HVS | 5 | Rim | 55000"></textarea></div>';
h += '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-blue" onclick="buatSpj(\'kwitansi\')">Kwitansi</button><button type="button" class="btn btn-teal" onclick="buatSpj(\'nota\')">Nota Pesanan</button><button type="button" class="btn btn-dark" onclick="buatSpj(\'bap\')">BA Pemeriksa</button><button type="button" class="btn btn-dark" onclick="buatSpj(\'bast\')">BA Penerima</button><button type="button" class="btn btn-amber" onclick="buatSpj(\'foto\')">Foto</button></div></div>';
h += '<div id="spj2" class="box no-print" style="display:none;"><div class="grid3" style="display:none;"><div class="fg"><label>Pekerjaan Pemeliharaan</label><input type="text" id="uKerja"></div><div class="fg"><label>Periode Kerja</label><input type="text" id="uPeriode"></div><div class="fg"><label>Jumlah Hari</label><input type="number" id="uHari" value="6"></div></div>';
h += '<div class="fg" style="display:none;"><label>Daftar Pekerja (Nama | Jabatan | Upah/Hari | Hadir)</label><textarea id="uData" placeholder="Budi | Tukang | 150000 | 6"></textarea></div>';
h += '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-blue" onclick="buatSpj(\'upah\')">Pembayaran Upah</button><button type="button" class="btn btn-teal" onclick="buatSpj(\'hadir\')">Daftar Hadir</button></div></div>';
h += '<div id="spj3" class="box no-print" style="display:none;"><div class="grid3" style="display:none;"><div class="fg"><label>Maksud Perjadin</label><input type="text" id="pMaksud"></div><div class="fg"><label>Tujuan</label><input type="text" id="pTujuan"></div><div class="fg"><label>Tanggal</label><input type="text" id="pTgl"></div></div>';
h += '<div class="fg" style="display:none;"><label>Pelaksana (Nama | NIP/Jabatan | Transport | Uang Harian | Inap)</label><textarea id="pData" placeholder="Ani | Bendahara | 150000 | 200000 | 0"></textarea></div>';
h += '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-green" onclick="buatSpj(\'bayar_sppd\')">Daftar Pembayaran</button></div></div>';
h += '<div class="box" id="cetakSpj"><p class="ctr" style="color:var(--mt);">Isi form di atas lalu klik jenis dokumen SPJ untuk dicetak.</p></div></section>';
m.innerHTML = h;
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDyL-B8p4qvyNnCO-YxHY4tmoldO9419IU",
  authDomain: "bosp-sdn-4-pulubala.firebaseapp.com",
  projectId: "bosp-sdn-4-pulubala",
  storageBucket: "bosp-sdn-4-pulubala.firebasestorage.app",
  messagingSenderId: "741223287013",
  appId: "1:741223287013:web:39b2c761d0373a3074ec0c",
  measurementId: "G-1MMM9LMDLT"
};
firebase.initializeApp(firebaseConfig);

firebase.auth().onAuthStateChanged(function(user) {
  var oldBadge = document.getElementById('fbAuthBadge');
  if (oldBadge) oldBadge.remove();
  var badge = document.createElement('div');
  badge.id = 'fbAuthBadge';
  badge.className = 'no-print';
  badge.style.cssText = 'position:fixed;bottom:10px;right:10px;z-index:9999;background:#0f172a;color:#fff;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:700;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer;display:flex;align-items:center;gap:6px;';
  if (user) {
    badge.style.background = '#14532d';
    badge.innerHTML = '&#128275; Cloud Terkunci Aman (' + user.email + ') &bull; <span style="text-decoration:underline;">Keluar</span>';
    badge.onclick = function() {
      if (confirm('Keluar dari kunci Cloud SDN 4 Pulubala?')) {
        firebase.auth().signOut().then(function() { location.reload(); });
      }
    };
  } else {
    badge.style.background = '#991b1b';
    badge.innerHTML = '&#128274; Login Kunci Cloud';
    badge.onclick = function() {
      var em = prompt('Masukkan Email Admin Cloud:', 'sriwiwinshusain@gmail.com');
      if (!em) return;
      var pw = prompt('Masukkan Password Kunci Cloud:');
      if (!pw) return;
      firebase.auth().signInWithEmailAndPassword(em.trim(), pw)
        .then(function() { alert('Berhasil masuk! Sinkronisasi Cloud aktif.'); location.reload(); })
        .catch(function(err) { alert('Gagal login: ' + err.message); });
    };
  }
  document.body.appendChild(badge);
});

var db = firebase.firestore(), sek = {}, rkas = new Array(), rkasAll = { awal: new Array(), geser1: new Array(), geser2: new Array(), perubahan: new Array() }, tahapRkas = 'awal', buku = new Array(), tabBuku = 'bku', tabRkas = 'rkas1', fotos = new Array();
document.getElementById('bTgl').valueAsDate = new Date();
document.getElementById('sTgl').valueAsDate = new Date();

function rp(n) { return 'Rp ' + (Number(n) || 0).toLocaleString('id-ID'); }
function notif(m) { var t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); setTimeout(function() { t.classList.remove('show'); }, 2500); }
function terbilang(a) {
  a = Math.abs(Math.floor(a));
  var x = new Array('', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas');
  if (a < 12) return ' ' + x.at(a);
  if (a < 20) return terbilang(a - 10) + ' Belas';
  if (a < 100) return terbilang(Math.floor(a / 10)) + ' Puluh' + terbilang(a % 10);
  if (a < 200) return ' Seratus' + terbilang(a - 100);
  if (a < 1000) return terbilang(Math.floor(a / 100)) + ' Ratus' + terbilang(a % 100);
  if (a < 2000) return ' Seribu' + terbilang(a - 1000);
  if (a < 1000000) return terbilang(Math.floor(a / 1000)) + ' Ribu' + terbilang(a % 1000);
  if (a < 1000000000) return terbilang(Math.floor(a / 1000000)) + ' Juta' + terbilang(a % 1000000);
  return terbilang(Math.floor(a / 1000000000)) + ' Miliar' + terbilang(a % 1000000000);
}

function bukaPage(id, btn) {
  document.querySelectorAll('.page').forEach(function(p) { p.classList.remove('active'); });
  document.querySelectorAll('.m-btn').forEach(function(b) { b.classList.remove('active'); });
  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
  if (id === 'p3') renderRkas();
  if (id === 'p4') { isiDropRkas(); renderBuku(); }
}

db.collection('bosp_profil').doc('sdn4_pulubala').onSnapshot(function(d) {
  if (d.exists) { sek = d.data(); muatSekolah(); renderRkas(); renderBuku(); }
  else { document.getElementById('lblSub').textContent = 'Terhubung Firebase Cloud. Silakan isi Data Sekolah.'; }
});
function getKolRkas() {
  if (tahapRkas === 'geser1') return 'bosp_rkas_geser1';
  if (tahapRkas === 'geser2') return 'bosp_rkas_geser2';
  if (tahapRkas === 'perubahan') return 'bosp_rkas_perubahan';
  return 'bosp_rkas';
}

function getInfoTahap() {
  if (tahapRkas === 'geser1') return { nama: 'RKAS PERGESERAN TAHAP 1', judulDoc: 'RENCANA KEGIATAN DAN ANGGARAN SEKOLAH PERGESERAN TAHAP 1', sumber: 'awal', namaSumber: 'RKAS Awal' };
  if (tahapRkas === 'geser2') return { nama: 'RKAS PERGESERAN TAHAP 2', judulDoc: 'RENCANA KEGIATAN DAN ANGGARAN SEKOLAH PERGESERAN TAHAP 2', sumber: 'geser1', namaSumber: 'RKAS Pergeseran Tahap 1' };
  if (tahapRkas === 'perubahan') return { nama: 'RKAS PERUBAHAN', judulDoc: 'RENCANA KEGIATAN DAN ANGGARAN SEKOLAH PERUBAHAN', sumber: 'geser2', namaSumber: 'RKAS Pergeseran Tahap 2' };
  return { nama: 'RKAS AWAL', judulDoc: 'RENCANA KEGIATAN DAN ANGGARAN SEKOLAH (RKAS)', sumber: '', namaSumber: '' };
}

function perbaruiTampilanTahap() {
  try {
    rkas = rkasAll[tahapRkas] || new Array();
    var info = getInfoTahap();
    var lbl = document.getElementById('lblTahapAktif');
    var ket = document.getElementById('ketTahapAktif');
    var wadahSalin = document.getElementById('wadahSalinTahap');
    if (lbl) lbl.textContent = 'TAHAP AKTIF: ' + info.nama;
    if (ket) ket.textContent = 'Seluruh inputan & perubahan di bawah ini tersimpan khusus pada dokumen ' + info.nama + '.';
    if (wadahSalin) {
      if (info.sumber) {
        wadahSalin.innerHTML = '<button type="button" class="btn btn-teal" onclick="salinDariTahapSebelumnya()">&#128203; Salin Data dari ' + info.namaSumber + '</button>';
      } else {
        wadahSalin.innerHTML = '';
      }
    }
    if (typeof isiDropRkas === 'function') isiDropRkas();
    if (typeof renderIsianRkas === 'function') renderIsianRkas();
    if (typeof renderRkas === 'function') renderRkas();
    if (typeof renderBuku === 'function') renderBuku();
  } catch (err) {
    console.error('Error perbaruiTampilanTahap:', err);
  }
}

function pilihTahapRkas(t, btn) {
  tahapRkas = t;
  bukaPage('p3', btn);
  perbaruiTampilanTahap();
}

function salinDariTahapSebelumnya() {
  var info = getInfoTahap();
  if (!info.sumber) return;
  var dataSumber = rkasAll[info.sumber] || new Array();
  if (!dataSumber.length && info.sumber !== 'awal') dataSumber = rkasAll['awal'] || new Array();
  if (!dataSumber.length) {
    alert('Data pada ' + info.namaSumber + ' masih kosong. Silakan isi terlebih dahulu.');
    return;
  }
  var konf = confirm('Salin ' + dataSumber.length + ' rincian item dari ' + info.namaSumber + ' ke ' + info.nama + '?\n\n(Data yang sudah ada di ' + info.nama + ' akan diganti dengan salinan terbaru agar mengacu pada kegiatan sebelumnya).');
  if (!konf) return;

  var kolTarget = getKolRkas();
  db.collection(kolTarget).get().then(function(snap) {
    var batch = db.batch();
    snap.forEach(function(doc) { batch.delete(doc.ref); });
    dataSumber.forEach(function(item) {
      var salinan = Object.assign({}, item);
      delete salinan.docId;
      batch.set(db.collection(kolTarget).doc(), salinan);
    });
    return batch.commit();
  }).then(function() {
    notif('Berhasil menyalin ' + dataSumber.length + ' item ke ' + info.nama + '!');
  }).catch(function(err) {
    alert('Gagal menyalin data: ' + err.message);
  });
}

function pasangListenerRkas(kunciTahap, namaKoleksi) {
  db.collection(namaKoleksi).onSnapshot(function(s) {
    var arr = new Array();
    s.forEach(function(d) { var x = d.data(); x.docId = d.id; arr.push(x); });
    arr.sort(function(a, b) { return (a.id || 0) - (b.id || 0); });
    rkasAll[kunciTahap] = arr;
    if (tahapRkas === kunciTahap) perbaruiTampilanTahap();
  });
}
pasangListenerRkas('awal', 'bosp_rkas');
pasangListenerRkas('geser1', 'bosp_rkas_geser1');
pasangListenerRkas('geser2', 'bosp_rkas_geser2');
pasangListenerRkas('perubahan', 'bosp_rkas_perubahan');

db.collection('bosp_buku').onSnapshot(function(s) {
  buku = new Array();
  s.forEach(function(d) { var x = d.data(); x.docId = d.id; buku.push(x); });
  renderBuku();
});

function simpanSekolah(e) {
  if (e) e.preventDefault();
  var g = function(id) { var el = document.getElementById(id); return el ? el.value : ''; };
  sek = Object.assign({}, sek, {
    nama: g('sNama'),
    alamat: g('sAlamat'),
    npsn: g('sNpsn'),
    status: g('sStatus'),
    tahun: g('sTahun'),
    pagu: Number(g('sPagu')) || 0,
    kepsek: g('sKepsek'),
    nipKepsek: g('sNipKepsek'),
    bendahara: g('sBendahara'),
    nipBend: g('sNipBend'),
    pemeriksa: g('sPemeriksa'),
    nipPemeriksa: g('sNipPemeriksa'),
    penerima: g('sPenerima'),
    nipPenerima: g('sNipPenerima'),
    komite: g('sKomite'),
    verifikator: g('sVerifikator'),
    nipVerifikator: g('sNipVerifikator')
  });
  db.collection('bosp_profil').doc('sdn4_pulubala').set(sek).then(function() {
    notif('Data Sekolah tersimpan ke Cloud!');
  }).catch(function(err) {
    alert('Gagal menyimpan: ' + err.message);
  });
}

function muatSekolah() {
  var map = { sNama: 'nama', sAlamat: 'alamat', sNpsn: 'npsn', sStatus: 'status', sTahun: 'tahun', sPagu: 'pagu', sKepsek: 'kepsek', sNipKepsek: 'nipKepsek', sBendahara: 'bendahara', sNipBend: 'nipBend', sPemeriksa: 'pemeriksa', sNipPemeriksa: 'nipPemeriksa', sPenerima: 'penerima', sNipPenerima: 'nipPenerima', sKomite: 'komite', sVerifikator: 'verifikator', sNipVerifikator: 'nipVerifikator' };
  for (var k in map) if (sek[map[k]]) document.getElementById(k).value = sek[map[k]];
  if (sek.nama) {
    lblSekolah.textContent = sek.nama.toUpperCase();
    lblSub.textContent = 'NPSN: ' + (sek.npsn || '-') + ' | TA ' + (sek.tahun || '2026') + ' | Pagu: ' + rp(sek.pagu) + ' | Pemeriksa: ' + (sek.pemeriksa || '-') + ' | Penerima: ' + (sek.penerima || '-') + ' | Komite: ' + (sek.komite || '-');
  }
}

function toggleBlnRkas(idx) {
  var chk = document.getElementById('rChk' + idx);
  var inp = document.getElementById('rVolBln' + idx);
  var hrg = document.getElementById('rHrgBln' + idx);
  if (!chk || !inp) return;
  inp.disabled = !chk.checked;
  if (hrg) hrg.disabled = !chk.checked;
  if (chk.checked) {
    if (!Number(inp.value) || Number(inp.value) <= 0) inp.value = 1;
    if (hrg && (!Number(hrg.value) || Number(hrg.value) <= 0) && Number(rHarga.value) > 0) {
      hrg.value = Number(rHarga.value);
    }
  } else {
    inp.value = 0;
    if (hrg) hrg.value = 0;
  }
  hitungRkas();
}

function hitungRkas(dariBln) {
  var h = Number(rHarga.value) || 0;
  var totVol = 0, totNom = 0, adaCentang = false, hrgPertama = 0;
  for (var i = 0; i < 12; i++) {
    var chk = document.getElementById('rChk' + i);
    var inp = document.getElementById('rVolBln' + i);
    var hrg = document.getElementById('rHrgBln' + i);
    if (chk && chk.checked) {
      adaCentang = true;
      var vb = Number(inp.value) || 0;
      if (!dariBln && hrg && h > 0 && (!Number(hrg.value) || Number(hrg.value) <= 0)) hrg.value = h;
      var hb = hrg ? (Number(hrg.value) || 0) : h;
      if (!hrgPertama && hb > 0) hrgPertama = hb;
      totVol += vb;
      totNom += (vb * hb);
    }
  }
  if (adaCentang) {
    rVol.value = totVol;
    if (dariBln && !h && hrgPertama > 0) rHarga.value = hrgPertama;
    rPrev.value = rp(totNom);
  } else {
    rPrev.value = rp((Number(rVol.value) || 0) * h);
  }
}

function resetBlnRkas() {
  for (var i = 0; i < 12; i++) {
    var chk = document.getElementById('rChk' + i);
    var inp = document.getElementById('rVolBln' + i);
    var hrg = document.getElementById('rHrgBln' + i);
    if (chk) chk.checked = false;
    if (inp) { inp.value = 0; inp.disabled = true; }
    if (hrg) { hrg.value = 0; hrg.disabled = true; }
  }
}

function simpanRkas(event) {
  if (event) event.preventDefault();
  var h = Number(rHarga.value) || 0;
  var blnArr = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  var s1 = 0, s2 = 0, totVol = 0, idxBln = 0, adaCentang = false, hrgPertama = 0;
  for (var i = 0; i < 12; i++) {
    var chk = document.getElementById('rChk' + i);
    var inp = document.getElementById('rVolBln' + i);
    var hrg = document.getElementById('rHrgBln' + i);
    if (chk && chk.checked) {
      var vb = Number(inp.value) || 0;
      var hb = hrg && Number(hrg.value) > 0 ? Number(hrg.value) : h;
      if (vb > 0 && hb > 0) {
        if (!adaCentang) { idxBln = i; hrgPertama = hb; }
        adaCentang = true;
        totVol += vb;
        var nom = vb * hb;
        blnArr[i] = nom;
        if (i < 6) s1 += nom; else s2 += nom;
      }
    }
  }

  if (!adaCentang) {
    alert('Centang minimal 1 bulan pelaksanaan dan isi volumenya!');
    return;
  }
  var v = totVol;
  rVol.value = v;
  var tot = s1 + s2;
  var editId = rEditId.value;
  var elKodeKeg = document.getElementById('rKodeKeg');
  var valKodeKeg = elKodeKeg ? elKodeKeg.value.trim() : '';

  var idUrut = Date.now();
     if (editId) {
    var lama = rkas.find(function(x) { return x.docId === editId; });
    if (lama && lama.id) idUrut = lama.id;
    if (lama && lama.kodeKeg && !valKodeKeg) valKodeKeg = lama.kodeKeg;
  }
   if (rStandar.selectedIndex >= 0) {
    var kodePilihan = rStandar.options[rStandar.selectedIndex].text.split(' - ')[0].trim();
    if (!valKodeKeg) {
      valKodeKeg = kodePilihan;
    } else if (kodePilihan.length >= 2 && valKodeKeg.substring(0, 2) !== kodePilihan.substring(0, 2)) {
      valKodeKeg = kodePilihan.substring(0, 2) + valKodeKeg.substring(2);
    }
  }
  var payload = {
    kelompok: rKelompok.value,
    kode: rKode.value.trim(),
    kodeKeg: valKodeKeg,
    standar: rStandar.value,
    kegiatan: (document.getElementById('rKegiatan') ? document.getElementById('rKegiatan').value.trim() : ''),
   jenis: rKelompok.value.split('|')[1] || '',
    uraian: rUraian.value,
    barang: rBarang.value,
    vol: v,
    satuan: rSatuan.value,
    harga: h,
    total: tot,
    bulanIdx: idxBln,
    bulanArr: blnArr,
    t1: s1,
    t2: s2
  };

  if (editId) {
    db.collection(getKolRkas()).doc(editId).update(payload).then(function() {
      batalEditRkas();
      notif('Perubahan data RKAS berhasil disimpan!');
    }).catch(function(err) {
      alert('Gagal menyimpan perubahan: ' + err.message);
    });
  } else {
    db.collection(getKolRkas()).add(payload).then(function() {
      rBarang.value = '';
      rHarga.value = '';
      rPrev.value = 'Rp 0';
      notif('Item baru berhasil ditambahkan ke RKAS!');
    }).catch(function(err) {
      alert('Gagal menambah data: ' + err.message);
    });
  }
}

function editRkas(docId) {
  var x = rkas.find(function(item) { return item.docId === docId; });
  if (!x) return;
  rEditId.value = x.docId;
  rKelompok.value = (x.kelompok || '').startsWith('5.2.2') ? '5.2.2|BELANJA BARANG DAN JASA|5.2.2.1|Belanja Barang dan Jasa' : (x.kelompok || '5.2.1|BELANJA PEGAWAI|5.2.1.1|Belanja Pegawai Dana BOS');
  rKode.value = x.kode || '';
  if (document.getElementById('rKodeKeg')) document.getElementById('rKodeKeg').value = x.kodeKeg || '';
  rStandar.value = x.standar || '';
  rUraian.value = x.uraian || '';
  rBarang.value = x.barang || '';
  rVol.value = x.vol || 1;
  rSatuan.value = x.satuan || '';
  rHarga.value = x.harga || 0;
    if (document.getElementById('rKegiatan')) document.getElementById('rKegiatan').value = x.kegiatan || '';
  resetBlnRkas();
   var bArrEdit = x.bulanArr || new Array(0,0,0,0,0,0,0,0,0,0,0,0);
  var hEdit = Number(x.harga) || 0;
  var terisiEdit = false;
  for (var bi = 0; bi < 12; bi++) {
    if ((bArrEdit[bi] || 0) > 0) {
      var chkE = document.getElementById('rChk' + bi);
      var inpE = document.getElementById('rVolBln' + bi);
      var hrgE = document.getElementById('rHrgBln' + bi);
      if (chkE && inpE) {
        chkE.checked = true;
        inpE.disabled = false;
        var pasBagi = hEdit > 0 && (bArrEdit[bi] % hEdit === 0);
        inpE.value = pasBagi ? (bArrEdit[bi] / hEdit) : 1;
        if (hrgE) {
          hrgE.disabled = false;
          hrgE.value = pasBagi ? hEdit : bArrEdit[bi];
        }
        terisiEdit = true;
      }
    }
  }
  if (!terisiEdit) {
    var idxDef = (x.bulanIdx !== undefined) ? x.bulanIdx : (x.t2 > 0 ? 6 : 0);
    var chkD = document.getElementById('rChk' + idxDef);
    var inpD = document.getElementById('rVolBln' + idxDef);
    var hrgD = document.getElementById('rHrgBln' + idxDef);
    if (chkD && inpD) {
      chkD.checked = true;
      inpD.disabled = false;
      inpD.value = x.vol || 1;
      if (hrgD) { hrgD.disabled = false; hrgD.value = hEdit; }
    }
  }

  hitungRkas();
  btnSimpanRkas.textContent = 'Simpan Perubahan';
  btnBatalEdit.style.display = 'inline-block';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function batalEditRkas() {
    rEditId.value = ''; rBarang.value = ''; rHarga.value = ''; rPrev.value = 'Rp 0'; resetBlnRkas();
  btnSimpanRkas.textContent = '+ Simpan ke ARKAS Cloud';
  btnBatalEdit.style.display = 'none';
}

function tambahSerupaRkas(docId) {
  var x = rkas.find(function(item) { return item.docId === docId; });
  if (!x) return;
  batalEditRkas();
    rKelompok.value = (x.kelompok || '').startsWith('5.2.2') ? '5.2.2|BELANJA BARANG DAN JASA|5.2.2.1|Belanja Barang dan Jasa' : (x.kelompok || '5.2.1|BELANJA PEGAWAI|5.2.1.1|Belanja Pegawai Dana BOS');
  rKode.value = x.kode || '';
  if (document.getElementById('rKodeKeg')) document.getElementById('rKodeKeg').value = x.kodeKeg || '';
  rStandar.value = x.standar || '';
  rUraian.value = x.uraian || '';
    if (document.getElementById('rKegiatan')) document.getElementById('rKegiatan').value = x.kegiatan || '';
  window._kodeKegTemp = x.kodeKeg || '';
  rBarang.value = ''; rHarga.value = ''; rPrev.value = 'Rp 0';
  rBarang.focus();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  notif('Silakan isi Nama Barang baru pada kegiatan yang sama.');
}

var tabIsian = 'rincian';
function gantiTabIsian(t) {
  tabIsian = t;
  renderIsianRkas();
}

function renderIsianRkas() {
  var wadah = document.getElementById('tabelIsianRkas');
  if (!wadah) return;

  var navTab = '<div class="tabs no-print" style="margin-bottom:10px;">'
    + '<button type="button" class="t-btn ' + (tabIsian === 'rincian' ? 'active' : '') + '" onclick="gantiTabIsian(\'rincian\')">Rincian Per Kegiatan (Asli)</button>'
    + '<button type="button" class="t-btn ' + (tabIsian === 'rekap' ? 'active' : '') + '" onclick="gantiTabIsian(\'rekap\')">Rekapitulasi Per Item Barang (Jan–Des)</button>'
    + '</div>';

   // --- TAB 2: REKAPITULASI PER ITEM BARANG (PEGAWAI -> BARANG & JASA -> MODAL) ---
  if (tabIsian === 'rekap') {
    var colsRekap = new Array('Kode Rek', '<div style="min-width:240px;">Nama Barang / Rincian Belanja</div>', 'Tot Vol', 'Sat', 'Harga Satuan', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Total Tahap 1', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des', 'Total Tahap 2', 'Jumlah T1 & T2');
    var grupBelanja = new Array(
      { romawi: 'I', kode: '5.2.1', judul: 'BELANJA PEGAWAI' },
      { romawi: 'II', kode: '5.2.2', judul: 'BELANJA BARANG DAN JASA' },
      { romawi: 'III', kode: '5.2.3', judul: 'BELANJA MODAL' }
    );

    function getSubBatasRekap(gbKode, x) {
      var k = (x.kode || '').trim();
      var nm = ((x.barang || '') + ' ' + (x.uraian || '')).toLowerCase();
      if (gbKode === '5.2.2') {
        if (k.endsWith('.0012') || nm.indexOf('alat tulis') !== -1 || nm.indexOf('atk') !== -1) return { urut: 1, kode: '5.1.02.01.01.0012', judul: 'Belanja Alat Tulis Kantor' };
        if (k.endsWith('.0030') || nm.indexOf('kebersihan') !== -1 || nm.indexOf('pembersih') !== -1) return { urut: 2, kode: '5.1.02.01.01.0030', judul: 'Belanja Kebersihan dan Alat Pembersih' };
        if (k.endsWith('.0037') || nm.indexOf('obat') !== -1 || nm.indexOf('uks') !== -1) return { urut: 3, kode: '5.1.02.01.01.0037', judul: 'Belanja Obat-obatan UKS' };
        if (k.endsWith('.0059') || k.endsWith('.0060') || k.endsWith('.0061') || k.endsWith('.0063') || nm.indexOf('jasa kantor') !== -1 || (nm.indexOf('listrik') !== -1 && k.indexOf('.0031') === -1) || nm.indexOf('internet') !== -1 || nm.indexOf('paket data') !== -1) return { urut: 4, kode: k || '5.1.02.02.01.0059', judul: 'Belanja Jasa Kantor' };
        if (k.endsWith('.0026') || nm.indexOf('cetak') !== -1 || nm.indexOf('penggandaan') !== -1 || nm.indexOf('foto copy') !== -1 || nm.indexOf('fotocopy') !== -1) return { urut: 5, kode: '5.1.02.01.01.0026', judul: 'Belanja Cetak dan Penggandaan' };
        if (k.endsWith('.0003') || nm.indexOf('perjalanan dinas') !== -1 || nm.indexOf('transport') !== -1) return { urut: 6, kode: '5.1.02.02.01.0003', judul: 'Belanja Perjalanan Dinas' };
        if (k.endsWith('.0031') || nm.indexOf('instalasi listrik') !== -1) return { urut: 8, kode: '5.1.02.01.01.0031', judul: 'Belanja Pemeliharaan Instalasi Listrik' };
        if (k.endsWith('.0001') || k.startsWith('5.1.02.03') || nm.indexOf('pemeliharaan sarana') !== -1 || nm.indexOf('sarpras') !== -1) return { urut: 7, kode: '5.1.02.01.01.0001', judul: 'Belanja Pemeliharaan Sarana Prasarana' };
        return { urut: 9, kode: k || '5.2.2', judul: 'Belanja Barang dan Jasa Lainnya' };
      }
      if (gbKode === '5.2.3') {
        if (nm.indexOf('buku') !== -1 || nm.indexOf('perpustakaan') !== -1) return { urut: 1, kode: '5.2.05.01.01.0001', judul: 'Belanja Aset Tetap Lainnya (Buku)' };
        if (nm.indexOf('lemari') !== -1 || nm.indexOf('meja') !== -1 || nm.indexOf('kursi') !== -1 || nm.indexOf('rak ') !== -1 || nm.indexOf('mebel') !== -1 || nm.indexOf('mobileir') !== -1) return { urut: 3, kode: '5.2.02.05.02.0001', judul: 'Belanja Modal Mebelair' };
        if (nm.indexOf('peta') !== -1 || nm.indexOf('globe') !== -1 || nm.indexOf('ipas') !== -1 || nm.indexOf('ipa') !== -1 || nm.indexOf('ips') !== -1 || nm.indexOf('torse') !== -1 || nm.indexOf('mikroskop') !== -1) return { urut: 4, kode: '5.2.02.08.01.0011', judul: 'Belanja Alat Peraga IPAS' };
        if (nm.indexOf('bola') !== -1 || nm.indexOf('raket') !== -1 || nm.indexOf('kasti') !== -1 || nm.indexOf('matras') !== -1 || nm.indexOf('net ') !== -1 || nm.indexOf('olahraga') !== -1 || nm.indexOf('olah raga') !== -1 || nm.indexOf('pjok') !== -1) return { urut: 5, kode: '5.2.02.08.03.0001', judul: 'Belanja Alat Peraga Olahraga' };
        return { urut: 2, kode: '5.2.02.10.01.0002', judul: 'Belanja Peralatan dan Mesin' };
      }
      return { urut: 1, kode: '', judul: '' };
    }

    var rowsRek = '';
    var gAllBln = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    var gAllT1 = 0, gAllT2 = 0, gAllTot = 0;

    grupBelanja.forEach(function(gb) {
      var listGrup = rkas.filter(function(x) { return (x.kelompok || '').startsWith(gb.kode); });
      var gbBln = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      var gbT1 = 0, gbT2 = 0, gbTot = 0;
      var subBatasMap = {};

      listGrup.forEach(function(x, idx) {
        var b = x.bulanArr || new Array(x.t1 || 0, 0, 0, 0, 0, 0, x.t2 || 0, 0, 0, 0, 0, 0);
        for (var m = 0; m < 12; m++) {
          var nil = Number(b[m]) || 0;
          gbBln[m] += nil;
          gAllBln[m] += nil;
        }
        gbT1 += (Number(x.t1) || 0);
        gbT2 += (Number(x.t2) || 0);
        gbTot += (Number(x.total) || 0);
        gAllT1 += (Number(x.t1) || 0);
        gAllT2 += (Number(x.t2) || 0);
        gAllTot += (Number(x.total) || 0);

        var sbInfo = getSubBatasRekap(gb.kode, x);
        var keySb = sbInfo.urut + '||' + sbInfo.judul;
        if (!subBatasMap[keySb]) {
          subBatasMap[keySb] = { urut: sbInfo.urut, kode: sbInfo.kode, judul: sbInfo.judul, bln: new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0), t1: 0, t2: 0, total: 0, itemMap: {} };
        }
        var sb = subBatasMap[keySb];
        for (var mSb = 0; mSb < 12; mSb++) sb.bln[mSb] += (Number(b[mSb]) || 0);
        sb.t1 += (Number(x.t1) || 0);
        sb.t2 += (Number(x.t2) || 0);
        sb.total += (Number(x.total) || 0);

        var namaItem = (x.barang || x.uraian || '-').trim();
        var satItem = (x.satuan || 'Paket').trim();
        var kunciItem = namaItem.toLowerCase() + '||' + satItem.toLowerCase();

        if (!sb.itemMap[kunciItem]) {
          sb.itemMap[kunciItem] = {
            kode: (x.kode || '-').trim(),
            nama: namaItem,
            satuan: satItem,
            harga: Number(x.harga) || 0,
            hrgSama: true,
            vol: 0,
            bln: new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0),
            t1: 0,
            t2: 0,
            total: 0,
            urut: Number(x.id) || idx
          };
        } else {
          if (sb.itemMap[kunciItem].harga !== (Number(x.harga) || 0)) sb.itemMap[kunciItem].hrgSama = false;
          if (sb.itemMap[kunciItem].kode.indexOf((x.kode || '').trim()) === -1 && x.kode) {
            sb.itemMap[kunciItem].kode += ', ' + x.kode.trim();
          }
        }

        var it = sb.itemMap[kunciItem];
        it.vol += (Number(x.vol) || 0);
        it.t1 += (Number(x.t1) || 0);
        it.t2 += (Number(x.t2) || 0);
        it.total += (Number(x.total) || 0);
        for (var k = 0; k < 12; k++) it.bln[k] += (Number(b[k]) || 0);
      });

      var tdGb1 = '', tdGb2 = '';
      for (var m1 = 0; m1 < 6; m1++) tdGb1 += '<td class="num">' + (gbBln[m1] ? rp(gbBln[m1]) : '-') + '</td>';
      for (var m2 = 6; m2 < 12; m2++) tdGb2 += '<td class="num">' + (gbBln[m2] ? rp(gbBln[m2]) : '-') + '</td>';

      rowsRek += '<tr style="background:#cbd5e1;font-weight:800;">'
        + '<td class="ctr">' + gb.romawi + ' (' + gb.kode + ')</td>'
        + '<td colspan="4">' + gb.judul + '</td>'
        + tdGb1
        + '<td class="num" style="background:#dbeafe;">' + (gbT1 ? rp(gbT1) : '-') + '</td>'
        + tdGb2
        + '<td class="num" style="background:#dcfce7;">' + (gbT2 ? rp(gbT2) : '-') + '</td>'
        + '<td class="num" style="background:#fef3c7;">' + rp(gbTot) + '</td></tr>';

      var daftarSubBatas = Object.values(subBatasMap).sort(function(a, b) { return a.urut - b.urut; });
      if (!daftarSubBatas.length) {
        rowsRek += '<tr><td colspan="20" class="ctr" style="color:#64748b;">Belum ada data pada kelompok ' + gb.judul + '</td></tr>';
      } else {
        daftarSubBatas.forEach(function(sb) {
          if (sb.judul) {
            var tdSb1 = '', tdSb2 = '';
            for (var s1 = 0; s1 < 6; s1++) tdSb1 += '<td class="num">' + (sb.bln[s1] ? rp(sb.bln[s1]) : '-') + '</td>';
            for (var s2 = 6; s2 < 12; s2++) tdSb2 += '<td class="num">' + (sb.bln[s2] ? rp(sb.bln[s2]) : '-') + '</td>';

            rowsRek += '<tr style="background:#dcfce7;font-weight:700;color:#14532d;">'
              + '<td class="ctr" style="font-size:.75rem;">' + sb.kode + '</td>'
              + '<td colspan="4">' + sb.judul + '</td>'
              + tdSb1
              + '<td class="num" style="background:#dbeafe;">' + (sb.t1 ? rp(sb.t1) : '-') + '</td>'
              + tdSb2
              + '<td class="num" style="background:#bbf7d0;">' + (sb.t2 ? rp(sb.t2) : '-') + '</td>'
              + '<td class="num" style="background:#fef9c3;">' + rp(sb.total) + '</td></tr>';
          }

          var daftarItem = Object.values(sb.itemMap).sort(function(a, b) { return a.urut - b.urut; });
          daftarItem.forEach(function(it) {
            var tdIt1 = '', tdIt2 = '';
            for (var i = 0; i < 6; i++) tdIt1 += '<td class="num">' + (it.bln[i] ? rp(it.bln[i]) : '-') + '</td>';
            for (var j = 6; j < 12; j++) tdIt2 += '<td class="num">' + (it.bln[j] ? rp(it.bln[j]) : '-') + '</td>';

            rowsRek += '<tr>'
             + '<td class="ctr" style="font-size:.75rem;">' + (sb.judul ? '' : it.kode) + '</td>'
              + '<td style="min-width:240px;">&bull; ' + it.nama + '</td>'
              + '<td class="ctr" style="font-weight:600;">' + it.vol + '</td>'
              + '<td class="ctr">' + it.satuan + '</td>'
              + '<td class="num">' + (it.hrgSama ? rp(it.harga) : '-') + '</td>'
              + tdIt1
              + '<td class="num" style="font-weight:600;background:#eff6ff;">' + (it.t1 ? rp(it.t1) : '-') + '</td>'
              + tdIt2
              + '<td class="num" style="font-weight:600;background:#f0fdf4;">' + (it.t2 ? rp(it.t2) : '-') + '</td>'
              + '<td class="num" style="font-weight:700;">' + rp(it.total) + '</td></tr>';
          });
        });
      }
    });

    if (rkas.length > 0) {
      var tdAll1 = '', tdAll2 = '';
      for (var a1 = 0; a1 < 6; a1++) tdAll1 += '<td class="num">' + (gAllBln[a1] ? rp(gAllBln[a1]) : '-') + '</td>';
      for (var a2 = 6; a2 < 12; a2++) tdAll2 += '<td class="num">' + (gAllBln[a2] ? rp(gAllBln[a2]) : '-') + '</td>';

      var barisGrandRek = '<tr style="background:#f59e0b;color:#111;font-weight:800;">'
        + '<td colspan="5" style="text-align:right;padding-right:12px;">TOTAL REKAPITULASI SELURUH BELANJA PER BULAN</td>'
        + tdAll1
        + '<td class="num">' + rp(gAllT1) + '</td>'
        + tdAll2
        + '<td class="num">' + rp(gAllT2) + '</td>'
        + '<td class="num">' + rp(gAllTot) + '</td></tr>';

      rowsRek = barisGrandRek + rowsRek + barisGrandRek;
    }

    var tblRekap = buatTabel(colsRekap, rowsRek || '<tr><td colspan="20" class="ctr">Belum ada data RKAS.</td></tr>');
    wadah.innerHTML = navTab
      + '<style>#tabelIsianRkas .tbl-scroll{max-height:70vh;overflow:auto;position:relative;border:1px solid #cbd5e1;}#tabelIsianRkas thead th{position:sticky;top:0;z-index:10;background:#1e293b;color:#ffffff;box-shadow:0 2px 3px rgba(0,0,0,.15);}</style>'
      + '<div class="tbl-scroll">' + tblRekap + '</div>';
    return;
  }

  // --- TAB 1: RINCIAN PER KEGIATAN (ASLI) ---
  var cols = new Array('Kode Rek', '<div style="min-width:190px;">SNP</div>', '<div style="min-width:240px;">Uraian Belanja</div>', 'Vol', 'Sat', 'Harga Satuan', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Total Tahap 1', 'Jul', 'Ags', 'Sep', 'Okt', 'Nov', 'Des', 'Total Tahap 2', 'Jumlah T1 & T2', 'Ket (Aksi)');
  var grupKeg = {};
  rkas.forEach(function(x) {
     var stdKey = (typeof getNoStdItem === 'function' ? String(getNoStdItem(x)) : '') || (x.standar || '').trim();
        var kegKey = (x.kegiatan || '').replace(/\s+/g, ' ').replace(/[,.;:]+$/g, '').trim();
    var kd6Key = (x.kodeKeg || '').trim();
    var key = kegKey ? (stdKey + '|KEG|' + kegKey.toLowerCase()) : (kd6Key ? (stdKey + '|PROG|' + kd6Key) : (stdKey + '|REK|' + (x.kode || '-') + '|' + (x.uraian || 'Kegiatan')));
    if (!grupKeg[key]) grupKeg[key] = { kode: x.kode || '-', uraian: x.uraian || 'Kegiatan', isKegInduk: !!(kegKey || kd6Key), list: new Array() };
    grupKeg[key].list.push(x);
  });

  var rows = '';
  var grandBln = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
  var grandT1 = 0, grandT2 = 0, grandTot = 0;

    var urutStd = { 'lulusan': 1, 'isi': 2, 'proses': 3, 'pendidik': 4, 'sarana': 5, 'pengelolaan': 6, 'pembiayaan': 7, 'penilaian': 8 };
  function getNoStdItem(it) {
    var kd = (it.kodeKeg || '').trim();
    if (/^0[1-8]/.test(kd)) return parseInt(kd.substring(0, 2), 10);
    var st = (it.standar || '').toLowerCase();
    for (var k in urutStd) { if (st.indexOf(k) !== -1) return urutStd[k]; }
    return 99;
  }
  Object.values(grupKeg).sort(function(a, b) {
    var sa = getNoStdItem(a.list[0]), sb = getNoStdItem(b.list[0]);
    if (sa !== sb) return sa - sb;
    var ka = (a.list[0].kodeKeg || '') + '|' + (a.kode || '') + '|' + (a.uraian || '');
    var kb = (b.list[0].kodeKeg || '') + '|' + (b.kode || '') + '|' + (b.uraian || '');
    return ka.localeCompare(kb);
  }).forEach(function(g) {

    var subT1 = g.list.reduce(function(a, b) { return a + (b.t1 || 0); }, 0);
    var subT2 = g.list.reduce(function(a, b) { return a + (b.t2 || 0); }, 0);
    var subTot = g.list.reduce(function(a, b) { return a + (b.total || 0); }, 0);
    var subBln = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);

    grandT1 += subT1;
    grandT2 += subT2;
    grandTot += subTot;

    g.list.forEach(function(x) {
      var b = x.bulanArr || new Array(x.t1 || 0, 0, 0, 0, 0, 0, x.t2 || 0, 0, 0, 0, 0, 0);
      for (var k = 0; k < 12; k++) {
        var nil = b[k] || 0;
        subBln[k] += nil;
        grandBln[k] += nil;
      }
    });

    var subTdBln1 = '';
    for (var m1 = 0; m1 < 6; m1++) subTdBln1 += '<td class="num">' + (subBln[m1] ? rp(subBln[m1]) : '-') + '</td>';
    var subTdBln2 = '';
    for (var m2 = 6; m2 < 12; m2++) subTdBln2 += '<td class="num">' + (subBln[m2] ? rp(subBln[m2]) : '-') + '</td>';

       var contohKode6 = g.list[0].kodeKeg || '';
    var lblKode6 = contohKode6 ? ('Kode RKAS 1: <b>' + contohKode6 + '</b>') : '<span style="color:#b45309;">Isi Kode 6 Angka (RKAS 1)</span>';
    var p2Cek = contohKode6.trim().substring(0, 2);
    var stdTeks = g.list[0].standar || '-';
    var petaCek = { '01': 'lulusan', '02': 'isi', '03': 'proses', '04': 'pendidik', '05': 'sarana', '06': 'pengelolaan', '07': 'pembiayaan', '08': 'penilaian' };
    var salahStd = petaCek[p2Cek] && stdTeks.toLowerCase().indexOf(petaCek[p2Cek]) === -1;
     var badgeStd = salahStd
    ? '<span style="background:#fef08a;color:#92400e;border:1px solid #f59e0b;padding:1px 6px;border-radius:4px;font-size:.72rem;margin-left:6px;">&#9888; Standar salah (' + p2Cek + ')</span>'
    : '';
  var daftarIdGrup = g.list.map(function(it) { return it.docId; }).join(',');
    var judulGrupHapus = g.list[0].kegiatan || (contohKode6 ? 'Program ' + contohKode6 : g.uraian);
  rows += '<tr style="background:#e2e8f0;font-weight:700;">'
        + '<td>' + (g.isKegInduk ? '' : g.kode + ' ') + '<button type="button" style="border:1px solid #0284c7;background:#e0f2fe;color:#0369a1;padding:1px 6px;border-radius:4px;font-size:.72rem;cursor:pointer;" onclick="ubahKodeKeg6(\'' + encodeURIComponent(g.kode) + '\',\'' + encodeURIComponent(g.uraian) + '\')">' + lblKode6 + '</button></td>'
        + '<td style="font-size:.78rem;">' + stdTeks + '</td>'
             + '<td colspan="4">' + (g.isKegInduk ? (g.list[0].kegiatan ? '<span style="color:#15803d;font-size:.86rem;">&#128193; Kegiatan: <b>' + g.list[0].kegiatan + '</b></span>' : '<span style="color:#0369a1;font-size:.86rem;">&#128193; ' + (contohKode6 ? 'Program ' + contohKode6 : g.uraian) + '</span>') : g.uraian) + ' <span style="color:#475569;font-size:.78rem;">(Total Kegiatan: <b>' + rp(subTot) + '</b>)</span> <button type="button" style="border:1px solid #16a34a;background:#dcfce7;color:#15803d;padding:1px 6px;border-radius:4px;font-size:.72rem;cursor:pointer;margin-left:4px;" onclick="ubahNamaKeg(\'' + encodeURIComponent(g.kode) + '\',\'' + encodeURIComponent(g.uraian) + '\',\'' + daftarIdGrup + '\')">' + (g.list[0].kegiatan ? 'Ubah Kegiatan' : '+ Nama Kegiatan') + '</button>' + (g.list[0].kegiatan ? ' <button type="button" style="border:1px solid #ea580c;background:#ffedd5;color:#c2410c;padding:1px 6px;border-radius:4px;font-size:.72rem;cursor:pointer;margin-left:3px;" onclick="hapusNamaKegOnly(\'' + daftarIdGrup + '\',\'' + encodeURIComponent(g.list[0].kegiatan) + '\')" title="Hapus judul kegiatan ini saja tanpa menghapus rincian item">Hapus Judul</button>' : '') + '</td>'
        + subTdBln1
        + '<td class="num" style="background:#dbeafe;">' + (subT1 ? rp(subT1) : '-') + '</td>'
        + subTdBln2
        + '<td class="num" style="background:#dcfce7;">' + (subT2 ? rp(subT2) : '-') + '</td>'
        + '<td class="num" style="background:#fef3c7;">' + rp(subTot) + '</td>'
        + '<td><button type="button" class="btn-del" style="font-size:.7rem;padding:2px 6px;white-space:nowrap;" onclick="hapusGrupRkas(\'' + daftarIdGrup + '\',\'' + encodeURIComponent(judulGrupHapus) + '\')" title="Hapus seluruh item dalam kegiatan ini">Hapus Grup (' + g.list.length + ')</button></td></tr>';
  var subRekMap = {};
  g.list.forEach(function(x) {
    var rkKey = (x.kode || '-') + '|' + (x.uraian || 'Belanja');
    if (!subRekMap[rkKey]) subRekMap[rkKey] = { kode: x.kode || '-', uraian: x.uraian || 'Belanja', items: new Array() };
    subRekMap[rkKey].items.push(x);
  });

  Object.values(subRekMap).sort(function(a, b) {
    return (a.kode + '|' + a.uraian).localeCompare(b.kode + '|' + b.uraian);
  }).forEach(function(sr) {
    if (g.isKegInduk) {
      var srBln = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
      var srT1 = 0, srT2 = 0, srTot = 0;
      sr.items.forEach(function(it) {
        var bArr = it.bulanArr || new Array(it.t1 || 0, 0, 0, 0, 0, 0, it.t2 || 0, 0, 0, 0, 0, 0);
        for (var k = 0; k < 12; k++) srBln[k] += (bArr[k] || 0);
        srT1 += (it.t1 || 0); srT2 += (it.t2 || 0); srTot += (it.total || 0);
      });
      var srTd1 = '', srTd2 = '';
      for (var m1 = 0; m1 < 6; m1++) srTd1 += '<td class="num">' + (srBln[m1] ? rp(srBln[m1]) : '-') + '</td>';
      for (var m2 = 6; m2 < 12; m2++) srTd2 += '<td class="num">' + (srBln[m2] ? rp(srBln[m2]) : '-') + '</td>';
      rows += '<tr style="background:#eff6ff;font-weight:700;color:#1e3a8a;">'
            + '<td class="ctr" style="font-size:.78rem;">' + sr.kode + '</td>'
            + '<td></td>'
            + '<td colspan="4" style="padding-left:12px;">&#9656; ' + sr.uraian + ' <span style="font-weight:400;color:#475569;">(Sub-Total: ' + rp(srTot) + ')</span></td>'
            + srTd1
            + '<td class="num" style="background:#e0f2fe;">' + (srT1 ? rp(srT1) : '-') + '</td>'
            + srTd2
            + '<td class="num" style="background:#dcfce7;">' + (srT2 ? rp(srT2) : '-') + '</td>'
            + '<td class="num" style="background:#fef9c3;">' + rp(srTot) + '</td>'
            + '<td></td></tr>';
    }

    sr.items.forEach(function(x) {
      var b = x.bulanArr || new Array(x.t1 || 0, 0, 0, 0, 0, 0, x.t2 || 0, 0, 0, 0, 0, 0);
      var tdBln1 = '';
      for (var i = 0; i < 6; i++) tdBln1 += '<td class="num">' + (b[i] ? rp(b[i]) : '-') + '</td>';
      var tdBln2 = '';
      for (var j = 6; j < 12; j++) tdBln2 += '<td class="num">' + (b[j] ? rp(b[j]) : '-') + '</td>';
           var aksi = '<div style="display:flex;gap:4px;align-items:center;flex-wrap:nowrap;"><input type="checkbox" class="chk-hapus-rkas" value="' + x.docId + '" onchange="updateBtnHapusMassal()" style="width:16px;height:16px;cursor:pointer;" title="Centang untuk hapus massal">'
        + '<button type="button" class="btn btn-teal" style="padding:2px 6px;font-size:.7rem;" onclick="tambahSerupaRkas(\'' + x.docId + '\')" title="Tambah Barang di Kegiatan ini">+ Item</button>'
        + '<button type="button" class="btn btn-amber" style="padding:2px 6px;font-size:.7rem;" onclick="editRkas(\'' + x.docId + '\')">Ubah</button>'
        + '<button type="button" class="btn-del" onclick="hapusRkas(\'' + x.docId + '\')">Hapus</button></div>';
      var kdItem6 = x.kodeKeg || '';
      var lblItem6 = kdItem6 ? ('Kode: <b>' + kdItem6 + '</b>') : '+ Kode RKAS 1';
      var btnItem6 = '<button type="button" style="border:1px solid #0284c7;background:#e0f2fe;color:#0369a1;padding:1px 6px;border-radius:4px;font-size:.7rem;cursor:pointer;" onclick="ubahKodeItem6(\'' + x.docId + '\')">' + lblItem6 + '</button>';
      rows += '<tr><td class="ctr">' + btnItem6 + '</td><td style="font-size:.76rem;color:#334155;">' + (g.isKegInduk ? '' : (x.standar || '-')) + '</td><td style="padding-left:24px;min-width:220px;">&bull; ' + (x.barang || x.nama || '-') + '</td><td class="ctr">' + (x.vol || 0) + '</td><td class="ctr">' + (x.satuan || '-') + '</td><td class="num">' + rp(x.harga || 0) + '</td>'
        + tdBln1
        + '<td class="num" style="font-weight:600;background:#eff6ff;">' + (x.t1 ? rp(x.t1) : '-') + '</td>'
        + tdBln2
        + '<td class="num" style="font-weight:600;background:#f0fdf4;">' + (x.t2 ? rp(x.t2) : '-') + '</td>'
        + '<td class="num" style="font-weight:700;">' + rp(x.total) + '</td>'
        + '<td>' + aksi + '</td></tr>';
    });
  });
  });

  if (rkas.length > 0) {
    var grandTd1 = '';
    for (var g1 = 0; g1 < 6; g1++) grandTd1 += '<td class="num">' + (grandBln[g1] ? rp(grandBln[g1]) : '-') + '</td>';
    var grandTd2 = '';
    for (var g2 = 6; g2 < 12; g2++) grandTd2 += '<td class="num">' + (grandBln[g2] ? rp(grandBln[g2]) : '-') + '</td>';

    var barisGrand = '<tr style="background:#f59e0b;color:#111;font-weight:800;">'
          + '<td colspan="6" style="text-align:right;padding-right:12px;">TOTAL KESELURUHAN SEMUA KEGIATAN PER BULAN</td>'
      + grandTd1
      + '<td class="num">' + rp(grandT1) + '</td>'
      + grandTd2
      + '<td class="num">' + rp(grandT2) + '</td>'
      + '<td class="num">' + rp(grandTot) + '</td>'
      + '<td></td></tr>';

    rows = barisGrand + rows + barisGrand;
  }

  var tblHtml = buatTabel(cols, rows || '<tr><td colspan="21" class="ctr">Belum ada rincian barang diinput. Silakan isi form di atas.</td></tr>');
    var barMassal = '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin:8px 0;padding:6px 10px;background:#fef2f2;border:1px solid #fecaca;border-radius:6px;"><button type="button" id="btnHapusMassal" class="btn-del" style="padding:4px 10px;font-size:.78rem;" onclick="hapusTerpilihRkas()">&#128465; Hapus Item Tercentang (0)</button><button type="button" id="btnUndoRkas" style="display:' + (window._cadanganHapusRkas && window._cadanganHapusRkas.length ? 'inline-block' : 'none') + ';border:1px solid #16a34a;background:#dcfce7;color:#15803d;padding:4px 10px;border-radius:5px;font-size:.78rem;font-weight:700;cursor:pointer;" onclick="pulihkanHapusRkas()">&#8617; Pulihkan Data Terhapus (' + (window._cadanganHapusRkas ? window._cadanganHapusRkas.length : 0) + ' item)</button><span style="font-size:.76rem;color:#64748b;">Centang beberapa item pada kolom paling kanan untuk menghapus sekaligus, atau klik <b>Hapus Grup</b> di baris kegiatan.</span></div>';
  wadah.innerHTML = navTab + barMassal
+ '<style>#tabelIsianRkas .tbl-scroll{max-height:70vh;overflow:auto;position:relative;border:1px solid #cbd5e1;}#tabelIsianRkas thead th{position:sticky;top:0;z-index:10;background:#1e293b;color:#fff;}#tabelIsianRkas th:nth-child(2),#tabelIsianRkas td:nth-child(2){width:115px!important;max-width:115px!important;min-width:115px!important;white-space:normal!important;word-wrap:break-word!important;font-size:.72rem!important;line-height:1.25!important;}</style>'
    + '<div class="tbl-scroll">' + tblHtml + '</div>';
}
function sesuaikanStandarDariKode() {
  var mapSnp = {
    '01': 'Pengembangan Standar Kompetensi Lulusan',
    '02': 'Pengembangan Standar Isi',
    '03': 'Pengembangan Standar Proses',
    '04': 'Pengembangan Pendidik dan Tenaga Kependidikan',
    '05': 'Pengembangan Sarana dan Prasarana',
    '06': 'Pengembangan Standar Pengelolaan',
    '07': 'Pengembangan Standar Pembiayaan',
    '08': 'Pengembangan Standar Penilaian Pendidikan'
  };
  var petaKunci = { '01': 'lulusan', '02': 'isi', '03': 'proses', '04': 'pendidik', '05': 'sarana', '06': 'pengelolaan', '07': 'pembiayaan', '08': 'penilaian' };
  var daftarSalah = rkas.filter(function(x) {
    var p2 = (x.kodeKeg || '').trim().substring(0, 2);
    return petaKunci[p2] && (x.standar || '').toLowerCase().indexOf(petaKunci[p2]) === -1;
  });
  if (!daftarSalah.length) {
    notif('Semua standar sudah cocok dengan Kode RKAS 1!');
    return;
  }
  if (!confirm('Ditemukan ' + daftarSalah.length + ' item yang Standarnya tidak cocok dengan Kode RKAS 1.\n\nSesuaikan otomatis semuanya ke Standar yang benar sekarang?')) return;
  var batch = db.batch();
  var kol = getKolRkas();
  daftarSalah.forEach(function(item) {
    var p2 = (item.kodeKeg || '').trim().substring(0, 2);
    batch.update(db.collection(kol).doc(item.docId), { standar: mapSnp[p2] });
  });
  batch.commit().then(function() {
    notif('Berhasil menyesuaikan ' + daftarSalah.length + ' item ke Standar yang benar!');
  });
}
function hapusNamaKegOnly(strIds, encJudul) {
  var ids = strIds.split(',').filter(Boolean);
  var judul = decodeURIComponent(encJudul || '');
  if (!ids.length) return;
  if (!confirm('Hapus judul kegiatan:\n"' + judul + '"?\n\n(Tenang: rincian item barang/jasa di dalamnya TIDAK ikut terhapus, hanya label judul kegiatannya yang dihilangkan)')) return;
  var batch = db.batch();
  ids.forEach(function(id) {
    batch.update(db.collection(getKolRkas()).doc(id), { kegiatan: '' });
  });
  batch.commit().then(function() {
    notif('Judul kegiatan dihapus! Rincian item tetap utuh.');
  });
}

function ubahKodeItem6(docId) {
  var item = rkas.find(function(x) { return x.docId === docId; });
  if (!item) return;
  var mapSnp = {
    '01': 'Pengembangan Standar Kompetensi Lulusan',
    '02': 'Pengembangan Standar Isi',
    '03': 'Pengembangan Standar Proses',
    '04': 'Pengembangan Pendidik dan Tenaga Kependidikan',
    '05': 'Pengembangan Sarana dan Prasarana',
    '06': 'Pengembangan Standar Pengelolaan',
    '07': 'Pengembangan Standar Pembiayaan',
    '08': 'Pengembangan Standar Penilaian Pendidikan'
  };
  var namaBrg = item.barang || item.uraian || '-';
  var baru = prompt('Masukkan Kode Kegiatan 6 Angka (RKAS 1) khusus untuk item ini:\nItem: ' + namaBrg + '\n\nContoh awalan standar:\n01 = Kelulusan | 02 = Isi | 03 = Proses | 04 = PTK\n05 = Sarpras | 06 = Pengelolaan | 07 = Pembiayaan | 08 = Penilaian', item.kodeKeg || '');
  if (baru === null) return;
  baru = baru.trim();
  var upd = { kodeKeg: baru };
  var p2 = baru.substring(0, 2);
  if (mapSnp[p2]) upd.standar = mapSnp[p2];
  db.collection(getKolRkas()).doc(docId).update(upd).then(function() {
    notif('Kode item "' + namaBrg + '" berhasil diubah ke ' + (baru || '-') + (mapSnp[p2] ? ' (' + mapSnp[p2] + ')' : '') + '!');
  });
}

function ubahKodeKeg6(encKode, encUraian) {
  var k13 = decodeURIComponent(encKode);
  var ur = decodeURIComponent(encUraian);
  var daftar = rkas.filter(function(x) { return (x.kode || '-') === k13 && (x.uraian || 'Kegiatan') === ur; });
  if (!daftar.length) return;
  var lama = daftar[0].kodeKeg || '';
  var baru = prompt('Masukkan Kode Kegiatan 6 Angka untuk RKAS 1 (Contoh: 06.05.08 atau 12)\nKegiatan: ' + ur, lama);
  if (baru === null) return;
  baru = baru.trim();
    var mapSnp = {
    '01': 'Pengembangan Standar Kompetensi Lulusan',
    '02': 'Pengembangan Standar Isi',
    '03': 'Pengembangan Standar Proses',
    '04': 'Pengembangan Pendidik dan Tenaga Kependidikan',
    '05': 'Pengembangan Sarana dan Prasarana',
    '06': 'Pengembangan Standar Pengelolaan',
    '07': 'Pengembangan Standar Pembiayaan',
    '08': 'Pengembangan Standar Penilaian Pendidikan'
  };
  var p2 = baru.substring(0, 2);
  var updData = { kodeKeg: baru };
  if (mapSnp[p2]) updData.standar = mapSnp[p2];
  var batch = db.batch();
  daftar.forEach(function(item) {
    batch.update(db.collection(getKolRkas()).doc(item.docId), updData);
  });
  batch.commit().then(function() {
    notif('Kode 6 Angka RKAS 1 berhasil disimpan (' + baru + ')!');
  });
}
function ubahNamaKeg(encKode, encUraian, strIds) {
  var kd = decodeURIComponent(encKode);
  var ur = decodeURIComponent(encUraian);
  var idSet = strIds ? strIds.split(',') : new Array();
  var daftar = idSet.length
    ? rkas.filter(function(x) { return idSet.indexOf(x.docId) !== -1; })
    : rkas.filter(function(x) { return (x.kode || '') === kd && (x.uraian || '') === ur; });
  if (!daftar.length) return;
  var lama = daftar[0].kegiatan || '';
  var baru = prompt('Masukkan Nama Kegiatan ARKAS (Judul Induk di atas ' + ur + '):\nContoh: Workshop/IHT Penyusunan KOSP & Modul Ajar', lama);
  if (baru === null) return;
  baru = baru.replace(/\s+/g, ' ').replace(/[,.;:]+$/g, '').trim();
  var batch = db.batch();
  daftar.forEach(function(item) {
    batch.update(db.collection(getKolRkas()).doc(item.docId), { kegiatan: baru });
  });
  batch.commit().then(function() {
    notif('Nama Kegiatan ARKAS berhasil disimpan untuk ' + daftar.length + ' item!');
  });
}


window._cadanganHapusRkas = window._cadanganHapusRkas || [];
function simpanCadanganDanHapus(daftarIds, pesanKonfirmasi) {
  var listHapus = rkas.filter(function(x) { return daftarIds.indexOf(x.docId) !== -1; });
  if (!listHapus.length) return;
  var totHapus = listHapus.reduce(function(a, b) { return a + (b.total || 0); }, 0);
  if (!confirm(pesanKonfirmasi + '\n\nJumlah: ' + listHapus.length + ' item (' + rp(totHapus) + ').\n(Jika salah hapus, Anda bisa klik tombol "Pulihkan Data Terhapus" setelahnya)')) return;
  window._cadanganHapusRkas = listHapus.map(function(item) {
    var salinan = Object.assign({}, item);
    delete salinan.docId;
    return salinan;
  });
  var batch = db.batch();
  listHapus.forEach(function(item) {
    batch.delete(db.collection(getKolRkas()).doc(item.docId));
  });
  batch.commit().then(function() {
    notif(listHapus.length + ' item dihapus! Klik tombol hijau "Pulihkan Data Terhapus" jika ingin membatalkan.');
  });
}
function hapusRkas(id) {
  simpanCadanganDanHapus([id], 'Hapus item ARKAS ini?');
}
function hapusGrupRkas(strIds, encJudul) {
  var ids = strIds.split(',').filter(Boolean);
  var judul = decodeURIComponent(encJudul || 'Kegiatan ini');
  simpanCadanganDanHapus(ids, 'Hapus SELURUH item dalam kegiatan:\n"' + judul + '"?');
}
function updateBtnHapusMassal() {
  var jml = document.querySelectorAll('.chk-hapus-rkas:checked').length;
  var btn = document.getElementById('btnHapusMassal');
  if (btn) btn.innerHTML = '&#128465; Hapus Item Tercentang (' + jml + ')';
}
function hapusTerpilihRkas() {
  var cbs = document.querySelectorAll('.chk-hapus-rkas:checked');
  var ids = [];
  cbs.forEach(function(cb) { ids.push(cb.value); });
  if (!ids.length) { alert('Centang dulu minimal 1 item pada kolom paling kanan!'); return; }
  simpanCadanganDanHapus(ids, 'Hapus ' + ids.length + ' item yang dicentang?');
}
function pulihkanHapusRkas() {
  if (!window._cadanganHapusRkas || !window._cadanganHapusRkas.length) return;
  var dataPulih = window._cadanganHapusRkas.slice();
  window._cadanganHapusRkas = [];
  var batch = db.batch();
  dataPulih.forEach(function(salinan) {
    var refBaru = db.collection(getKolRkas()).doc();
    batch.set(refBaru, salinan);
  });
  batch.commit().then(function() {
    notif(dataPulih.length + ' item berhasil dipulihkan kembali ke RKAS!');
  });
}

function kop() {
  var nmSekKop = (typeof sek !== 'undefined' && sek.nama) ? sek.nama.toUpperCase() : 'SDN 4 PULUBALA';
  var logoKiri = 'download.jpeg';
  var logoKanan = 'tut wuri.png';
  return '<div class="kop" style="font-family:Arial,sans-serif;color:#0f172a;margin-bottom:4px;">'
    + '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:4px 10px;">'
    + '<img src="' + logoKiri + '" onerror="this.style.visibility=\'hidden\'" style="width:68px;height:76px;object-fit:contain;flex-shrink:0;">'
    + '<div style="text-align:center;line-height:1.25;flex:1;">'
    + '<div style="font-size:1.05rem;font-weight:800;letter-spacing:.5px;color:#0f172a;">DINAS PENDIDIKAN DAN KEBUDAYAAN</div>'
    + '<div style="font-size:.98rem;font-weight:800;letter-spacing:.5px;color:#1e3a8a;">KOORDINATOR WILAYAH</div>'
    + '<div style="font-size:1.02rem;font-weight:800;letter-spacing:.5px;color:#0f172a;">KECAMATAN PULUBALA</div>'
    + '<div style="font-size:1.12rem;font-weight:900;letter-spacing:.8px;color:#dc2626;margin-top:1px;">' + nmSekKop + '</div>'
    + '</div>'
    + '<img src="' + logoKanan + '" onerror="this.style.visibility=\'hidden\'" style="width:68px;height:76px;object-fit:contain;flex-shrink:0;">'
    + '</div>'
    + '<div style="display:grid;grid-template-columns:1fr 1fr;height:8px;border-top:2px solid #0f172a;border-bottom:2px solid #0f172a;margin-top:4px;">'
    + '<div style="background:#f9a8d4;border-right:1.5px solid #0f172a;"></div>'
    + '<div style="background:#99f6e4;"></div>'
    + '</div>'
    + '</div>';
}
function ttd3() { return '<div class="ttd3"><div>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong>' + (sek.kepsek || '................') + '</strong><br>NIP. ' + (sek.nipKepsek || '-') + '</div><div>Menyetujui,<br>Ketua Komite<br><br><br><br><strong>' + (sek.komite || '................') + '</strong></div><div>Bendahara BOSP<br><br><br><br><br><strong>' + (sek.bendahara || '................') + '</strong><br>NIP. ' + (sek.nipBendahara || '-') + '</div></div>'; }

function gantiRkas(t, b) {
  tabRkas = t;
  document.querySelectorAll('#p3 .t-btn').forEach(function(x) { x.classList.remove('active'); });
  b.classList.add('active');
  renderRkas();
}
function sinkronDariIsian() {
  var kol = getKolRkas();
  db.collection(kol).get().then(function(s) {
    var arr = new Array();
    s.forEach(function(d) { var x = d.data(); x.docId = d.id; arr.push(x); });
    arr.sort(function(a, b) { return (a.id || 0) - (b.id || 0); });
    rkasAll[tahapRkas] = arr;
    perbaruiTampilanTahap();
    notif('Data rekapan berhasil disinkronkan dari Data Isian RKAS (' + arr.length + ' item)!');
  }).catch(function(err) {
    alert('Gagal sinkronisasi: ' + err.message);
  });
}

function renderRkas() {
  var tot = rkas.reduce(function(a, b) { return a + (b.total || 0); }, 0);
  var totS1 = rkas.reduce(function(a, b) { return a + (b.t1 || 0); }, 0);
  var totS2 = rkas.reduce(function(a, b) { return a + (b.t2 || 0); }, 0);
    var totSemua = tot;
  rkPagu.textContent = rp(sek.pagu);
  rkTotal.textContent = rp(tot);
  rkSisa.textContent = rp((sek.pagu || 0) - tot);

  var tahunAnggaran = sek.tahun || '2026';
  var kec = (sek.alamat || 'TOYIDITO/PULUBALA').toUpperCase();

    var infoThp = getInfoTahap();
    var bannerP3 = '<div class="box no-print" style="background:#eff6ff;border-left:4px solid #1d4ed8;margin-bottom:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">'
    + '<div><strong>DOKUMEN AKTIF: ' + infoThp.nama + '</strong><br><small style="color:#475569;">Data otomatis tersinkron dengan <b>2. Data Isian RKAS</b>. Klik tombol sinkron untuk memuat ulang data terbaru.</small></div>'
    + '<div style="display:flex;gap:6px;flex-wrap:wrap;">'
    + '<button type="button" class="btn" style="background:#16a34a;color:#fff;" onclick="sinkronDariIsian()">&#128260; Sinkron Otomatis dari Data Isian</button>'
    + (infoThp.sumber ? '<button type="button" class="btn btn-teal" onclick="salinDariTahapSebelumnya()">&#128203; Salin Data dari ' + infoThp.namaSumber + '</button>' : '')
    + '<button type="button" class="btn btn-amber" onclick="bukaPage(\'p2\', document.getElementById(\'btnMenuIsian\'))">&#9998; Edit Rincian di Data Isian</button>'
    + '</div></div>';
  var judulDokRkas = infoThp.judulDoc;
  var identitas = bannerP3 + '<div style="text-align:center;margin-bottom:10px;"><h4 style="margin:0;">' + judulDokRkas + '</h4><p style="font-size:.82rem;font-weight:700;margin:2px 0;">TAHUN ' + tahunAnggaran + '</p></div>';
  identitas += '<table style="width:auto;border:none;margin-bottom:10px;font-size:.8rem;">';
  identitas += '<tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Nama Sekolah</td><td style="border:none;padding:2px;">: ' + (sek.nama || 'SDN 4 PULUBALA').toUpperCase() + '</td></tr>';
  identitas += '<tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Desa/Kecamatan</td><td style="border:none;padding:2px;">: ' + kec + '</td></tr>';
  identitas += '<tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Kabupaten/Kota</td><td style="border:none;padding:2px;">: GORONTALO</td></tr>';
  identitas += '<tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Provinsi</td><td style="border:none;padding:2px;">: GORONTALO</td></tr>';
  identitas += '<tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Sumber Dana</td><td style="border:none;padding:2px;">: BOSP ' + tahunAnggaran + '</td></tr>';
  identitas += '</table>';
     if (tabRkas === 'standar') {
    var daftarSnp = new Array(
      { no: '01', nama: 'Pengembangan Standar Kompetensi Lulusan', kunci: 'lulusan' },
      { no: '02', nama: 'Pengembangan Standar Isi', kunci: 'standar isi' },
      { no: '03', nama: 'Pengembangan Standar Proses', kunci: 'proses' },
      { no: '04', nama: 'Pengembangan Pendidik dan Tenaga Kependidikan', kunci: 'pendidik' },
      { no: '05', nama: 'Pengembangan Sarana dan Prasarana Sekolah', kunci: 'sarana' },
      { no: '06', nama: 'Pengembangan Standar Pengelolaan', kunci: 'pengelolaan' },
      { no: '07', nama: 'Pengembangan Standar Pembiayaan', kunci: 'pembiayaan' },
      { no: '08', nama: 'Pengembangan Standar Penilaian Pendidikan', kunci: 'penilaian' }
    );

        function deteksiJenisKegiatan(x) {
      var kd = (x.kode || '').trim();
      var ur = (x.uraian || '').trim();
      var br = (x.barang || '').trim();
      var urLow = ur.toLowerCase();
      var gab = (ur + ' ' + br).toLowerCase();

      if (kd.endsWith('.0012') || gab.indexOf('alat tulis') !== -1 || gab.indexOf('atk') !== -1) {
        return { nama: 'Belanja Alat Tulis Kantor (ATK)', ringkas: true };
      }
      if (kd.endsWith('.0030') || gab.indexOf('kebersihan') !== -1 || gab.indexOf('pembersih') !== -1) {
        return { nama: 'Belanja Kebersihan dan Alat Pembersih', ringkas: true };
      }
      if (kd.endsWith('.0031') || gab.indexOf('instalasi listrik') !== -1) {
        return { nama: 'Belanja Pemeliharaan Instalasi Listrik', ringkas: true };
      }
      // Pisahkan Pemeliharaan Sarpras berdasarkan jenis pemeliharaan di uraian (Halaman, WC, Ruang Kelas, Pagar, dll.) tanpa merinci item barang
      if (kd.endsWith('.0001') || kd.startsWith('5.1.02.03') || urLow.indexOf('pemeliharaan') !== -1 || gab.indexOf('pemeliharaan sarana') !== -1 || gab.indexOf('sarpras') !== -1) {
        var namaPem = ur || 'Belanja Pemeliharaan Sarana dan Prasarana';
        if (urLow.indexOf('halaman') !== -1) namaPem = 'Pemeliharaan Halaman Sekolah';
        else if (urLow.indexOf('wc') !== -1 || urLow.indexOf('toilet') !== -1 || urLow.indexOf('kamar mandi') !== -1 || urLow.indexOf('sanitasi') !== -1) namaPem = 'Pemeliharaan WC / Kamar Mandi';
        else if (urLow.indexOf('pagar') !== -1) namaPem = 'Pemeliharaan Pagar Sekolah';
        else if (urLow.indexOf('ruang kelas') !== -1 || urLow.indexOf('gedung') !== -1 || urLow.indexOf('atap') !== -1 || urLow.indexOf('plafon') !== -1) namaPem = 'Pemeliharaan Gedung / Ruang Kelas';
        else if (urLow.indexOf('air') !== -1 || urLow.indexOf('sumur') !== -1 || urLow.indexOf('pipa') !== -1) namaPem = 'Pemeliharaan Instalasi Air';
        return { nama: namaPem, ringkas: true };
      }
      if (gab.indexOf('pulsa') !== -1 || gab.indexOf('paket data') !== -1 || gab.indexOf('internet') !== -1 || gab.indexOf('wifi') !== -1) {
        return { nama: 'Belanja Paket Data / Internet', ringkas: false };
      }
      if (gab.indexOf('ekstrakurikuler') !== -1 || gab.indexOf('pramuka') !== -1 || gab.indexOf('gerak jalan') !== -1) {
        return { nama: 'Belanja Ekstrakurikuler', ringkas: false };
      }
      if (gab.indexOf('buku') !== -1 || gab.indexOf('perpustakaan') !== -1) {
        return { nama: 'Pengadaan Buku Perpustakaan / Kurikulum Merdeka', ringkas: false };
      }
      if (gab.indexOf('laptop') !== -1 || gab.indexOf('leptop') !== -1 || gab.indexOf('komputer') !== -1 || gab.indexOf('print') !== -1 || gab.indexOf('proyektor') !== -1) {
        return { nama: 'Pengadaan Peralatan Komputer & Multimedia', ringkas: false };
      }
      if (gab.indexOf('mic') !== -1 || gab.indexOf('speaker') !== -1 || gab.indexOf('sound') !== -1 || gab.indexOf('audio') !== -1) {
        return { nama: 'Pengadaan Peralatan Audio & Sound System', ringkas: false };
      }
      if (gab.indexOf('lemari') !== -1 || gab.indexOf('meja') !== -1 || gab.indexOf('kursi') !== -1 || gab.indexOf('rak buku') !== -1 || gab.indexOf('rak sepatu') !== -1 || gab.indexOf('mebel') !== -1) {
        return { nama: 'Pengadaan Mebelair Sekolah', ringkas: false };
      }
      if (gab.indexOf('peta') !== -1 || gab.indexOf('globe') !== -1 || gab.indexOf('ipas') !== -1 || gab.indexOf('ipa') !== -1 || gab.indexOf('ips') !== -1 || gab.indexOf('mikroskop') !== -1) {
        return { nama: 'Pengadaan Alat Peraga IPAS', ringkas: false };
      }
      if (gab.indexOf('bola') !== -1 || gab.indexOf('raket') !== -1 || gab.indexOf('kasti') !== -1 || gab.indexOf('matras') !== -1 || gab.indexOf('net voli') !== -1 || gab.indexOf('net badminton') !== -1 || gab.indexOf('olahraga') !== -1 || gab.indexOf('pjok') !== -1) {
        return { nama: 'Pengadaan Alat Peraga Olahraga', ringkas: false };
      }
      return { nama: ur || br || 'Kegiatan Lainnya', ringkas: false };
    }

    var snpList = daftarSnp.map(function(d) {
      return { no: d.no, nama: d.nama, kunci: d.kunci, peg: 0, brg: 0, mod: 0, t1: 0, t2: 0, total: 0, subMap: {}, subUrut: new Array() };
    });

    var rkasUrut = rkas.slice().sort(function(a, b) { return (Number(a.id) || 0) - (Number(b.id) || 0); });

       rkasUrut.forEach(function(x) {
      var kdKeg = (x.kodeKeg || '').trim();
      var prefix2 = kdKeg.length >= 2 ? kdKeg.substring(0, 2) : '';
      var nmRaw = (x.standar || '').toLowerCase();
      var target = null;

      // 1. Prioritaskan 2 digit awal Kode Kegiatan (01 s.d. 08) agar kode 08.04.06 pasti masuk Standar 08
      if (/^0[1-8]$/.test(prefix2)) {
        target = snpList.find(function(s) { return s.no === prefix2; });
      }
      // 2. Cadangan jika kode kegiatan belum diisi, baca nama standar dari Data Isian
      if (!target) {
        for (var i = 0; i < snpList.length; i++) {
          if (nmRaw.indexOf(snpList[i].kunci) !== -1) {
            target = snpList[i];
            break;
          }
        }
      }
      if (!target) {
        var nmAsli = (x.standar || 'Standar Lainnya').trim();
        target = snpList.find(function(s) { return s.nama.toLowerCase() === nmAsli.toLowerCase(); });
        if (!target) {
          target = { no: String(snpList.length + 1).padStart(2, '0'), nama: nmAsli, kunci: '', peg: 0, brg: 0, mod: 0, t1: 0, t2: 0, total: 0, subMap: {}, subUrut: new Array() };
          snpList.push(target);
        }
      }

      var nil = Number(x.total) || 0;
      var s1 = Number(x.t1) || 0;
      var s2 = Number(x.t2) || 0;
      var klp = (x.kelompok || '');
      var isPeg = klp.startsWith('5.2.1');
      var isMod = klp.startsWith('5.2.3');

      if (isPeg) target.peg += nil;
      else if (isMod) target.mod += nil;
      else target.brg += nil;
      target.t1 += s1;
      target.t2 += s2;
      target.total += nil;

           var infoKeg = deteksiJenisKegiatan(x);
      var nmKegInduk = (x.kegiatan || '').trim();
      var keySub = (nmKegInduk ? nmKegInduk + '|' : '') + infoKeg.nama.toLowerCase();
      if (!target.subMap[keySub]) {
        var objSub = {
          kegiatan: nmKegInduk,
          nama: infoKeg.nama,
          ringkas: infoKeg.ringkas,
          brg: 0,
          mod: 0,
          total: 0,
          t1: 0,
          t2: 0,
          itemMap: {},
          itemList: new Array()
        };
        target.subMap[keySub] = objSub;
        target.subUrut.push(objSub);
      }
      var sb = target.subMap[keySub];
      if (isPeg) sb.peg += nil;
      else if (isMod) sb.mod += nil;
      else sb.brg += nil;
      sb.total += nil;
      sb.t1 += s1;
      sb.t2 += s2;

          if (!infoKeg.ringkas) {
        var nmItem = (x.barang || x.uraian || '-').trim();
        var keyIt = nmItem.toLowerCase();
        if (!sb.itemMap[keyIt]) {
          var objIt = {
            nama: nmItem,
            vol: Number(x.vol) || 1,
            satuan: (x.satuan || 'Tahun').trim(),
            harga: Number(x.harga) || nil,
            nil: 0,
            s1: 0,
            s2: 0
          };
          sb.itemMap[keyIt] = objIt;
          sb.itemList.push(objIt);
        } else {
          var exIt = sb.itemMap[keyIt];
          exIt.vol += (Number(x.vol) || 0);
          if (exIt.harga !== (Number(x.harga) || 0)) {
            exIt.vol = 1;
            exIt.satuan = 'Tahun';
          }
        }
        var it = sb.itemMap[keyIt];
        it.nil += nil;
        it.s1 += s1;
        it.s2 += s2;
        if (it.vol === 1 && it.satuan === 'Tahun') it.harga = it.nil;
      }
    });

    var bodySnp = '';
    // Baris Jumlah Total di Bagian Atas (Persis Gambar 1: 5.2 | NPH | Jumlah | Semester I | Semester II)
    bodySnp += '<tr style="font-weight:700;background:#e2e8f0;color:#111;">';
    bodySnp += '<td class="ctr"></td>';
    bodySnp += '<td class="ctr">5.2</td>';
    bodySnp += '<td></td>';
    bodySnp += '<td style="font-weight:700;">NPH (JUMLAH TOTAL ANGGARAN)</td>';
    bodySnp += '<td></td>';
    bodySnp += '<td></td>';
    bodySnp += '<td></td>';
    bodySnp += '<td class="num" style="background:#fef3c7;">' + (tot ? rp(tot) : 'Rp -') + '</td>';
    bodySnp += '<td class="num" style="background:#dbeafe;">' + (totS1 ? rp(totS1) : 'Rp -') + '</td>';
    bodySnp += '<td class="num" style="background:#dcfce7;">' + (totS2 ? rp(totS2) : 'Rp -') + '</td>';
    bodySnp += '</tr>';

        var romawiSnp = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];
    snpList.forEach(function(st, idxSt) {
      var noRomawi = romawiSnp[idxSt] || String(idxSt + 1);
      var kodeSt2 = String(st.no).padStart(2, '0');

      // Baris Induk Standar (Kolom 1: Romawi I-VIII | Kolom 2: Kode Standar 01-08)
      bodySnp += '<tr style="font-weight:700;background:#bfdbfe;color:#1e3a8a;">';
      bodySnp += '<td class="ctr">' + noRomawi + '</td>';
      bodySnp += '<td class="ctr">' + kodeSt2 + '</td>';
      bodySnp += '<td style="min-width:190px;">' + st.nama + '</td>';
      bodySnp += '<td style="min-width:230px;"></td>';
      bodySnp += '<td></td>';
      bodySnp += '<td></td>';
      bodySnp += '<td></td>';
      bodySnp += '<td class="num">' + (st.total ? rp(st.total) : 'Rp -') + '</td>';
      bodySnp += '<td class="num">' + (st.t1 ? rp(st.t1) : 'Rp -') + '</td>';
      bodySnp += '<td class="num">' + (st.t2 ? rp(st.t2) : 'Rp -') + '</td>';
      bodySnp += '</tr>';

                    // Sub-Kegiatan Berjenjang sesuai Standarnya (01.01, 01.02, ..., 05.01, 05.02, dst.)
        var urutanKegSnp = {};
        st.subUrut.forEach(function(s, i) {
          var kn = (s.kegiatan || '').trim().toLowerCase();
          if (kn && urutanKegSnp[kn] === undefined) urutanKegSnp[kn] = i;
        });
        st.subUrut.sort(function(a, b) {
          var ka = (a.kegiatan || '').trim().toLowerCase();
          var kb = (b.kegiatan || '').trim().toLowerCase();
          var posA = ka ? urutanKegSnp[ka] : 9999;
          var posB = kb ? urutanKegSnp[kb] : 9999;
          return posA - posB;
        });
        var lastKegSnp = '';
        st.subUrut.forEach(function(sb, idxSub) {
          var kodeSub = kodeSt2 + '.' + String(idxSub + 1).padStart(2, '0');
          var kegRaw = (sb.kegiatan || '').trim();
          var kegNorm = kegRaw.toLowerCase();
          if (kegRaw && kegNorm !== lastKegSnp) {
            lastKegSnp = kegNorm;
            var totKegIni = st.subUrut.filter(function(sItem) { return (sItem.kegiatan || '').trim().toLowerCase() === kegNorm; }).reduce(function(a, b) { return a + (b.total || 0); }, 0);
            var t1KegIni = st.subUrut.filter(function(sItem) { return (sItem.kegiatan || '').trim().toLowerCase() === kegNorm; }).reduce(function(a, b) { return a + (b.t1 || 0); }, 0);
            var t2KegIni = st.subUrut.filter(function(sItem) { return (sItem.kegiatan || '').trim().toLowerCase() === kegNorm; }).reduce(function(a, b) { return a + (b.t2 || 0); }, 0);
            bodySnp += '<tr style="font-weight:700;background:#dcfce7;color:#15803d;">';
            bodySnp += '<td></td><td class="ctr" style="font-size:.78rem;">' + kodeSub + '</td>';
            bodySnp += '<td style="font-size:.78rem;color:#334155;">' + st.nama + '</td>';
            bodySnp += '<td colspan="4" style="min-width:230px;color:#15803d;">&#128193; KEGIATAN: ' + kegRaw.toUpperCase() + '</td>';
            bodySnp += '<td class="num" style="color:#15803d;">' + (totKegIni ? rp(totKegIni) : 'Rp -') + '</td>';
            bodySnp += '<td class="num" style="color:#15803d;">' + (t1KegIni ? rp(t1KegIni) : 'Rp -') + '</td>';
            bodySnp += '<td class="num" style="color:#15803d;">' + (t2KegIni ? rp(t2KegIni) : 'Rp -') + '</td>';
            bodySnp += '</tr>';
          } else if (!kegRaw) {
            lastKegSnp = '';
          }
          bodySnp += '<tr style="font-weight:700;background:#eff6ff;color:#1e40af;">';
          bodySnp += '<td></td>';
          bodySnp += '<td class="ctr" style="font-size:.78rem;">' + kodeSub + '</td>';
          bodySnp += '<td style="font-size:.78rem;color:#334155;">' + (kegRaw ? '' : st.nama) + '</td>';
          bodySnp += '<td style="min-width:230px;' + (kegRaw ? 'padding-left:14px;' : '') + 'color:#1e40af;">' + (kegRaw ? '&#9656; ' : '') + sb.nama + '</td>';
        bodySnp += '<td class="ctr">' + (sb.ringkas ? '1' : '') + '</td>';
        bodySnp += '<td class="ctr">' + (sb.ringkas ? 'Tahun' : '') + '</td>';
        bodySnp += '<td class="num">' + (sb.ringkas && sb.total ? rp(sb.total) : '') + '</td>';
        bodySnp += '<td class="num">' + (sb.total ? rp(sb.total) : 'Rp -') + '</td>';
        bodySnp += '<td class="num">' + (sb.t1 ? rp(sb.t1) : 'Rp -') + '</td>';
        bodySnp += '<td class="num">' + (sb.t2 ? rp(sb.t2) : 'Rp -') + '</td>';
        bodySnp += '</tr>';

        if (!sb.ringkas) {
          sb.itemList.forEach(function(it, idxIt) {
            var kodeItemSub = kodeSub + '.' + String(idxIt + 1).padStart(2, '0');
            bodySnp += '<tr>';
            bodySnp += '<td></td>';
            bodySnp += '<td class="ctr" style="font-size:.73rem;color:#64748b;">' + kodeItemSub + '</td>';
            bodySnp += '<td></td>';
            bodySnp += '<td style="padding-left:20px;min-width:230px;">&bull; ' + it.nama + '</td>';
            bodySnp += '<td class="ctr">' + it.vol + '</td>';
            bodySnp += '<td class="ctr">' + it.satuan + '</td>';
            bodySnp += '<td class="num">' + (it.harga ? rp(it.harga) : 'Rp -') + '</td>';
            bodySnp += '<td class="num">' + (it.nil ? rp(it.nil) : 'Rp -') + '</td>';
            bodySnp += '<td class="num">' + (it.s1 ? rp(it.s1) : 'Rp -') + '</td>';
            bodySnp += '<td class="num">' + (it.s2 ? rp(it.s2) : 'Rp -') + '</td>';
            bodySnp += '</tr>';
          });
        }
      });
    });

    // Baris Jumlah Total Bawah
    bodySnp += '<tr style="font-weight:700;background:#fef08a;color:#111;">';
    bodySnp += '<td colspan="7" class="ctr">JUMLAH TOTAL ANGGARAN PER STANDAR</td>';
    bodySnp += '<td class="num">' + (tot ? rp(tot) : 'Rp -') + '</td>';
    bodySnp += '<td class="num">' + (totS1 ? rp(totS1) : 'Rp -') + '</td>';
    bodySnp += '<td class="num">' + (totS2 ? rp(totS2) : 'Rp -') + '</td>';
    bodySnp += '</tr>';

    var theadSnp = '<thead>'
      + '<tr><th rowspan="2">NO</th><th rowspan="2">KODE REKENING</th><th rowspan="2">PROGRAM KEGIATAN (SNP)</th><th rowspan="2">Uraian</th><th colspan="3">RINCIAN PERHITUNGAN</th><th rowspan="2">JUMLAH<br>(Rp)</th><th colspan="2">SEMESTER</th></tr>'
      + '<tr><th>VOLUME</th><th>SATUAN</th><th>HARGA SATUAN</th><th>I</th><th>II</th></tr>'
      + '<tr style="background:#e2e8f0;font-size:.74rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th><th class="ctr">8</th><th class="ctr">9</th><th class="ctr">10</th></tr>'
      + '</thead>';

    var judulSnp = identitas.replace(judulDokRkas, 'REKAPITULASI ANGGARAN BERDASARKAN 8 STANDAR NASIONAL PENDIDIKAN (' + infoThp.nama + ')');
    var tabelSnp = '<div style="overflow-x:auto;"><table>' + theadSnp + '<tbody>' + bodySnp + '</tbody></table></div>';
      var nmKomiteSnp = (sek.komite || 'YASIN MOPANGGA').toUpperCase();
  var nmBendSnp = (sek.bendahara || 'SRI WIWIN S HUSAIN S.Pd').toUpperCase();
  var nipBendSnp = sek.nipBend || '19830323 202221 2 030';
  var nmKepsekSnp = (sek.kepsek || 'ANTON NAPU S.Pd').toUpperCase();
  var nipKepsekSnp = sek.nipKepsek || '19670628 199504 1 001';
  var nmVerifSnp = sek.verifikator || 'SRI KILAN PAKAYA, S.Pd.M.Pd';
  var nipVerifSnp = sek.nipVerifikator || '198104272009012003';
  var ttdSnp = '<div style="margin-top:24px;font-size:.82rem;">'
    + '<div style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:12px;">'
    + '<div><br>Mengetahui,<br>Komite Sekolah<div style="height:60px;"></div><u><b>' + nmKomiteSnp + '</b></u></div>'
    + '<div><br><br>Bendahara BOS<div style="height:60px;"></div><u><b>' + nmBendSnp + '</b></u><br>NIP. ' + nipBendSnp + '</div>'
    + '<div>Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' + tahunAnggaran + '<br><br>Kepala Sekolah<div style="height:60px;"></div><u><b>' + nmKepsekSnp + '</b></u><br>NIP. ' + nipKepsekSnp + '</div>'
    + '</div>'
    + '<div style="text-align:center;margin-top:22px;">Mengetahui,<br>Verifikator<div style="height:60px;"></div><u><b>' + nmVerifSnp + '</b></u><br>NIP. ' + nipVerifSnp + '</div>'
    + '</div>';
  cetakRkas.innerHTML = judulSnp + tabelSnp + ttdSnp;

    return;
  }

     if (tabRkas !== 'rkas2') {
    var grupList2 = new Array(
      { no: '1', kode: '5.2.1', judul: 'Belanja Pegawai', subKode: '5.2.1.1', subJudul: 'Belanja Pegawai Dana Bos' },
      { no: '2', kode: '5.2.2', judul: 'Belanja Barang dan Jasa Dana Bos', subKode: '5.2.2.1', subJudul: 'Belanja Barang dan Jasa' },
      { no: '3', kode: '5.2.3', judul: 'Belanja Modal Dana Bos', subKode: '5.2.3.1', subJudul: 'Belanja Modal Peralatan, Mesin & Buku' }
    );

     function getSubGrup522(kode, nama) {
  var k = (kode || '').trim();
  var nm = (nama || '').toLowerCase();
      if (nm.indexOf('honorarium') !== -1 || nm.indexOf('narasumber') !== -1 || nm.indexOf('pelatih') !== -1) {
    return { urut: 7, kode: '5.2.2.7', judul: 'Belanja Honorarium / Jasa Narasumber' };
  }
  if (nm.indexOf('pemeliharaan') !== -1 || nm.indexOf('perawatan') !== -1 || k.endsWith('.0001') || k.endsWith('.0031') || k.startsWith('5.1.02.03')) {
    return { urut: 8, kode: '5.2.2.8', judul: 'Belanja Pemeliharaan dan Perawatan' };
  }

  if (nm.indexOf('sewa mobilitas') !== -1 || nm.indexOf('sewa kendaraan') !== -1 || nm.indexOf('mobilitas darat') !== -1 || k.endsWith('.0123')) {
    return { urut: 9, kode: '5.2.2.9', judul: 'Belanja Sewa Mobilitas' };
  }
  if (nm.indexOf('makan') !== -1 || nm.indexOf('minum') !== -1 || k.endsWith('.0052') || k.endsWith('.0055')) {
    return { urut: 6, kode: '5.2.2.6', judul: 'Belanja Makanan dan Minuman' };
  }
  if (nm.indexOf('ekstrakurikuler') !== -1 || nm.indexOf('pramuka') !== -1 || nm.indexOf('lomba') !== -1 || nm.indexOf('o2sn') !== -1 || nm.indexOf('gerak jalan') !== -1 || nm.indexOf('kegiatan siswa') !== -1) {
    return { urut: 4, kode: '5.2.2.4', judul: 'Belanja Kegiatan Siswa' };
  }
  if (nm.indexOf('perjalanan dinas') !== -1 || nm.indexOf('transport') !== -1 || k.endsWith('.0003')) {
    return { urut: 5, kode: '5.2.2.5', judul: 'Belanja Perjalanan Dinas' };
  }
  if (nm.indexOf('cetak') !== -1 || nm.indexOf('penggandaan') !== -1 || nm.indexOf('fotokopi') !== -1 || nm.indexOf('spanduk') !== -1 || nm.indexOf('jilid') !== -1 || k.endsWith('.0026')) {
    return { urut: 3, kode: '5.2.2.3', judul: 'Belanja Cetak dan Penggandaan' };
  }
  if (nm.indexOf('listrik') !== -1 || nm.indexOf('internet') !== -1 || nm.indexOf('pulsa') !== -1 || nm.indexOf('kuota') !== -1 || k.endsWith('.0059') || k.endsWith('.0060') || k.endsWith('.0061') || k.endsWith('.0063')) {
    return { urut: 2, kode: '5.2.2.2', judul: 'Belanja Jasa Kantor' };
  }
  return { urut: 1, kode: '5.2.2.1', judul: 'Belanja Bahan Habis Pakai' };
}

function renderBarisRekening(daftarRek, isPegawai) {
  var html = '';
  daftarRek.forEach(function(rk) {
    var subList = Object.values(rk.subMap);
    var s0 = subList[0];
    var totVol = subList.reduce(function(a, b) { return a + (Number(b.vol) || 0); }, 0);
    var satSama = subList.length === 1 && s0 && s0.hrgSama && Math.round(totVol * s0.harga) === Math.round(rk.total);

    var tampilVol = satSama ? totVol : 1;
    var tampilSat = satSama ? s0.satuan : 'Tahun';
    var tampilHrg = satSama ? rp(s0.harga) : rp(rk.total);

    var infoSalahRek = rk.salahRekInfo
      ? '<div style="color:#dc2626;font-size:.74rem;font-weight:700;margin-top:3px;cursor:pointer;text-decoration:underline;" onclick="perbaikiKodeRekRekap(\'' + encodeURIComponent(rk.namaUtama) + '\',\'' + rk.salahRekInfo.kodeBenar + '\')" title="Klik untuk menyeragamkan kode rekening semua item ini di Firebase">&#9888; Salah Kode Rek (' + rk.salahRekInfo.daftarSalah + ') &rarr; Seharusnya ' + rk.salahRekInfo.kodeBenar + ' (Klik untuk Perbaiki Semua)</div>'
      : '';
    html += '<tr style="font-weight:500;background:' + (rk.salahRekInfo ? '#fef2f2' : '#ffffff') + ';">';
    html += '<td></td>';
    html += '<td class="ctr" style="font-size:.78rem;color:' + (rk.salahRekInfo ? '#dc2626' : '#334155') + ';">' + (rk.kodeKegSnp || rk.kode) + '</td>';
    html += '<td style="font-size:.78rem;color:#334155;min-width:170px;">' + (rk.namaStandar || '-') + '</td>';
    html += '<td style="min-width:240px;">' + rk.namaUtama + infoSalahRek + '</td>';
    html += '<td class="ctr">' + tampilVol + '</td>';
    html += '<td class="ctr">' + tampilSat + '</td>';
    html += '<td class="num">' + tampilHrg + '</td>';
    html += '<td class="num">' + (rk.total ? rp(rk.total) : 'Rp -') + '</td>';
    html += '<td class="num">' + (rk.t1 ? rp(rk.t1) : 'Rp -') + '</td>';
    html += '<td class="num">' + (rk.t2 ? rp(rk.t2) : 'Rp -') + '</td></tr>';
  });
  return html;
}

      var body2 = '<tr style="font-weight:700;background:#f59e0b;color:#111;">';
  body2 += '<td class="ctr"></td><td></td><td></td><td>NPH</td><td></td><td></td><td></td>';
  body2 += '<td class="num">' + rp(tot) + '</td><td class="num">' + rp(totS1) + '</td><td class="num">' + rp(totS2) + '</td></tr>';

  grupList2.forEach(function(g) {
    var items = rkas.filter(function(x) { return (x.kelompok || '').startsWith(g.kode); });
    var gTot = items.reduce(function(a, b) { return a + (b.total || 0); }, 0);
    var gS1 = items.reduce(function(a, b) { return a + (b.t1 || 0); }, 0);
    var gS2 = items.reduce(function(a, b) { return a + (b.t2 || 0); }, 0);

    body2 += '<tr style="font-weight:700;background:#cbd5e1;">';
    body2 += '<td class="ctr">' + g.no + '</td><td>' + g.kode + '</td><td></td><td>' + g.judul + '</td><td></td><td></td><td></td>';
    body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td><td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td><td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';

          // Pisahkan setiap KEGIATAN yang berbeda meski KODE REKENING sama (kecuali Pegawai, Perjalanan Dinas, Ekstrakurikuler)
      var rekMap = {};
      items.forEach(function(x, idx) {
                  var kodeKey = (x.kode || '-').trim();
      var urutItem = Number(x.id) || idx;
      var namaKeg = (x.uraian || x.barang || '-').trim();
      var nmLow = (namaKeg + ' ' + (x.barang || '')).toLowerCase();

      var isPerjadin = (kodeKey === '5.1.02.04.01.0003' || kodeKey === '5.1.02.02.01.0003' || kodeKey.endsWith('.0003') || nmLow.indexOf('perjalanan dinas') !== -1 || nmLow.indexOf('transport') !== -1 || nmLow.indexOf('rekonsiliasi dana bos') !== -1);
      var gabungSatuRek = (g.kode === '5.2.1') || kodeKey.endsWith('.0123') || isPerjadin;

      var normaKeg = namaKeg.toLowerCase();
      if (nmLow.indexOf('alat tulis kantor') !== -1 || nmLow.indexOf('atk') !== -1) normaKeg = 'belanja alat tulis kantor (atk)';
      else if (nmLow.indexOf('internet') !== -1 || nmLow.indexOf('pulsa') !== -1 || nmLow.indexOf('kuota') !== -1) normaKeg = 'belanja jasa internet / pulsa data';
      else if (nmLow.indexOf('cetak') !== -1 || nmLow.indexOf('penggandaan') !== -1 || nmLow.indexOf('fotokopi') !== -1 || nmLow.indexOf('spanduk') !== -1) normaKeg = 'belanja cetak dan penggandaan';
      else if (isPerjadin) normaKeg = 'belanja perjalanan dinas dalam daerah';
      else if (nmLow.indexOf('kebersihan') !== -1) normaKeg = 'belanja alat/bahan untuk kegiatan kantor-bahan kebersihan';
      else if (nmLow.indexOf('obat') !== -1 || nmLow.indexOf('uks') !== -1) normaKeg = 'belanja obat-obatan';
      else if (nmLow.indexOf('listrik') !== -1) normaKeg = 'belanja tagihan listrik';

            var noStdItem = (typeof getNoStdItem === 'function') ? String(getNoStdItem(x)) : ((x.kodeKeg || '').substring(0, 2) || '00');
      var namaStdItem = (typeof getNamaStdItem === 'function') ? getNamaStdItem(x) : (x.standar || '-');
      var kode6Item = (x.kodeKeg || '').trim() || (noStdItem.length === 2 ? (noStdItem + '.01') : kodeKey);
      var kunciGrup = noStdItem + '||' + (isPerjadin ? 'REK_PERJADIN' : (gabungSatuRek ? kodeKey : ('JENIS||' + normaKeg)));
      var namaInduk = isPerjadin ? 'Belanja Perjalanan Dinas Dalam Daerah' : namaKeg;

      var kodeSeharusnya = '';
      if (normaKeg === 'belanja jasa internet / pulsa data') kodeSeharusnya = '5.1.02.02.01.0059';
      else if (normaKeg === 'belanja cetak dan penggandaan') kodeSeharusnya = '5.1.02.01.01.0026';
      else if (normaKeg === 'belanja alat tulis kantor (atk)') kodeSeharusnya = '5.1.02.01.01.0024';
      else if (isPerjadin) kodeSeharusnya = '5.1.02.04.01.0003';

      if (!rekMap[kunciGrup]) {
        rekMap[kunciGrup] = {
          kode: kodeSeharusnya || kodeKey,
          kodeKegSnp: kode6Item,
          namaStandar: namaStdItem,
          namaUtama: namaInduk,
          urutInput: urutItem,
          salahRekInfo: null,
          total: 0,
            t1: 0,
            t2: 0,
            subMap: {}
          };
        } else if (urutItem < rekMap[kunciGrup].urutInput) {
          rekMap[kunciGrup].urutInput = urutItem;
        }

        var rk = rekMap[kunciGrup];
        rk.total += (Number(x.total) || 0);
        rk.t1 += (Number(x.t1) || 0);
        rk.t2 += (Number(x.t2) || 0);
   if (kodeSeharusnya && kodeKey !== kodeSeharusnya) {
     if (!rk.salahRekInfo) rk.salahRekInfo = { kodeBenar: kodeSeharusnya, daftarSalah: kodeKey };
     else if (rk.salahRekInfo.daftarSalah.indexOf(kodeKey) === -1) rk.salahRekInfo.daftarSalah += ', ' + kodeKey;
   }
              var isCetakPenggandaan = (kodeSeharusnya === '5.1.02.01.01.0026' || kodeKey.endsWith('.0026'));
      var brgRaw = (x.barang || x.uraian || '-').trim();
      var labelSub = gabungSatuRek ? brgRaw : namaKeg;
      if (isCetakPenggandaan) {
        var bLow = (brgRaw + ' ' + namaKeg).toLowerCase();
        labelSub = (bLow.indexOf('spanduk') !== -1 || bLow.indexOf('baliho') !== -1) ? 'Cetak Spanduk' : ((bLow.indexOf('penggandaan') !== -1 || bLow.indexOf('fotokopi') !== -1 || bLow.indexOf('soal') !== -1) ? 'Penggandaan Soal / Fotokopi' : brgRaw);
      }
      var satItem = (x.satuan || 'Paket').trim();
      var hrgItem = Number(x.harga) || 0;
      var subKunci = labelSub.toLowerCase();

        if (!rk.subMap[subKunci]) {
          rk.subMap[subKunci] = {
            kode: kodeKey,
            nama: labelSub,
            vol: 0,
            satuan: satItem,
            harga: hrgItem,
            hrgSama: true,
            total: 0,
            t1: 0,
            t2: 0
          };
        } else {
          if (rk.subMap[subKunci].harga !== hrgItem || rk.subMap[subKunci].satuan.toLowerCase() !== satItem.toLowerCase()) {
            rk.subMap[subKunci].hrgSama = false;
          }
        }
        rk.subMap[subKunci].vol += (Number(x.vol) || 0);
        rk.subMap[subKunci].total += (Number(x.total) || 0);
        rk.subMap[subKunci].t1 += (Number(x.t1) || 0);
        rk.subMap[subKunci].t2 += (Number(x.t2) || 0);
      });

      var daftarRek = Object.values(rekMap).sort(function(a, b) {
        return a.urutInput - b.urutInput;
      });

           if (g.kode === '5.2.2') {
        // Pilah ke sub-kelompok 5.1.2.01, 5.2.2.03, 5.2.2.06, dll.
        var subKelompokMap = {};
        daftarRek.forEach(function(rk) {
              var sg = getSubGrup522(rk.kode, rk.namaUtama);
          var keySg = sg.urut + '||' + sg.kode;
          if (!subKelompokMap[keySg]) {
            subKelompokMap[keySg] = { urut: sg.urut, kode: sg.kode, judul: sg.judul, total: 0, t1: 0, t2: 0, rekList: new Array() };
          }
          subKelompokMap[keySg].total += rk.total;
          subKelompokMap[keySg].t1 += rk.t1;
          subKelompokMap[keySg].t2 += rk.t2;
          subKelompokMap[keySg].rekList.push(rk);
        });

        var daftarSubKel = Object.values(subKelompokMap).sort(function(a, b) { return a.urut - b.urut; });
        daftarSubKel.forEach(function(sk) {
                  if (sk.kode) {
          body2 += '<tr style="font-weight:700;background:#dcfce7;">';
          body2 += '<td></td><td class="ctr">' + sk.kode + '</td><td></td><td>' + sk.judul + '</td>';
          body2 += '<td class="ctr">1</td><td class="ctr">Tahun</td><td class="num">' + rp(sk.total) + '</td>';
          body2 += '<td class="num">' + rp(sk.total) + '</td><td class="num">' + (sk.t1 ? rp(sk.t1) : 'Rp -') + '</td><td class="num">' + (sk.t2 ? rp(sk.t2) : 'Rp -') + '</td></tr>';
        }
        body2 += renderBarisRekening(sk.rekList, false);
      });
    } else if (g.kode === '5.2.3') {
      // Pilah Belanja Modal menjadi 5 kategori & uraikan per Standar (SNP)
            body2 += '<td></td><td class="ctr">' + g.subKode + '</td><td></td><td>' + g.subJudul + '</td><td></td><td></td><td></td>';
            body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td><td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td><td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';

      function getKatModal(x) {
        var nm = ((x.barang || '') + ' ' + (x.uraian || '')).toLowerCase();
        if (nm.indexOf('buku') !== -1 || nm.indexOf('perpustakaan') !== -1) {
          return { urut: 1, kode: '5.2.05.01.01.0001', judul: 'Belanja Modal Aset Tetap Lainnya (Buku)' };
        }
        if (nm.indexOf('lemari') !== -1 || nm.indexOf('meja') !== -1 || nm.indexOf('kursi') !== -1 || nm.indexOf('rak ') !== -1) {
          return { urut: 3, kode: '5.2.02.05.02.0001', judul: 'Belanja Modal Mebelair' };
        }
        if (nm.indexOf('peta') !== -1 || nm.indexOf('globe') !== -1 || nm.indexOf('ipas') !== -1 || nm.indexOf('ipa') !== -1 || nm.indexOf('ips') !== -1 || nm.indexOf('torso') !== -1) {
          return { urut: 4, kode: '5.2.02.08.01.0011', judul: 'Belanja Modal Alat Peraga IPAS' };
        }
        if (nm.indexOf('bola') !== -1 || nm.indexOf('raket') !== -1 || nm.indexOf('kasti') !== -1 || nm.indexOf('matras') !== -1 || nm.indexOf('net ') !== -1 || nm.indexOf('olahraga') !== -1 || nm.indexOf('pjok') !== -1) {
          return { urut: 5, kode: '5.2.02.08.03.0001', judul: 'Belanja Modal Alat Peraga Olahraga' };
        }
        return { urut: 2, kode: '5.2.02.10.01.0002', judul: 'Belanja Modal Peralatan dan Mesin' };
      }

      var modalMap = {};
      items.forEach(function(x) {
        var kat = getKatModal(x);
        var noStdM = (typeof getNoStdItem === 'function') ? String(getNoStdItem(x)) : ((x.kodeKeg || '').substring(0, 2) || '00');
        var namaStdM = (typeof getNamaStdItem === 'function') ? getNamaStdItem(x) : (x.standar || '-');
        var kode6M = (x.kodeKeg || '').trim() || (noStdM.length === 2 ? (noStdM + '.01') : kat.kode);
        var keyM = kat.urut + '||' + noStdM + '||' + kat.judul;
        if (!modalMap[keyM]) {
          modalMap[keyM] = { urut: kat.urut, kode: kat.kode, kodeKegSnp: kode6M, namaStandar: namaStdM, namaUtama: kat.judul, total: 0, t1: 0, t2: 0, subMap: {} };
        }
        var mk = modalMap[keyM];
        mk.total += (Number(x.total) || 0);
        mk.t1 += (Number(x.t1) || 0);
        mk.t2 += (Number(x.t2) || 0);
          var labelItem = (x.barang || x.uraian || '-').trim();
          var satItem = (x.satuan || 'Buah').trim();
          var hrgItem = Number(x.harga) || 0;
          var subKunci = labelItem.toLowerCase() + '||' + satItem.toLowerCase();

          if (!mk.subMap[subKunci]) {
            mk.subMap[subKunci] = { kode: kat.kode, nama: labelItem, vol: 0, satuan: satItem, harga: hrgItem, hrgSama: true, total: 0, t1: 0, t2: 0 };
          } else if (mk.subMap[subKunci].harga !== hrgItem) {
            mk.subMap[subKunci].hrgSama = false;
          }
          mk.subMap[subKunci].vol += (Number(x.vol) || 0);
          mk.subMap[subKunci].total += (Number(x.total) || 0);
          mk.subMap[subKunci].t1 += (Number(x.t1) || 0);
          mk.subMap[subKunci].t2 += (Number(x.t2) || 0);
        });

        var daftarModal = Object.values(modalMap).sort(function(a, b) { return a.urut - b.urut; });
        body2 += renderBarisRekening(daftarModal, true);
      } else {
        body2 += '<tr style="font-weight:700;background:#e2e8f0;">';
        body2 += '<td></td><td>' + g.subKode + '</td><td>' + g.subJudul + '</td><td></td><td></td><td></td>';
        body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td><td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td><td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';
        body2 += renderBarisRekening(daftarRek, g.kode === '5.2.1');
      }
    });

        // Baris Total Keseluruhan di Bagian Bawah Tabel RKAS 2
    body2 += '<tr style="font-weight:700;background:#fef08a;color:#111;">';
    body2 += '<td></td><td></td><td></td><td>Jumlah Belanja (Pegawai+Barang dan Jasa + Modal)</td><td></td><td></td><td></td>';
    body2 += '<td class="num">' + (tot ? rp(tot) : 'Rp -') + '</td>';
    body2 += '<td class="num">' + (totS1 ? rp(totS1) : 'Rp -') + '</td>';
    body2 += '<td class="num">' + (totS2 ? rp(totS2) : 'Rp -') + '</td></tr>';

      var thead2 = '<thead>';
  thead2 += '<tr><th rowspan="2">NO.</th><th rowspan="2">KODE REKENING</th><th rowspan="2">PROGRAM KEGIATAN (SNP)</th><th colspan="4">URAIAN</th><th rowspan="2">JUMLAH<br>(Rp)</th><th colspan="2">TAHAP</th></tr>';
  thead2 += '<tr><th>URAIAN BELANJA</th><th>VOL.</th><th>SATUAN</th><th>HARGA SATUAN</th><th>I</th><th>II</th></tr>';
  thead2 += '<tr style="background:#e2e8f0;font-size:.74rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th><th class="ctr">8</th><th class="ctr">9</th><th class="ctr">10</th></tr>';
  thead2 += '</thead>';

    // Datum & Tanda Tangan Khusus RKAS 2 (Komite, Bendahara BOS, Kepala Sekolah, Verifikator)
    var nmKomite = (sek.komite || 'YASIN MOPANGGA').toUpperCase();
    var nmBend = (sek.bendahara || 'SRI WIWIN S HUSAIN S.Pd').toUpperCase();
    var nipBend = sek.nipBend || '19830323 202221 2 030';
    var nmKepsek = (sek.kepsek || 'ANTON NAPU S.Pd').toUpperCase();
    var nipKepsek = sek.nipKepsek || '19670628 199504 1 001';
    var nmVerif = sek.verifikator || 'SRI KILAN PAKAYA, S.Pd.M.Pd';
    var nipVerif = sek.nipVerifikator || '198104272009012003';
    var ttdRkas2 = '<div style="margin-top:24px;font-size:.82rem;">';
    ttdRkas2 += '<div style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:12px;">';
    ttdRkas2 += '<div><br>Mengetahui,<br>Komite Sekolah<div style="height:60px;"></div><u><b>' + nmKomite + '</b></u></div>';
    ttdRkas2 += '<div><br><br>Bendahara BOS<div style="height:60px;"></div><u><b>' + nmBend + '</b></u><br>NIP. ' + nipBend + '</div>';
    ttdRkas2 += '<div>Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' + tahunAnggaran + '<br><br>Kepala Sekolah<div style="height:60px;"></div><u><b>' + nmKepsek + '</b></u><br>NIP. ' + nipKepsek + '</div>';
    ttdRkas2 += '</div>';
    ttdRkas2 += '<div style="text-align:center;margin-top:22px;">Mengetahui,<br>Verifikator<div style="height:60px;"></div><u><b>' + nmVerif + '</b></u><br>NIP. ' + nipVerif + '</div>';
    ttdRkas2 += '</div>';

    var tabelRkas2 = '<div style="overflow-x:auto;"><table>' + thead2 + '<tbody>' + body2 + '</tbody></table></div>';
    cetakRkas.innerHTML = identitas + tabelRkas2 + ttdRkas2;
    return;
  }

    // --- TAB 2: RKAS 2 (Rekap Jenis Belanja Gabungan Seluruh Standar) ---
  var grupList2 = new Array(
    { no: '1', kode: '5.2.1', judul: 'Belanja Pegawai', subKode: '5.2.1.1', subJudul: 'Belanja Pegawai Dana Bos' },
    { no: '2', kode: '5.2.2', judul: 'Belanja Barang dan Jasa Dana Bos', subKode: '5.2.2.1', subJudul: 'Belanja Barang dan Jasa' },
    { no: '3', kode: '5.2.3', judul: 'Belanja Modal Dana Bos', subKode: '5.2.3.1', subJudul: 'Belanja Modal Peralatan, Mesin & Buku' }
  );

  function getSubGrupJenis(kodeRek) {
    var k = (kodeRek || '').trim();
    if (k === '5.1.02.01.01.0012' || k === '5.1.02.01.01.0024' || k === '5.1.02.01.01.0030' || k === '5.1.02.01.01.0037' || k.endsWith('.0012') || k.endsWith('.0024') || k.endsWith('.0030') || k.endsWith('.0037')) {
      return { urut: 1, kode: '5.1.2.01', judul: 'Belanja Bahan Habis Pakai' };
    }
    if (k === '5.1.02.02.01.0059' || k === '5.1.02.02.01.0061' || k === '5.1.02.02.01.0060' || k === '5.1.02.02.01.0063') {
      return { urut: 2, kode: '5.2.2.03', judul: 'Belanja Jasa Kantor' };
    }
    if (k === '5.1.02.01.01.0026' || k.endsWith('.0026')) {
      return { urut: 3, kode: '5.2.2.06', judul: 'Belanja Cetak dan Penggandaan' };
    }
    if (k === '5.1.02.01.01.0001' || k === '5.1.02.01.01.0031' || k.endsWith('.0031') || k.startsWith('5.1.02.03')) {
      return { urut: 5, kode: '5.2.2.20', judul: 'Belanja Pemeliharaan dan Perawatan' };
    }
    return { urut: 4, kode: '', judul: '' };
  }

  function renderBarisJenis(daftarRek, isPegawai) {
    var html = '';
    daftarRek.forEach(function(rk) {
      var subList = Object.values(rk.subMap);
         var wajibJabarkan = isPegawai || rk.kode.startsWith('5.2.') || rk.kode.endsWith('.0123') || rk.kode === '5.1.02.01.01.0026';
      if (!wajibJabarkan) {
        var s0 = subList[0];
        var totVol = subList.reduce(function(a, b) { return a + (Number(b.vol) || 0); }, 0);
        var satSama = subList.length === 1 && s0 && s0.hrgSama && Math.round(totVol * s0.harga) === Math.round(rk.total);
        var tampilVol = satSama ? totVol : 1;
        var tampilSat = satSama ? s0.satuan : 'Tahun';
        var tampilHrg = satSama ? rp(s0.harga) : rp(rk.total);
        var infoSalahRek = rk.salahRekInfo
          ? '<div style="color:#dc2626;font-size:.74rem;font-weight:700;margin-top:3px;cursor:pointer;text-decoration:underline;" onclick="perbaikiKodeRekRekap(\'' + encodeURIComponent(rk.namaUtama) + '\',\'' + rk.salahRekInfo.kodeBenar + '\')">&#9888; Salah Kode Rek (' + rk.salahRekInfo.daftarSalah + ') &rarr; Seharusnya ' + rk.salahRekInfo.kodeBenar + ' (Klik Perbaiki)</div>'
          : '';
        html += '<tr style="font-weight:600;background:' + (rk.salahRekInfo ? '#fef2f2' : '#ffffff') + ';">';
        html += '<td></td><td class="ctr" style="color:' + (rk.salahRekInfo ? '#dc2626' : '#111') + ';">' + rk.kode + '</td>';
        html += '<td style="min-width:240px;">' + rk.namaUtama + infoSalahRek + '</td>';
        html += '<td class="ctr">' + tampilVol + '</td>';
        html += '<td class="ctr">' + tampilSat + '</td>';
        html += '<td class="num">' + tampilHrg + '</td>';
        html += '<td class="num">' + (rk.total ? rp(rk.total) : 'Rp -') + '</td>';
        html += '<td class="num">' + (rk.t1 ? rp(rk.t1) : 'Rp -') + '</td>';
        html += '<td class="num">' + (rk.t2 ? rp(rk.t2) : 'Rp -') + '</td></tr>';
      } else {
        html += '<tr style="font-weight:700;background:#fef3c7;">';
        html += '<td></td><td class="ctr">' + rk.kode + '</td>';
        html += '<td style="min-width:240px;">' + rk.namaUtama + '</td>';
        html += '<td class="ctr">1</td><td class="ctr">Tahun</td>';
        html += '<td class="num">' + rp(rk.total) + '</td>';
        html += '<td class="num">' + (rk.total ? rp(rk.total) : 'Rp -') + '</td>';
        html += '<td class="num">' + (rk.t1 ? rp(rk.t1) : 'Rp -') + '</td>';
        html += '<td class="num">' + (rk.t2 ? rp(rk.t2) : 'Rp -') + '</td></tr>';
        subList.forEach(function(s) {
          html += '<tr><td></td><td class="ctr" style="color:#64748b;font-size:.75rem;">' + rk.kode + '</td>';
          html += '<td style="padding-left:18px;">- ' + s.nama + '</td>';
          html += '<td class="ctr">' + (s.hrgSama ? s.vol : 1) + '</td>';
          html += '<td class="ctr">' + (s.hrgSama ? s.satuan : 'Tahun') + '</td>';
          html += '<td class="num">' + (s.hrgSama ? rp(s.harga) : rp(s.total)) + '</td>';
          html += '<td class="num">' + (s.total ? rp(s.total) : 'Rp -') + '</td>';
          html += '<td class="num">' + (s.t1 ? rp(s.t1) : 'Rp -') + '</td>';
          html += '<td class="num">' + (s.t2 ? rp(s.t2) : 'Rp -') + '</td></tr>';
        });
      }
    });
    return html;
  }

  var body2 = '<tr style="font-weight:700;background:#f59e0b;color:#111;">';
  body2 += '<td class="ctr"></td><td></td><td>NPH</td><td></td><td></td><td></td>';
  body2 += '<td class="num">' + (totSemua ? rp(totSemua) : 'Rp -') + '</td>';
  body2 += '<td class="num">' + (totS1 ? rp(totS1) : 'Rp -') + '</td>';
  body2 += '<td class="num">' + (totS2 ? rp(totS2) : 'Rp -') + '</td></tr>';

  grupList2.forEach(function(g) {
    var items = rkas.filter(function(x) { return (x.kelompok || '').startsWith(g.kode); });
    var gTot = items.reduce(function(a, b) { return a + (b.total || 0); }, 0);
    var gS1 = items.reduce(function(a, b) { return a + (b.t1 || 0); }, 0);
    var gS2 = items.reduce(function(a, b) { return a + (b.t2 || 0); }, 0);

    body2 += '<tr style="font-weight:700;background:#848b53;color:#111;">';
    body2 += '<td class="ctr">' + g.no + '</td><td class="ctr">' + g.kode + '</td><td>' + g.judul + '</td><td></td><td></td><td></td>';
    body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td>';
    body2 += '<td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td>';
    body2 += '<td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';

    if (g.kode === '5.2.3') {
      body2 += '<tr style="font-weight:700;background:#e2e8f0;"><td></td><td>' + g.subKode + '</td><td>' + g.subJudul + '</td><td></td><td></td><td></td>';
      body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td><td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td><td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';
      var modalMap = {};
      items.forEach(function(x) {
        var nm = ((x.barang || '') + ' ' + (x.uraian || '')).toLowerCase();
        var kat = (nm.indexOf('buku') !== -1 || nm.indexOf('perpustakaan') !== -1) ? { urut: 1, kode: '5.2.05.01.01.0001', judul: 'Belanja Modal Aset Tetap Lainnya (Buku)' }
          : ((nm.indexOf('lemari') !== -1 || nm.indexOf('meja') !== -1 || nm.indexOf('kursi') !== -1 || nm.indexOf('rak ') !== -1) ? { urut: 3, kode: '5.2.02.05.02.0001', judul: 'Belanja Modal Mebelair' }
          : ((nm.indexOf('peta') !== -1 || nm.indexOf('globe') !== -1 || nm.indexOf('ipas') !== -1 || nm.indexOf('ipa') !== -1 || nm.indexOf('ips') !== -1 || nm.indexOf('torso') !== -1) ? { urut: 4, kode: '5.2.02.08.01.0011', judul: 'Belanja Modal Alat Peraga IPAS' }
          : ((nm.indexOf('bola') !== -1 || nm.indexOf('matras') !== -1 || nm.indexOf('olahraga') !== -1 || nm.indexOf('pjok') !== -1) ? { urut: 5, kode: '5.2.02.08.03.0001', judul: 'Belanja Modal Alat Peraga Olahraga' }
          : { urut: 2, kode: '5.2.02.10.01.0002', judul: 'Belanja Modal Peralatan dan Mesin' })));
        var keyM = kat.urut + '||' + kat.judul;
        if (!modalMap[keyM]) modalMap[keyM] = { urut: kat.urut, kode: kat.kode, namaUtama: kat.judul, total: 0, t1: 0, t2: 0, subMap: {} };
        var mk = modalMap[keyM];
        mk.total += (Number(x.total) || 0); mk.t1 += (Number(x.t1) || 0); mk.t2 += (Number(x.t2) || 0);
        var labelItem = (x.barang || x.uraian || '-').trim();
        var satItem = (x.satuan || 'Buah').trim();
        var hrgItem = Number(x.harga) || 0;
        var subKunci = labelItem.toLowerCase();
        if (!mk.subMap[subKunci]) mk.subMap[subKunci] = { nama: labelItem, satuan: satItem, harga: hrgItem, hrgSama: true, vol: 0, total: 0, t1: 0, t2: 0 };
        if (mk.subMap[subKunci].harga !== hrgItem) mk.subMap[subKunci].hrgSama = false;
        mk.subMap[subKunci].vol += (Number(x.vol) || 0); mk.subMap[subKunci].total += (Number(x.total) || 0); mk.subMap[subKunci].t1 += (Number(x.t1) || 0); mk.subMap[subKunci].t2 += (Number(x.t2) || 0);
      });
      body2 += renderBarisJenis(Object.values(modalMap).sort(function(a, b) { return a.urut - b.urut; }), true);
    } else {
      var rekMap = {};
      items.forEach(function(x, idx) {
        var kodeKey = (x.kode || '-').trim();
        var urutItem = Number(x.id) || idx;
        var namaKeg = (x.uraian || x.barang || '-').trim();
        var nmLow = (namaKeg + ' ' + (x.barang || '')).toLowerCase();
        var isPerjadin = (kodeKey.endsWith('.0003') || nmLow.indexOf('perjalanan dinas') !== -1 || nmLow.indexOf('transport') !== -1);
        var gabungSatuRek = (g.kode === '5.2.1') || kodeKey.endsWith('.0123') || isPerjadin;
        var normaKeg = namaKeg.toLowerCase();
        if (nmLow.indexOf('alat tulis kantor') !== -1 || nmLow.indexOf('atk') !== -1) normaKeg = 'belanja alat tulis kantor (atk)';
        else if (nmLow.indexOf('internet') !== -1 || nmLow.indexOf('pulsa') !== -1 || nmLow.indexOf('kuota') !== -1) normaKeg = 'belanja jasa internet / pulsa data';
        else if (nmLow.indexOf('cetak') !== -1 || nmLow.indexOf('penggandaan') !== -1 || nmLow.indexOf('fotokopi') !== -1 || nmLow.indexOf('spanduk') !== -1) normaKeg = 'belanja cetak dan penggandaan';
        else if (isPerjadin) normaKeg = 'belanja perjalanan dinas dalam daerah';
        var kunciGrup = isPerjadin ? 'REK_PERJADIN' : (gabungSatuRek ? kodeKey : ('JENIS||' + normaKeg));
        var namaInduk = isPerjadin ? 'Belanja Perjalanan Dinas Dalam Daerah' : namaKeg;
        var kodeSeharusnya = (normaKeg === 'belanja jasa internet / pulsa data') ? '5.1.02.02.01.0059' : ((normaKeg === 'belanja cetak dan penggandaan') ? '5.1.02.01.01.0026' : ((normaKeg === 'belanja alat tulis kantor (atk)') ? '5.1.02.01.01.0024' : (isPerjadin ? '5.1.02.04.01.0003' : '')));
        if (!rekMap[kunciGrup]) rekMap[kunciGrup] = { kode: kodeSeharusnya || kodeKey, namaUtama: namaInduk, urutInput: urutItem, salahRekInfo: null, total: 0, t1: 0, t2: 0, subMap: {} };
        var rk = rekMap[kunciGrup];
        rk.total += (Number(x.total) || 0); rk.t1 += (Number(x.t1) || 0); rk.t2 += (Number(x.t2) || 0);
        if (kodeSeharusnya && kodeKey !== kodeSeharusnya) {
          if (!rk.salahRekInfo) rk.salahRekInfo = { kodeBenar: kodeSeharusnya, daftarSalah: kodeKey };
          else if (rk.salahRekInfo.daftarSalah.indexOf(kodeKey) === -1) rk.salahRekInfo.daftarSalah += ', ' + kodeKey;
        }
        var brgRaw = (x.barang || x.uraian || '-').trim();
        var labelSub = gabungSatuRek ? brgRaw : namaKeg;
        if (kodeSeharusnya === '5.1.02.01.01.0026' || kodeKey.endsWith('.0026')) {
          var bLow = (brgRaw + ' ' + namaKeg).toLowerCase();
          labelSub = (bLow.indexOf('spanduk') !== -1 || bLow.indexOf('baliho') !== -1) ? 'Cetak Spanduk' : ((bLow.indexOf('penggandaan') !== -1 || bLow.indexOf('fotokopi') !== -1 || bLow.indexOf('soal') !== -1) ? 'Penggandaan Soal / Fotokopi' : brgRaw);
        }
        var satItem = (x.satuan || 'Paket').trim();
        var hrgItem = Number(x.harga) || 0;
        var subKunci = labelSub.toLowerCase();
        if (!rk.subMap[subKunci]) rk.subMap[subKunci] = { nama: labelSub, satuan: satItem, harga: hrgItem, hrgSama: true, vol: 0, total: 0, t1: 0, t2: 0 };
        if (rk.subMap[subKunci].harga !== hrgItem) rk.subMap[subKunci].hrgSama = false;
        rk.subMap[subKunci].vol += (Number(x.vol) || 0); rk.subMap[subKunci].total += (Number(x.total) || 0); rk.subMap[subKunci].t1 += (Number(x.t1) || 0); rk.subMap[subKunci].t2 += (Number(x.t2) || 0);
      });
      var daftarRek = Object.values(rekMap).sort(function(a, b) { return a.urutInput - b.urutInput; });
      if (g.kode === '5.2.2') {
        var subKelompokMap = {};
        daftarRek.forEach(function(rk) {
          var sg = getSubGrupJenis(rk.kode);
          var keySg = sg.urut + '||' + sg.kode;
          if (!subKelompokMap[keySg]) subKelompokMap[keySg] = { urut: sg.urut, kode: sg.kode, judul: sg.judul, total: 0, t1: 0, t2: 0, rekList: new Array() };
          subKelompokMap[keySg].total += rk.total; subKelompokMap[keySg].t1 += rk.t1; subKelompokMap[keySg].t2 += rk.t2;
          subKelompokMap[keySg].rekList.push(rk);
        });
        Object.values(subKelompokMap).sort(function(a, b) { return a.urut - b.urut; }).forEach(function(sk) {
          if (sk.kode) {
            body2 += '<tr style="font-weight:700;background:#dcfce7;"><td></td><td>' + sk.kode + '</td><td>' + sk.judul + '</td><td></td><td></td><td></td>';
            body2 += '<td class="num">' + (sk.total ? rp(sk.total) : 'Rp -') + '</td><td class="num">' + (sk.t1 ? rp(sk.t1) : 'Rp -') + '</td><td class="num">' + (sk.t2 ? rp(sk.t2) : 'Rp -') + '</td></tr>';
          }
          body2 += renderBarisJenis(sk.rekList, false);
        });
      } else {
        body2 += '<tr style="font-weight:700;background:#e2e8f0;"><td></td><td>' + g.subKode + '</td><td>' + g.subJudul + '</td><td></td><td></td><td></td>';
        body2 += '<td class="num">' + (gTot ? rp(gTot) : 'Rp -') + '</td><td class="num">' + (gS1 ? rp(gS1) : 'Rp -') + '</td><td class="num">' + (gS2 ? rp(gS2) : 'Rp -') + '</td></tr>';
        body2 += renderBarisJenis(daftarRek, true);
      }
    }
  });

  body2 += '<tr style="font-weight:700;background:#f8fafc;"><td></td><td></td><td>JUMLAH TOTAL ANGGARAN BELANJA</td><td></td><td></td><td></td>';
  body2 += '<td class="num">' + rp(totSemua) + '</td><td class="num">' + rp(totS1) + '</td><td class="num">' + rp(totS2) + '</td></tr>';

  var thead2 = '<thead><tr><th rowspan="2">NO</th><th rowspan="2">KODE REKENING</th><th rowspan="2">URAIAN</th><th colspan="3">RINCIAN PERHITUNGAN</th><th rowspan="2">JUMLAH</th><th colspan="2">TAHAP</th></tr><tr><th>VOLUME</th><th>SATUAN</th><th>HARGA SATUAN</th><th>SEMESTER I</th><th>SEMESTER II</th></tr></thead>';
  var nmKomite2 = (sek.komite || 'YASIN MOPANGGA').toUpperCase();
  var nmBend2 = (sek.bendahara || 'SRI WIWIN S HUSAIN S.Pd').toUpperCase();
  var nipBend2 = sek.nipBend || '19830323 202221 2 030';
  var nmKepsek2 = (sek.kepsek || 'ANTON NAPU S.Pd').toUpperCase();
  var nipKepsek2 = sek.nipKepsek || '19670628 199504 1 001';
  var nmVerif2 = sek.verifikator || 'SRI KILAN PAKAYA, S.Pd.M.Pd';
  var nipVerif2 = sek.nipVerifikator || '198104272009012003';
  var ttdRkas2 = '<div style="margin-top:24px;font-size:.82rem;">'
    + '<div style="display:grid;grid-template-columns:repeat(3,1fr);text-align:center;gap:12px;">'
    + '<div><br>Mengetahui,<br>Komite Sekolah<div style="height:60px;"></div><u><b>' + nmKomite2 + '</b></u></div>'
    + '<div><br><br>Bendahara BOS<div style="height:60px;"></div><u><b>' + nmBend2 + '</b></u><br>NIP. ' + nipBend2 + '</div>'
    + '<div>Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' + tahunAnggaran + '<br><br>Kepala Sekolah<div style="height:60px;"></div><u><b>' + nmKepsek2 + '</b></u><br>NIP. ' + nipKepsek2 + '</div>'
    + '</div>'
    + '<div style="text-align:center;margin-top:22px;">Mengetahui,<br>Verifikator<div style="height:60px;"></div><u><b>' + nmVerif2 + '</b></u><br>NIP. ' + nipVerif2 + '</div>'
    + '</div>';

  cetakRkas.innerHTML = identitas + '<div style="overflow-x:auto;"><table>' + thead2 + '<tbody>' + body2 + '</tbody></table></div>' + ttdRkas2;
}

function aturBuku() {
  var j = bJenis.value;
  gMetode.style.display = (j === 'keluar' || j === 'masuk') ? 'block' : 'none';
  gRkas.style.display = (j === 'keluar') ? 'block' : 'none';
  gPajak.style.display = j.startsWith('pajak') ? 'block' : 'none';
}

function getSumberRkasBuku() {
  if (typeof rkasAll !== 'undefined') {
    if (rkasAll.perubahan && rkasAll.perubahan.length) return rkasAll.perubahan;
    if (rkasAll.geser2 && rkasAll.geser2.length) return rkasAll.geser2;
    if (rkasAll.geser1 && rkasAll.geser1.length) return rkasAll.geser1;
    if (rkasAll.awal && rkasAll.awal.length) return rkasAll.awal;
  }
  return (typeof rkas !== 'undefined') ? rkas : new Array();
}

function isiDropRkas() {
  if (!bRkas) return;
  var namaBln = new Array('Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember');

  // Pasang kotak filter Bulan & Pencarian Teks tepat di atas dropdown Item RKAS jika belum ada
  var wrapFilter = document.getElementById('wrapFilterRkasBku');
  if (!wrapFilter && bRkas.parentNode) {
    wrapFilter = document.createElement('div');
    wrapFilter.id = 'wrapFilterRkasBku';
    wrapFilter.style.cssText = 'display:grid;grid-template-columns:145px 1fr;gap:6px;margin-bottom:6px;';
    var optBln = '<option value="-1">Semua Bulan</option>' + namaBln.map(function(nm, idx) {
      return '<option value="' + idx + '">' + nm + '</option>';
    }).join('');
    wrapFilter.innerHTML = '<select id="selBlnRkasBku" onchange="isiDropRkas()" style="padding:6px 8px;border:1px solid #94a3b8;border-radius:6px;font-size:.82rem;background:#f8fafc;font-weight:600;">' + optBln + '</select>'
      + '<input type="text" id="cariTeksRkasBku" oninput="isiDropRkas()" placeholder="Ketik bulan atau nama belanja..." style="padding:6px 10px;border:1px solid #94a3b8;border-radius:6px;font-size:.82rem;">';
    bRkas.parentNode.insertBefore(wrapFilter, bRkas);
  }

  var selBlnEl = document.getElementById('selBlnRkasBku');
  var cariEl = document.getElementById('cariTeksRkasBku');
  var blnDipilih = selBlnEl ? Number(selBlnEl.value) : -1;
  var kataCari = cariEl ? cariEl.value.trim().toLowerCase() : '';

  var srcRkas = getSumberRkasBuku();
  var hasil = srcRkas.filter(function(x) {
    var bArr = (x.bulanArr && x.bulanArr.length === 12) ? x.bulanArr : null;
    var adaDiBln = false;
    var daftarBlnItem = new Array();

    if (bArr) {
      for (var i = 0; i < 12; i++) {
        if ((Number(bArr[i]) || 0) > 0) {
          daftarBlnItem.push(namaBln[i]);
          if (blnDipilih === i) adaDiBln = true;
        }
      }
    } else {
      var idxDef = (x.bulanIdx !== undefined) ? Number(x.bulanIdx) : (Number(x.t2) > 0 ? 6 : 0);
      daftarBlnItem.push(namaBln[idxDef] || 'Januari');
      if (blnDipilih === idxDef) adaDiBln = true;
    }

    if (blnDipilih >= 0 && !adaDiBln) return false;

    if (kataCari) {
      var gabungTeks = (daftarBlnItem.join(' ') + ' ' + (x.kegiatan || '') + ' ' + (x.uraian || '') + ' ' + (x.barang || '') + ' ' + (x.kode || '')).toLowerCase();
      if (gabungTeks.indexOf(kataCari) === -1) return false;
    }
    return true;
  });

  bRkas.innerHTML = '<option value="">-- Pilih Item RKAS (' + hasil.length + ' item ditemukan) --</option>' + hasil.map(function(x) {
    var bArr = (x.bulanArr && x.bulanArr.length === 12) ? x.bulanArr : null;
    var labelBln = '';
    var nominalBln = Number(x.total) || 0;
    if (blnDipilih >= 0) {
      labelBln = namaBln[blnDipilih];
      nominalBln = bArr ? (Number(bArr[blnDipilih]) || 0) : (Number(x.total) || 0);
    } else if (bArr) {
      var blnAktif = new Array();
      for (var j = 0; j < 12; j++) { if ((Number(bArr[j]) || 0) > 0) blnAktif.push(namaBln[j].substring(0, 3)); }
      labelBln = blnAktif.join(', ') || 'Jan';
    } else {
      var idxD = (x.bulanIdx !== undefined) ? Number(x.bulanIdx) : (Number(x.t2) > 0 ? 6 : 0);
      labelBln = namaBln[idxD] || 'Januari';
    }
    var nmBrg = x.barang ? (x.barang + ' - ') : '';
    return '<option value="' + x.id + '" data-nom="' + nominalBln + '">[' + labelBln + '] ' + nmBrg + (x.uraian || '-') + ' (' + rp(nominalBln) + ')</option>';
  }).join('');
}

function pilihRkas() {
  var srcRkas = getSumberRkasBuku();
  var it = srcRkas.find(function(x) { return String(x.id) === String(bRkas.value); });
  if (it) {
    var optSel = bRkas.options[bRkas.selectedIndex];
    var nomDipilih = (optSel && optSel.getAttribute('data-nom')) ? Number(optSel.getAttribute('data-nom')) : Number(it.total);
    var namaItem = it.barang ? (it.barang + ' (' + it.uraian + ')') : it.uraian;
    bUraian.value = namaItem + ' - ' + it.vol + ' ' + it.satuan;
    bNominal.value = nomDipilih || it.total;
  }
}

function gantiBuku(t, b) {
  tabBuku = t;
  document.querySelectorAll('#p4 .t-btn').forEach(function(x) { x.classList.remove('active'); });
  b.classList.add('active'); renderBuku();
}

function simpanBuku(e) {
  e.preventDefault();
  var it = rkas.find(function(x) { return x.id === Number(bRkas.value); });
  db.collection('bosp_buku').add({ id: Date.now(), tgl: bTgl.value, bukti: bBukti.value, jenis: bJenis.value, metode: bMetode.value, rkasId: it ? it.id : null, kodeRek: it ? (it.kode || '-') : '-', standar: it ? it.standar : 'Non-RKAS', rob: it ? it.rob : '5.1.02 - Belanja Barang dan Jasa', jp: bJp.value, ntpn: bNtpn.value, uraian: bUraian.value, nominal: Number(bNominal.value) || 0 }).then(function() {
    bBukti.value = ''; bUraian.value = ''; bNominal.value = ''; bNtpn.value = ''; notif('Transaksi tersimpan ke Cloud!');
  });
}


function hapusBuku(id) { if (confirm('Hapus transaksi ini?')) db.collection('bosp_buku').doc(id).delete(); }

function renderBuku() {
  var sb = 0, st = 0, sp = 0, urut = buku.slice().sort(function(a, b) { return a.tgl.localeCompare(b.tgl); });
  urut.forEach(function(t) {
    if (t.jenis === 'masuk') t.metode === 'bank' ? sb += t.nominal : st += t.nominal;
    else if (t.jenis === 'keluar') t.metode === 'bank' ? sb -= t.nominal : st -= t.nominal;
    else if (t.jenis === 'tarik') { sb -= t.nominal; st += t.nominal; }
    else if (t.jenis === 'pajak_pungut') sp += t.nominal;
    else if (t.jenis === 'pajak_setor') sp -= t.nominal;
  });
  bkTotal.textContent = rp(sb + st); bkBank.textContent = rp(sb); bkTunai.textContent = rp(st); bkPajak.textContent = rp(sp);

  if (tabBuku === 'bku') {
    var namaBlnList = new Array('JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER');
    var selBln = window.bkuBlnFilter !== undefined ? window.bkuBlnFilter : (new Date().getMonth());
    var thnAktif = sek.tahun || '2026';

    var saldoLalu = 0, bankBln = 0, tunaiBln = 0, pajakBln = 0, totTerima = 0, totKeluar = 0;
    var trBln = new Array();

    urut.forEach(function(t) {
      var parts = (t.tgl || '').split('-');
      var mIdx = parts.length > 1 ? (Number(parts.at(1)) - 1) : 0;
      var d = (t.jenis === 'masuk' || t.jenis === 'pajak_pungut') ? t.nominal : 0;
      var k = (t.jenis === 'keluar' || t.jenis === 'pajak_setor') ? t.nominal : 0;

      if (mIdx < selBln) {
        saldoLalu += (d - k);
      }
      if (mIdx <= selBln) {
        if (t.jenis === 'masuk') t.metode === 'bank' ? bankBln += t.nominal : tunaiBln += t.nominal;
        else if (t.jenis === 'keluar') t.metode === 'bank' ? bankBln -= t.nominal : tunaiBln -= t.nominal;
        else if (t.jenis === 'tarik') { bankBln -= t.nominal; tunaiBln += t.nominal; }
        else if (t.jenis === 'pajak_pungut') pajakBln += t.nominal;
        else if (t.jenis === 'pajak_setor') pajakBln -= t.nominal;
      }
      if (mIdx === selBln) {
        trBln.push(t);
      }
    });
  var urutBktFn = function(a, b) {
  var normTgl = function(s) {
    s = String(s || '').trim();
    var p = s.split('/');
    if (p.length === 3) return p[2] + '-' + p[1].padStart(2, '0') + '-' + p[0].padStart(2, '0');
    return s;
  };
  var ta = normTgl(a.tgl);
  var tb = normTgl(b.tgl);
  if (ta !== tb) return ta.localeCompare(tb);
  var sa = /saldo\s*awal/i.test(String(a.uraian || '') + ' ' + String(a.kegiatan || '')) ? 0 : 1;
  var sb = /saldo\s*awal/i.test(String(b.uraian || '') + ' ' + String(b.kegiatan || '')) ? 0 : 1;
  if (sa !== sb) return sa - sb;
  var ja = (a.jenis === 'masuk' || a.jenis === 'pajak_pungut' || a.jenis === 'bunga_bank') ? 0 : 1;
  var jb = (b.jenis === 'masuk' || b.jenis === 'pajak_pungut' || b.jenis === 'bunga_bank') ? 0 : 1;
  if (ja !== jb) return ja - jb;
  var ma = String(a.bukti || '').trim().match(/^(\d+)/);
  var mb = String(b.bukti || '').trim().match(/^(\d+)/);
  var na = ma ? Number(ma[1]) : 999999;
  var nb = mb ? Number(mb[1]) : 999999;
  return na - nb;
};

  trBln.sort(urutBktFn);

     var sBerjalan = saldoLalu;
  var tglAwal = '01/' + String(selBln + 1).padStart(2, '0') + '/' + thnAktif;
   var rows = (selBln > 0) ? '<tr style="font-weight:700;color:#b91c1c;background:#fef2f2;"><td class="ctr">' + tglAwal + '</td><td></td><td></td><td>Saldo Sampai dengan bulan lalu</td><td></td><td></td><td class="num">' + rp(saldoLalu) + '</td><td class="no-print"></td></tr>' : '';
  // Gabungkan transaksi pada BKU berdasarkan Tanggal + No. Bukti agar tampil 1 baris total (tidak dirinci per item)
  var trBkuGabung = new Array();
  var mapBkuGabung = {};
  trBln.forEach(function(t) {
    var bktKey = (t.bukti || '').trim().toLowerCase();
    var grpKey = bktKey ? ((t.tgl || '') + '||' + bktKey + '||' + (t.jenis || '')) : ('single_' + (t.id || Math.random()));
        if (!mapBkuGabung[grpKey]) {
      var teksUraianBku = (t.kegiatan && t.uraian && t.kegiatan !== t.uraian)
        ? ('<div>' + t.kegiatan + '</div><div style="font-weight:600;color:#0f172a;margin-top:2px;">' + t.uraian + '</div>')
        : (t.uraian || t.kegiatan || '-');
      mapBkuGabung[grpKey] = {
        tgl: t.tgl || '',
        kodeRek: t.kodeRek || '-',
        bukti: t.bukti || '-',
        uraian: teksUraianBku,
        jenis: t.jenis,
        debit: 0,
        kredit: 0
      };
      trBkuGabung.push(mapBkuGabung[grpKey]);
    }
    var g = mapBkuGabung[grpKey];
        if (t.jenis === 'masuk' || t.jenis === 'pajak_pungut' || t.jenis === 'bunga_bank') {
      g.debit += (Number(t.nominal) || 0);
    } else if (t.jenis === 'keluar' || t.jenis === 'pajak_setor' || t.jenis === 'admin_bank') {
      g.kredit += (Number(t.nominal) || 0);
    }
      });

  rows += trBkuGabung.map(function(g) {
    var d = g.debit;
    var k = g.kredit;
    totTerima += d; totKeluar += k; sBerjalan += (d - k);
    var p = (g.tgl || '').split('-');
    var tglIndo = p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : g.tgl;
    return '<tr><td class="ctr">' + tglIndo + '</td><td class="ctr">' + g.kodeRek + '</td><td class="ctr">' + g.bukti + '</td><td>' + g.uraian + '</td><td class="num">' + (d ? rp(d) : '-') + '</td><td class="num">' + (k ? rp(k) : '-') + '</td><td class="num">' + rp(sBerjalan) + '</td><td class="no-print"></td></tr>';
  }).join('');

    rows += '<tr style="font-weight:700;background:#e2e8f0;"><td colspan="4" class="ctr">JUMLAH BULAN INI</td><td class="num">' + (totTerima ? rp(totTerima) : 'Rp -') + '</td><td class="num">' + (totKeluar ? rp(totKeluar) : 'Rp -') + '</td><td class="num">' + rp(sBerjalan) + '</td><td class="no-print"></td></tr>';

    var optBln = namaBlnList.map(function(nm, idx) { return '<option value="' + idx + '"' + (idx === selBln ? ' selected' : '') + '>' + nm + '</option>'; }).join('');
    var filterBar = '<div class="no-print" style="margin-bottom:12px;padding:8px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;display:flex;align-items:center;gap:10px;"><strong>Pilih Periode Bulan BKU:</strong><select style="width:auto;" onchange="window.bkuBlnFilter=Number(this.value);renderBuku();">' + optBln + '</select></div>';

    var blnNama = namaBlnList.at(selBln);
    var blnJudul = blnNama.charAt(0) + blnNama.slice(1).toLowerCase();
    var lastDay = new Date(Number(thnAktif), selBln + 1, 0);
    var namaHari = new Array('Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu').at(lastDay.getDay());
    var tglAkhir = lastDay.getDate();

    var kopBku = '<div style="text-align:center;margin-bottom:10px;"><h4>BUKU KAS UMUM</h4><p style="font-size:.82rem;font-weight:700;">PERIODE BULAN ' + blnNama + '<br>TAHUN ANGGARAN ' + thnAktif + '</p></div>';
    kopBku += '<table style="width:auto;border:none;margin-bottom:10px;font-size:.8rem;"><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Nama Sekolah</td><td style="border:none;padding:2px;">: ' + (sek.nama || 'SDN 4 PULUBALA').toUpperCase() + '</td></tr><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Desa/Kecamatan</td><td style="border:none;padding:2px;">: ' + (sek.alamat || 'TOYIDITO/PULUBALA').toUpperCase() + '</td></tr><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Kabupaten / Provinsi</td><td style="border:none;padding:2px;">: GORONTALO / GORONTALO</td></tr></table>';

     var beritaAcara = '<div style="break-inside:avoid;page-break-inside:avoid;"><div style="margin-top:14px;font-size:.8rem;line-height:1.6;">Pada Hari ini <strong>' + namaHari + '</strong> Tanggal <strong>' + terbilang(tglAkhir).trim() + '</strong> Bulan <strong>' + blnJudul + '</strong> Tahun <strong>' + terbilang(Number(thnAktif)).trim() + '</strong> Kas Umum ditutup dengan saldo :</div>';
    beritaAcara += '<div style="display:inline-block;border:1px solid #000;padding:3px 12px;font-weight:700;background:#f8fafc;margin:4px 0;">' + rp(sBerjalan) + '</div> &nbsp; ( <em>' + (sBerjalan === 0 ? 'Nol' : terbilang(sBerjalan).trim()) + ' Rupiah</em> )<br>';
    beritaAcara += '<u>Yang Terdiri Dari :</u><table style="width:auto;border:none;margin-top:4px;font-size:.8rem;">';
    beritaAcara += '<tr><td style="border:none;padding:2px 14px 2px 8px;">a. Saldo Bank</td><td style="border:none;padding:2px 14px;font-weight:700;">' + (bankBln ? rp(bankBln) : 'Rp -') + '</td><td style="border:none;padding:2px;">( <em>' + (bankBln === 0 ? 'Nol' : terbilang(bankBln).trim()) + ' Rupiah</em> )</td></tr>';
    beritaAcara += '<tr><td style="border:none;padding:2px 14px 2px 8px;">b. Saldo Kas Tunai</td><td style="border:none;padding:2px 14px;font-weight:700;">' + (tunaiBln ? rp(tunaiBln) : 'Rp -') + '</td><td style="border:none;padding:2px;">( <em>' + (tunaiBln === 0 ? 'Nol' : terbilang(tunaiBln).trim()) + ' Rupiah</em> )</td></tr>';
    beritaAcara += '<tr><td style="border:none;padding:2px 14px 2px 8px;">c. Saldo Pajak</td><td style="border:none;padding:2px 14px;font-weight:700;">' + (pajakBln ? rp(pajakBln) : 'Rp -') + '</td><td style="border:none;padding:2px;">( <em>' + (pajakBln === 0 ? 'Nol' : terbilang(pajakBln).trim()) + ' Rupiah</em> )</td></tr></table></div>';

    var ttdBku = '<div class="ttd2" style="margin-top:24px;break-inside:avoid;page-break-inside:avoid;"><div>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong><u>' + (sek.kepsek || 'ANTON NAPU S.Pd') + '</u></strong><br>NIP. ' + (sek.nipKepsek || '196706281995041001') + '</div><div>Pulubala, ' + tglAkhir + ' ' + blnJudul + ' ' + thnAktif + '<br>Bendahara BOS<br><br><br><br><strong><u>' + (sek.bendahara || 'SRI WIWIN S HUSAIN S.Pd') + '</u></strong><br>NIP. ' + (sek.nipBendahara || '198303232022212003') + '</div></div></div>';

    cetakBuku.innerHTML = filterBar + kopBku + buatTabel(
      new Array('TANGGAL', 'KODE REK', 'NO.BUKTI', 'URAIAN', 'PENERIMAAN', 'PENGELUARAN', 'SALDO', 'Aksi'),
      '<tr style="background:#e2e8f0;font-size:.74rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th><th class="no-print"></th></tr>' + rows
    ) + beritaAcara + ttdBku;
   } else if (tabBuku === 'pajak') {
    var namaBlnList = new Array('JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER');
    var selBln = window.bkuBlnFilter !== undefined ? window.bkuBlnFilter : (new Date().getMonth());
    var thnAktif = sek.tahun || '2026';

    var saldoLalu = 0;
    var trPajak = new Array();
    var totPot = { PPN: 0, PPh21: 0, PPh23: 0, MBLB: 0, SSPD: 0 };
    var totSet = { PPN: 0, PPh21: 0, PPh23: 0, MBLB: 0, SSPD: 0 };

    urut.filter(function(t) { return t.jenis.startsWith('pajak'); }).forEach(function(t) {
      var parts = (t.tgl || '').split('-');
      var mIdx = parts.length > 1 ? (Number(parts.at(1)) - 1) : 0;
      var p = t.jenis === 'pajak_pungut' ? t.nominal : 0;
      var st2 = t.jenis === 'pajak_setor' ? t.nominal : 0;
      if (mIdx < selBln) saldoLalu += (p - st2);
      if (mIdx === selBln) trPajak.push(t);
    });

      var sBerjalan = saldoLalu;
  var tglAwalPjk = '01/' + String(selBln + 1).padStart(2, '0') + '/' + thnAktif;
  var rows = '';
  if (selBln > 0) {
    rows += '<tr style="font-weight:700;color:#b91c1c;background:#fef2f2;"><td></td><td class="ctr">' + tglAwalPjk + '</td><td></td><td>Saldo sampai dengan bulan lalu</td>';
    rows += '<td colspan="10"></td><td class="num">' + (saldoLalu ? rp(saldoLalu) : 'Rp -') + '</td><td class="no-print"></td></tr>';
  }
  rows += trPajak.map(function(t, idx) {
    var jp = (t.jp || '').replace(/\s+/g, '');
    if (!jp) {
      var urLow = (t.uraian || '').toLowerCase();
      if (urLow.indexOf('galian') !== -1 || urLow.indexOf('mblb') !== -1) jp = 'MBLB';
      else if (urLow.indexOf('ppn') !== -1) jp = 'PPN';
      else if (urLow.indexOf('21') !== -1) jp = 'PPh21';
      else if (urLow.indexOf('23') !== -1 || urLow.indexOf('22') !== -1) jp = 'PPh23';
      else if (urLow.indexOf('sspd') !== -1) jp = 'SSPD';
      else jp = 'PPN';
    }
    if (jp === 'PPh22') jp = 'MBLB';
    var isPot = t.jenis === 'pajak_pungut';
    var nom = Number(t.nominal) || 0;
    if (isPot) {
      if (totPot[jp] !== undefined) totPot[jp] += nom;
      sBerjalan += nom;
    } else {
      if (totSet[jp] !== undefined) totSet[jp] += nom;
      sBerjalan -= nom;
    }
      var p = (t.tgl || '').split('-');
      var tglIndo = p.length === 3 ? (p.at(2) + '/' + p.at(1) + '/' + p.at(0)) : t.tgl;
      var ketNtpn = t.ntpn ? (' (NTPN: ' + t.ntpn + ')') : '';
      return '<tr><td class="ctr">' + (idx + 1) + '</td><td class="ctr">' + tglIndo + '</td><td class="ctr">' + t.bukti + '</td><td>' + t.uraian + ketNtpn + '</td>'
        + '<td class="num">' + (isPot && jp === 'PPN' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (isPot && jp === 'PPh21' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (isPot && jp === 'PPh23' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (isPot && jp === 'MBLB' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (isPot && jp === 'SSPD' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (!isPot && jp === 'PPN' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (!isPot && jp === 'PPh21' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (!isPot && jp === 'PPh23' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (!isPot && jp === 'MBLB' ? rp(nom) : '') + '</td>'
        + '<td class="num">' + (!isPot && jp === 'SSPD' ? rp(nom) : '') + '</td>'
        + '<td class="num"><strong>' + rp(sBerjalan) + '</strong></td>'
        + '<td class="no-print ctr"><button class="btn-del" onclick="hapusBuku(\'' + t.docId + '\')">X</button></td></tr>';
    }).join('');

    rows += '<tr style="font-weight:700;background:#e2e8f0;"><td colspan="4" class="ctr">JUMLAH</td>'
      + '<td class="num">' + (totPot.PPN ? rp(totPot.PPN) : 'Rp -') + '</td>'
      + '<td class="num">' + (totPot.PPh21 ? rp(totPot.PPh21) : 'Rp -') + '</td>'
      + '<td class="num">' + (totPot.PPh23 ? rp(totPot.PPh23) : 'Rp -') + '</td>'
      + '<td class="num">' + (totPot.MBLB ? rp(totPot.MBLB) : 'Rp -') + '</td>'
      + '<td class="num">' + (totPot.SSPD ? rp(totPot.SSPD) : 'Rp -') + '</td>'
      + '<td class="num">' + (totSet.PPN ? rp(totSet.PPN) : 'Rp -') + '</td>'
      + '<td class="num">' + (totSet.PPh21 ? rp(totSet.PPh21) : 'Rp -') + '</td>'
      + '<td class="num">' + (totSet.PPh23 ? rp(totSet.PPh23) : 'Rp -') + '</td>'
      + '<td class="num">' + (totSet.MBLB ? rp(totSet.MBLB) : 'Rp -') + '</td>'
      + '<td class="num">' + (totSet.SSPD ? rp(totSet.SSPD) : 'Rp -') + '</td>'
      + '<td class="num">' + (sBerjalan ? rp(sBerjalan) : 'Rp -') + '</td><td class="no-print"></td></tr>';

    var optBln = namaBlnList.map(function(nm, idx) { return '<option value="' + idx + '"' + (idx === selBln ? ' selected' : '') + '>' + nm + '</option>'; }).join('');
    var filterBar = '<div class="no-print" style="margin-bottom:12px;padding:8px 12px;background:#f8fafc;border:1px solid #cbd5e1;border-radius:6px;display:flex;align-items:center;gap:10px;"><strong>Pilih Periode Bulan Pajak:</strong><select style="width:auto;" onchange="window.bkuBlnFilter=Number(this.value);renderBuku();">' + optBln + '</select></div>';

    var blnNama = namaBlnList.at(selBln);
    var blnJudul = blnNama.charAt(0) + blnNama.slice(1).toLowerCase();
    var kopPajak = '<div style="text-align:center;margin-bottom:10px;"><h4>PEMERINTAH KABUPATEN GORONTALO<br>BUKU PEMBANTU PAJAK<br>BENDAHARA PENGELUARAN</h4><p style="font-size:.82rem;font-weight:700;">BULAN ' + blnNama + ' ' + thnAktif + '</p></div>';
    kopPajak += '<table style="width:auto;border:none;margin-bottom:10px;font-size:.8rem;"><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Nama Sekolah</td><td style="border:none;padding:2px;">: ' + (sek.nama || 'SDN 4 PULUBALA').toUpperCase() + '</td></tr><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Desa/Kecamatan</td><td style="border:none;padding:2px;">: ' + (sek.alamat || 'Toyidito/Pulubala') + '</td></tr><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Kabupaten/Kota</td><td style="border:none;padding:2px;">: Gorontalo</td></tr><tr><td style="border:none;padding:2px 12px 2px 0;font-weight:700;">Provinsi</td><td style="border:none;padding:2px;">: Gorontalo</td></tr></table>';

    var theadPajak = '<thead><tr><th rowspan="2" class="ctr">NO.</th><th rowspan="2" class="ctr">TGL</th><th rowspan="2" class="ctr">KODE BKU</th><th rowspan="2" class="ctr" style="min-width:190px;">URAIAN</th><th colspan="5" class="ctr">PEMOTONGAN</th><th colspan="5" class="ctr">PENYETORAN</th><th class="ctr">SALDO</th><th rowspan="2" class="no-print">Aksi</th></tr>';
    theadPajak += '<tr><th class="ctr">PPN</th><th class="ctr">PPh21</th><th class="ctr">PPh23</th><th class="ctr">MBLB</th><th class="ctr">SSPD</th><th class="ctr">PPN</th><th class="ctr">PPh21</th><th class="ctr">PPh23</th><th class="ctr">MBLB</th><th class="ctr">SSPD</th><th class="ctr">Rp</th></tr>';
    theadPajak += '<tr style="background:#e2e8f0;font-size:.72rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th><th class="ctr">8</th><th class="ctr">9</th><th class="ctr">10</th><th class="ctr">11</th><th class="ctr">12</th><th class="ctr">13</th><th class="ctr">14</th><th class="ctr">15</th><th class="no-print"></th></tr></thead>';

    var ttdPajak = '<div class="ttd2" style="margin-top:24px;"><div>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong><u>' + (sek.kepsek || 'ANTON NAPU S.Pd') + '</u></strong><br>NIP. ' + (sek.nipKepsek || '19670628 199504 1 001') + '</div><div>Pulubala, ' + blnJudul + ' ' + thnAktif + '<br>Bendahara BOS<br><br><br><br><strong><u>' + (sek.bendahara || 'SRI WIWIN S. HUSAIN S.Pd') + '</u></strong><br>NIP. ' + (sek.nipBendahara || '19830323 202221 2 030') + '</div></div>';

    cetakBuku.innerHTML = filterBar + kopPajak + '<div style="overflow-x:auto;"><table>' + theadPajak + '<tbody>' + rows + '</tbody></table></div>' + ttdPajak;
   } else if (tabBuku === 'bank') {
    var namaBlnBank = new Array('JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER');
    var selBlnBank = (typeof bkuBulan !== 'undefined') ? Number(bkuBulan) : 0;
    var thnBank = (typeof sek !== 'undefined' && sek.tahun) ? sek.tahun : '2026';

    var filterBarBank = '<div class="no-print" style="display:flex;justify-content:space-between;align-items:center;background:#f1f5f9;padding:8px 12px;border-radius:8px;margin-bottom:10px;border:1px solid #cbd5e1;">'
      + '<div style="display:flex;align-items:center;gap:8px;"><label style="font-weight:700;font-size:.84rem;">Pilih Periode Bulan Buku Bank:</label>'
      + '<select onchange="bkuBulan=Number(this.value);renderBuku();" style="padding:5px 10px;border-radius:6px;border:1px solid #94a3b8;font-weight:700;">'
      + namaBlnBank.map(function(nm, idx) { return '<option value="' + idx + '"' + (idx === selBlnBank ? ' selected' : '') + '>' + nm + '</option>'; }).join('')
      + '</select></div>'
        + '<div style="display:flex;gap:8px;flex-wrap:wrap;">'
  + '<button type="button" class="btn btn-green" onclick="tambahMutasiBankManual()">+ Tambah Mutasi Bank</button>'
  + '<button type="button" class="btn btn-dark" onclick="window.print()">&#128424; Cetak Buku Bank</button>'
  + '</div></div>';

    var isMutasiBank = function(t) {
      if (t.jenis === 'pajak_pungut' || t.jenis === 'pajak_setor') return false;
      return (t.metode === 'bank' || t.jenis === 'tarik' || t.jenis === 'bunga_bank' || t.jenis === 'admin_bank');
    };

    var saldoBankLalu = 0;
    var trBankBln = new Array();

    urut.forEach(function(t) {
      if (!isMutasiBank(t)) return;
      var p = (t.tgl || '').split('-');
      var m = p.length > 1 ? (Number(p[1]) - 1) : 0;
      var y = p.length > 0 ? p[0] : thnBank;
      if (String(y) !== String(thnBank)) return;

      var nom = Number(t.nominal) || 0;
      var masukB = (t.jenis === 'masuk' || t.jenis === 'bunga_bank') ? nom : 0;
      var keluarB = (t.jenis === 'keluar' || t.jenis === 'tarik' || t.jenis === 'admin_bank') ? nom : 0;

      if (m < selBlnBank) {
        saldoBankLalu += (masukB - keluarB);
      } else if (m === selBlnBank) {
        trBankBln.push({ t: t, masuk: masukB, keluar: keluarB });
      }
    });
var extraBankList = new Array();
try { extraBankList = JSON.parse(localStorage.getItem('bosp_bank_extra_' + thnBank) || '[]'); } catch (e) {}

window.tambahMutasiBankManual = function() {
  var defTgl = thnBank + '-' + String(selBlnBank + 1).padStart(2, '0') + '-01';
  var nTgl = prompt('Tanggal Mutasi Rekening Koran (YYYY-MM-DD, misal ' + defTgl + '):', defTgl);
  if (nTgl === null) return;
  var nBkt = prompt('No. Bukti / Nomor Arsip Rekening Koran (misal 0826 1231 89):', '-');
  if (nBkt === null) return;
  var nJenis = prompt('Jenis Mutasi (ketik 1 untuk Pengeluaran/Fee Transfer, atau 2 untuk Penerimaan/Jasa Giro):', '1');
  if (nJenis === null) return;
  var isMasuk = String(nJenis).trim() === '2';
  var nUr = prompt('Uraian Transaksi sesuai Rekening Koran (misal 000-260826200351_Fee Transfer ATMB...):', isMasuk ? 'Jasa Giro / Bunga Bank' : 'Fee Transfer ATMB / Biaya Admin Bank');
  if (nUr === null) return;
  var nNomStr = prompt('Nominal (angka tanpa titik, misal 6500):', '6500');
  if (nNomStr === null) return;
  var nNom = Number(String(nNomStr).replace(/[^\d]/g, '')) || 0;
  if (!nNom) { alert('Nominal harus lebih dari 0.'); return; }
  extraBankList.push({
    extId: 'ext_' + Date.now(),
    tgl: nTgl.trim(),
    bukti: nBkt.trim() || '-',
    uraian: nUr.trim(),
    masuk: isMasuk ? nNom : 0,
    keluar: isMasuk ? 0 : nNom
  });
  try { localStorage.setItem('bosp_bank_extra_' + thnBank, JSON.stringify(extraBankList)); } catch (e) {}
  renderBuku();
};

window.editMutasiBankManual = function(extId) {
  var item = extraBankList.find(function(x) { return x.extId === extId; });
  if (!item) return;
  var nTgl = prompt('Tanggal Mutasi (YYYY-MM-DD):', item.tgl);
  if (nTgl === null) return;
  var nBkt = prompt('No. Bukti / Nomor Arsip Rekening Koran:', item.bukti);
  if (nBkt === null) return;
  var nUr = prompt('Uraian Transaksi:', item.uraian);
  if (nUr === null) return;
  var curNom = item.masuk > 0 ? item.masuk : item.keluar;
  var nNomStr = prompt('Nominal (angka tanpa titik):', String(curNom));
  if (nNomStr === null) return;
  var nNom = Number(String(nNomStr).replace(/[^\d]/g, '')) || 0;
  item.tgl = nTgl.trim();
  item.bukti = nBkt.trim() || '-';
  item.uraian = nUr.trim();
  if (item.masuk > 0) item.masuk = nNom; else item.keluar = nNom;
  try { localStorage.setItem('bosp_bank_extra_' + thnBank, JSON.stringify(extraBankList)); } catch (e) {}
  renderBuku();
};

window.hapusMutasiBankManual = function(extId) {
  if (!confirm('Hapus baris mutasi tambahan Rekening Koran ini?')) return;
  extraBankList = extraBankList.filter(function(x) { return x.extId !== extId; });
  try { localStorage.setItem('bosp_bank_extra_' + thnBank, JSON.stringify(extraBankList)); } catch (e) {}
  renderBuku();
};

extraBankList.forEach(function(ex) {
  var p = (ex.tgl || '').split('-');
  var m = p.length > 1 ? (Number(p[1]) - 1) : 0;
  var y = p.length > 0 ? p[0] : thnBank;
  if (String(y) !== String(thnBank)) return;
  if (m < selBlnBank) {
    saldoBankLalu += ((Number(ex.masuk) || 0) - (Number(ex.keluar) || 0));
  }
});

   var ovBankMap = {};
try { ovBankMap = JSON.parse(localStorage.getItem('bosp_bank_override_' + thnBank) || '{}'); } catch (e) {}
var splitBankMap = {};
try { splitBankMap = JSON.parse(localStorage.getItem('bosp_bank_split_' + thnBank) || '{}'); } catch (e) {}

window.editBarisBukuBank = function(keyId, defTgl, defBukti, defUraian, defNom) {
  var cur = ovBankMap[keyId] || {};
  var nTgl = prompt('Tanggal sesuai Rekening Koran Bank (YYYY-MM-DD, misal 2027-01-11):', cur.tgl || defTgl);
  if (nTgl === null) return;
  var nBkt = prompt('No. Bukti / Nomor Arsip Rekening Koran Bank:', cur.bukti !== undefined ? cur.bukti : defBukti);
  if (nBkt === null) return;
  var nUr = prompt('Uraian Transaksi sesuai Rekening Koran Bank:', cur.uraian !== undefined ? cur.uraian : defUraian);
  if (nUr === null) return;
  var dNom = cur.nominal !== undefined ? cur.nominal : (Number(defNom) || 0);
  var nNomStr = prompt('Nominal Pengeluaran/Penerimaan sesuai Rekening Koran (angka tanpa titik):', String(dNom));
  if (nNomStr === null) return;
  var nNom = Number(String(nNomStr).replace(/[^\d]/g, '')) || 0;
  ovBankMap[keyId] = { tgl: nTgl.trim(), bukti: nBkt.trim(), uraian: nUr.trim(), nominal: nNom };
  try { localStorage.setItem('bosp_bank_override_' + thnBank, JSON.stringify(ovBankMap)); } catch (e) {}
  renderBuku();
};

window.pecahBarisBukuBank = function(baseId, defTgl, defBukti, defUraian, totNom) {
  var jmlStr = prompt('Ingin dipecah menjadi berapa baris mutasi Rekening Koran Bank?\n(Contoh: ketik 3 untuk Kepala Sekolah, Bendahara, dan Operator)', '3');
  if (jmlStr === null) return;
  var jml = parseInt(jmlStr, 10);
  if (!jml || jml < 2 || jml > 30) { alert('Masukkan angka antara 2 sampai 30.'); return; }
  var total = Number(totNom) || 0;
  var dasar = Math.floor(total / jml);
  var sisa = total - (dasar * jml);
  var listPecah = new Array();
  for (var i = 0; i < jml; i++) {
    listPecah.push({
      subId: baseId + '_p' + (i + 1),
      tgl: defTgl,
      bukti: defBukti,
      uraian: defUraian + ' (Penerima ' + (i + 1) + ')',
      nominal: dasar + (i === jml - 1 ? sisa : 0)
    });
  }
  splitBankMap[baseId] = listPecah;
  try { localStorage.setItem('bosp_bank_split_' + thnBank, JSON.stringify(splitBankMap)); } catch (e) {}
  renderBuku();
};

window.resetBarisBukuBank = function(keyId, baseId) {
  if (!confirm('Kembalikan baris Buku Bank ini ke tampilan awal Data Isian?')) return;
  delete ovBankMap[keyId];
  if (baseId && splitBankMap[baseId]) delete splitBankMap[baseId];
  try {
    localStorage.setItem('bosp_bank_override_' + thnBank, JSON.stringify(ovBankMap));
    localStorage.setItem('bosp_bank_split_' + thnBank, JSON.stringify(splitBankMap));
  } catch (e) {}
  renderBuku();
};

var trBankGabung = new Array();
trBankBln.forEach(function(item, idxItem) {
  var t = item.t;
  var baseId = String(t.id || t.docId || ('idx_' + selBlnBank + '_' + idxItem));
  var urDefault = '';
  if (t.jenis === 'keluar') {
    var kegB = (t.kegiatan || '').trim();
    var urB = (t.uraian || '').trim();
    var penB = (t.penerima || '').trim();
    if (kegB && penB) urDefault = kegB + ' (' + penB + ')' + (urB && urB !== kegB ? ' - ' + urB : '');
    else if (kegB && urB && kegB !== urB) urDefault = kegB + ' - ' + urB;
    else urDefault = urB || kegB || '-';
  } else {
    urDefault = (t.uraian || t.kegiatan || '-').trim();
  }

  var daftarSub = (Array.isArray(splitBankMap[baseId]) && splitBankMap[baseId].length)
    ? splitBankMap[baseId]
    : (Array.isArray(t.rincian) && t.rincian.length > 1
        ? t.rincian.map(function(r, ri) {
            return {
              subId: baseId + '_r' + ri,
              tgl: t.tgl || '',
              bukti: t.bukti || '-',
              uraian: ((t.kegiatan ? t.kegiatan + ' - ' : '') + (r.uraian || r.nama || r.penerima || urDefault)).trim(),
              nominal: Number(r.jumlah || r.nominal || r.total) || 0
            };
          })
        : null);

  if (daftarSub) {
    daftarSub.forEach(function(sub) {
      var ovS = ovBankMap[sub.subId] || {};
      var nomS = ovS.nominal !== undefined ? ovS.nominal : sub.nominal;
      trBankGabung.push({
        keyId: sub.subId,
        baseId: baseId,
        isSplit: true,
        isEdited: Boolean(ovBankMap[sub.subId]) || Boolean(splitBankMap[baseId]),
        tgl: ovS.tgl || sub.tgl || t.tgl || '',
        bukti: ovS.bukti !== undefined ? ovS.bukti : (sub.bukti || t.bukti || '-'),
        uraian: ovS.uraian !== undefined ? ovS.uraian : sub.uraian,
        masuk: item.masuk > 0 ? nomS : 0,
        keluar: item.keluar > 0 ? nomS : 0
      });
    });
  } else {
    var ov = ovBankMap[baseId] || {};
    var nomDef = item.masuk > 0 ? item.masuk : item.keluar;
    var nomUse = ov.nominal !== undefined ? ov.nominal : nomDef;
    trBankGabung.push({
      keyId: baseId,
      baseId: baseId,
      isSplit: false,
      isEdited: Boolean(ovBankMap[baseId]),
      tgl: ov.tgl || t.tgl || '',
      bukti: ov.bukti !== undefined ? ov.bukti : (t.bukti || '-'),
      uraian: ov.uraian !== undefined ? ov.uraian : urDefault,
      masuk: item.masuk > 0 ? nomUse : 0,
      keluar: item.keluar > 0 ? nomUse : 0
    });
  }
});
    extraBankList.forEach(function(ex) {
    var p = (ex.tgl || '').split('-');
    var m = p.length > 1 ? (Number(p[1]) - 1) : 0;
    var y = p.length > 0 ? p[0] : thnBank;
    if (String(y) === String(thnBank) && m === selBlnBank) {
      trBankGabung.push({
        keyId: ex.extId,
        baseId: ex.extId,
        isExtra: true,
        isSplit: true,
        isEdited: false,
        tgl: ex.tgl,
        bukti: ex.bukti || '-',
        uraian: ex.uraian || '-',
        masuk: Number(ex.masuk) || 0,
        keluar: Number(ex.keluar) || 0
      });
    }
  });

trBankGabung.sort(function(a, b) {
  var normT = function(s) {
    s = String(s || '').trim();
    var p = s.split('/');
    return p.length === 3 ? (p[2] + '-' + p[1].padStart(2, '0') + '-' + p[0].padStart(2, '0')) : s;
  };
  var ta = normT(a.tgl), tb = normT(b.tgl);
  if (ta !== tb) return ta.localeCompare(tb);
  var sa = /saldo\s*awal/i.test(a.uraian) ? 0 : 1;
  var sb = /saldo\s*awal/i.test(b.uraian) ? 0 : 1;
  if (sa !== sb) return sa - sb;
  var ja = a.masuk > 0 ? 0 : 1;
  var jb = b.masuk > 0 ? 0 : 1;
  if (ja !== jb) return ja - jb;
  return String(a.bukti || '').localeCompare(String(b.bukti || ''));
});

var sBankBerjalan = saldoBankLalu;
var totMasukBank = 0, totKeluarBank = 0;
var tglAwalBank = '01/' + String(selBlnBank + 1).padStart(2, '0') + '/' + thnBank;
var rowsBank = '';
if (selBlnBank > 0) {
  rowsBank += '<tr style="font-weight:700;color:#b91c1c;background:#fef2f2;"><td class="ctr">' + tglAwalBank + '</td><td></td><td>Saldo Bulan Lalu</td><td></td><td></td><td class="num">' + rp(saldoBankLalu) + '</td><td class="no-print"></td></tr>';
}

rowsBank += trBankGabung.map(function(g) {
  totMasukBank += g.masuk;
  totKeluarBank += g.keluar;
  sBankBerjalan += (g.masuk - g.keluar);
  var p = (g.tgl || '').split('-');
  var tglIndo = p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : g.tgl;
  var nomBaris = g.masuk > 0 ? g.masuk : g.keluar;
    var btnAksi = g.isExtra
    ? '<td class="ctr no-print" style="white-space:nowrap;"><button type="button" onclick="editMutasiBankManual(\'' + g.keyId + '\')" style="border:1px solid #0284c7;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:4px;font-size:.73rem;cursor:pointer;font-weight:600;">Edit</button> <button type="button" onclick="hapusMutasiBankManual(\'' + g.keyId + '\')" style="border:1px solid #dc2626;background:#fee2e2;color:#b91c1c;padding:2px 6px;border-radius:4px;font-size:.73rem;cursor:pointer;font-weight:600;">Hapus</button></td>'
    : '<td class="ctr no-print" style="white-space:nowrap;">'
      + '<button type="button" onclick="editBarisBukuBank(\'' + g.keyId.replace(/'/g, "\\'") + '\',\'' + String(g.tgl || '').replace(/'/g, "\\'") + '\',\'' + String(g.bukti || '').replace(/'/g, "\\'") + '\',\'' + String(g.uraian || '').replace(/'/g, "\\'") + '\',' + nomBaris + ')" style="border:1px solid #0284c7;background:#e0f2fe;color:#0369a1;padding:2px 6px;border-radius:4px;font-size:.73rem;cursor:pointer;font-weight:600;">Edit</button>'
      + (g.keluar > 0 && !g.isSplit ? ' <button type="button" onclick="pecahBarisBukuBank(\'' + g.baseId.replace(/'/g, "\\'") + '\',\'' + String(g.tgl || '').replace(/'/g, "\\'") + '\',\'' + String(g.bukti || '').replace(/'/g, "\\'") + '\',\'' + String(g.uraian || '').replace(/'/g, "\\'") + '\',' + nomBaris + ')" title="Pecah menjadi beberapa baris sesuai Rekening Koran" style="border:1px solid #16a34a;background:#dcfce7;color:#15803d;padding:2px 6px;border-radius:4px;font-size:.73rem;cursor:pointer;font-weight:600;">+ Pecah</button>' : '')
      + (g.isEdited ? ' <button type="button" onclick="resetBarisBukuBank(\'' + g.keyId.replace(/'/g, "\\'") + '\',\'' + g.baseId.replace(/'/g, "\\'") + '\')" title="Kembalikan ke bawaan" style="border:1px solid #cbd5e1;background:#f8fafc;color:#475569;padding:2px 5px;border-radius:4px;font-size:.71rem;cursor:pointer;">Reset</button>' : '')
      + '</td>';
  return '<tr><td class="ctr">' + tglIndo + '</td><td class="ctr">' + g.bukti + '</td><td>' + g.uraian + '</td><td class="num">' + (g.masuk ? rp(g.masuk) : '-') + '</td><td class="num">' + (g.keluar ? rp(g.keluar) : '-') + '</td><td class="num" style="font-weight:600;">' + rp(sBankBerjalan) + '</td>' + btnAksi + '</tr>';
}).join('');

if (!rowsBank) {
  rowsBank = '<tr><td colspan="7" class="ctr" style="padding:14px;color:#64748b;">Belum ada mutasi rekening bank pada bulan ini.</td></tr>';
}

rowsBank += '<tr style="font-weight:700;background:#e2e8f0;"><td colspan="3" class="ctr">JUMLAH</td><td class="num">' + (totMasukBank ? rp(totMasukBank) : '-') + '</td><td class="num">' + (totKeluarBank ? rp(totKeluarBank) : '-') + '</td><td class="num">' + rp(sBankBerjalan) + '</td><td class="no-print"></td></tr>';

var blnJudBank = namaBlnBank[selBlnBank].charAt(0) + namaBlnBank[selBlnBank].slice(1).toLowerCase();
var kopBank = '<div style="text-align:center;margin-bottom:10px;">'
  + '<h3 style="margin:0;font-size:1rem;">BUKU PEMBANTU BANK</h3>'
  + '<p style="margin:2px 0;font-size:.82rem;font-weight:700;">PERIODE BULAN ' + namaBlnBank[selBlnBank] + ' TAHUN ANGGARAN ' + thnBank + '</p>'
  + '</div>';

var tabelBank = '<div style="overflow-x:auto;"><table><thead>'
  + '<tr><th style="width:95px;">Tanggal</th><th style="width:130px;">No. Bukti</th><th>Uraian</th><th style="width:130px;">Penerimaan (Debit)</th><th style="width:130px;">Pengeluaran (Kredit)</th><th style="width:135px;">Saldo</th><th class="no-print" style="width:90px;">Aksi</th></tr>'
  + '</thead><tbody>' + rowsBank + '</tbody></table></div>';

    var nmKepB = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek.toUpperCase() : 'ANTON NAPU S.Pd';
    var nipKepB = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
    var nmBendB = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara.toUpperCase() : 'SRI WIWIN S HUSAIN S.Pd';
    var nipBendB = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';
    var ttdBank = '<table style="width:100%;border:none;margin-top:22px;font-size:.84rem;"><tr>'
      + '<td style="border:none;text-align:center;width:50%;">Mengetahui,<br>Kepala Sekolah<br><br><br><br><u><b>' + nmKepB + '</b></u><br>NIP. ' + nipKepB + '</td>'
      + '<td style="border:none;text-align:center;width:50%;">Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' + blnJudBank + ' ' + thnBank + '<br>Bendahara BOSP<br><br><br><br><u><b>' + nmBendB + '</b></u><br>NIP. ' + nipBendB + '</td>'
      + '</tr></table>';

    cetakBuku.innerHTML = filterBarBank + kop() + kopBank + tabelBank + ttdBank;

    } else if (tabBuku === 'realisasi') {
    var namaBlnReal = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
       var selBlnReal = (typeof bkuBulan !== 'undefined') ? Number(bkuBulan) : 0;
  var thnReal = (typeof sek !== 'undefined' && sek.tahun) ? sek.tahun : '2026';
  var getCfgBlnRkas = function() {
    try { return JSON.parse(localStorage.getItem('bosp_real_bln_rkas_v1') || '{"g1":5,"g2":8,"pb":10}'); } catch (e) { return { g1: 5, g2: 8, pb: 10 }; }
  };
  window.setBlnRkasReal = function(kunci, val) {
    var cfg = getCfgBlnRkas();
    cfg[kunci] = Number(val);
    localStorage.setItem('bosp_real_bln_rkas_v1', JSON.stringify(cfg));
    renderBuku();
  };
  var cfgRkasBln = getCfgBlnRkas();
  var optBlnMulai = function(valAktif) {
    return '<option value="99"' + (valAktif === 99 ? ' selected' : '') + '>-- Belum Ada --</option>'
      + namaBlnReal.map(function(nm, idx) { return '<option value="' + idx + '"' + (idx === valAktif ? ' selected' : '') + '>Mulai ' + nm + '</option>'; }).join('');
  };

  var filterBarReal = '<div class="no-print" style="background:#f1f5f9;padding:8px 12px;border-radius:8px;margin-bottom:12px;">'
    + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">'
    + '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;"><label style="font-weight:700;font-size:.84rem;">Pilih Periode Bulan Realisasi:</label>'
    + '<select onchange="bkuBulan=Number(this.value);renderBuku();" style="padding:5px 10px;border-radius:6px;border:1px solid #94a3b8;font-weight:700;">'
    + namaBlnReal.map(function(nm, idx) { return '<option value="' + idx + '"' + (idx === selBlnReal ? ' selected' : '') + '>' + nm.toUpperCase() + '</option>'; }).join('')
    + '<option value="12"' + (selBlnReal === 12 ? ' selected' : '') + '>SEMUA BULAN (JANUARI - DESEMBER)</option>'
    + '</select>'
    + '<button type="button" onclick="bkuBulan=12;renderBuku();" style="padding:6px 12px;border-radius:6px;border:1.5px solid #991b1b;background:' + (selBlnReal === 12 ? '#991b1b' : '#ffffff') + ';color:' + (selBlnReal === 12 ? '#ffffff' : '#991b1b') + ';font-weight:700;font-size:.82rem;cursor:pointer;">&#128197; Semua Bulan (Jan - Des)</button>'
    + '</div>'
    + '<button type="button" class="btn btn-dark" onclick="window.print()">&#128424; Cetak Laporan Realisasi' + (selBlnReal === 12 ? ' (12 Bulan)' : '') + '</button>'
    + '</div>'
    + '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:8px;padding-top:8px;border-top:1px dashed #cbd5e1;font-size:.78rem;">'
    + '<strong style="color:#7f1d1d;">&#9881; Sumber Anggaran per Bulan:</strong>'
    + '<span>Pergeseran 1: <select onchange="window.setBlnRkasReal(\'g1\',this.value)" style="padding:3px 6px;border-radius:5px;border:1px solid #94a3b8;font-weight:600;">' + optBlnMulai(cfgRkasBln.g1) + '</select></span>'
    + '<span>Pergeseran 2: <select onchange="window.setBlnRkasReal(\'g2\',this.value)" style="padding:3px 6px;border-radius:5px;border:1px solid #94a3b8;font-weight:600;">' + optBlnMulai(cfgRkasBln.g2) + '</select></span>'
    + '<span>Perubahan: <select onchange="window.setBlnRkasReal(\'pb\',this.value)" style="padding:3px 6px;border-radius:5px;border:1px solid #94a3b8;font-weight:600;">' + optBlnMulai(cfgRkasBln.pb) + '</select></span>'
    + '</div>'
    + '</div>';
       var fmtRpReal = function(v) {
      var n = Number(v) || 0;
      if (n === 0) return '-';
      if (n < 0) return '(' + Math.abs(n).toLocaleString('id-ID') + ')';
      return n.toLocaleString('id-ID');
    };

       var buatHalamanRealBln = function(blnIdx) {
    var fallbackRkas = (typeof getSumberRkasBuku === 'function') ? getSumberRkasBuku() : ((typeof rkas !== 'undefined') ? rkas : new Array());
    var srcRkasBln = (typeof rkasAll !== 'undefined' && rkasAll.awal && rkasAll.awal.length) ? rkasAll.awal : fallbackRkas;
    var judulKolAnggaran = 'Anggaran Induk';
    if (typeof rkasAll !== 'undefined') {
      if (blnIdx >= cfgRkasBln.pb && rkasAll.perubahan && rkasAll.perubahan.length) { srcRkasBln = rkasAll.perubahan; judulKolAnggaran = 'Anggaran Perubahan'; }
      else if (blnIdx >= cfgRkasBln.g2 && rkasAll.geser2 && rkasAll.geser2.length) { srcRkasBln = rkasAll.geser2; judulKolAnggaran = 'Anggaran Pergeseran 2'; }
      else if (blnIdx >= cfgRkasBln.g1 && rkasAll.geser1 && rkasAll.geser1.length) { srcRkasBln = rkasAll.geser1; judulKolAnggaran = 'Anggaran Pergeseran 1'; }
    }
       // Hitung Pendapatan
    var paguPendapatan = srcRkasBln.reduce(function(s, x) { return s + (Number(x.total) || 0); }, 0);
    var realPendLalu = 0, realPendIni = 0;
    (typeof buku !== 'undefined' ? buku : new Array()).forEach(function(t) {
      if (t.jenis !== 'masuk') return;
      if (/saldo\s*awal/i.test(t.uraian || '')) return;
      var p = (t.tgl || '').split('-');
      var y = p[0], m = Number(p[1] || 1) - 1;
      if (String(y) === String(thnReal)) {
        if (m < blnIdx) realPendLalu += (Number(t.nominal) || 0);
        else if (m === blnIdx) realPendIni += (Number(t.nominal) || 0);
      }
    });

    var totRealPend = realPendLalu + realPendIni;
    var sisaPend = totRealPend - paguPendapatan;

             // Susun struktur per Kelompok & Sub-Kelompok 100% identik dengan RKAS 2 (Rekap Jenis Belanja)
    var grupMeta = {
      '5.2.1': { no: '1', kode: '5.2.1', nama: 'Belanja Pegawai', pagu: 0, lalu: 0, ini: 0, subs: {} },
      '5.2.2': { no: '2', kode: '5.2.2', nama: 'Belanja Barang dan Jasa', pagu: 0, lalu: 0, ini: 0, subs: {} },
      '5.2.3': { no: '3', kode: '5.2.3', nama: 'Belanja Modal', pagu: 0, lalu: 0, ini: 0, subs: {} }
    };

    var semuaBarisRek = new Array();

    var getSubJenisReal = function(gKey, kodeRek) {
      if (gKey === '5.2.1') return { urut: 1, kode: '5.2.1.1', judul: 'Belanja Pegawai Dana Bos' };
      if (gKey === '5.2.3') return { urut: 1, kode: '5.2.3.1', judul: 'Belanja Modal Peralatan, Mesin & Buku' };
      var k = (kodeRek || '').trim();
      if (k === '5.1.02.01.01.0012' || k === '5.1.02.01.01.0024' || k === '5.1.02.01.01.0030' || k === '5.1.02.01.01.0037' || k.endsWith('.0012') || k.endsWith('.0024') || k.endsWith('.0030') || k.endsWith('.0037')) {
        return { urut: 1, kode: '5.1.2.01', judul: 'Belanja Bahan Habis Pakai' };
      }
      if (k === '5.1.02.02.01.0059' || k === '5.1.02.02.01.0061' || k === '5.1.02.02.01.0060' || k === '5.1.02.02.01.0063') {
        return { urut: 2, kode: '5.2.2.03', judul: 'Belanja Jasa Kantor' };
      }
      if (k === '5.1.02.01.01.0026' || k.endsWith('.0026')) {
        return { urut: 3, kode: '5.2.2.06', judul: 'Belanja Cetak dan Penggandaan' };
      }
      if (k === '5.1.02.01.01.0001' || k === '5.1.02.01.01.0031' || k.endsWith('.0031') || k.startsWith('5.1.02.03')) {
        return { urut: 5, kode: '5.2.2.20', judul: 'Belanja Pemeliharaan dan Perawatan' };
      }
      return { urut: 4, kode: '', judul: '' };
    };

    var tambahItemReal = function(gKey, kdRek, nmItem, paguVal) {
      var g = grupMeta[gKey] || grupMeta['5.2.2'];
      var subInfo = getSubJenisReal(gKey, kdRek);
      var subKey = subInfo.urut + '||' + subInfo.kode;
      if (!g.subs[subKey]) {
        g.subs[subKey] = { urut: subInfo.urut, kode: subInfo.kode, nama: subInfo.judul, pagu: 0, lalu: 0, ini: 0, items: {}, itemOrder: new Array() };
      }
      var sb = g.subs[subKey];
      var kunciItem = kdRek + '||' + nmItem.toLowerCase();
      if (!sb.items[kunciItem]) {
        sb.items[kunciItem] = { kode: kdRek, nama: nmItem, pagu: 0, lalu: 0, ini: 0, g: g, sb: sb };
        sb.itemOrder.push(kunciItem);
        semuaBarisRek.push(sb.items[kunciItem]);
      }
      var it = sb.items[kunciItem];
      it.pagu += paguVal;
      g.pagu += paguVal;
      sb.pagu += paguVal;
      return it;
    };

    ['5.2.1', '5.2.2', '5.2.3'].forEach(function(gKey) {
        var items2 = srcRkasBln.filter(function(x) { return (x.kelompok || '').startsWith(gKey); });
      if (items2.length === 0) {
        var defSub = getSubJenisReal(gKey, '');
        if (defSub.kode) {
       grupMeta[gKey].subs[defSub.urut + '||' + defSub.kode] = { urut: defSub.urut, kode: defSub.kode, nama: defSub.judul, pagu: 0, lalu: 0, ini: 0, items: {}, itemOrder: new Array() };
     }
        return;
      }

      if (gKey === '5.2.3') {
        items2.forEach(function(x) {
          var nm = ((x.barang || '') + ' ' + (x.uraian || '')).toLowerCase();
          var kat = (nm.indexOf('buku') !== -1 || nm.indexOf('perpustakaan') !== -1) ? { kode: '5.2.05.01.01.0001', judul: 'Belanja Modal Aset Tetap Lainnya (Buku)' }
            : ((nm.indexOf('lemari') !== -1 || nm.indexOf('meja') !== -1 || nm.indexOf('kursi') !== -1 || nm.indexOf('rak ') !== -1) ? { kode: '5.2.02.05.02.0001', judul: 'Belanja Modal Alat Kantor dan Rumah Tangga' }
            : ((nm.indexOf('peta') !== -1 || nm.indexOf('globe') !== -1 || nm.indexOf('ipas') !== -1 || nm.indexOf('ipa') !== -1 || nm.indexOf('ips') !== -1) ? { kode: '5.2.02.10.01.0002', judul: 'Belanja Modal Alat Peraga Praktek Sekolah' }
            : ((nm.indexOf('bola') !== -1 || nm.indexOf('matras') !== -1 || nm.indexOf('olahraga') !== -1 || nm.indexOf('pjok') !== -1) ? { kode: '5.2.02.08.03.0001', judul: 'Belanja Modal Peralatan Olahraga' }
            : { kode: '5.2.02.10.01.0002', judul: 'Belanja Modal Peralatan dan Mesin' })));
          tambahItemReal('5.2.3', kat.kode, kat.judul, Number(x.total) || 0);
        });
      } else {
        items2.forEach(function(x) {
          var kodeKey = (x.kode || '-').trim().replace(/^5\.1\.0\.2\./, '5.1.02.');
          var namaKeg = (x.uraian || x.barang || '-').trim();
          var nmLow = (namaKeg + ' ' + (x.barang || '')).toLowerCase();
          var isPerjadin = (kodeKey.endsWith('.0003') || nmLow.indexOf('perjalanan dinas') !== -1 || nmLow.indexOf('transport') !== -1);
          var namaInduk = isPerjadin ? 'Belanja Perjalanan Dinas Dalam Daerah' : namaKeg;
          var kodeSeharusnya = (nmLow.indexOf('internet') !== -1 || nmLow.indexOf('pulsa') !== -1 || nmLow.indexOf('kuota') !== -1) ? '5.1.02.02.01.0059'
            : ((nmLow.indexOf('cetak') !== -1 || nmLow.indexOf('penggandaan') !== -1 || nmLow.indexOf('fotokopi') !== -1 || nmLow.indexOf('spanduk') !== -1) ? '5.1.02.01.01.0026' : kodeKey);
          tambahItemReal(gKey, kodeSeharusnya || kodeKey, namaInduk, Number(x.total) || 0);
        });
      }
    });

    // Petakan realisasi dari Data Isian Pembukuan ke baris RKAS 2 yang tepat
    urut.forEach(function(t) {
      if (t.jenis !== 'keluar') return;
      var p = (t.tgl || '').split('-');
      var m = p.length > 1 ? (Number(p[1]) - 1) : 0;
      var y = p.length > 0 ? p[0] : thnReal;
          if (String(y) !== String(thnReal) || m > blnIdx) return;

      var nom = Number(t.nominal) || 0;
      var teksTr = ((t.uraian || '') + ' ' + (t.kegiatan || '')).toLowerCase();
      var kdTr = (t.kodeRek || '').trim().replace(/^5\.1\.0\.2\./, '5.1.02.');
      var targetIt = null;

      var kataKunciMap = new Array(
        { keys: ['alat tulis', 'atk', 'kertas hvs', 'kertas f4', 'tinta'], rek: '5.1.02.01.01.0024', nama: 'alat tulis' },
        { keys: ['kebersihan', 'sapu', 'pel ', 'sabun'], rek: '5.1.02.01.01.0030', nama: 'kebersihan' },
        { keys: ['obat', 'uks', 'p3k'], rek: '5.1.02.01.01.0037', nama: 'obat' },
        { keys: ['internet', 'pulsa', 'kuota', 'wifi'], rek: '5.1.02.02.01.0059', nama: 'internet' },
        { keys: ['listrik', 'token', 'pln'], rek: '5.1.02.02.01.0061', nama: 'listrik' },
        { keys: ['penggandaan', 'fotokopi', 'cetak', 'spanduk'], rek: '5.1.02.01.01.0026', nama: 'cetak' },
        { keys: ['perjalanan dinas', 'kkg', 'mgmp', 'sppd'], rek: '5.1.02.04.01.0003', nama: 'perjalanan dinas' },
        { keys: ['sewa mobilitas', 'sewa mobil', 'sewa kendaraan'], rek: '5.1.02.02.04.0123', nama: 'sewa mobilitas' },
        { keys: ['makan', 'minum', 'konsumsi', 'snack'], rek: '5.1.02.01.01.0055', nama: 'makan' }
      );

      for (var k = 0; k < kataKunciMap.length; k++) {
        var rule = kataKunciMap[k];
        var cocokKata = rule.keys.some(function(w) { return teksTr.indexOf(w) !== -1; });
        if (cocokKata) {
          targetIt = semuaBarisRek.find(function(it) {
            return it.kode === rule.rek || it.nama.toLowerCase().indexOf(rule.nama) !== -1;
          });
          if (targetIt) break;
        }
      }

      if (!targetIt && kdTr) {
        targetIt = semuaBarisRek.find(function(it) { return it.kode === kdTr; });
      }

      if (!targetIt) {
        var gFallback = kdTr.startsWith('5.1.01') || kdTr.startsWith('5.2.1') ? '5.2.1' : (kdTr.startsWith('5.2.0') || kdTr.startsWith('5.2.3') ? '5.2.3' : '5.2.2');
        targetIt = tambahItemReal(gFallback, kdTr || '5.1.02.01.01.0024', t.kegiatan || t.uraian || 'Belanja Lainnya', 0);
      }

         if (m < blnIdx) {
        targetIt.lalu += nom; targetIt.sb.lalu += nom; targetIt.g.lalu += nom;
          } else if (m === blnIdx) {
        targetIt.ini += nom; targetIt.sb.ini += nom; targetIt.g.ini += nom;
      }
    });

    var totBelPagu = grupMeta['5.2.1'].pagu + grupMeta['5.2.2'].pagu + grupMeta['5.2.3'].pagu;
    var totBelLalu = grupMeta['5.2.1'].lalu + grupMeta['5.2.2'].lalu + grupMeta['5.2.3'].lalu;
    var totBelIni = grupMeta['5.2.1'].ini + grupMeta['5.2.2'].ini + grupMeta['5.2.3'].ini;
    var totBelAll = totBelLalu + totBelIni;
    var sisaBelAll = totBelPagu - totBelAll;

    var buatRowReal = function(noStr, kdStr, nmStr, pagu, lalu, ini, sisa, bgStyle, txtStyle) {
      var tot = lalu + ini;
      return '<tr style="' + bgStyle + txtStyle + '">'
        + '<td class="ctr">' + noStr + '</td>'
        + '<td>' + kdStr + '</td>'
        + '<td>' + nmStr + '</td>'
        + '<td class="num">' + fmtRpReal(pagu) + '</td>'
        + '<td class="num">' + fmtRpReal(lalu) + '</td>'
        + '<td class="num">' + fmtRpReal(ini) + '</td>'
        + '<td class="num">' + fmtRpReal(tot) + '</td>'
        + '<td class="num">' + fmtRpReal(sisa) + '</td>'
        + '<td class="ctr"></td></tr>';
    };

    var bodyReal = '';
    bodyReal += buatRowReal('', '', 'Pendapatan', paguPendapatan, realPendLalu, realPendIni, sisaPend, 'background:#111827;', 'color:#ffffff;font-weight:700;');
      bodyReal += buatRowReal('', '', 'Belanja Langsung', totBelPagu, totBelLalu, totBelIni, (totBelLalu + totBelIni) - totBelPagu, 'background:#38bdf8;', 'color:#0f172a;font-weight:700;');

    ['5.2.1', '5.2.2', '5.2.3'].forEach(function(gk) {
      var g = grupMeta[gk];
      var gSisa = g.pagu - (g.lalu + g.ini);
      bodyReal += buatRowReal(g.no, g.kode, g.nama, g.pagu, g.lalu, g.ini, gSisa, 'background:#cbd5e1;', 'color:#0f172a;font-weight:700;');

      var subListSorted = Object.values(g.subs).sort(function(a, b) { return a.urut - b.urut; });
      subListSorted.forEach(function(sb) {
        if (sb.kode) {
          var sbSisa = sb.pagu - (sb.lalu + sb.ini);
          bodyReal += buatRowReal('', sb.kode, sb.nama, sb.pagu, sb.lalu, sb.ini, sbSisa, 'background:#e2e8f0;', 'color:#1e293b;font-weight:700;');
        }
        sb.itemOrder.forEach(function(ik) {
          var it = sb.items[ik];
          var itSisa = it.pagu - (it.lalu + it.ini);
          bodyReal += buatRowReal('', it.kode, it.nama, it.pagu, it.lalu, it.ini, itSisa, 'background:#ffffff;', 'color:#111827;');
        });
      });
    });
           var surpPagu = paguPendapatan - totBelPagu;
  var surpLalu = realPendLalu - totBelLalu;
  var surpIni = realPendIni - totBelIni;
    var surpSisa = (surpLalu + surpIni) - surpPagu;
  bodyReal += buatRowReal('', '', 'SURPLUS / DEFISIT', surpPagu, surpLalu, surpIni, surpSisa, 'background:#94a3b8;', 'color:#0f172a;font-weight:800;text-align:center;');
  bodyReal += buatRowReal('', '', 'SISA LEBIH/KURANG PEMBIAYAAN TAHUN BERKENAAN', surpPagu, surpLalu, surpIni, surpSisa, 'background:#fef08a;', 'color:#0f172a;font-weight:800;text-align:center;');
    var kopReal = '<div style="text-align:center;margin-bottom:10px;">'
      + '<h3 style="margin:0;font-size:1.02rem;text-transform:uppercase;">LAPORAN REALISASI PENDAPATAN DAN BELANJA DANA BOS</h3>'
        + '<p style="margin:4px 0 0;font-size:.84rem;font-weight:600;">Bersama ini kami laporkan realisasi atas penggunaan Dana BOS untuk Bulan <b>' + namaBlnReal[blnIdx] + '</b> Tahun <b>' + thnReal + '</b> sebagai berikut :</p>'
      + '</div>';

    var theadReal = '<thead>'
             + '<tr><th rowspan="2" style="width:36px;">NO.</th><th rowspan="2" style="width:130px;">KODE REKENING</th><th rowspan="2" style="min-width:290px;width:32%;">KEGIATAN</th><th rowspan="2" style="width:98px;">' + judulKolAnggaran + '</th><th colspan="3">Realisasi</th><th rowspan="2" style="width:98px;">Lebih Kurang</th><th rowspan="2" style="width:65px;">KET</th></tr>'
            + '<tr><th style="width:98px;">Realisasi s.d bulan lalu</th><th style="width:98px;">' + namaBlnReal[blnIdx] + '</th><th style="width:98px;">Total</th></tr>'
      + '<tr><th class="ctr" style="background:#111827;color:#ffffff;">1</th><th class="ctr" style="background:#111827;color:#ffffff;">2</th><th class="ctr" style="background:#111827;color:#ffffff;">3</th><th class="ctr" style="background:#111827;color:#ffffff;">4</th><th class="ctr" style="background:#111827;color:#ffffff;">5</th><th class="ctr" style="background:#111827;color:#ffffff;">6</th><th class="ctr" style="background:#111827;color:#ffffff;">7</th><th class="ctr" style="background:#111827;color:#ffffff;">8</th><th class="ctr" style="background:#111827;color:#ffffff;">9</th></tr>'
      + '</thead>';

    var nmBendR = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara.toUpperCase() : 'SRI WIWIN S HUSAIN S.Pd';
    var nipBendR = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';
    var nmKepR = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek.toUpperCase() : 'ANTON NAPU S.Pd';
    var nipKepR = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
     var ttdReal = '<div style="break-inside:avoid;page-break-inside:avoid;margin-top:8px;">'
    + '<p style="margin:0 0 6px;font-size:.78rem;line-height:1.4;color:#0f172a;">Laporan Realisasi yang disampaikan telah sesuai dengan sasaran penggunaan yang ditetapkan dengan peraturan perundang-undangan dan telah didukung oleh kelengkapan dokumen yang sah sesuai dengan ketentuan yang berlaku dan bertanggung jawab atas kebenarannya.<br>Demikian Laporan Realisasi ini dibuat untuk digunakan sebagaimana mestinya.</p>'
    + '<table style="width:100%;border:none;margin-top:6px;font-size:.82rem;"><tr>'
    + '<td style="border:none;text-align:center;width:50%;">Mengetahui,<br>Kepala Sekolah<br><br><br><u><b>' + nmKepR + '</b></u><br>NIP. ' + nipKepR + '</td>'
    + '<td style="border:none;text-align:center;width:50%;">Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ' + namaBlnReal[blnIdx] + ' ' + thnReal + '<br>Bendahara BOS<br><br><br><u><b>' + nmBendR + '</b></u><br>NIP. ' + nipBendR + '</td>'
    + '</tr></table></div>';

         return '<div style="' + (selBlnReal === 12 ? 'margin-bottom:28px;page-break-after:always;break-after:page;' : '') + '">'
      + kop() + kopReal
      + '<div style="overflow-x:auto;"><table style="font-size:.8rem;width:100%;table-layout:auto;">' + theadReal + '<tbody>' + bodyReal + '</tbody></table></div>'
      + ttdReal
      + '</div>';
  };

  var semuaHtmlReal = (selBlnReal === 12)
    ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function(iBln) { return buatHalamanRealBln(iBln); }).join('')
    : buatHalamanRealBln(selBlnReal);

    var cssCetakReal = '<style>@media print { @page { size: A4 portrait; margin: 5mm 7mm; } #cetakBuku { zoom: 0.82; } #cetakBuku table th, #cetakBuku table td { padding: 2px 4px !important; font-size: 10px !important; line-height: 1.15 !important; } #cetakBuku table th:nth-child(3), #cetakBuku table td:nth-child(3) { min-width: 210px !important; width: 26% !important; } #cetakBuku table thead tr:first-child th:nth-child(4), #cetakBuku table thead tr:first-child th:nth-child(6), #cetakBuku table thead tr:nth-child(2) th, #cetakBuku table thead tr:nth-child(3) th:nth-child(n+4):nth-child(-n+8), #cetakBuku table tbody td:nth-child(n+4):nth-child(-n+8) { width: 84px !important; min-width: 84px !important; white-space: nowrap !important; } #cetakBuku table thead tr:nth-child(2) th { white-space: normal !important; } #cetakBuku .kop img { width: 46px !important; height: 52px !important; } }</style>';
  cetakBuku.innerHTML = cssCetakReal + filterBarReal + semuaHtmlReal;
  } else if (tabBuku === 'rob') {
    var g = {}; urut.filter(function(t) { return t.jenis === 'keluar'; }).forEach(function(t) { g[t.rob] = (g[t.rob] || 0) + t.nominal; });
    var r = Object.entries(g).map(function(e, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td><strong>' + e[0] + '</strong></td><td class="num"><strong>' + rp(e[1]) + '</strong></td></tr>'; }).join('');
    cetakBuku.innerHTML = kop() + '<h4 class="ctr">RINCIAN OBJEK BELANJA (ROB)</h4>' + buatTabel(['No','Objek Belanja','Total Realisasi'], r || '<tr><td colspan="3" class="ctr">Belum ada realisasi.</td></tr>') + ttd3();
  }
}

function buatTabel(cols, bodyHtml) {
  return '<table><thead><tr>' + cols.map(function(c) { return '<th' + (c === 'Aksi' ? ' class="no-print"' : '') + '>' + c + '</th>'; }).join('') + '</tr></thead><tbody>' + bodyHtml + '</tbody></table>';
}

function gantiSpjTab(id, b) {
  ['spj1', 'spj2', 'spj3'].forEach(function(x) { document.getElementById(x).style.display = 'none'; });
  document.querySelectorAll('#p5 .t-btn').forEach(function(x) { x.classList.remove('active'); });
  document.getElementById(id).style.display = 'block'; b.classList.add('active');
}

window.getMapFotoSpj = function() {
  try {
    return JSON.parse(localStorage.getItem('spj_foto_per_transaksi_v1') || '{}');
  } catch (err) {
    return {};
  }
};

window.simpanMapFotoSpj = function(mapObj) {
  try {
    localStorage.setItem('spj_foto_per_transaksi_v1', JSON.stringify(mapObj));
  } catch (err) {
    if (typeof notif === 'function') notif('Penyimpanan browser penuh, coba hapus foto lama yang tidak dipakai.');
  }
};

window.hapusFotoTransaksiIni = function(kunciTr) {
  var m = window.getMapFotoSpj();
  delete m[kunciTr];
  window.simpanMapFotoSpj(m);
  window._spjFotos = new Array();
  if (typeof notif === 'function') notif('Foto untuk transaksi ini dihapus.');
  if (typeof window.renderFotoDariDataIsian === 'function') {
    window.renderFotoDariDataIsian(window._lastSelFotoDoc || '');
  }
};

function muatFoto(e) {
  var fileList = (e && e.target && e.target.files) ? e.target.files : ((e && e.files) ? e.files : null);
  if (!fileList || fileList.length === 0) return;
  var arrFiles = Array.from(fileList).slice(0, 3);
  var hasilKompres = new Array();
  var selesai = 0;

  arrFiles.forEach(function(f, idx) {
    var r = new FileReader();
    r.onload = function(v) {
      var img = new Image();
      img.onload = function() {
        var maxW = 800;
        var scale = img.width > maxW ? (maxW / img.width) : 1;
        var cvs = document.createElement('canvas');
        cvs.width = Math.round(img.width * scale);
        cvs.height = Math.round(img.height * scale);
        var ctx = cvs.getContext('2d');
        ctx.drawImage(img, 0, 0, cvs.width, cvs.height);
        hasilKompres[idx] = cvs.toDataURL('image/jpeg', 0.72);
        selesai++;
        if (selesai === arrFiles.length) {
          var bersih = hasilKompres.filter(Boolean);
          window._spjFotos = bersih;
          var kunciAktif = window._lastSelFotoDoc || 'default';
          var m = window.getMapFotoSpj();
          m[kunciAktif] = bersih;
          window.simpanMapFotoSpj(m);
          if (typeof notif === 'function') notif('Tersimpan permanen (' + bersih.length + ' foto) untuk transaksi ini!');
          if (typeof window.renderFotoDariDataIsian === 'function') {
            window.renderFotoDariDataIsian(kunciAktif);
          }
        }
      };
      img.src = v.target.result;
    };
    r.readAsDataURL(f);
  });
}

function buatSpj(tp) {  var stSpjPrint = document.getElementById('spj-portrait-style');
  if (!stSpjPrint) {
    stSpjPrint = document.createElement('style');
    stSpjPrint.id = 'spj-portrait-style';
    document.head.appendChild(stSpjPrint);
  }
   stSpjPrint.textContent = '@media print { * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; } @page { size: A4 portrait !important; margin: 10mm 12mm !important; } body, #p5, #cetakSpj { width: 100% !important; max-width: 100% !important; } .no-print { display: none !important; } }';

  var no = sNo.value || 'BPU-01', tgl = sTgl.value, toko = sToko.value || 'Penyedia', pemilik = sPemilik.value || '................', perlu = sPerlu.value || 'Operasional Sekolah', items = [], tot = 0;
  sBarang.value.trim().split('\n').forEach(function(l) {
    if (!l.trim()) return;
    var p = l.split('|').map(function(x) { return x.trim(); });
    var v = Number(p[1]) || 1, h = Number(p[3]) || 0, sub = v * h; tot += sub;
    items.push({ nm: p[0] || '-', v: v, sat: p[2] || 'Unit', h: h, sub: sub });
  });
    if (tp === 'kwitansi') {
    window.angkaTerbilangId = function(n) {
      n = Math.floor(Math.abs(Number(n) || 0));
      if (n === 0) return 'Nol';
      var sat = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
      var sebut = function(x) {
        if (x < 12) return sat[x];
        if (x < 20) return sebut(x - 10) + ' Belas';
        if (x < 100) return sebut(Math.floor(x / 10)) + ' Puluh' + (x % 10 ? ' ' + sebut(x % 10) : '');
        if (x < 200) return 'Seratus' + (x - 100 ? ' ' + sebut(x - 100) : '');
        if (x < 1000) return sebut(Math.floor(x / 100)) + ' Ratus' + (x % 100 ? ' ' + sebut(x % 100) : '');
        if (x < 2000) return 'Seribu' + (x - 1000 ? ' ' + sebut(x - 1000) : '');
        if (x < 1000000) return sebut(Math.floor(x / 1000)) + ' Ribu' + (x % 1000 ? ' ' + sebut(x % 1000) : '');
        if (x < 1000000000) return sebut(Math.floor(x / 1000000)) + ' Juta' + (x % 1000000 ? ' ' + sebut(x % 1000000) : '');
        return sebut(Math.floor(x / 1000000000)) + ' Miliar' + (x % 1000000000 ? ' ' + sebut(x % 1000000000) : '');
      };
      return sebut(n).replace(/\s+/g, ' ').trim();
    };

    window.renderKwitansiDariDataIsian = function(selDocId) {
      var listBelanja = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanja.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      } else if (!selDocId && listBelanja.length > 0) {
        dipilih = listBelanja[0];
      }

      var namaBlnKwi = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var fmtTglPanjang = function(tglStr) {
        if (!tglStr) return '....................';
        var p = tglStr.split('-');
        if (p.length === 3) {
          var blnIdx = Number(p[1]) - 1;
          return Number(p[2]) + ' ' + (namaBlnKwi[blnIdx] || p[1]) + ' ' + p[0];
        }
        return tglStr;
      };

      var nmSekolah = (typeof sek !== 'undefined' && sek.nama) ? sek.nama : 'SDN 4 Pulubala';
      var nmKep = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek : 'ANTON NAPU S.Pd';
      var nipKep = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
      var nmBend = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara : 'SRI WIWIN S. HUSAIN S.Pd';
      var nipBend = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';

      var kNo = dipilih ? (dipilih.bukti || '-') : (no || '-');
      var kNom = dipilih ? (Number(dipilih.nominal) || 0) : (tot || 0);
      var kKelompok = dipilih ? (dipilih.kelompokBelanja || 'BELANJA BARANG DAN JASA') : 'BELANJA BARANG DAN JASA';
      var kUraian = dipilih ? (dipilih.uraian || dipilih.kegiatan || '-') : (perlu || '-');
      var kTgl = dipilih ? (dipilih.tertanggal || fmtTglPanjang(dipilih.tgl)) : fmtTglPanjang(tgl);
      var kPenerima = dipilih ? (dipilih.penerima || dipilih.namaToko || '....................') : (pemilik || toko || '....................');
      var kKodeRek = dipilih ? (dipilih.kodeRek || '-') : '-';
      var kTerbilang = window.angkaTerbilangId(kNom) + ' Rupiah';
      var kNominalAngka = kNom.toLocaleString('id-ID');

      var optTr = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Gunakan Input Manual Form SPJ --</option>'
        + listBelanja.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.uraian || x.kegiatan || '-') + ' (Rp ' + (Number(x.nominal) || 0).toLocaleString('id-ID') + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var barPilih = '<div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:linear-gradient(90deg,#eff6ff,#ecfdf5);padding:10px 14px;border-radius:10px;border:1px solid #93c5fd;margin-bottom:14px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#1e3a8a;margin-bottom:3px;">&#128279; Ambil Otomatis dari Data Isian Pembukuan (1 Tahun):</label>'
        + '<select onchange="window.renderKwitansiDariDataIsian(this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #3b82f6;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTr + '</select></div>'
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#1e3a8a;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak Kwitansi</button>'
        + '</div>';

           var kwiCard = '<div style="border:2.5px solid #0f296e;border-radius:10px;overflow:hidden;background:#ffffff;box-shadow:0 6px 18px rgba(15,41,110,0.12);font-family:Arial,sans-serif;color:#0f172a;">'
        + '<div style="padding:12px 16px 8px;border-bottom:3px double #0f296e;background:linear-gradient(180deg,#ffffff 0%,#f0f9ff 100%);">' + kop() + '</div>'
        + '<div style="text-align:center;padding:9px 12px;background:linear-gradient(90deg,#0f296e 0%,#1d4ed8 50%,#0f296e 100%);border-bottom:2px solid #f59e0b;">'
        + '<span style="font-size:1.18rem;font-weight:800;letter-spacing:4px;color:#ffffff;text-transform:uppercase;">KWITANSI</span>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:195px 1fr;border-bottom:1.5px solid #0f296e;">'
        + '<div style="background:linear-gradient(180deg,#eff6ff 0%,#dbeafe 100%);padding:12px 14px;border-right:1.5px solid #0f296e;font-size:.86rem;font-weight:700;color:#0f296e;line-height:1.95;">'
        + '<div>Nomor</div><div>Sudah terima dari</div><div>Sejumlah</div><div>Untuk pembayaran</div>'
        + '</div>'
        + '<div style="background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%);padding:12px 16px;font-size:.87rem;line-height:1.95;color:#0f172a;">'
        + '<div>: &nbsp;<strong style="color:#0f296e;font-size:.92rem;">' + kNo + '</strong></div>'
        + '<div>: &nbsp;<span style="font-weight:600;">Bendahara ' + nmSekolah + '</span></div>'
        + '<div>: &nbsp;<em style="font-weight:800;color:#065f46;background:#d1fae5;padding:2px 8px;border-radius:4px;">' + kTerbilang + '</em></div>'
        + '<div>: &nbsp;<strong style="color:#92400e;text-transform:uppercase;">' + kKelompok + '</strong></div>'
        + '<div style="padding-left:14px;font-style:italic;font-weight:600;color:#0f172a;line-height:1.45;margin-top:2px;">' + kUraian + '</div>'
        + '</div>'
        + '</div>'
        + '<div style="padding:16px 20px;background:linear-gradient(90deg,#f8fafc 0%,#eff6ff 100%);border-bottom:1.5px solid #0f296e;display:flex;align-items:center;gap:18px;">'
        + '<div style="font-weight:800;font-style:italic;font-size:.92rem;color:#0f296e;min-width:165px;">Terbilang Rp. &nbsp;&nbsp;&nbsp;&nbsp;:</div>'
        + '<div style="transform:skewX(-16deg);border:2.5px solid #0f296e;background:linear-gradient(90deg,#fef9c3 0%,#fde68a 100%);padding:8px 28px;min-width:220px;box-shadow:4px 4px 0 #1d4ed8;">'
            + '<div style="transform:skewX(16deg);font-weight:900;font-size:1.08rem;color:#0f296e;display:flex;justify-content:space-between;gap:24px;"><span>Rp</span><span>' + (dipilih ? (Number(dipilih.nominal) || 0).toLocaleString('id-ID') : (Number(jml) || 0).toLocaleString('id-ID')) + '</span></div>'
        + '</div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;border-bottom:1.5px solid #0f296e;font-size:.83rem;">'
        + '<div style="padding:10px 12px;border-right:1.5px solid #0f296e;background:#f8fafc;display:flex;flex-direction:column;justify-content:space-between;min-height:125px;">'
        + '<div><div style="font-style:italic;color:#334155;">Setuju Dibayar :</div><div style="font-weight:700;color:#0f172a;margin-top:2px;">Kepala Sekolah</div></div>'
        + '<div style="margin-top:38px;"><div style="font-weight:800;text-decoration:underline;color:#0f172a;">' + nmKep + '</div><div style="font-size:.77rem;font-weight:600;color:#1e3a8a;">' + nipKep + '</div></div>'
        + '</div>'
        + '<div style="padding:10px 12px;border-right:1.5px solid #0f296e;background:linear-gradient(180deg,#ecfdf5 0%,#d1fae5 100%);display:flex;flex-direction:column;justify-content:space-between;min-height:125px;">'
        + '<div><div style="font-style:italic;color:#065f46;font-weight:600;">Lunas dibayar :</div><div style="font-size:.79rem;font-weight:700;color:#047857;margin-top:1px;">' + kTgl + '</div><div style="font-weight:700;color:#0f172a;margin-top:1px;">Bendahara</div></div>'
        + '<div style="margin-top:34px;"><div style="font-weight:800;text-decoration:underline;color:#064e3b;">' + nmBend + '</div><div style="font-size:.77rem;font-weight:600;color:#065f46;">' + nipBend + '</div></div>'
        + '</div>'
        + '<div style="padding:10px 12px;background:#fffbeb;display:flex;flex-direction:column;justify-content:space-between;min-height:125px;">'
        + '<div><div style="font-style:italic;color:#334155;">Tanggal : &nbsp;<strong style="font-style:normal;color:#0f172a;">' + kTgl + '</strong></div><div style="font-weight:700;color:#0f172a;margin-top:2px;">Penerima</div></div>'
        + '<div style="margin-top:38px;"><div style="font-weight:800;font-style:italic;text-decoration:underline;color:#0f296e;">' + kPenerima + '</div></div>'
        + '</div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 1fr;padding:9px 14px;background:linear-gradient(90deg,#dbeafe 0%,#e0f2fe 100%);font-size:.82rem;line-height:1.65;color:#0f172a;">'
        + '<div><div><span style="display:inline-block;width:110px;font-weight:700;color:#0f296e;">Belanja</span>: &nbsp;<strong>Langsung</strong></div>'
        + '<div><span style="display:inline-block;width:110px;font-weight:700;color:#0f296e;">Kode Rekening</span>: &nbsp;<strong style="color:#0f296e;">' + kKodeRek + '</strong></div></div>'
        + '<div><div><span style="display:inline-block;width:95px;font-weight:700;color:#0f296e;">Tanggal</span>: &nbsp;<strong>' + kTgl + '</strong></div>'
        + '<div><span style="display:inline-block;width:95px;font-weight:700;color:#0f296e;">No. Bukti</span>: &nbsp;<strong style="color:#0f296e;">' + kNo + '</strong></div></div>'
        + '</div>'
        + '</div>';
      cetakSpj.innerHTML = barPilih + kwiCard;
    };

    window.renderKwitansiDariDataIsian('');

    } else if (tp === 'nota') {
    window.renderNotaDariDataIsian = function(selDocId) {
      var listBelanjaNota = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanjaNota.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      } else if (!selDocId && listBelanjaNota.length > 0) {
        dipilih = listBelanjaNota[0];
      }

      var namaBlnNp = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var fmtTglNp = function(tglStr) {
        if (!tglStr) return '....................';
        var p = tglStr.split('-');
        if (p.length === 3) return Number(p[2]) + ' ' + (namaBlnNp[Number(p[1]) - 1] || p[1]) + ' ' + p[0];
        return tglStr;
      };

      var nmSekNp = (typeof sek !== 'undefined' && sek.nama) ? sek.nama.toUpperCase() : 'SD NEGERI 4 PULUBALA';
      var nmKepNp = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek : 'ANTON NAPU S.Pd';
      var nipKepNp = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';

      var nNo = dipilih ? (dipilih.noNota || dipilih.bukti || '-') : (no || '-');
      var nToko = dipilih ? (dipilih.namaToko || dipilih.penerima || '....................') : (toko || '....................');
      var nTgl = dipilih ? (dipilih.tertanggal || fmtTglNp(dipilih.tgl)) : fmtTglNp(tgl);
      var nDaftar = new Array();
      var nTotal = 0;

      if (dipilih) {
        if (dipilih.rincianList && dipilih.rincianList.length > 0) {
          dipilih.rincianList.forEach(function(sub) {
            var vNum = Number(sub.vol) || 1;
            var hNum = Number(sub.harga) || 0;
            var subJlh = vNum * hNum;
            nTotal += subJlh;
            nDaftar.push({ nm: sub.nama || '-', merk: '-', vol: sub.vol || '', sat: sub.satuan || '', harga: hNum, jlh: subJlh });
          });
        } else {
          nTotal = Number(dipilih.nominal) || 0;
          nDaftar.push({ nm: dipilih.uraian || dipilih.kegiatan || '-', merk: '-', vol: '1', sat: 'Paket', harga: nTotal, jlh: nTotal });
        }
      } else {
        items.forEach(function(x) {
          nTotal += (Number(x.sub) || 0);
          nDaftar.push({ nm: x.nm, merk: '-', vol: x.v, sat: x.sat, harga: x.h, jlh: x.sub });
        });
      }

      var rowsNp = nDaftar.map(function(it, idx) {
        return '<tr>'
          + '<td class="ctr">' + (idx + 1) + '</td>'
          + '<td>' + it.nm + '</td>'
          + '<td class="ctr">' + it.merk + '</td>'
          + '<td class="ctr" style="white-space:nowrap;">' + it.vol + ' ' + it.sat + '</td>'
          + '<td class="num">' + (it.harga ? it.harga.toLocaleString('id-ID') : '-') + '</td>'
          + '<td class="num" style="font-weight:600;">' + (it.jlh ? it.jlh.toLocaleString('id-ID') : '-') + '</td>'
          + '<td class="ctr"></td>'
          + '</tr>';
      }).join('');

      var optTrNp = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Gunakan Input Manual Form SPJ --</option>'
        + listBelanjaNota.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.noNota || x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.namaToko || '-') + ' - ' + (x.uraian || x.kegiatan || '-') + ' (Rp ' + (Number(x.nominal) || 0).toLocaleString('id-ID') + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var barPilihNp = '<div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:linear-gradient(90deg,#eff6ff,#ecfdf5);padding:10px 14px;border-radius:10px;border:1px solid #93c5fd;margin-bottom:14px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#1e3a8a;margin-bottom:3px;">&#128279; Ambil Otomatis dari Data Isian Pembukuan (1 Tahun):</label>'
        + '<select onchange="window.renderNotaDariDataIsian(this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #3b82f6;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTrNp + '</select></div>'
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#1e3a8a;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak Nota Pesanan</button>'
        + '</div>';

            var notaCard = '<div style="border:2px solid #991b1b;border-radius:10px;overflow:hidden;padding:14px 18px;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);box-shadow:0 4px 14px rgba(153,27,27,0.08);font-family:Arial,sans-serif;color:#0f172a;">'
        + '<div>' + kop() + '</div>'
        + '<div style="text-align:center;margin:10px 0 14px;padding:8px 12px;border-radius:6px;background:linear-gradient(90deg,#f1f5f9 0%,#fee2e2 50%,#f1f5f9 100%);border:1px solid #fecaca;">'
        + '<div style="font-size:1.14rem;font-weight:800;letter-spacing:2px;color:#7f1d1d;">NOTA PESANAN</div>'
        + '<div style="font-size:.86rem;margin-top:2px;color:#334155;">Nomor : &nbsp;<strong style="color:#0f172a;">' + nNo + '</strong></div>'
        + '</div>'
        + '<div style="font-size:.86rem;margin-bottom:8px;padding:6px 10px;background:#f1f5f9;border-left:4px solid #dc2626;border-radius:4px;">Kepada Yth, &nbsp;<strong style="font-style:italic;text-decoration:underline;color:#7f1d1d;">Tuan ' + nToko + '</strong></div>'
        + '<p style="font-size:.85rem;font-style:italic;line-height:1.5;margin:0 0 12px;color:#1e293b;">Harap dalam waktu singkat dapat memasukan barang / alat tersebut di bawah ini sebagai pesanan Kepala <strong>SDN 4 PULUBALA</strong>, sebagai berikut :</p>'
        + '<table style="width:100%;font-size:.82rem;border-collapse:collapse;">'
        + '<thead>'
        + '<tr style="background:linear-gradient(90deg,#fecaca 0%,#fee2e2 55%,#f1f5f9 100%);color:#0f172a;"><th style="width:36px;">No</th><th>Jenis alat / Barang</th><th style="width:70px;">Merek</th><th style="width:95px;">Ukuran / Banyak</th><th style="width:98px;">Harga Sat. (Rp)</th><th style="width:105px;">Jlh. Harga (Rp)</th><th style="width:72px;">Ket.</th></tr>'
        + '<tr style="background:#e2e8f0;color:#0f172a;font-size:.74rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th></tr>'
        + '</thead>'
        + '<tbody>' + rowsNp + '</tbody>'
        + '<tfoot>'
        + '<tr style="background:linear-gradient(90deg,#f1f5f9 0%,#fef3c7 60%,#fee2e2 100%);font-weight:800;font-size:.88rem;color:#0f172a;"><td colspan="5" class="ctr" style="font-style:italic;">Jumlah &nbsp;&nbsp;&nbsp;&nbsp;Rp</td><td class="rgt" style="color:#7f1d1d;">' + nTotal.toLocaleString('id-ID') + '</td><td></td></tr>'
        + '</tfoot>'
        + '</table>'
        + '<table style="width:100%;border:none;margin-top:22px;font-size:.84rem;"><tr>'
        + '<td style="border:none;width:55%;"></td>'
        + '<td style="border:none;text-align:center;width:45%;">Pulubala, ' + nTgl + '<br>Kepala Sekolah<br><br><br><br><u><b>' + nmKepNp + '</b></u><br>NIP. ' + nipKepNp + '</td>'
        + '</tr></table>'
        + '</div>';

      cetakSpj.innerHTML = barPilihNp + notaCard;
    };

    window.renderNotaDariDataIsian('');
    } else if (tp === 'bap' || tp === 'bast') {
    window.renderBaDariDataIsian = function(jenisBa, selDocId) {
      var isPemeriksa = (jenisBa === 'bap');
      var listBelanjaBa = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanjaBa.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      } else if (!selDocId && listBelanjaBa.length > 0) {
        dipilih = listBelanjaBa[0];
      }

      var namaHariBa = new Array('Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu');
      var namaBlnBa = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var terbilangAngka = function(n) {
        n = Math.floor(Math.abs(Number(n) || 0));
        if (n === 0) return 'Nol';
        var sat = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas'];
        var sebut = function(x) {
          if (x < 12) return sat[x];
          if (x < 20) return sebut(x - 10) + ' Belas';
          if (x < 100) return sebut(Math.floor(x / 10)) + ' Puluh' + (x % 10 ? ' ' + sebut(x % 10) : '');
          if (x < 200) return 'Seratus' + (x - 100 ? ' ' + sebut(x - 100) : '');
          if (x < 1000) return sebut(Math.floor(x / 100)) + ' Ratus' + (x % 100 ? ' ' + sebut(x % 100) : '');
          if (x < 2000) return 'Seribu' + (x - 1000 ? ' ' + sebut(x - 1000) : '');
          if (x < 1000000) return sebut(Math.floor(x / 1000)) + ' Ribu' + (x % 1000 ? ' ' + sebut(x % 1000) : '');
          return String(x);
        };
        return sebut(n).replace(/\s+/g, ' ').trim();
      };

      var rawTgl = dipilih ? (dipilih.tgl || '') : (tgl || '');
      var hariStr = '............', tglKata = '............', blnKata = '............', thnKata = '........................', blnThnNota = '................';
      var pTgl = rawTgl.split('-');
      if (pTgl.length === 3) {
        var dtObj = new Date(Number(pTgl[0]), Number(pTgl[1]) - 1, Number(pTgl[2]));
        hariStr = namaHariBa[dtObj.getDay()] || '............';
        tglKata = terbilangAngka(Number(pTgl[2]));
        blnKata = namaBlnBa[Number(pTgl[1]) - 1] || pTgl[1];
        thnKata = terbilangAngka(Number(pTgl[0])).toLowerCase();
        thnKata = thnKata.charAt(0).toUpperCase() + thnKata.slice(1);
        blnThnNota = blnKata + ' ' + pTgl[0];
      }

      var nmSekBa = (typeof sek !== 'undefined' && sek.nama) ? sek.nama.toUpperCase() : 'SDN 4 PULUBALA';
      var thnBa = (typeof sek !== 'undefined' && sek.tahun) ? sek.tahun : (pTgl[0] || '2026');
      var nmPejabat = isPemeriksa
        ? ((typeof sek !== 'undefined' && sek.pemeriksa) ? sek.pemeriksa : 'AGUS PADU HASAN S.Pd')
        : ((typeof sek !== 'undefined' && sek.penerima) ? sek.penerima : ((typeof sek !== 'undefined' && sek.pemeriksa) ? sek.pemeriksa : 'AGUS PADU HASAN S.Pd'));
      var nipPejabat = isPemeriksa
        ? ((typeof sek !== 'undefined' && sek.nipPemeriksa) ? sek.nipPemeriksa : '19630812 200501 1 001')
        : ((typeof sek !== 'undefined' && sek.nipPenerima) ? sek.nipPenerima : ((typeof sek !== 'undefined' && sek.nipPemeriksa) ? sek.nipPemeriksa : '19630812 200501 1 001'));
      var jabatanBa = isPemeriksa ? 'Pemeriksa Barang' : 'Penerima Barang';
      var kodeMidBa = isPemeriksa ? 'BAPmB' : 'BAPnB';
      var judulBa = isPemeriksa ? 'BERITA ACARA PEMERIKSAAN BARANG' : 'BERITA ACARA PENERIMAAN BARANG';
      var judulLamp = isPemeriksa ? 'LAMPIRAN BERITA ACARA PEMERIKSAAN BARANG' : 'LAMPIRAN BERITA ACARA PENERIMAAN BARANG';

            var rawNo = dipilih ? (dipilih.noNota || dipilih.bukti || '01') : (no || '01');
      var angkaNo = (rawNo.split('/')[0] || rawNo).trim();
      var noBa = angkaNo + '/' + kodeMidBa + '/SD N 4 PLB/' + thnBa;
      var noNotaBa = (dipilih && dipilih.noNota && dipilih.noNota.indexOf('/') !== -1) ? dipilih.noNota.trim() : (angkaNo + '/NP/SD N 4 PLB/' + thnBa);
      var noSkBa = '421.2/SD N 4 PLB/003/I/' + thnBa;
      var tglSkBa = 'Januari ' + thnBa;
      var rekananBa = dipilih ? (dipilih.namaToko || dipilih.penerima || '....................') : (toko || '....................');
      var tempatBa = dipilih ? (dipilih.tempat || 'Pulubala') : 'Pulubala';

      var daftarBa = new Array();
      var totBa = 0;
      if (dipilih) {
        if (dipilih.rincianList && dipilih.rincianList.length > 0) {
          dipilih.rincianList.forEach(function(sub) {
            var vNum = Number(sub.vol) || 1;
            var hNum = Number(sub.harga) || 0;
            var subJ = vNum * hNum;
            totBa += subJ;
            daftarBa.push({ nm: sub.nama || '-', merk: '-', vol: sub.vol || '', sat: sub.satuan || '', harga: hNum, jlh: subJ });
          });
        } else {
          totBa = Number(dipilih.nominal) || 0;
          daftarBa.push({ nm: dipilih.uraian || dipilih.kegiatan || '-', merk: '-', vol: '1', sat: 'Paket', harga: totBa, jlh: totBa });
        }
      } else {
        items.forEach(function(x) {
          totBa += (Number(x.sub) || 0);
          daftarBa.push({ nm: x.nm, merk: '-', vol: x.v, sat: x.sat, harga: x.h, jlh: x.sub });
        });
      }

      var rowsBa = daftarBa.map(function(it, idx) {
        return '<tr>'
          + '<td class="ctr">' + (idx + 1) + '</td>'
          + '<td>' + it.nm + '</td>'
          + '<td class="ctr">' + it.merk + '</td>'
          + '<td class="ctr" style="white-space:nowrap;">' + it.vol + ' ' + it.sat + '</td>'
          + '<td class="num">' + (it.harga ? it.harga.toLocaleString('id-ID') : '-') + '</td>'
          + '<td class="num" style="font-weight:600;">' + (it.jlh ? it.jlh.toLocaleString('id-ID') : '-') + '</td>'
          + '<td class="ctr"></td>'
          + '</tr>';
      }).join('');

      var optTrBa = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Gunakan Input Manual Form SPJ --</option>'
        + listBelanjaBa.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.noNota || x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.namaToko || '-') + ' - ' + (x.uraian || x.kegiatan || '-') + ' (Rp ' + (Number(x.nominal) || 0).toLocaleString('id-ID') + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var barPilihBa = '<div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:linear-gradient(90deg,#eff6ff,#ecfdf5);padding:10px 14px;border-radius:10px;border:1px solid #93c5fd;margin-bottom:14px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#1e3a8a;margin-bottom:3px;">&#128279; Ambil Otomatis dari Data Isian Pembukuan (1 Tahun):</label>'
        + '<select onchange="window.renderBaDariDataIsian(\'' + jenisBa + '\', this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #3b82f6;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTrBa + '</select></div>'
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#1e3a8a;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak ' + (isPemeriksa ? 'BA Pemeriksaan' : 'BA Penerimaan') + '</button>'
        + '</div>';

      var kalimatAksi = isPemeriksa
        ? 'selaku Panitia Pemeriksa Barang, dan dengan teliti memeriksa barang sebagaimana terlampir yang diserahkan oleh rekanan &nbsp;<strong>' + rekananBa + '</strong>&nbsp; di &nbsp;<strong>' + tempatBa + '</strong>&nbsp; berdasarkan Nota Pesan Nomor <strong>' + noNotaBa + '</strong> Tanggal <strong>' + blnThnNota + '</strong>'
        : 'selaku Penerima Barang, dan telah menerima dengan baik serta lengkap barang sebagaimana terlampir yang diserahkan oleh rekanan &nbsp;<strong>' + rekananBa + '</strong>&nbsp; di &nbsp;<strong>' + tempatBa + '</strong>&nbsp; berdasarkan Nota Pesan Nomor <strong>' + noNotaBa + '</strong> Tanggal <strong>' + blnThnNota + '</strong>';

      var kalimatHasil = isPemeriksa
        ? '<div style="margin:10px 0 8px 18px;font-style:italic;font-weight:700;line-height:1.7;"><div>a. Terdapat baik sesuai nota pesanan</div><div>b. Kurang / tidak baik / tidak sesuai</div></div>'
          + '<p style="font-size:.84rem;font-style:italic;line-height:1.55;margin:6px 0;">Barang yang terdapat baik kami beri tanda <strong>a</strong> , yang selanjutnya akan diserahkan oleh rekanan kepada Penerima Barang, sedangkan yang tidak baik kami beri tanda <strong>b</strong> .</p>'
        : '<div style="margin:10px 0 8px 18px;font-style:italic;font-weight:700;line-height:1.7;"><div>a. Diterima dengan baik dan lengkap sesuai nota pesanan</div><div>b. Kurang / tidak sesuai</div></div>';

            var baCard = '<div style="border:2px solid #991b1b;border-radius:10px;overflow:hidden;padding:16px 20px;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);box-shadow:0 4px 14px rgba(153,27,27,0.08);font-family:Arial,sans-serif;color:#0f172a;">'
        + '<div>' + kop() + '</div>'
        + '<div style="text-align:center;margin:10px 0 14px;padding:8px 12px;border-radius:6px;background:linear-gradient(90deg,#f1f5f9 0%,#fee2e2 50%,#f1f5f9 100%);border:1px solid #fecaca;">'
        + '<div style="font-size:1.08rem;font-weight:800;letter-spacing:1.2px;color:#7f1d1d;">' + judulBa + '</div>'
        + '<div style="font-size:.84rem;font-style:italic;margin-top:2px;color:#334155;"><strong style="color:#0f172a;">' + noBa + '</strong></div>'
        + '</div>'
        + '<p style="font-size:.86rem;line-height:1.65;margin:0 0 10px;color:#1e293b;">Pada hari ini &nbsp;<strong>' + hariStr + '</strong>&nbsp; Tanggal &nbsp;<strong>' + tglKata + '</strong>&nbsp; Bulan &nbsp;<strong>' + blnKata + '</strong>&nbsp; Tahun &nbsp;<strong>' + thnKata + '</strong>, kami yang bertanda tangan di bawah ini :</p>'
        + '<table style="width:100%;border:none;margin:0 0 10px 14px;font-size:.86rem;">'
        + '<tr><td style="border:none;width:110px;padding:2px 0;">Nama</td><td style="border:none;width:15px;padding:2px 0;">:</td><td style="border:none;padding:2px 0;font-weight:700;color:#7f1d1d;">' + nmPejabat + '</td></tr>'
        + '<tr><td style="border:none;padding:2px 0;">Jabatan</td><td style="border:none;padding:2px 0;">:</td><td style="border:none;padding:2px 0;font-weight:700;">' + jabatanBa + '</td></tr>'
        + '</table>'
        + '<p style="font-size:.85rem;font-style:italic;line-height:1.65;margin:0 0 8px;color:#1e293b;">Berdasarkan Surat Keputusan Kepala <strong style="font-style:normal;">' + nmSekBa + '</strong> Nomor : <strong>' + noSkBa + '</strong> Tanggal <strong>' + tglSkBa + '</strong> ' + kalimatAksi + '</p>'
        + kalimatHasil
        + '<p style="font-size:.85rem;font-style:italic;line-height:1.6;margin:10px 0 16px;color:#1e293b;">Demikian berita acara ' + (isPemeriksa ? 'pemeriksaan' : 'penerimaan') + ' barang ini kami buat dengan sebenarnya untuk dapat dipergunakan sebagaimana mestinya.</p>'
        + '<table style="width:100%;border:none;margin:18px 0 24px;font-size:.85rem;"><tr>'
        + '<td style="border:none;text-align:center;width:48%;"><strong>Rekanan</strong><br><br><br><br><u style="font-weight:700;font-style:italic;color:#7f1d1d;">' + rekananBa + '</u></td>'
        + '<td style="border:none;text-align:center;width:52%;"><strong>' + jabatanBa + '</strong><br><br><br><br><u><b>' + nmPejabat + '</b></u><br>NIP. ' + nipPejabat + '</td>'
        + '</tr></table>'
        + '<div style="border-top:2px dashed #dc2626;padding-top:16px;margin-top:10px;page-break-before:always;">'
        + '<div style="text-align:center;margin-bottom:10px;padding:7px 12px;border-radius:6px;background:linear-gradient(90deg,#f1f5f9 0%,#fee2e2 50%,#f1f5f9 100%);border:1px solid #fecaca;">'
        + '<div style="font-size:1.02rem;font-weight:800;letter-spacing:1px;color:#7f1d1d;">' + judulLamp + '</div>'
        + '<div style="font-size:.84rem;font-style:italic;margin-top:2px;color:#334155;"><strong style="color:#0f172a;">' + noBa + '</strong></div>'
        + '</div>'
        + '<table style="width:100%;font-size:.82rem;border-collapse:collapse;">'
        + '<thead>'
        + '<tr style="background:linear-gradient(90deg,#fecaca 0%,#fee2e2 55%,#f1f5f9 100%);color:#0f172a;"><th style="width:36px;">No</th><th>Jenis alat / Barang</th><th style="width:70px;">Merek</th><th style="width:95px;">Ukuran / Banyak</th><th style="width:98px;">Harga Sat. (Rp)</th><th style="width:105px;">Jlh. Harga (Rp)</th><th style="width:72px;">Ket.</th></tr>'
        + '<tr style="background:#e2e8f0;color:#0f172a;font-size:.74rem;"><th class="ctr">1</th><th class="ctr">2</th><th class="ctr">3</th><th class="ctr">4</th><th class="ctr">5</th><th class="ctr">6</th><th class="ctr">7</th></tr>'
        + '</thead>'
        + '<tbody>' + rowsBa + '</tbody>'
        + '<tfoot><tr style="background:linear-gradient(90deg,#f1f5f9 0%,#fef3c7 60%,#fee2e2 100%);font-weight:800;font-size:.86rem;color:#0f172a;"><td colspan="5" class="ctr" style="font-style:italic;">Jumlah</td><td class="num" style="color:#7f1d1d;">' + totBa.toLocaleString('id-ID') + '</td><td></td></tr></tfoot>'
        + '</table>'
        + '</div>'
        + '</div>';

      cetakSpj.innerHTML = barPilihBa + baCard;
    };

    window.renderBaDariDataIsian(tp, '');

   } else if (tp === 'foto') {
    window.renderFotoDariDataIsian = function(selDocId) {
      window._lastSelFotoDoc = selDocId || '';
      var listBelanjaFt = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanjaFt.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      } else if (!selDocId && listBelanjaFt.length > 0) {
        dipilih = listBelanjaFt[0];
      }

      var namaBlnFt = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var fmtTglFt = function(tglStr) {
        if (!tglStr) return '....................';
        var p = tglStr.split('-');
        if (p.length === 3) return Number(p[2]) + ' ' + (namaBlnFt[Number(p[1]) - 1] || p[1]) + ' ' + p[0];
        return tglStr;
      };

      var fNo = dipilih ? (dipilih.bukti || '-') : (no || '-');
      var fKeg = dipilih ? (dipilih.uraian || dipilih.kegiatan || '-') : (perlu || '-');
      var fTgl = dipilih ? (dipilih.tertanggal || fmtTglFt(dipilih.tgl)) : fmtTglFt(tgl);
      var fToko = dipilih ? (dipilih.namaToko || dipilih.penerima || '-') : (toko || '-');

            var kunciFotoAktif = dipilih ? String(dipilih.docId || dipilih.id) : (selDocId || 'default');
      window._lastSelFotoDoc = kunciFotoAktif;
      var mapFotoTersimpan = (typeof window.getMapFotoSpj === 'function') ? window.getMapFotoSpj() : {};
      var daftarFoto = (mapFotoTersimpan[kunciFotoAktif] && mapFotoTersimpan[kunciFotoAktif].length > 0) ? mapFotoTersimpan[kunciFotoAktif] : new Array();

      var gridFotoHtml = '';
      if (daftarFoto.length > 0) {
        var colStyle = daftarFoto.length === 1 ? '1fr' : (daftarFoto.length === 2 ? '1fr 1fr' : '1fr 1fr 1fr');
        gridFotoHtml = '<div style="display:grid;grid-template-columns:' + colStyle + ';gap:14px;margin:14px 0;">'
          + daftarFoto.map(function(srcImg, idx) {
            return '<div style="border:1.5px solid #cbd5e1;border-radius:8px;padding:8px;background:#f8fafc;text-align:center;">'
              + '<img src="' + srcImg + '" style="width:100%;max-height:260px;object-fit:contain;border-radius:4px;background:#ffffff;">'
              + '<div style="font-size:.78rem;font-weight:700;color:#1e3a8a;margin-top:6px;">Dokumentasi ' + (idx + 1) + ' : ' + fKeg + '</div>'
              + '</div>';
          }).join('')
          + '</div>';
      } else {
        gridFotoHtml = '<div style="border:2px dashed #94a3b8;border-radius:8px;padding:28px;text-align:center;color:#64748b;margin:14px 0;background:#f8fafc;">Belum ada foto dipilih. Silakan pilih file foto (JPG/PNG, maks. 3 foto) pada kotak <strong>Foto (Maks 3)</strong> di atas.</div>';
      }

      var optTrFt = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Gunakan Input Manual Form SPJ --</option>'
        + listBelanjaFt.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.uraian || x.kegiatan || '-') + ' (' + (x.namaToko || '-') + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var barPilihFt = '<div class="no-print" style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;background:linear-gradient(90deg,#eff6ff,#ecfdf5);padding:10px 14px;border-radius:10px;border:1px solid #93c5fd;margin-bottom:14px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#1e3a8a;margin-bottom:3px;">&#128279; Ambil Judul Kegiatan &amp; Tanggal dari Data Isian Pembukuan:</label>'
        + '<select onchange="window.renderFotoDariDataIsian(this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #3b82f6;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTrFt + '</select></div>'
                + (daftarFoto.length > 0 ? '<button type="button" class="btn" onclick="window.hapusFotoTransaksiIni(\'' + kunciFotoAktif + '\')" style="background:#dc2626;color:#ffffff;border:none;padding:8px 12px;border-radius:7px;font-weight:700;">&#128465; Hapus Foto Ini</button>' : '')
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#1e3a8a;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak Dokumentasi Foto</button>'
        + '</div>';

      var nmKepFt = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek : 'Anton Napu S.Pd';
      var nipKepFt = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
      var nmBendFt = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara : 'Sri Wiwin S Husain S.Pd';
      var nipBendFt = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';

            var fotoCard = '<div style="border:2px solid #991b1b;border-radius:10px;overflow:hidden;padding:16px 20px;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);font-family:Arial,sans-serif;color:#0f172a;">'
        + '<div>' + kop() + '</div>'
        + '<div style="text-align:center;margin-bottom:10px;">'
        + '<div style="font-size:1.08rem;font-weight:800;text-decoration:underline;letter-spacing:1px;color:#1e3a8a;">DOKUMENTASI KEGIATAN / BELANJA BARANG</div>'
        + '<div style="font-size:.85rem;margin-top:4px;font-weight:700;">' + fKeg + '</div>'
        + '<div style="font-size:.8rem;color:#475569;">No. Bukti: <strong>' + fNo + '</strong> | Penyedia/Toko: <strong>' + fToko + '</strong> | Tanggal: <strong>' + fTgl + '</strong></div>'
        + '</div>'
        + gridFotoHtml
           + '</div>';

      cetakSpj.innerHTML = barPilihFt + fotoCard;
    };

    window.renderFotoDariDataIsian('');
    } else if (tp === 'upah' || tp === 'hadir') {
    window.renderUpahHadirSpj = function(jenisDok, selDocId) {
      var listBelanjaUp = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanjaUp.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      }

      var namaBlnUp = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var fmtTglUp = function(tglStr) {
        if (!tglStr) return '....................';
        var p = tglStr.split('-');
        if (p.length === 3) return Number(p[2]) + ' ' + (namaBlnUp[Number(p[1]) - 1] || p[1]) + ' ' + p[0];
        return tglStr;
      };

      var krj = (dipilih && (dipilih.uraian || dipilih.kegiatan)) ? (dipilih.uraian || dipilih.kegiatan) : ((typeof uKerja !== 'undefined' && uKerja.value) ? uKerja.value : 'PEMELIHARAAN TERAS');
      var per = (typeof uPeriode !== 'undefined' && uPeriode.value) ? uPeriode.value : '';
      var jhDef = (typeof uHari !== 'undefined' && Number(uHari.value)) ? Number(uHari.value) : 5;
      var tglUp = dipilih ? (dipilih.tertanggal || fmtTglUp(dipilih.tgl)) : fmtTglUp((typeof sTgl !== 'undefined' && sTgl.value) ? sTgl.value : '');

           var kunciUpAktif = dipilih ? String(dipilih.docId || dipilih.id) : 'manual';
      var getMapUpSpj = function() {
        try { return JSON.parse(localStorage.getItem('bosp_spj_upah_v1') || '{}'); } catch (e) { return {}; }
      };
      window.tambahPekerjaSpj = function(jenisDok) {
        var nmEl = document.getElementById('inUpNm');
        var lpEl = document.getElementById('inUpLp');
        var hrEl = document.getElementById('inUpHr');
        var stEl = document.getElementById('inUpSt');
        var ppEl = document.getElementById('inUpPp');
        var nmVal = nmEl ? nmEl.value.trim() : '';
        if (!nmVal) { alert('Isi Nama / NIP pekerja terlebih dahulu!'); return; }
        var map = getMapUpSpj();
        if (!Array.isArray(map[kunciUpAktif])) map[kunciUpAktif] = new Array();
        map[kunciUpAktif].push({
          nm: nmVal,
          lp: lpEl ? lpEl.value : 'L',
          waktu: Number(hrEl ? hrEl.value : 1) || 1,
          satuan: Number(stEl ? stEl.value : 0) || 0,
          pphPersen: Number(ppEl ? ppEl.value : 0) || 0
        });
        localStorage.setItem('bosp_spj_upah_v1', JSON.stringify(map));
        window.renderUpahHadirSpj(jenisDok, kunciUpAktif);
      };
      window.hapusPekerjaSpj = function(jenisDok, idxHps) {
        var map = getMapUpSpj();
        if (Array.isArray(map[kunciUpAktif])) {
          map[kunciUpAktif].splice(idxHps, 1);
          localStorage.setItem('bosp_spj_upah_v1', JSON.stringify(map));
        }
        window.renderUpahHadirSpj(jenisDok, kunciUpAktif);
      };

      var pk = new Array();
      var mapSavedUp = getMapUpSpj();
      var daftarSavedUp = Array.isArray(mapSavedUp[kunciUpAktif]) ? mapSavedUp[kunciUpAktif] : new Array();
      if (daftarSavedUp.length > 0) {
        daftarSavedUp.forEach(function(item, idxItem) {
          var jlh = (Number(item.waktu) || 1) * (Number(item.satuan) || 0);
          var pphVal = Math.round(jlh * ((Number(item.pphPersen) || 0) / 100));
          pk.push({ idxSaved: idxItem, nm: item.nm, lp: item.lp || 'L', waktu: Number(item.waktu) || 1, satuan: Number(item.satuan) || 0, jlh: jlh, pph: pphVal, diterima: jlh - pphVal });
        });
      } else if (dipilih && Array.isArray(dipilih.rincian) && dipilih.rincian.length > 0) {
        dipilih.rincian.forEach(function(r) {
          var wkt = Number(r.vol || r.volume) || 1;
          var sat = Number(r.harga || r.satuan) || 0;
          var jlh = wkt * sat;
          pk.push({ idxSaved: -1, nm: r.nama || r.uraian || '-', lp: 'L', waktu: wkt, satuan: sat, jlh: jlh, pph: 0, diterima: jlh });
        });
      }

      var optTrUp = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Pilih Transaksi Upah dari Data Isian Pembukuan --</option>'
        + listBelanjaUp.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.uraian || x.kegiatan || '-') + ' (' + fmtTglUp(x.tgl) + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var listHapusUpHtml = pk.filter(function(x) { return x.idxSaved >= 0; }).map(function(x) {
        return '<span style="display:inline-flex;align-items:center;gap:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;padding:3px 8px;font-size:.78rem;">'
          + '<strong>' + x.nm + '</strong> (' + x.waktu + ' Hr x Rp ' + x.satuan.toLocaleString('id-ID') + ')'
          + '<button type="button" onclick="window.hapusPekerjaSpj(\'' + jenisDok + '\',' + x.idxSaved + ')" style="border:none;background:#fee2e2;color:#b91c1c;border-radius:4px;padding:0 5px;font-weight:800;cursor:pointer;">&times;</button>'
          + '</span>';
      }).join(' ');

      var barPilihUp = '<div class="no-print" style="background:linear-gradient(90deg,#f8fafc,#fee2e2);padding:12px 14px;border-radius:10px;border:1.5px solid #fecaca;margin-bottom:14px;">'
        + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#7f1d1d;margin-bottom:3px;">&#128279; 1. Pilih Transaksi dari Data Isian Pembukuan (1 Tahun):</label>'
        + '<select onchange="window.renderUpahHadirSpj(\'' + jenisDok + '\', this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #dc2626;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTrUp + '</select></div>'
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#7f1d1d;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak ' + (jenisDok === 'upah' ? 'Daftar Upah' : 'Daftar Hadir') + '</button>'
        + '</div>'
        + '<div style="border-top:1px dashed #fca5a5;padding-top:9px;">'
        + '<div style="font-size:.76rem;font-weight:700;color:#0f172a;margin-bottom:6px;">&#10133; 2. Isi Daftar Pekerja (Otomatis Tersimpan per Transaksi):</div>'
        + '<div style="display:grid;grid-template-columns:2fr 70px 80px 130px 85px auto;gap:6px;align-items:center;">'
        + '<input type="text" id="inUpNm" placeholder="Nama / NIP Pekerja" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<select id="inUpLp" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;background:#fff;"><option value="L">L</option><option value="P">P</option></select>'
        + '<input type="number" id="inUpHr" value="1" min="1" placeholder="Hari" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<input type="number" id="inUpSt" placeholder="Upah/Hari (Rp)" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<input type="number" id="inUpPp" value="0" min="0" placeholder="PPh %" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<button type="button" onclick="window.tambahPekerjaSpj(\'' + jenisDok + '\')" style="background:#0f172a;color:#fff;border:none;padding:7px 12px;border-radius:6px;font-weight:700;font-size:.8rem;cursor:pointer;">+ Tambah</button>'
        + '</div>'
        + (listHapusUpHtml ? '<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">' + listHapusUpHtml + '</div>' : '')
        + '</div>'
        + '</div>';

      var nmKepUp = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek : 'ANTON NAPU S.Pd';
      var nipKepUp = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
      var nmBendUp = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara : 'SRI WIWIN S. HUSAIN S.Pd';
      var nipBendUp = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';

      var ttdUp = '<table style="width:100%;border:none;margin-top:22px;font-size:.86rem;"><tr>'
        + '<td style="border:none;text-align:center;width:50%;">Mengetahui<br>Kepala Sekolah<br><br><br><br><u><b>' + nmKepUp + '</b></u><br><b>' + nipKepUp + '</b></td>'
        + '<td style="border:none;text-align:center;width:50%;">Pulubala, ' + tglUp + '<br>Bendahara BOS<br><br><br><br><u><b>' + nmBendUp + '</b></u><br><b>' + nipBendUp + '</b></td>'
        + '</tr></table>';

      var fmtRpCell = function(val) {
        return '<div style="display:flex;justify-content:space-between;gap:8px;"><span>Rp</span><span>' + (val > 0 ? val.toLocaleString('id-ID') : '-') + '</span></div>';
      };

      if (jenisDok === 'upah') {
        var totJlhUp = 0, totPphUp = 0, totTerimaUp = 0;
        var rowsUp = pk.map(function(p, i) {
          totJlhUp += p.jlh;
          totPphUp += p.pph;
          totTerimaUp += p.diterima;
          var isGanjil = ((i + 1) % 2 === 1);
          var ttdZigZag = isGanjil
            ? '<div style="text-align:left;padding-left:6px;">' + (i + 1) + '</div>'
            : '<div style="text-align:center;">' + (i + 1) + '</div>';
          return '<tr style="height:44px;">'
            + '<td class="ctr">' + (i + 1) + '</td>'
            + '<td class="ctr" style="font-weight:600;">' + p.nm + '</td>'
            + '<td class="ctr">' + p.lp + '</td>'
            + '<td class="ctr">' + p.waktu + ' Hari</td>'
            + '<td>' + fmtRpCell(p.satuan) + '</td>'
            + '<td>' + fmtRpCell(p.jlh) + '</td>'
            + '<td>' + fmtRpCell(p.pph) + '</td>'
            + '<td style="font-weight:600;">' + fmtRpCell(p.diterima) + '</td>'
            + '<td>' + ttdZigZag + '</td>'
            + '</tr>';
        }).join('');

        var upahCard = '<div style="border:2px solid #1e3a8a;border-radius:8px;padding:16px 20px;background:#ffffff;font-family:Arial,sans-serif;color:#0f172a;">'
          + '<div style="border-bottom:3px double #991b1b;padding-bottom:6px;margin-bottom:8px;">' + kop() + '</div>'
          + '<div style="text-align:center;padding:8px 10px;background:linear-gradient(90deg,#e0f2fe,#eff6ff,#e0f2fe);border:1px solid #93c5fd;margin-bottom:8px;">'
          + '<div style="font-size:1.05rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;">DAFTAR PENERIMAAN</div>'
          + '<div style="font-size:1.02rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;">UPAH KERJA</div>'
          + '<div style="font-size:1.02rem;font-weight:800;text-transform:uppercase;color:#1e3a8a;">' + krj + '</div>'
          + (per ? '<div style="font-size:.8rem;color:#334155;margin-top:2px;">Periode: ' + per + '</div>' : '')
          + '</div>'
          + '<table style="width:100%;font-size:.83rem;border-collapse:collapse;">'
          + '<thead>'
          + '<tr style="background:#fef3c7;color:#0f172a;">'
          + '<th style="width:36px;">NO</th><th>Nama / Nip</th><th style="width:42px;">L/P</th><th style="width:76px;">Waktu</th><th style="width:105px;">Satuan<br>( Rp )</th><th style="width:110px;">Jumlah<br>( Rp )</th><th style="width:95px;">PPH/Pasal<br>5%</th><th style="width:115px;">Jumlah<br>Diterima (Rp)</th><th style="width:130px;">Tanda Tangan</th>'
          + '</tr>'
          + '<tr style="background:#e0f2fe;color:#0f172a !important;font-size:.76rem;font-weight:800;"><th class="ctr" style="color:#0f172a !important;">1</th><th class="ctr" style="color:#0f172a !important;">2</th><th class="ctr" style="color:#0f172a !important;">3</th><th class="ctr" style="color:#0f172a !important;">5</th><th class="ctr" style="color:#0f172a !important;">6</th><th class="ctr" style="color:#0f172a !important;">7</th><th class="ctr" style="color:#0f172a !important;">8</th><th class="ctr" style="color:#0f172a !important;">9</th><th class="ctr" style="color:#0f172a !important;">10</th></tr>'
          + '</thead>'
          + '<tbody>' + rowsUp + '</tbody>'
          + '<tfoot>'
          + '<tr style="background:#fed7aa;font-weight:800;font-size:.86rem;height:36px;"><td colspan="5" class="ctr">JUMLAH</td><td>' + fmtRpCell(totJlhUp) + '</td><td>' + fmtRpCell(totPphUp) + '</td><td>' + fmtRpCell(totTerimaUp) + '</td><td></td></tr>'
          + '</tfoot>'
          + '</table>'
          + ttdUp
          + '</div>';

        cetakSpj.innerHTML = barPilihUp + upahCard;
      } else {
        var maxHari = pk.reduce(function(mx, p) { return Math.max(mx, p.waktu); }, jhDef);
        var thHari = '';
        for (var d = 1; d <= maxHari; d++) thHari += '<th style="width:32px;">H' + d + '</th>';
        var rowsHd = pk.map(function(p, i) {
          var tdHari = '';
          for (var d = 1; d <= maxHari; d++) tdHari += '<td class="ctr">' + (d <= p.waktu ? '&#10004;' : '-') + '</td>';
          return '<tr style="height:36px;"><td class="ctr">' + (i + 1) + '</td><td style="font-weight:600;">' + p.nm + '</td><td class="ctr">' + p.lp + '</td>' + tdHari + '<td class="ctr" style="font-weight:700;">' + p.waktu + ' Hari</td></tr>';
        }).join('');

        var hadirCard = '<div style="border:2px solid #1e3a8a;border-radius:8px;padding:16px 20px;background:#ffffff;font-family:Arial,sans-serif;color:#0f172a;">'
          + '<div style="border-bottom:3px double #991b1b;padding-bottom:6px;margin-bottom:8px;">' + kop() + '</div>'          + '<div style="text-align:center;padding:8px 10px;background:linear-gradient(90deg,#e0f2fe,#eff6ff,#e0f2fe);border:1px solid #93c5fd;margin-bottom:8px;">'
          + '<div style="font-size:1.05rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;">DAFTAR HADIR PEKERJA</div>'
          + '<div style="font-size:1rem;font-weight:800;text-transform:uppercase;color:#1e3a8a;">' + krj + '</div>'
          + (per ? '<div style="font-size:.8rem;color:#334155;margin-top:2px;">Periode: ' + per + '</div>' : '')
          + '</div>'
          + '<table style="width:100%;font-size:.83rem;border-collapse:collapse;">'
          + '<thead><tr style="background:#fef3c7;"><th style="width:36px;">No</th><th>Nama Pekerja</th><th style="width:42px;">L/P</th>' + thHari + '<th style="width:85px;">Total</th></tr></thead>'
          + '<tbody>' + rowsHd + '</tbody>'
          + '</table>'
          + ttdUp
          + '</div>';

        cetakSpj.innerHTML = barPilihUp + hadirCard;
      }
    };

    window.renderUpahHadirSpj(tp, '');

    } else if (tp === 'sppd' || tp === 'bayar_sppd') {
    window.renderSppdSpj = function(jenisDok, selDocId) {
      var listBelanjaPd = (typeof buku !== 'undefined' && Array.isArray(buku))
        ? buku.filter(function(x) { return x.jenis === 'keluar'; }).sort(function(a, b) { return (a.tgl || '').localeCompare(b.tgl || ''); })
        : new Array();

      var dipilih = null;
      if (selDocId && selDocId !== 'manual') {
        dipilih = listBelanjaPd.find(function(x) { return String(x.docId || x.id) === String(selDocId); }) || null;
      }

      var namaBlnPd = new Array('Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember');
      var fmtTglPd = function(tglStr) {
        if (!tglStr) return '....................';
        var p = tglStr.split('-');
        if (p.length === 3) return Number(p[2]) + ' ' + (namaBlnPd[Number(p[1]) - 1] || p[1]) + ' ' + p[0];
        return tglStr;
      };

      var mk = (dipilih && (dipilih.uraian || dipilih.kegiatan))
        ? (dipilih.uraian || dipilih.kegiatan)
        : ((typeof pMaksud !== 'undefined' && pMaksud.value) ? pMaksud.value : 'PERJALANAN DINAS KEPALA SEKOLAH DAN OPERATOR SEKOLAH');
      var tj = (dipilih && dipilih.tempat)
        ? dipilih.tempat
        : ((typeof pTujuan !== 'undefined' && pTujuan.value) ? pTujuan.value : '');
      var tglPd = dipilih
        ? (dipilih.tertanggal || fmtTglPd(dipilih.tgl))
        : ((typeof pTgl !== 'undefined' && pTgl.value) ? pTgl.value : fmtTglPd((typeof sTgl !== 'undefined' && sTgl.value) ? sTgl.value : ''));

           var kunciPdAktif = dipilih ? String(dipilih.docId || dipilih.id) : 'manual';
      var getMapPdSpj = function() {
        try { return JSON.parse(localStorage.getItem('bosp_spj_sppd_v1') || '{}'); } catch (e) { return {}; }
      };
      window.tambahPelaksanaSpj = function(jenisDok) {
        var nmEl = document.getElementById('inPdNm');
        var lpEl = document.getElementById('inPdLp');
        var glEl = document.getElementById('inPdGl');
        var hrEl = document.getElementById('inPdHr');
        var stEl = document.getElementById('inPdSt');
        var ppEl = document.getElementById('inPdPp');
        var nmVal = nmEl ? nmEl.value.trim() : '';
        if (!nmVal) { alert('Isi Nama / NIP pelaksana terlebih dahulu!'); return; }
        var map = getMapPdSpj();
        if (!Array.isArray(map[kunciPdAktif])) map[kunciPdAktif] = new Array();
        map[kunciPdAktif].push({
          nm: nmVal,
          lp: lpEl ? lpEl.value : 'P',
          gol: (glEl && glEl.value.trim()) ? glEl.value.trim() : '-',
          waktu: Number(hrEl ? hrEl.value : 1) || 1,
          satuan: Number(stEl ? stEl.value : 0) || 0,
          pphPersen: Number(ppEl ? ppEl.value : 0) || 0
        });
        localStorage.setItem('bosp_spj_sppd_v1', JSON.stringify(map));
        window.renderSppdSpj(jenisDok, kunciPdAktif);
      };
      window.hapusPelaksanaSpj = function(jenisDok, idxHps) {
        var map = getMapPdSpj();
        if (Array.isArray(map[kunciPdAktif])) {
          map[kunciPdAktif].splice(idxHps, 1);
          localStorage.setItem('bosp_spj_sppd_v1', JSON.stringify(map));
        }
        window.renderSppdSpj(jenisDok, kunciPdAktif);
      };

      var pl = new Array();
      var mapSavedPd = getMapPdSpj();
      var daftarSavedPd = Array.isArray(mapSavedPd[kunciPdAktif]) ? mapSavedPd[kunciPdAktif] : new Array();
      if (daftarSavedPd.length > 0) {
        daftarSavedPd.forEach(function(item, idxItem) {
          var wkt = Number(item.waktu) || 1;
          var sat = Number(item.satuan) || 0;
          var jlh = wkt * sat;
          var pphVal = Math.round(jlh * ((Number(item.pphPersen) || 0) / 100));
          pl.push({ idxSaved: idxItem, nm: item.nm, lp: item.lp || 'P', gol: item.gol || '-', waktu: wkt, satuan: sat, jlh: jlh, pph: pphVal, diterima: jlh - pphVal, tr: sat, uh: 0, pg: 0 });
        });
      } else if (dipilih && Array.isArray(dipilih.rincian) && dipilih.rincian.length > 0) {
        dipilih.rincian.forEach(function(r) {
          var wkt = Number(r.vol || r.volume) || 1;
          var sat = Number(r.harga || r.satuan) || 0;
          var jlh = wkt * sat;
          pl.push({ idxSaved: -1, nm: r.nama || r.uraian || '-', lp: 'P', gol: '-', waktu: wkt, satuan: sat, jlh: jlh, pph: 0, diterima: jlh, tr: sat, uh: 0, pg: 0 });
        });
      }

      var optTrPd = '<option value="manual"' + (!dipilih ? ' selected' : '') + '>-- Pilih Transaksi Perjalanan Dinas dari Data Isian Pembukuan --</option>'
        + listBelanjaPd.map(function(x, idx) {
          var keyId = String(x.docId || x.id || idx);
          var isSel = dipilih && String(dipilih.docId || dipilih.id) === keyId;
          var label = (x.bukti || 'No-' + (idx + 1)) + ' | ' + (x.uraian || x.kegiatan || '-') + ' (' + fmtTglPd(x.tgl) + ')';
          return '<option value="' + keyId + '"' + (isSel ? ' selected' : '') + '>' + label + '</option>';
        }).join('');

      var listHapusPdHtml = pl.filter(function(x) { return x.idxSaved >= 0; }).map(function(x) {
        return '<span style="display:inline-flex;align-items:center;gap:6px;background:#ffffff;border:1px solid #cbd5e1;border-radius:6px;padding:3px 8px;font-size:.78rem;">'
          + '<strong>' + x.nm + '</strong> (' + x.waktu + ' Hr x Rp ' + x.satuan.toLocaleString('id-ID') + ')'
          + '<button type="button" onclick="window.hapusPelaksanaSpj(\'' + jenisDok + '\',' + x.idxSaved + ')" style="border:none;background:#fee2e2;color:#b91c1c;border-radius:4px;padding:0 5px;font-weight:800;cursor:pointer;">&times;</button>'
          + '</span>';
      }).join(' ');

      var barPilihPd = '<div class="no-print" style="background:linear-gradient(90deg,#f8fafc,#fee2e2);padding:12px 14px;border-radius:10px;border:1.5px solid #fecaca;margin-bottom:14px;">'
        + '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">'
        + '<div style="flex:1;min-width:260px;"><label style="display:block;font-size:.76rem;font-weight:700;color:#7f1d1d;margin-bottom:3px;">&#128279; 1. Pilih Transaksi Perjalanan Dinas dari Data Isian Pembukuan:</label>'
        + '<select onchange="window.renderSppdSpj(\'' + jenisDok + '\', this.value)" style="width:100%;padding:6px 10px;border-radius:6px;border:1px solid #dc2626;font-weight:600;font-size:.83rem;background:#ffffff;">' + optTrPd + '</select></div>'
        + '<button type="button" class="btn btn-dark" onclick="window.print()" style="background:#7f1d1d;border:none;padding:8px 16px;border-radius:7px;font-weight:700;">&#128424; Cetak ' + (jenisDok === 'sppd' ? 'Rincian Perjadin' : 'Daftar Pembayaran') + '</button>'
        + '</div>'
        + '<div style="border-top:1px dashed #fca5a5;padding-top:9px;">'
        + '<div style="font-size:.76rem;font-weight:700;color:#0f172a;margin-bottom:6px;">&#10133; 2. Isi Daftar Pelaksana Perjalanan Dinas (Otomatis Tersimpan per Transaksi):</div>'
        + '<div style="display:grid;grid-template-columns:2fr 65px 85px 75px 125px 80px auto;gap:6px;align-items:center;">'
        + '<input type="text" id="inPdNm" placeholder="Nama / NIP Pelaksana" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<select id="inPdLp" style="padding:6px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;background:#fff;"><option value="P">P</option><option value="L">L</option></select>'
        + '<input type="text" id="inPdGl" placeholder="Gol/Ruang" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<input type="number" id="inPdHr" value="1" min="1" placeholder="Hari" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<input type="number" id="inPdSt" placeholder="Satuan (Rp)" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<input type="number" id="inPdPp" value="0" min="0" placeholder="PPh %" style="padding:6px 8px;border:1px solid #cbd5e1;border-radius:6px;font-size:.82rem;">'
        + '<button type="button" onclick="window.tambahPelaksanaSpj(\'' + jenisDok + '\')" style="background:#0f172a;color:#fff;border:none;padding:7px 12px;border-radius:6px;font-weight:700;font-size:.8rem;cursor:pointer;">+ Tambah</button>'
        + '</div>'
        + (listHapusPdHtml ? '<div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">' + listHapusPdHtml + '</div>' : '')
        + '</div>'
        + '</div>';

      var nmKepPd = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek : 'ANTON NAPU S.Pd';
      var nipKepPd = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
      var nmBendPd = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara : 'SRI WIWIN S. HUSAIN S.Pd';
      var nipBendPd = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';

      var ttdPd = '<table style="width:100%;border:none;margin-top:22px;font-size:.86rem;"><tr>'
        + '<td style="border:none;text-align:center;width:50%;">Mengetahui<br>Kepala Sekolah<br><br><br><br><u><b>' + nmKepPd + '</b></u><br><b>' + nipKepPd + '</b></td>'
        + '<td style="border:none;text-align:center;width:50%;">Pulubala, ' + tglPd + '<br>Bendahara BOS<br><br><br><br><u><b>' + nmBendPd + '</b></u><br><b>' + nipBendPd + '</b></td>'
        + '</tr></table>';

      var fmtRpPd = function(val) {
        return '<div style="display:flex;justify-content:space-between;gap:8px;"><span>Rp</span><span>' + (val > 0 ? val.toLocaleString('id-ID') : '-') + '</span></div>';
      };

            var totJlhPd = 0, totPphPd = 0, totTerimaPd = 0;
      var rowsBayarPd = pl.map(function(p, i) {
        totJlhPd += p.jlh;
        totPphPd += p.pph;
        totTerimaPd += p.diterima;
        var isGanjil = ((i + 1) % 2 === 1);
        var ttdZig = isGanjil
          ? '<div style="text-align:center;">' + (i + 1) + '</div>'
          : '<div style="text-align:right;padding-right:10px;">' + (i + 1) + '</div>';
        return '<tr style="height:46px;">'
          + '<td class="ctr">' + (i + 1) + '</td>'
          + '<td style="font-weight:600;padding-left:6px;">' + p.nm + '</td>'
          + '<td class="ctr">' + p.lp + '</td>'
          + '<td class="ctr">' + p.gol + '</td>'
          + '<td class="ctr">' + p.waktu + ' Hari</td>'
          + '<td>' + fmtRpPd(p.satuan) + '</td>'
          + '<td>' + fmtRpPd(p.jlh) + '</td>'
          + '<td>' + fmtRpPd(p.pph) + '</td>'
          + '<td style="font-weight:600;">' + fmtRpPd(p.diterima) + '</td>'
          + '<td>' + ttdZig + '</td>'
          + '</tr>';
      }).join('');

      var bayarSppdCard = '<div style="border:2px solid #991b1b;border-radius:10px;overflow:hidden;padding:14px 18px;background:linear-gradient(180deg,#ffffff 0%,#f8fafc 100%);font-family:Arial,sans-serif;color:#0f172a;">'
        + '<div>' + kop() + '</div>'
        + '<div style="text-align:center;margin:10px 0 12px;padding:8px 12px;border-radius:6px;background:linear-gradient(90deg,#f1f5f9 0%,#fee2e2 50%,#f1f5f9 100%);border:1px solid #fecaca;line-height:1.38;">'
        + '<div style="font-size:1.05rem;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#7f1d1d;">DAFTAR PENERIMAAN</div>'
        + '<div style="font-size:.98rem;font-weight:800;text-transform:uppercase;color:#0f172a;">' + mk + '</div>'
        + (tj ? '<div style="font-size:.94rem;font-weight:800;text-transform:uppercase;color:#7f1d1d;">DI ' + tj + '</div>' : '')
        + '</div>'
        + '<table style="width:100%;font-size:.82rem;border-collapse:collapse;">'
        + '<thead>'
        + '<tr style="background:linear-gradient(90deg,#fecaca 0%,#fee2e2 55%,#f1f5f9 100%);color:#0f172a !important;">'
        + '<th style="width:34px;color:#0f172a !important;">NO</th><th style="color:#0f172a !important;">Nama / Nip</th><th style="width:38px;color:#0f172a !important;">L/P</th><th style="width:52px;color:#0f172a !important;">Gol/<br>Ruang</th><th style="width:68px;color:#0f172a !important;">Waktu</th><th style="width:98px;color:#0f172a !important;">Satuan<br>( Rp )</th><th style="width:102px;color:#0f172a !important;">Jumlah<br>( Rp )</th><th style="width:88px;color:#0f172a !important;">PPH/Pasal<br>5%</th><th style="width:108px;color:#0f172a !important;">Jumlah<br>Diterima (Rp)</th><th style="width:125px;color:#0f172a !important;">Tanda Tangan</th>'
        + '</tr>'
        + '<tr style="background:#e0f2fe;color:#0f172a !important;font-size:.76rem;font-weight:800;"><th class="ctr" style="color:#0f172a !important;">1</th><th class="ctr" style="color:#0f172a !important;">2</th><th class="ctr" style="color:#0f172a !important;">3</th><th class="ctr" style="color:#0f172a !important;">4</th><th class="ctr" style="color:#0f172a !important;">5</th><th class="ctr" style="color:#0f172a !important;">6</th><th class="ctr" style="color:#0f172a !important;">7</th><th class="ctr" style="color:#0f172a !important;">8</th><th class="ctr" style="color:#0f172a !important;">9</th><th class="ctr" style="color:#0f172a !important;">10</th></tr>'
        + '</thead>'
        + '<tbody>' + rowsBayarPd + '</tbody>'
        + '<tfoot>'
        + '<tr style="background:linear-gradient(90deg,#f1f5f9 0%,#fef3c7 60%,#fee2e2 100%);font-weight:800;font-size:.85rem;height:36px;color:#0f172a;"><td colspan="6" class="ctr">JUMLAH</td><td>' + fmtRpPd(totJlhPd) + '</td><td>' + fmtRpPd(totPphPd) + '</td><td>' + fmtRpPd(totTerimaPd) + '</td><td></td></tr>'
        + '</tfoot>'
        + '</table>'
        + ttdPd
        + '</div>';

      cetakSpj.innerHTML = barPilihPd + bayarSppdCard;
    };

    window.renderSppdSpj(tp, '');
  }
}

function eksporCSV() {
  var area = null;
  var namaFile = 'Laporan_BOSP_SDN4Pulubala.xls';

  if (document.getElementById('p2') && document.getElementById('p2').classList.contains('active')) {
    area = document.getElementById('tblIsian') || document.getElementById('p2');
    namaFile = 'Data_Isian_RKAS_SDN4Pulubala.xls';
  } else if (document.getElementById('p3') && document.getElementById('p3').classList.contains('active')) {
    area = document.getElementById('cetakRkas') || document.getElementById('p3');
    namaFile = 'RKAS_' + (typeof tahapAktif !== 'undefined' ? tahapAktif : 'Awal') + '_' + (typeof tabRkas !== 'undefined' ? tabRkas : 'Lengkap') + '_SDN4Pulubala.xls';
  } else if (document.getElementById('p7') && document.getElementById('p7').classList.contains('active')) {
    area = document.getElementById('cetakBuku') || document.getElementById('p7');
    namaFile = 'Pembukuan_BOSP_SDN4Pulubala.xls';
  } else if (document.getElementById('p8') && document.getElementById('p8').classList.contains('active')) {
    area = document.getElementById('cetakSpj') || document.getElementById('p8');
    namaFile = 'Berkas_SPJ_SDN4Pulubala.xls';
  } else {
    area = document.getElementById('cetakRkas') || document.getElementById('tblIsian') || document.querySelector('.page.active');
  }

  if (!area || !area.innerHTML.trim()) {
    alert('Tidak ada data tabel yang tampil di halaman ini untuk diunduh.');
    return;
  }

  var klon = area.cloneNode(true);
  klon.querySelectorAll('.no-print, button, select, input').forEach(function(el) { el.remove(); });

  var htmlExcel = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://w3.org">'
    + '<head><meta charset="utf-8">'
    + '<style>'
    + 'table { border-collapse: collapse; width: 100%; font-family: Arial, sans-serif; font-size: 10pt; }'
    + 'th, td { border: 1px solid #000000; padding: 5px 6px; vertical-align: middle; }'
    + 'th { background-color: #1e3a8a; color: #ffffff; font-weight: bold; text-align: center; }'
    + '.ctr { text-align: center; }'
    + '.num { text-align: right; mso-number-format:"\\#\\,\\#\\#0"; }'
    + '</style></head><body>' + klon.innerHTML + '</body></html>';

  var blob = new Blob(['\ufeff', htmlExcel], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = namaFile;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
function perbaikiKodeRekRekap(encNamaJenis, kodeBenar) {
  var nm = decodeURIComponent(encNamaJenis).toLowerCase();
  function cekJenisCocok(x) {
    var u = ((x.uraian || '') + ' ' + (x.barang || '') + ' ' + (x.kegiatan || '')).toLowerCase();
    if (nm.indexOf('internet') !== -1 || nm.indexOf('pulsa') !== -1) return (u.indexOf('internet') !== -1 || u.indexOf('pulsa') !== -1 || u.indexOf('kuota') !== -1);
    if (nm.indexOf('cetak') !== -1 || nm.indexOf('penggandaan') !== -1) return (u.indexOf('cetak') !== -1 || u.indexOf('penggandaan') !== -1 || u.indexOf('fotokopi') !== -1 || u.indexOf('spanduk') !== -1);
    if (nm.indexOf('alat tulis') !== -1 || nm.indexOf('atk') !== -1) return (u.indexOf('alat tulis') !== -1 || u.indexOf('atk') !== -1);
    if (nm.indexOf('perjalanan dinas') !== -1) return (u.indexOf('perjalanan dinas') !== -1 || u.indexOf('transport') !== -1);
    return false;
  }
  var daftarAktif = (typeof getDataRkasAktif === 'function') ? getDataRkasAktif() : rkas;
  var cocok = daftarAktif.filter(function(x) {
    return cekJenisCocok(x) && (x.kode || '').trim() !== kodeBenar;
  });
  if (!cocok.length) {
    alert('Data di layar saat ini sudah sesuai atau sedang dimuat ulang.');
    return;
  }
  if (!confirm('Perbaiki kode rekening ' + cocok.length + ' item "' + decodeURIComponent(encNamaJenis) + '" menjadi:\n' + kodeBenar + '?')) return;
  var kolTarget = (typeof getKolRkasTab === 'function') ? getKolRkasTab() : getKolRkas();
  var batch = db.batch();
  cocok.forEach(function(item) {
    batch.update(db.collection(kolTarget).doc(item.docId), { kode: kodeBenar });
  });
  batch.commit().then(function() {
    notif(cocok.length + ' item berhasil diseragamkan ke kode ' + kodeBenar + '!');
    if (typeof renderRkas === 'function') renderRkas();
  });
}
// === SISTEM KEAMANAN 2 LAPIS (PIN AWAL + SANDI BENDAHARA DATA ISIAN) ===
var PIN_AWAL_APP = '123456';       // Ganti angka PIN Awal Login di sini
var SANDI_BENDAHARA = 'willya23';  // Ganti Sandi Khusus Bendahara (Data Isian) di sini
var _bendaharaTerbuka = false;

(function initKeamananApp() {
  if (sessionStorage.getItem('simbosp_pin_ok') !== '1') {
    var layarKunci = document.createElement('div');
    layarKunci.id = 'layarKunciPinApp';
    layarKunci.style.cssText = 'position:fixed;inset:0;z-index:99999;background:linear-gradient(135deg,#1d3124 0%,#1e40af 100%);display:flex;align-items:center;justify-content:center;padding:16px;';
    layarKunci.innerHTML = '<div style="background:#ffffff;max-width:380px;width:100%;border-radius:14px;padding:28px 24px;box-shadow:0 20px 45px rgba(0,0,0,0.35);text-align:center;">'
      + '<div style="width:56px;height:56px;margin:0 auto 12px;border-radius:50%;background:#dbeafe;color:#1e40af;display:flex;align-items:center;justify-content:center;font-size:1.6rem;">&#128274;</div>'
      + '<h3 style="margin:0 0 4px;color:#1e293b;font-size:1.15rem;">SIM-BOSP &amp; SPJ</h3>'
      + '<p style="margin:0 0 18px;color:#64748b;font-size:.82rem;">SDN 4 Pulubala &bull; Masukkan PIN Akses Aplikasi</p>'
      + '<input type="password" id="inpPinAwalApp" inputmode="numeric" placeholder="Masukkan PIN..." style="width:100%;padding:11px 14px;border:2px solid #cbd5e1;border-radius:8px;font-size:1.05rem;text-align:center;letter-spacing:4px;margin-bottom:10px;" onkeydown="if(event.key===\'Enter\') cekPinAwalApp()">'
      + '<div id="msgPinErr" style="color:#dc2626;font-size:.78rem;min-height:18px;margin-bottom:10px;font-weight:600;"></div>'
      + '<button type="button" onclick="cekPinAwalApp()" style="width:100%;padding:11px;border:none;border-radius:8px;background:#1e40af;color:#fff;font-weight:700;font-size:.92rem;cursor:pointer;">Buka Aplikasi</button>'
      + '</div>';
    document.body.appendChild(layarKunci);
    setTimeout(function() {
      var inp = document.getElementById('inpPinAwalApp');
      if (inp) inp.focus();
    }, 100);
  }

  var topBarAct = document.querySelector('.top-bar div:last-child');
  if (topBarAct && !document.getElementById('btnKunciApp')) {
    var btnLock = document.createElement('button');
    btnLock.id = 'btnKunciApp';
    btnLock.type = 'button';
    btnLock.className = 'btn btn-dark';
    btnLock.innerHTML = '&#128274; Kunci';
    btnLock.title = 'Kunci kembali layar aplikasi';
    btnLock.onclick = function() {
      sessionStorage.removeItem('simbosp_pin_ok');
      _bendaharaTerbuka = false;
      location.reload();
    };
    topBarAct.appendChild(btnLock);
  }
})();

function cekPinAwalApp() {
  var inp = document.getElementById('inpPinAwalApp');
  var err = document.getElementById('msgPinErr');
  if (!inp) return;
  if (inp.value.trim() === PIN_AWAL_APP) {
    sessionStorage.setItem('simbosp_pin_ok', '1');
    var lk = document.getElementById('layarKunciPinApp');
    if (lk) lk.remove();
  } else {
    if (err) err.textContent = 'PIN salah! Silakan periksa kembali PIN Anda.';
    inp.value = '';
    inp.focus();
  }
}

function tutupRekapStdBlnJikaAda() {
  var rsb = document.getElementById('pRekapStdBln');
  if (rsb) {
    rsb.classList.remove('active');
    rsb.style.display = 'none';
  }
  var mainArea = document.getElementById('mainArea') || document.querySelector('.main') || document.body;
  mainArea.querySelectorAll('.page, .pg, section[id^="p"]').forEach(function(p) {
    if (p.id !== 'pRekapStdBln') p.style.display = '';
  });
}

if (typeof bukaPage === 'function') {
  var _bukaPageAsli = bukaPage;
  bukaPage = function(id, btn) {
    if (id === 'p2' && !_bendaharaTerbuka) {
      var sandiIn = prompt('AREA KHUSUS BENDAHARA\nMasukkan Sandi Pengaman untuk membuka 2. Data Isian RKAS:');
      if (sandiIn === null) return;
      if (sandiIn.trim() !== SANDI_BENDAHARA) {
        alert('Sandi Bendahara salah! Akses ke Data Isian RKAS ditolak.');
        return;
      }
      _bendaharaTerbuka = true;
      if (typeof notif === 'function') notif('Akses Bendahara dibuka!');
    }
    tutupRekapStdBlnJikaAda();
    return _bukaPageAsli(id, btn);
  };
}

if (typeof pilihTahapRkas === 'function') {
  var _pilihTahapAsli = pilihTahapRkas;
  pilihTahapRkas = function(thp, btn) {
    tutupRekapStdBlnJikaAda();
    return _pilihTahapAsli(thp, btn);
  };
}

// === HALAMAN 3B: REKAPITULASI RKAS PER STANDAR & PER BULAN ===
var _thpRekapBln = 'awal';
var _idxBlnFilter = -1; // -1 = Semua Bulan (Jan-Des), 0..11 = Januari..Desember

function bukaRekapStandarBulan(btn) {
  document.querySelectorAll('.m-btn').forEach(function(b) { b.classList.remove('active'); });
  if (btn) btn.classList.add('active');
  var mainArea = document.getElementById('mainArea') || document.querySelector('.main') || document.body;
  mainArea.querySelectorAll('.page, .pg, section[id^="p"]').forEach(function(p) {
    p.classList.remove('active');
    p.style.display = 'none';
  });
  var pg = document.getElementById('pRekapStdBln');
  if (!pg) {
    pg = document.createElement('section');
    pg.id = 'pRekapStdBln';
    pg.className = 'page active';
    mainArea.appendChild(pg);
  }
  pg.classList.add('active');
  pg.style.display = 'block';
  renderRekapStandarBulan();
}

function setFilterRekapBln(thp, blnIdx) {
  if (thp !== null) _thpRekapBln = thp;
  if (blnIdx !== null) _idxBlnFilter = blnIdx;
  renderRekapStandarBulan();
}

function renderRekapStandarBulan() {
  var pg = document.getElementById('pRekapStdBln');
  if (!pg) return;
  var namaBulan = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  var labelThp = { awal: 'RKAS AWAL', geser1: 'RKAS PERGESERAN TAHAP 1', geser2: 'RKAS PERGESERAN TAHAP 2', perubahan: 'RKAS PERUBAHAN' };
  var dataSrc = (typeof rkasAll !== 'undefined' && rkasAll[_thpRekapBln]) ? rkasAll[_thpRekapBln] : (typeof rkas !== 'undefined' ? rkas : new Array());

  var btnThpHtml = ['awal','geser1','geser2','perubahan'].map(function(k) {
    var akt = (_thpRekapBln === k);
    return '<button type="button" class="t-btn' + (akt ? ' active' : '') + '" onclick="setFilterRekapBln(\'' + k + '\',null)">' + labelThp[k] + '</button>';
  }).join('');

  var btnBlnHtml = '<button type="button" class="t-btn' + (_idxBlnFilter === -1 ? ' active' : '') + '" onclick="setFilterRekapBln(null,-1)">Semua Bulan (Jan–Des)</button>'
    + namaBulan.map(function(nm, idx) {
      return '<button type="button" class="t-btn' + (_idxBlnFilter === idx ? ' active' : '') + '" onclick="setFilterRekapBln(null,' + idx + ')">' + nm + '</button>';
    }).join('');

  var stdMaster = [
    { no: '01', nama: 'Pengembangan Kompetensi Lulusan' },
    { no: '02', nama: 'Pengembangan Standar Isi' },
    { no: '03', nama: 'Pengembangan Standar Proses' },
    { no: '04', nama: 'Pengembangan Pendidik dan Tenaga Kependidikan' },
    { no: '05', nama: 'Pengembangan Standar Sarana dan Prasarana' },
    { no: '06', nama: 'Pengembangan Standar Pengelolaan' },
    { no: '07', nama: 'Pengembangan Standar Pembiayaan' },
    { no: '08', nama: 'Pengembangan dan Implementasi Sistem Penilaian' }
  ];

  var mapStd = {};
  stdMaster.forEach(function(s) {
    mapStd[s.no] = { no: s.no, nama: s.nama, bln: new Array(0,0,0,0,0,0,0,0,0,0,0,0), total: 0, subMap: {} };
  });

    dataSrc.forEach(function(x) {
    var noS = '';
    var kdKegStr = (x.kodeKeg || '').trim();
    if (/^0[1-8]/.test(kdKegStr)) {
      noS = kdKegStr.substring(0, 2);
    } else {
      var stLow = (x.standar || '').toLowerCase();
      if (stLow.indexOf('lulusan') !== -1) noS = '01';
      else if (stLow.indexOf('isi') !== -1) noS = '02';
      else if (stLow.indexOf('proses') !== -1) noS = '03';
      else if (stLow.indexOf('pendidik') !== -1 || stLow.indexOf('tenaga') !== -1) noS = '04';
      else if (stLow.indexOf('sarana') !== -1 || stLow.indexOf('prasarana') !== -1) noS = '05';
      else if (stLow.indexOf('pengelolaan') !== -1) noS = '06';
      else if (stLow.indexOf('pembiayaan') !== -1) noS = '07';
      else if (stLow.indexOf('penilaian') !== -1) noS = '08';
      else noS = '06';
    }
    if (!mapStd[noS]) mapStd[noS] = { no: noS, nama: x.standar || 'Standar ' + noS, bln: new Array(0,0,0,0,0,0,0,0,0,0,0,0), total: 0, subMap: {} };
    var st = mapStd[noS];
    var bArr = (x.bulanArr && x.bulanArr.length === 12) ? x.bulanArr : null;
    var itemBln = new Array(0,0,0,0,0,0,0,0,0,0,0,0);
    if (bArr) {
      for (var i = 0; i < 12; i++) itemBln[i] = Number(bArr[i]) || 0;
    } else {
      var idxDef = (x.bulanIdx !== undefined) ? Number(x.bulanIdx) : (Number(x.t2) > 0 ? 6 : 0);
      itemBln[idxDef] = Number(x.total) || 0;
    }
    if (_idxBlnFilter >= 0 && itemBln[_idxBlnFilter] <= 0) return;

    var nilaiTampil = (_idxBlnFilter >= 0) ? itemBln[_idxBlnFilter] : (Number(x.total) || 0);
    st.total += nilaiTampil;
    for (var m = 0; m < 12; m++) st.bln[m] += itemBln[m];

    var keg = (x.kegiatan || '').trim();
    var ur = (x.uraian || x.barang || '-').trim();
    var kd = (x.kode || '-').trim();
    var kSub = (keg + '||' + kd + '||' + ur).toLowerCase();
        if (!st.subMap[kSub]) {
      st.subMap[kSub] = { kode: kd, kegiatan: keg, uraian: ur, bln: new Array(0,0,0,0,0,0,0,0,0,0,0,0), total: 0, items: new Array() };
    }
    st.subMap[kSub].total += nilaiTampil;
    for (var n = 0; n < 12; n++) st.subMap[kSub].bln[n] += itemBln[n];
    st.subMap[kSub].items.push({
      nama: (x.barang || x.uraian || '-').trim(),
      vol: Number(x.vol) || 0,
      sat: (x.sat || '').trim(),
      harga: Number(x.harga) || 0,
      bln: itemBln.slice(),
      total: nilaiTampil
    });
  });

  var thead = '';
  if (_idxBlnFilter === -1) {
    thead = '<thead><tr><th>NO</th><th>KODE REK</th><th style="min-width:220px;">STANDAR / KEGIATAN / URAIAN</th>'
      + namaBulan.map(function(nm) { return '<th>' + nm.substring(0,3).toUpperCase() + '</th>'; }).join('')
      + '<th>JUMLAH (Rp)</th></tr></thead>';
  } else {
    thead = '<thead><tr><th>NO</th><th>KODE REK</th><th style="min-width:260px;">STANDAR / KEGIATAN / URAIAN</th><th>BULAN ' + namaBulan[_idxBlnFilter].toUpperCase() + ' (Rp)</th></tr></thead>';
  }

  var tbody = '';
  var grandBln = new Array(0,0,0,0,0,0,0,0,0,0,0,0);
  var grandTot = 0;

  stdMaster.forEach(function(sm) {
    var st = mapStd[sm.no];
    if (_idxBlnFilter >= 0 && st.total <= 0) return;
    grandTot += st.total;
    for (var i = 0; i < 12; i++) grandBln[i] += st.bln[i];

    tbody += '<tr style="font-weight:700;background:#848b53;color:#111;">';
    tbody += '<td class="ctr">' + st.no + '</td><td></td><td>' + st.nama.toUpperCase() + '</td>';
    if (_idxBlnFilter === -1) {
      for (var b = 0; b < 12; b++) tbody += '<td class="num">' + (st.bln[b] ? rp(st.bln[b]) : '-') + '</td>';
    }
    tbody += '<td class="num">' + (st.total ? rp(st.total) : 'Rp -') + '</td></tr>';

    var subs = Object.values(st.subMap);
    var lastKeg = '';
    subs.forEach(function(sb) {
      if (sb.kegiatan && sb.kegiatan.toLowerCase() !== lastKeg) {
        lastKeg = sb.kegiatan.toLowerCase();
        var colSpanKeg = (_idxBlnFilter === -1) ? 14 : 2;
        tbody += '<tr style="font-weight:700;background:#dcfce7;color:#15803d;"><td></td><td></td><td colspan="' + colSpanKeg + '">&#128193; KEGIATAN: ' + sb.kegiatan.toUpperCase() + '</td></tr>';
      } else if (!sb.kegiatan) {
        lastKeg = '';
        }
    tbody += '<tr style="background:#f8fafc;font-weight:600;"><td></td><td class="ctr" style="font-size:.76rem;">' + sb.kode + '</td>';
    tbody += '<td style="' + (sb.kegiatan ? 'padding-left:16px;' : '') + '">' + (sb.kegiatan ? '&#9656; ' : '') + sb.uraian + '</td>';
    if (_idxBlnFilter === -1) {
      for (var j = 0; j < 12; j++) tbody += '<td class="num" style="font-size:.76rem;">' + (sb.bln[j] ? rp(sb.bln[j]) : '-') + '</td>';
    }
    tbody += '<td class="num" style="font-weight:700;">' + (sb.total ? rp(sb.total) : 'Rp -') + '</td></tr>';

    if (sb.items && sb.items.length) {
      sb.items.forEach(function(it) {
        var ketVol = (it.vol || it.harga) ? ' <span style="color:#64748b;font-size:.74rem;">(' + it.vol + (it.sat ? ' ' + it.sat : '') + (it.harga ? ' &times; ' + rp(it.harga) : '') + ')</span>' : '';
        tbody += '<tr style="background:#ffffff;"><td></td><td></td>';
        tbody += '<td style="padding-left:' + (sb.kegiatan ? '32px' : '18px') + ';font-size:.8rem;color:#334155;">&bull; ' + it.nama + ketVol + '</td>';
        if (_idxBlnFilter === -1) {
          for (var k = 0; k < 12; k++) tbody += '<td class="num" style="font-size:.74rem;color:#475569;">' + (it.bln[k] ? rp(it.bln[k]) : '-') + '</td>';
        }
        tbody += '<td class="num" style="font-size:.8rem;color:#334155;">' + (it.total ? rp(it.total) : '-') + '</td></tr>';
      });
    }
  });
});

  tbody += '<tr style="font-weight:700;background:#1e3a8a;color:#fff;"><td colspan="3" class="ctr">TOTAL ANGGARAN KESELURUHAN</td>';
  if (_idxBlnFilter === -1) {
    for (var g = 0; g < 12; g++) tbody += '<td class="num">' + (grandBln[g] ? rp(grandBln[g]) : '-') + '</td>';
  }
  tbody += '<td class="num">' + rp(grandTot) + '</td></tr>';

  var judulBln = (_idxBlnFilter === -1) ? 'JANUARI S.D. DESEMBER' : ('BULAN ' + namaBulan[_idxBlnFilter].toUpperCase());
  pg.innerHTML = '<div class="box">'
    + '<div class="sec">Pilih Dokumen Tahap RKAS</div><div class="tabs">' + btnThpHtml + '</div>'
    + '<div class="sec">Filter Bulan Pelaksanaan</div><div class="tabs">' + btnBlnHtml + '</div>'
    + '<div style="text-align:center;margin:14px 0 10px;"><h3 style="margin:0;font-size:1rem;">REKAPITULASI ANGGARAN PER STANDAR &amp; PER BULAN (' + labelThp[_thpRekapBln] + ')</h3><p style="margin:3px 0 0;font-size:.82rem;font-weight:700;color:#1e40af;">PERIODE: ' + judulBln + '</p></div>'
    + '<div style="overflow-x:auto;"><table>' + thead + '<tbody>' + tbody + '</tbody></table></div>'
    + '</div>';
}
// === PENGUNCI RKAS AWAL & PEMILIH DOKUMEN DI 2. DATA ISIAN RKAS ===
var _rkasAwalTerkunci = localStorage.getItem('simbosp_awal_lock') === '1';

function toggleKunciRkasAwal() {
  if (!_rkasAwalTerkunci) {
    if (!confirm('KUNCI PERMANEN DATA RKAS AWAL?\n\nSetelah dikunci, seluruh data RKAS Awal tidak dapat diubah, ditambah, atau dihapus saat Anda mengedit RKAS Pergeseran 1, Pergeseran 2, maupun Perubahan.')) return;
    _rkasAwalTerkunci = true;
    localStorage.setItem('simbosp_awal_lock', '1');
    if (typeof notif === 'function') notif('RKAS Awal berhasil dikunci aman!');
  } else {
    var sandiBuka = prompt('RKAS AWAL SEDANG TERKUNCI\nMasukkan Sandi Bendahara jika benar-benar ingin membuka kunci RKAS Awal:');
    if (sandiBuka === null) return;
    if (sandiBuka.trim() !== (typeof SANDI_BENDAHARA !== 'undefined' ? SANDI_BENDAHARA : 'bosp2026')) {
      alert('Sandi Bendahara salah! RKAS Awal tetap terkunci.');
      return;
    }
    _rkasAwalTerkunci = false;
    localStorage.setItem('simbosp_awal_lock', '0');
    if (typeof notif === 'function') notif('Kunci RKAS Awal dibuka sementara.');
  }
  if (typeof perbaruiTampilanTahap === 'function') perbaruiTampilanTahap();
  if (typeof renderIsianRkas === 'function') renderIsianRkas();
}

function gantiDokumenIsian(thpBaru) {
  if (typeof tahapRkas !== 'undefined') tahapRkas = thpBaru;
  if (typeof rkas !== 'undefined' && typeof rkasAll !== 'undefined') {
    rkas = rkasAll[thpBaru] || new Array();
  }
  if (typeof perbaruiTampilanTahap === 'function') perbaruiTampilanTahap();
  if (typeof renderIsianRkas === 'function') renderIsianRkas();
}

if (typeof salinDariTahapSebelumnya === 'function') {
  var _salinAsli = salinDariTahapSebelumnya;
  salinDariTahapSebelumnya = function() {
    _rkasAwalTerkunci = true;
    localStorage.setItem('simbosp_awal_lock', '1');
    return _salinAsli();
  };
}

if (typeof simpanRkas === 'function') {
  var _simpanRkasAsli = simpanRkas;
  simpanRkas = function(e) {
    if (typeof tahapRkas !== 'undefined' && tahapRkas === 'awal' && _rkasAwalTerkunci) {
      if (e) e.preventDefault();
      alert('DATA RKAS AWAL SUDAH TERKUNCI!\n\nUntuk mengedit anggaran, silakan pilih dokumen RKAS Pergeseran Tahap 1, Pergeseran Tahap 2, atau Perubahan.');
      return;
    }
    return _simpanRkasAsli(e);
  };
}

if (typeof hapusRkas === 'function') {
  var _hapusRkasAsli = hapusRkas;
  hapusRkas = function(id) {
    if (typeof tahapRkas !== 'undefined' && tahapRkas === 'awal' && _rkasAwalTerkunci) {
      alert('DATA RKAS AWAL SUDAH TERKUNCI! Tidak dapat menghapus item pada RKAS Awal.');
      return;
    }
    return _hapusRkasAsli(id);
  };
}

if (typeof renderIsianRkas === 'function') {
  var _renderIsianAsli = renderIsianRkas;
  renderIsianRkas = function() {
    _renderIsianAsli();
    var p2 = document.getElementById('p2');
    if (!p2) return;
    var oldBar = document.getElementById('barKontrolDokIsian');
    if (oldBar) oldBar.remove();

    var thpAktif = (typeof tahapRkas !== 'undefined') ? tahapRkas : 'awal';
    var terkunciIni = (thpAktif === 'awal' && _rkasAwalTerkunci);
    var labelMap = {
      awal: 'RKAS Awal' + (_rkasAwalTerkunci ? ' (Terkunci)' : ''),
      geser1: 'Pergeseran Tahap 1',
      geser2: 'Pergeseran Tahap 2',
      perubahan: 'RKAS Perubahan'
    };

    var bar = document.createElement('div');
    bar.id = 'barKontrolDokIsian';
    bar.style.cssText = 'background:' + (terkunciIni ? '#fef2f2' : '#eff6ff') + ';border:2px solid ' + (terkunciIni ? '#dc2626' : '#2563eb') + ';border-radius:10px;padding:12px 14px;margin-bottom:14px;';
    var btns = ['awal','geser1','geser2','perubahan'].map(function(k) {
      var akt = (thpAktif === k);
      return '<button type="button" class="t-btn' + (akt ? ' active' : '') + '" onclick="gantiDokumenIsian(\'' + k + '\')">' + labelMap[k] + '</button>';
    }).join('');

    bar.innerHTML = '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">'
      + '<div style="font-weight:700;font-size:.88rem;color:' + (terkunciIni ? '#b91c1c' : '#1e40af') + ';">'
      + (terkunciIni ? '&#128274; MODE BACA SAJA: DATA RKAS AWAL TERKUNCI (Aman tidak akan berubah saat edit Pergeseran)' : '&#9998; DOKUMEN YANG SEDANG DIEDIT: ' + labelMap[thpAktif].toUpperCase())
      + '</div>'
      + '<button type="button" onclick="toggleKunciRkasAwal()" style="border:none;border-radius:6px;padding:6px 12px;font-size:.78rem;font-weight:700;cursor:pointer;background:' + (_rkasAwalTerkunci ? '#16a34a' : '#dc2626') + ';color:#fff;">'
      + (_rkasAwalTerkunci ? '&#128275; Buka Kunci RKAS Awal' : '&#128274; Kunci RKAS Awal Sekarang')
      + '</button></div>'
      + '<div class="tabs" style="margin:0;">' + btns + '</div>';

    p2.insertBefore(bar, p2.firstChild);

       if (terkunciIni) {
      p2.querySelectorAll('form button[type="submit"], table button').forEach(function(b) {
        if (b.id !== 'btnKunciApp') {
          b.disabled = true;
          b.style.opacity = '0.45';
          b.style.cursor = 'not-allowed';
        }
      });
    } else {
      p2.querySelectorAll('form button[type="submit"], table button').forEach(function(b) {
        b.disabled = false;
        b.style.opacity = '1';
        b.style.cursor = 'pointer';
      });
    }
  };
}
// === EKSPOR EXCEL (.XLS) DENGAN RUMUS AKTIF (=SUM & PERKALIAN OTOMATIS) ===
function eksporCSV() {
  var aktifPage = document.querySelector('.page.active');
  var semuaTabel = aktifPage ? aktifPage.querySelectorAll('table') : document.querySelectorAll('#cetakRkas table');
  var tabelAktif = null;
  semuaTabel.forEach(function(tb) {
    if (tb.querySelector('thead') || tb.rows.length > 6) tabelAktif = tb;
  });
  if (!tabelAktif && semuaTabel.length > 0) tabelAktif = semuaTabel[semuaTabel.length - 1];

  var thpNm = (typeof tahapRkas !== 'undefined') ? tahapRkas.toUpperCase() : 'AWAL';
  var nmSekolah = (typeof sek !== 'undefined' && sek.nama) ? sek.nama : 'SDN 4 PULUBALA';
  var thnAng = (typeof sek !== 'undefined' && sek.tahun) ? sek.tahun : '2026';

  if (tabelAktif) {
    var cloneTbl = tabelAktif.cloneNode(true);
    cloneTbl.querySelectorAll('.no-print').forEach(function(el) { el.remove(); });

          var trs = cloneTbl.querySelectorAll('tbody tr');
    var isRkas10Kol = (trs.length > 0 && trs[0].cells.length === 10);

    trs.forEach(function(tr) {
      Array.from(tr.cells).forEach(function(td) {
        var txt = (td.textContent || '').trim();
        if (/^Rp\s*[\d\.]+$/i.test(txt)) {
          var num = Number(txt.replace(/Rp/gi, '').replace(/\./g, '').trim());
          if (!isNaN(num)) {
            td.textContent = num;
            td.setAttribute('style', (td.getAttribute('style') || '') + ';mso-number-format:"\\#\\,\\#\\#0";text-align:right;');
          }
        }
      });
    });

    var jmlKol = isRkas10Kol ? 10 : (trs.length > 0 ? trs[0].cells.length : 9);
    var theadEl = cloneTbl.querySelector('thead');
    if (!theadEl) {
      theadEl = document.createElement('thead');
      cloneTbl.insertBefore(theadEl, cloneTbl.firstChild);
    }
    var judulRows = '<tr><td colspan="' + jmlKol + '" style="border:none;font-weight:bold;font-size:12pt;text-align:center;">RENCANA KEGIATAN DAN ANGGARAN SEKOLAH (RKAS ' + thpNm + ')</td></tr>'
      + '<tr><td colspan="' + jmlKol + '" style="border:none;font-weight:bold;text-align:center;">' + nmSekolah.toUpperCase() + ' - TAHUN ANGGARAN ' + thnAng + '</td></tr>'
      + '<tr><td colspan="' + jmlKol + '" style="border:none;"></td></tr>';
    theadEl.innerHTML = judulRows + theadEl.innerHTML;

    // Tambahkan Datum / Tanda Tangan Lengkap di Bawah Tabel Excel
    var nmKomite = (typeof sek !== 'undefined' && sek.komite) ? sek.komite.toUpperCase() : 'YASIN MOPANGGA';
    var nmBend = (typeof sek !== 'undefined' && sek.bendahara) ? sek.bendahara.toUpperCase() : 'SRI WIWIN S HUSAIN S.Pd';
    var nipBend = (typeof sek !== 'undefined' && sek.nipBend) ? sek.nipBend : '19830323 202221 2 030';
    var nmKepsek = (typeof sek !== 'undefined' && sek.kepsek) ? sek.kepsek.toUpperCase() : 'ANTON NAPU S.Pd';
    var nipKepsek = (typeof sek !== 'undefined' && sek.nipKepsek) ? sek.nipKepsek : '19670628 199504 1 001';
    var nmVerif = (typeof sek !== 'undefined' && sek.verifikator) ? sek.verifikator : 'SRI KILAN PAKAYA, S.Pd.M.Pd';
    var nipVerif = (typeof sek !== 'undefined' && sek.nipVerifikator) ? sek.nipVerifikator : '198104272009012003';

    var cKiri = Math.max(2, Math.floor(jmlKol / 3));
    var cTengah = Math.max(2, Math.floor(jmlKol / 3));
    var cKanan = Math.max(2, jmlKol - cKiri - cTengah);

    var ttdHtml = '<table style="margin-top:18px;border:none;font-family:Arial,sans-serif;font-size:10pt;">'
      + '<tr><td colspan="' + jmlKol + '" style="border:none;height:14px;"></td></tr>'
      + '<tr>'
      + '<td colspan="' + cKiri + '" style="border:none;text-align:center;">Mengetahui,<br>Komite Sekolah<br><br><br><br><u><b>' + nmKomite + '</b></u></td>'
      + '<td colspan="' + cTengah + '" style="border:none;text-align:center;"><br>Bendahara BOS<br><br><br><br><u><b>' + nmBend + '</b></u><br>NIP. ' + nipBend + '</td>'
      + '<td colspan="' + cKanan + '" style="border:none;text-align:center;">Pulubala, &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;' + thnAng + '<br>Kepala Sekolah<br><br><br><br><u><b>' + nmKepsek + '</b></u><br>NIP. ' + nipKepsek + '</td>'
      + '</tr>'
      + '<tr><td colspan="' + jmlKol + '" style="border:none;height:16px;"></td></tr>'
      + '<tr><td colspan="' + jmlKol + '" style="border:none;text-align:center;">Mengetahui,<br>Verifikator<br><br><br><br><u><b>' + nmVerif + '</b></u><br>NIP. ' + nipVerif + '</td></tr>'
      + '</table>';

    var excelHtml = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://w3.org">'
      + '<head><meta charset="utf-8"><style>table{border-collapse:collapse;font-family:Arial,sans-serif;font-size:10pt;}th,td{border:1px solid #333;padding:5px 7px;}th{background:#dbeafe;font-weight:bold;text-align:center;}</style></head>'
      + '<body>' + cloneTbl.outerHTML + ttdHtml + '</body></html>';

    var blob = new Blob(['\ufeff', excelHtml], { type: 'application/vnd.ms-excel;charset=utf-8;' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'RKAS_' + thpNm + '_' + nmSekolah.replace(/\s+/g, '_') + '_' + thnAng + '.xls';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    if (typeof notif === 'function') notif('File Excel (.xls) lengkap dengan datum berhasil diunduh!');
    return;
  }
}

// === MODUL DATA ISIAN PEMBUKUAN & SPJ INDUK (1 TAHUN) ===
var _rincianSementara = new Array();
var _editIdBukuMaster = null;

function tambahBarisRincianIsian(vol, sat, nama, hrg) {
  _rincianSementara.push({
    vol: vol !== undefined ? vol : 1,
    satuan: sat || 'Paket',
    nama: nama || '',
    harga: hrg !== undefined ? hrg : 0
  });
  renderSubRincianForm();
}

function hapusBarisRincianIsian(idx) {
  _rincianSementara.splice(idx, 1);
  renderSubRincianForm();
}

function ubahSubRincian(idx, field, val) {
  if (!_rincianSementara[idx]) return;
  if (field === 'vol' || field === 'harga') {
    _rincianSementara[idx][field] = Number(val) || 0;
  } else {
    _rincianSementara[idx][field] = val;
  }
  hitungTotalDariSubRincian();
}

function hitungTotalDariSubRincian() {
  var tot = 0;
  _rincianSementara.forEach(function(r) {
    tot += (Number(r.vol) || 0) * (Number(r.harga) || 0);
  });
  var elTot = document.getElementById('diJumlah');
  if (elTot && _rincianSementara.length > 0 && tot > 0) {
    elTot.value = tot;
  }
  var elPrev = document.getElementById('prevTotSubRincian');
  if (elPrev) elPrev.textContent = rp(tot);
}

function renderSubRincianForm() {
  var box = document.getElementById('boxSubRincianIsian');
  if (!box) return;
  if (_rincianSementara.length === 0) {
    box.innerHTML = '<div style="font-size:.8rem;color:#64748b;font-style:italic;">Belum ada sub-rincian barang/penerima. Klik tombol <b>+ Tambah Baris Rincian</b> jika ingin merinci daftar barang atau nama penerima.</div>';
    return;
  }
  var rows = _rincianSementara.map(function(r, i) {
    var subJml = (Number(r.vol) || 0) * (Number(r.harga) || 0);
    return '<tr>'
      + '<td style="width:70px;"><input type="number" min="0" step="any" value="' + r.vol + '" oninput="ubahSubRincian(' + i + ',\'vol\',this.value)" style="width:100%;padding:4px;"></td>'
      + '<td style="width:95px;"><input type="text" value="' + (r.satuan || '') + '" oninput="ubahSubRincian(' + i + ',\'satuan\',this.value)" placeholder="Rim/Org/Bh" style="width:100%;padding:4px;"></td>'
      + '<td><input type="text" value="' + (r.nama || '') + '" oninput="ubahSubRincian(' + i + ',\'nama\',this.value)" placeholder="Nama barang / nama penerima upah/perjadin..." style="width:100%;padding:4px;"></td>'
      + '<td style="width:125px;"><input type="number" min="0" value="' + r.harga + '" oninput="ubahSubRincian(' + i + ',\'harga\',this.value)" style="width:100%;padding:4px;text-align:right;"></td>'
      + '<td class="num" style="width:125px;font-weight:600;">' + rp(subJml) + '</td>'
      + '<td class="ctr" style="width:42px;"><button type="button" onclick="hapusBarisRincianIsian(' + i + ')" style="background:#dc2626;color:#fff;border:none;border-radius:4px;padding:3px 7px;cursor:pointer;">&times;</button></td>'
      + '</tr>';
  }).join('');

  box.innerHTML = '<table style="margin-top:6px;font-size:.8rem;"><thead><tr><th>Vol</th><th>Satuan</th><th>Rincian Barang / Nama Penerima</th><th>Harga Satuan</th><th>Jumlah</th><th>Hapus</th></tr></thead><tbody>' + rows + '</tbody></table>'
    + '<div style="text-align:right;margin-top:6px;font-size:.82rem;font-weight:700;color:#1e40af;">Total Sub-Rincian: <span id="prevTotSubRincian">Rp 0</span></div>';
  hitungTotalDariSubRincian();
}

function deteksiStandarItemRkas(x) {
  var kd = (x.kodeKeg || '').trim();
  if (/^0[1-8]/.test(kd)) return kd.substring(0, 2);
  var st = (x.standar || '').toLowerCase();
  if (st.indexOf('lulusan') !== -1) return '01';
  if (st.indexOf('isi') !== -1) return '02';
  if (st.indexOf('proses') !== -1) return '03';
  if (st.indexOf('pendidik') !== -1 || st.indexOf('tenaga') !== -1) return '04';
  if (st.indexOf('sarana') !== -1 || st.indexOf('prasarana') !== -1) return '05';
  if (st.indexOf('pengelolaan') !== -1) return '06';
  if (st.indexOf('pembiayaan') !== -1) return '07';
  if (st.indexOf('penilaian') !== -1) return '08';
  return '06';
}

function isiDropRkasMasterIsian() {
  var sel = document.getElementById('diRkasSel');
  if (!sel) return;
  var blnF = document.getElementById('diFilterBln') ? Number(document.getElementById('diFilterBln').value) : -1;
  var stdF = document.getElementById('diFilterStd') ? document.getElementById('diFilterStd').value : '';
  var src = (typeof getSumberRkasBuku === 'function') ? getSumberRkasBuku() : (typeof rkas !== 'undefined' ? rkas : new Array());

  var mapKeg = {};
  var urutanKeg = new Array();

  src.forEach(function(x) {
    var noStd = deteksiStandarItemRkas(x);
    if (stdF && noStd !== stdF) return;

    var bArr = (x.bulanArr && x.bulanArr.length === 12) ? x.bulanArr : null;
    var nom = 0;
    if (blnF >= 0) {
      if (bArr) {
        nom = Number(bArr[blnF]) || 0;
      } else {
        var idxD = (x.bulanIdx !== undefined) ? Number(x.bulanIdx) : (Number(x.t2) > 0 ? 6 : 0);
        nom = (idxD === blnF) ? (Number(x.total) || 0) : 0;
      }
      if (nom <= 0) return;
    } else {
      nom = Number(x.total) || 0;
    }

    var nmKeg = (x.kegiatan || x.uraian || '-').trim();
    var key = noStd + '||' + nmKeg.toLowerCase();
    if (!mapKeg[key]) {
      var klp = (x.kelompok || '').startsWith('5.2.1') ? 'BELANJA PEGAWAI' : ((x.kelompok || '').startsWith('5.2.3') ? 'BELANJA MODAL' : 'BELANJA BARANG DAN JASA');
      mapKeg[key] = {
        key: key,
        noStd: noStd,
        kegiatan: nmKeg,
        kode: x.kode || '',
        kelompok: klp,
        pagu: 0
      };
      urutanKeg.push(mapKeg[key]);
    }
    mapKeg[key].pagu += nom;
  });

  window._daftarKegMasterRkas = mapKeg;
  sel.innerHTML = '<option value="">-- Pilih Kegiatan RKAS (' + urutanKeg.length + ' kegiatan) --</option>' + urutanKeg.map(function(k) {
    return '<option value="' + encodeURIComponent(k.key) + '">' + k.kegiatan + '</option>';
  }).join('');

  var elPagu = document.getElementById('diPaguRkas');
  if (elPagu) elPagu.value = 'Rp 0';
}

function pilihKegiatanMasterIsian() {
  var sel = document.getElementById('diRkasSel');
  if (!sel || !sel.value) {
    var elPagu0 = document.getElementById('diPaguRkas');
    if (elPagu0) elPagu0.value = 'Rp 0';
    return;
  }
  var key = decodeURIComponent(sel.value);
  var it = (window._daftarKegMasterRkas && window._daftarKegMasterRkas[key]) ? window._daftarKegMasterRkas[key] : null;
  if (!it) return;

  var elPagu = document.getElementById('diPaguRkas');
  if (elPagu) elPagu.value = rp(it.pagu);

  var elKd = document.getElementById('diKodeRek');
  var elKel = document.getElementById('diKelompok');
  var elKeg = document.getElementById('diKegiatan');
  var elJml = document.getElementById('diJumlah');
  if (elKd) elKd.value = it.kode || '';
  if (elKel) elKel.value = it.kelompok || 'BELANJA BARANG DAN JASA';
  if (elKeg) elKeg.value = it.kegiatan || '';
  if (elJml) { elJml.value = ''; elJml.placeholder = 'Ketik nominal realisasi (Rp)...'; }
}

function simpanDataIsianPembukuan(e) {
  if (e) e.preventDefault();
  var tgl = document.getElementById('diTgl').value;
  var bukti = document.getElementById('diBukti').value.trim();
  var jenis = document.getElementById('diJenis').value;
  var metode = document.getElementById('diMetode').value;
  var kodeRek = document.getElementById('diKodeRek').value.trim();
  var kelBelanja = document.getElementById('diKelompok').value;
  var kegiatan = document.getElementById('diKegiatan').value.trim();
  var uraianUtama = document.getElementById('diUraian').value.trim();
  var nominal = Number(document.getElementById('diJumlah').value) || 0;
  var tempat = document.getElementById('diTempat').value.trim();
  var tertanggal = document.getElementById('diTertanggal').value.trim();
  var penerima = document.getElementById('diPenerima').value.trim();
  var namaToko = document.getElementById('diToko').value.trim();
  var noNota = document.getElementById('diNoNota').value.trim();
  var rkasSel = document.getElementById('diRkasSel');

  if (!tgl || !uraianUtama || nominal <= 0) {
    alert('Mohon lengkapi Tanggal, Uraian Belanja, dan Jumlah (Rp)!');
    return;
  }

  var payload = {
    id: _editIdBukuMaster ? _editIdBukuMaster.id : Date.now(),
    tgl: tgl,
    bukti: bukti,
    jenis: jenis,
        jp: document.getElementById('diJenisPajak') ? document.getElementById('diJenisPajak').value : '',
    metode: metode,
    rkasId: (rkasSel && rkasSel.value) ? Number(rkasSel.value) : null,
    kodeRek: kodeRek,
    kelompokBelanja: kelBelanja,
    kegiatan: kegiatan,
    uraian: uraianUtama,
    nominal: nominal,
    tempat: tempat,
    tertanggal: tertanggal,
    penerima: penerima,
    namaToko: namaToko,
    noNota: noNota,
    rincianList: _rincianSementara.slice()
  };

  if (_editIdBukuMaster && _editIdBukuMaster.docId) {
    db.collection('bosp_buku').doc(_editIdBukuMaster.docId).update(payload).then(function() {
      _editIdBukuMaster = null;
      _rincianSementara = new Array();
      if (typeof notif === 'function') notif('Perubahan Data Isian Pembukuan disimpan!');
      renderBuku();
    });
  } else {
    db.collection('bosp_buku').add(payload).then(function() {
      _rincianSementara = new Array();
      if (typeof notif === 'function') notif('Transaksi berhasil disimpan ke Data Isian & seluruh Pembukuan!');
      renderBuku();
    });
  }
}

function batalEditDataIsian() {
  _editIdBukuMaster = null;
  _rincianSementara = new Array();
  renderBuku();
}

function editDataIsianPembukuan(docId) {
  var it = (typeof buku !== 'undefined') ? buku.find(function(x) { return x.docId === docId; }) : null;
  if (!it) return;
  _editIdBukuMaster = { docId: it.docId, id: it.id };
  _rincianSementara = (it.rincianList && Array.isArray(it.rincianList)) ? it.rincianList.map(function(r) { return Object.assign({}, r); }) : new Array();
  renderBuku();
  setTimeout(function() {
    if (document.getElementById('diTgl')) document.getElementById('diTgl').value = it.tgl || '';
    if (document.getElementById('diBukti')) document.getElementById('diBukti').value = it.bukti || '';
    if (document.getElementById('diJenis')) document.getElementById('diJenis').value = it.jenis || 'keluar';
    if (document.getElementById('diMetode')) document.getElementById('diMetode').value = it.metode || 'tunai';
    if (document.getElementById('diKodeRek')) document.getElementById('diKodeRek').value = it.kodeRek || '';
    if (document.getElementById('diKelompok')) document.getElementById('diKelompok').value = it.kelompokBelanja || 'BELANJA BARANG DAN JASA';
    if (document.getElementById('diKegiatan')) document.getElementById('diKegiatan').value = it.kegiatan || '';
    if (document.getElementById('diUraian')) document.getElementById('diUraian').value = it.uraian || '';
    if (document.getElementById('diJumlah')) document.getElementById('diJumlah').value = it.nominal || '';
    if (document.getElementById('diTempat')) document.getElementById('diTempat').value = it.tempat || 'Pulubala';
    if (document.getElementById('diTertanggal')) document.getElementById('diTertanggal').value = it.tertanggal || '';
    if (document.getElementById('diPenerima')) document.getElementById('diPenerima').value = it.penerima || '';
    if (document.getElementById('diToko')) document.getElementById('diToko').value = it.namaToko || '';
    if (document.getElementById('diNoNota')) document.getElementById('diNoNota').value = it.noNota || '';
    renderSubRincianForm();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, 50);
}

if (typeof renderBuku === 'function') {
  var _renderBukuAsli = renderBuku;
  renderBuku = function() {
        var p4 = document.getElementById('p4');
    if (p4) {
      var formLama = p4.querySelector('form[onsubmit*="simpanBuku"]');
      if (formLama && formLama.closest('.box')) {
        formLama.closest('.box').style.display = 'none';
      }
      var tabsWrap = p4.querySelector('.tabs');
      if (tabsWrap && !document.getElementById('btnTabDataIsianBuku')) {
        var btnDI = document.createElement('button');
        btnDI.id = 'btnTabDataIsianBuku';
        btnDI.type = 'button';
        btnDI.className = 't-btn';
        btnDI.innerHTML = '&#128221; Data Isian Pembukuan (1 Tahun)';
        btnDI.onclick = function() { gantiBuku('data_isian', btnDI); };
        tabsWrap.insertBefore(btnDI, tabsWrap.firstChild);
      }
    }

    if (typeof tabBuku !== 'undefined' && tabBuku === 'data_isian') {
      var urutAll = (typeof buku !== 'undefined' ? buku : new Array()).slice().sort(function(a, b) {
        return (a.tgl || '').localeCompare(b.tgl || '');
      });
      var namaBln = new Array('JANUARI','FEBRUARI','MARET','APRIL','MEI','JUNI','JULI','AGUSTUS','SEPTEMBER','OKTOBER','NOVEMBER','DESEMBER');
      var thnDef = (typeof sek !== 'undefined' && sek.tahun) ? sek.tahun : '2026';

      var optBlnF = '<option value="-1">Semua Bulan (Jan–Des)</option>' + namaBln.map(function(nm, idx) {
        return '<option value="' + idx + '">' + nm + '</option>';
      }).join('');

      var formHtml = '<div style="background:#f8fafc;border:1px solid #cbd5e1;border-radius:10px;padding:14px;margin-bottom:16px;">'
        + '<div style="font-weight:700;color:#1e3a8a;margin-bottom:10px;font-size:.95rem;">' + (_editIdBukuMaster ? 'EDIT DATA ISIAN PEMBUKUAN & SPJ' : 'FORM DATA ISIAN INDUK PEMBUKUAN & SPJ (1 TAHUN)') + '</div>'
        + '<form onsubmit="simpanDataIsianPembukuan(event)">'
        + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-bottom:10px;">'
        + '<div><label style="font-size:.78rem;font-weight:600;">Tanggal</label><input type="date" id="diTgl" required style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">No. Bukti</label><input type="text" id="diBukti" placeholder="3 /Bos/T.I/2026" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
         + '<div><label style="font-size:.78rem;font-weight:600;">Jenis Transaksi</label><select id="diJenis" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"><option value="keluar">Belanja / Pengeluaran</option><option value="masuk">Penerimaan Dana BOS</option><option value="tarik">Tarik Tunai dari Bank</option><option value="pajak_pungut">Pungut Pajak</option><option value="pajak_setor">Setor Pajak</option><option value="bunga_bank">Bunga Bank / Jasa Giro</option><option value="admin_bank">Biaya Admin / Pajak Bunga Bank</option></select></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Jenis Pajak (Jika Pajak)</label><select id="diJenisPajak" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"><option value="">-- Otomatis / Bukan Pajak --</option><option value="PPN">PPN</option><option value="PPh21">PPh 21</option><option value="PPh23">PPh 23 / PPh 22</option><option value="MBLB">MBLB (Galian C)</option><option value="SSPD">SSPD</option></select></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Jalur Kas</label><select id="diMetode" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"><option value="bank">Rekening Bank (Non-Tunai)</option><option value="tunai">Kas Tunai</option></select></div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:160px 210px 1fr;gap:10px;margin-bottom:10px;">'
        + '<div><label style="font-size:.78rem;font-weight:600;">Kode Rekening</label><input type="text" id="diKodeRek" placeholder="5.1.02..." style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Kelompok Belanja</label><select id="diKelompok" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"><option value="BELANJA BARANG DAN JASA">BELANJA BARANG DAN JASA</option><option value="BELANJA PEGAWAI">BELANJA PEGAWAI</option><option value="BELANJA MODAL">BELANJA MODAL</option><option value="PENERIMAAN / MUTASI">PENERIMAAN / MUTASI</option></select></div>'
       + '<div><label style="font-size:.78rem;font-weight:600;">Untuk Pembayaran (Nama Kegiatan)</label><input type="text" id="diKegiatan" list="dlKegRkas" oninput="autoIsiKodeRekPembukuan()" placeholder="Nama kegiatan RKAS..." style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:1fr 190px;gap:10px;margin-bottom:10px;">'
        + '<div><label style="font-size:.78rem;font-weight:600;">Uraian Belanja Utama</label><input type="text" id="diUraian" list="dlUrRkas" oninput="autoIsiKodeRekPembukuan()" required placeholder="Contoh: Belanja bahan habis pakai (ATK)..." style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Jumlah Total (Rp)</label><input type="number" id="diJumlah" required min="0" placeholder="0" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;font-weight:700;"></div>'
        + '</div>'
        + '<div style="background:#ffffff;border:1px dashed #94a3b8;border-radius:8px;padding:10px;margin-bottom:10px;">'
        + '<div style="display:flex;justify-content:space-between;align-items:center;">'
        + '<span style="font-size:.8rem;font-weight:700;color:#1e293b;">Rincian Uraian Barang / Daftar Penerima (Sub-Baris SPJ)</span>'
        + '<button type="button" onclick="tambahBarisRincianIsian()" style="background:#0284c7;color:#fff;border:none;border-radius:6px;padding:4px 10px;font-size:.78rem;font-weight:600;cursor:pointer;">+ Tambah Baris Rincian</button>'
        + '</div>'
        + '<div id="boxSubRincianIsian" style="margin-top:6px;"></div>'
        + '</div>'
        + '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-bottom:12px;">'
        + '<div><label style="font-size:.78rem;font-weight:600;">Tempat</label><input type="text" id="diTempat" value="Pulubala" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Tertanggal (SPJ)</label><input type="text" id="diTertanggal" placeholder="30 Januari 2026" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Yang Menerima</label><input type="text" id="diPenerima" placeholder="Nama penerima..." style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Nama Toko / Rekanan</label><input type="text" id="diToko" placeholder="Nama toko..." style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '<div><label style="font-size:.78rem;font-weight:600;">Nomor Nota Pesanan</label><input type="text" id="diNoNota" placeholder="01/NP/BOS/2026" style="width:100%;padding:6px;border:1px solid #94a3b8;border-radius:6px;"></div>'
        + '</div>'
        + '<div style="display:flex;gap:8px;">'
        + '<button type="submit" class="btn btn-primary">' + (_editIdBukuMaster ? 'Simpan Perubahan' : 'Simpan ke Data Isian & Pembukuan') + '</button>'
        + (_editIdBukuMaster ? '<button type="button" onclick="batalEditDataIsian()" class="btn btn-dark">Batal Edit</button>' : '')
        + '</div></form></div>';
var setKegRkas = {}, setUrRkas = {};
(typeof rkas !== 'undefined' ? rkas : []).forEach(function(x) {
  if (x.kegiatan) setKegRkas[x.kegiatan.trim()] = true;
  if (x.uraian) setUrRkas[x.uraian.trim()] = true;
  if (x.barang) setUrRkas[x.barang.trim()] = true;
});
formHtml += '<datalist id="dlKegRkas">' + Object.keys(setKegRkas).map(function(k) { return '<option value="' + k.replace(/"/g, '&quot;') + '">'; }).join('') + '</datalist>';
formHtml += '<datalist id="dlUrRkas">' + Object.keys(setUrRkas).map(function(u) { return '<option value="' + u.replace(/"/g, '&quot;') + '">'; }).join('') + '</datalist>';

window.autoIsiKodeRekPembukuan = function() {
  var elKeg = document.getElementById('diKegiatan');
  var elUr = document.getElementById('diUraian');
  var elKd = document.getElementById('diKodeRek');
  var elKel = document.getElementById('diKelompok');
  if (!elKd || typeof rkas === 'undefined' || !rkas.length) return;
  var kegVal = elKeg ? elKeg.value.trim().toLowerCase() : '';
  var urVal = elUr ? elUr.value.trim().toLowerCase() : '';
  var ketemu = null;
  if (kegVal && urVal) {
    ketemu = rkas.find(function(x) {
      return (x.kegiatan || '').trim().toLowerCase() === kegVal &&
        ((x.uraian || '').trim().toLowerCase() === urVal || (x.barang || '').trim().toLowerCase() === urVal);
    });
  }
  if (!ketemu && urVal) {
    ketemu = rkas.find(function(x) {
      return (x.uraian || '').trim().toLowerCase() === urVal || (x.barang || '').trim().toLowerCase() === urVal;
    });
  }
  if (!ketemu && kegVal) {
    ketemu = rkas.find(function(x) {
      return (x.kegiatan || '').trim().toLowerCase() === kegVal;
    });
  }
  if (!ketemu && (kegVal.length >= 4 || urVal.length >= 4)) {
    var kata = urVal.length >= 4 ? urVal : kegVal;
    ketemu = rkas.find(function(x) {
      return (x.uraian || '').toLowerCase().indexOf(kata) !== -1 ||
        (x.barang || '').toLowerCase().indexOf(kata) !== -1 ||
        (x.kegiatan || '').toLowerCase().indexOf(kata) !== -1;
    });
  }
  if (ketemu && ketemu.kode) {
    elKd.value = ketemu.kode;
    if (elKel) {
      if (ketemu.kode.indexOf('5.2') === 0) elKel.value = 'BELANJA MODAL';
      else if (ketemu.kode.indexOf('5.1.01') === 0) elKel.value = 'BELANJA PEGAWAI';
      else elKel.value = 'BELANJA BARANG DAN JASA';
    }
  }
};

            var warnaRow = new Array('#f5d0fe', '#e0f2fe', '#fed7aa', '#fef08a', '#dcfce7');
      var tbodyMaster = '';
      var noUrut = 0;
      var totSetahun = 0;

      for (var b = 0; b < 12; b++) {
        var listBln = urutAll.filter(function(t) {
          var p = (t.tgl || '').split('-');
          var m = p.length > 1 ? (Number(p[1]) - 1) : 0;
          return m === b;
        });
        if (listBln.length === 0) continue;
        listBln.sort(function(a, b) {
      var sa = /saldo\s*awal/i.test(a.uraian || '') ? 0 : 1;
      var sb = /saldo\s*awal/i.test(b.uraian || '') ? 0 : 1;
      if (sa !== sb) return sa - sb;
      var isMasukA = (a.jenis === 'masuk' || a.jenis === 'pajak_pungut' || a.jenis === 'bunga_bank' || /PENERIMAAN/i.test(a.kelompokBelanja || '') || /^terima\s/i.test((a.uraian || '').trim()));
      var isMasukB = (b.jenis === 'masuk' || b.jenis === 'pajak_pungut' || b.jenis === 'bunga_bank' || /PENERIMAAN/i.test(b.kelompokBelanja || '') || /^terima\s/i.test((b.uraian || '').trim()));
      var ja = isMasukA ? 0 : 1;
      var jb = isMasukB ? 0 : 1;
      if (ja !== jb) return ja - jb;
      if (ja === 0) {
        var cmpTgl = (a.tgl || '').localeCompare(b.tgl || '');
        if (cmpTgl !== 0) return cmpTgl;
      }
      var ma = String(a.bukti || '').trim().match(/^(\d+)/);
      var mb = String(b.bukti || '').trim().match(/^(\d+)/);
      var na = ma ? Number(ma[1]) : 999999;
      var nb = mb ? Number(mb[1]) : 999999;
      if (na !== nb) return na - nb;
      return (a.tgl || '').localeCompare(b.tgl || '');
    });

        var totBlnIni = 0;
        listBln.forEach(function(t) {
          noUrut++;
          var nom = Number(t.nominal) || 0;
          if (t.jenis === 'keluar') {
            totBlnIni += nom;
            totSetahun += nom;
          }
          var p = (t.tgl || '').split('-');
          var tglIndo = p.length === 3 ? (p[2] + '/' + p[1] + '/' + p[0]) : (t.tgl || '-');
          var bg = warnaRow[(noUrut - 1) % warnaRow.length];

          tbodyMaster += '<tr style="background:' + bg + ';font-weight:600;color:#111827;">'
            + '<td class="ctr">' + tglIndo + '</td>'
            + '<td class="ctr">' + noUrut + '</td>'
            + '<td class="ctr">' + (t.kodeRek || '-') + '</td>'
            + '<td class="ctr">' + (t.bukti || '-') + '</td>'
            + '<td>' + (t.kelompokBelanja || 'BELANJA BARANG DAN JASA') + '</td>'
            + '<td>' + (t.kegiatan || '-') + '</td>'
            + '<td colspan="3">' + (t.uraian || '-') + '</td>'
            + '<td class="num">' + rp(nom) + '</td>'
            + '<td class="ctr">' + (t.tempat || '-') + '</td>'
            + '<td class="ctr">' + (t.tertanggal || tglIndo) + '</td>'
            + '<td>' + (t.penerima || '-') + '</td>'
            + '<td>' + (t.namaToko || '-') + '</td>'
            + '<td class="ctr">' + (t.noNota || '-') + '</td>'
            + '<td class="ctr no-print" style="white-space:nowrap;">'
            + '<button type="button" onclick="editDataIsianPembukuan(\'' + t.docId + '\')" style="background:#f59e0b;color:#fff;border:none;border-radius:4px;padding:3px 7px;font-size:.75rem;cursor:pointer;margin-right:3px;">Edit</button>'
            + '<button type="button" onclick="hapusBuku(\'' + t.docId + '\')" style="background:#dc2626;color:#fff;border:none;border-radius:4px;padding:3px 7px;font-size:.75rem;cursor:pointer;">Hapus</button>'
            + '</td></tr>';

          if (t.rincianList && t.rincianList.length > 0) {
            t.rincianList.forEach(function(sub) {
              var subTot = (Number(sub.vol) || 0) * (Number(sub.harga) || 0);
              tbodyMaster += '<tr style="background:#ffffff;font-size:.8rem;color:#1e293b;">'
                + '<td colspan="6"></td>'
                + '<td class="ctr" style="font-weight:600;white-space:nowrap;">' + (sub.vol || '') + ' ' + (sub.satuan || '') + '</td>'
                + '<td>' + (sub.nama || '-') + '</td>'
                + '<td class="num" style="color:#475569;">' + (sub.harga ? rp(sub.harga) : '-') + '</td>'
                + '<td class="num" style="font-weight:600;">' + (subTot ? rp(subTot) : '-') + '</td>'
                + '<td colspan="6"></td></tr>';
            });
          }
        });

        tbodyMaster += '<tr style="background:#4ade80;color:#052e16;font-weight:700;">'
          + '<td colspan="9" class="ctr">JUMLAH REALISASI BULAN ' + namaBln[b] + '</td>'
          + '<td class="num">' + rp(totBlnIni) + '</td>'
          + '<td colspan="6"></td></tr>';
      }

      if (!tbodyMaster) {
        tbodyMaster = '<tr><td colspan="16" class="ctr" style="padding:18px;color:#64748b;">Belum ada transaksi di Data Isian Pembukuan. Silakan isi form di atas untuk memulai pencatatan 1 tahun.</td></tr>';
      } else {
        tbodyMaster += '<tr style="background:#fde047;color:#111827;font-weight:700;">'
          + '<td colspan="9" class="ctr">TOTAL REALISASI BELANJA 1 TAHUN (' + thnDef + ')</td>'
          + '<td class="num">' + rp(totSetahun) + '</td>'
          + '<td colspan="6"></td></tr>';
      }

      var targetOut = document.getElementById('cetakBuku') || document.getElementById('hasilBuku');
      if (targetOut) {
        targetOut.innerHTML = formHtml
          + '<div style="text-align:center;margin:10px 0;"><h3 style="margin:0;font-size:1rem;">REGISTER DATA ISIAN INDUK PEMBUKUAN &amp; SPJ (1 TAHUN)</h3><p style="margin:2px 0 0;font-size:.82rem;font-weight:700;color:#1e40af;">TAHUN ANGGARAN ' + thnDef + '</p></div>'
          + '<div style="overflow-x:auto;"><table style="font-size:.78rem;">'
          + '<thead><tr><th>TANGGAL</th><th>NO</th><th>KODE REK</th><th>NO. BUKTI</th><th>UNTUK PEMBAYARAN</th><th>URAIAN BELANJA</th><th colspan="3">RINCIAN URAIAN (VOL / NAMA / HARGA SATUAN)</th><th>JUMLAH</th><th>TEMPAT</th><th>TERTANGGAL</th><th>YANG MENERIMA</th><th>NAMA TOKO</th><th>NO. NOTA PESANAN</th><th class="no-print">AKSI</th></tr></thead>'
          + '<tbody>' + tbodyMaster + '</tbody></table></div>';
      }
      isiDropRkasMasterIsian();
      renderSubRincianForm();
      return;
    }

    return _renderBukuAsli();
  };
}
