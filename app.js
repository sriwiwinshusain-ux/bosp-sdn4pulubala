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
h += '<div class="sec">3. Komite Sekolah</div><div class="grid2"><div class="fg"><label>Nama Ketua Komite Sekolah</label><input type="text" id="sKomite"></div></div>';
h += '<button type="submit" class="btn btn-blue">Simpan Data Sekolah ke Firebase</button></form></div></section>';

h += '<section id="p2" class="page"><div class="box"><form onsubmit="simpanRkas(event)">';
h += '<div class="sec">Sinkronisasi Rapor Pendidikan (PBD)</div>';
h += '<div class="grid2"><div class="fg"><label>Indikator Rapor Pendidikan</label><select id="rRapor"><option>A.1 - Kemampuan Literasi</option><option>A.2 - Kemampuan Numerasi</option><option>A.3 - Karakter</option><option>D.1 - Kualitas Pembelajaran</option><option>D.4 - Iklim Keamanan Sekolah</option><option>D.8 - Iklim Kebinekaan</option><option>E.1 - Partisipasi Warga Sekolah</option></select></div><div class="fg"><label>Kegiatan Benahi</label><input type="text" id="rBenahi" required></div></div>';
h += '<div class="sec">8 Standar Nasional Pendidikan &amp; Komponen BOSP</div>';
h += '<div class="grid3"><div class="fg"><label>8 Standar (SNP)</label><select id="rStandar"><option>1. Standar Kompetensi Lulusan</option><option>2. Standar Isi</option><option>3. Standar Proses</option><option>4. Standar Penilaian</option><option>5. Standar Pendidik &amp; Tendik</option><option>6. Standar Sarana &amp; Prasarana</option><option>7. Standar Pengelolaan</option><option>8. Standar Pembiayaan</option></select></div>';
h += '<div class="fg"><label>Komponen BOSP</label><select id="rKomponen"><option>01. Penerimaan Murid Baru</option><option>02. Pengembangan Perpustakaan</option><option>03. Pembelajaran &amp; Ekskul</option><option>04. Asesmen &amp; Evaluasi</option><option>05. Administrasi Sekolah</option><option>06. Pengembangan Profesi GTK</option><option>07. Langganan Daya &amp; Jasa</option><option>08. Pemeliharaan Sarpras</option><option>09. Alat Multimedia</option><option>12. Pembayaran Honor</option></select></div>';
h += '<div class="fg"><label>Kode Belanja (ROB)</label><select id="rRob"><option>5.1.02 - Belanja Barang dan Jasa</option><option>5.1.01 - Belanja Pegawai (Honor)</option><option>5.2.02 - Belanja Modal Alat &amp; Mesin</option><option>5.2.05 - Belanja Modal Buku</option></select></div></div>';
h += '<div class="sec">Rincian Kegiatan &amp; Volume</div><div class="fg"><label>Uraian Barang / Kegiatan</label><input type="text" id="rUraian" required></div>';
h += '<div class="grid3"><div class="fg"><label>Volume</label><input type="number" id="rVol" value="1" min="1" oninput="hitungRkas()" required></div><div class="fg"><label>Satuan</label><input type="text" id="rSatuan" placeholder="Rim/Paket" required></div><div class="fg"><label>Harga Satuan</label><input type="number" id="rHarga" oninput="hitungRkas()" required></div><div class="fg"><label>Tahap 1</label><input type="number" id="rT1" value="0"></div><div class="fg"><label>Tahap 2</label><input type="number" id="rT2" value="0"></div><div class="fg"><label>Total</label><div id="rPrev" style="padding:7px;font-weight:700;color:var(--p);">Rp 0</div></div></div>';
h += '<button type="submit" class="btn btn-blue">+ Simpan ke RKAS Cloud</button></form></div></section>';
h += '<section id="p3" class="page"><div class="cards no-print"><div class="card"><small>TOTAL PAGU</small><h3 id="rkPagu">Rp 0</h3></div><div class="card" style="border-left-color:#0f766e;"><small>DIANGGARKAN</small><h3 id="rkTotal">Rp 0</h3></div><div class="card" style="border-left-color:#d97706;"><small>SISA PAGU</small><h3 id="rkSisa">Rp 0</h3></div></div><div class="box" id="cetakRkas"></div></section>';

h += '<section id="p4" class="page"><div class="cards no-print"><div class="card"><small>TOTAL SALDO KAS</small><h3 id="bkTotal">Rp 0</h3></div><div class="card" style="border-left-color:#0284c7;"><small>SALDO BANK</small><h3 id="bkBank">Rp 0</h3></div><div class="card" style="border-left-color:#059669;"><small>SALDO TUNAI</small><h3 id="bkTunai">Rp 0</h3></div><div class="card" style="border-left-color:#d97706;"><small>SALDO PAJAK</small><h3 id="bkPajak">Rp 0</h3></div></div>';
h += '<div class="box no-print"><form onsubmit="simpanBuku(event)"><div class="sec">Input Transaksi Pembukuan</div>';
h += '<div class="grid3"><div class="fg"><label>Tanggal</label><input type="date" id="bTgl" required></div><div class="fg"><label>No. Bukti</label><input type="text" id="bBukti" placeholder="BBU-01 / BPU-01" required></div><div class="fg"><label>Jenis Transaksi</label><select id="bJenis" onchange="aturBuku()"><option value="keluar">Belanja / Pengeluaran</option><option value="masuk">Penerimaan Dana</option><option value="tarik">Tarik Tunai (Bank ke Tunai)</option><option value="pajak_pungut">Pungut Pajak (Terima)</option><option value="pajak_setor">Setor Pajak ke Kas Negara</option></select></div></div>';
h += '<div class="grid3"><div class="fg" id="gMetode"><label>Jalur Kas</label><select id="bMetode"><option value="bank">Rekening Bank</option><option value="tunai">Kas Tunai</option></select></div><div class="fg" id="gRkas"><label>Item RKAS (Realisasi &amp; ROB)</label><select id="bRkas" onchange="pilihRkas()"><option value="">-- Pilih Item RKAS --</option></select></div><div class="fg" id="gPajak" style="display:none;"><label>Pajak &amp; NTPN</label><div style="display:flex;gap:5px;"><select id="bJp"><option>PPN</option><option>PPh 21</option><option>PPh 22</option><option>PPh 23</option></select><input type="text" id="bNtpn" placeholder="NTPN"></div></div></div>';
h += '<div class="grid2"><div class="fg"><label>Uraian</label><input type="text" id="bUraian" required></div><div class="fg"><label>Nominal (Rp)</label><input type="number" id="bNominal" min="1" required></div></div><button type="submit" class="btn btn-blue">Simpan Transaksi ke Firebase</button></form></div>';
h += '<div class="tabs no-print"><button type="button" class="t-btn active" onclick="gantiBuku(\'bku\',this)">Kas Umum</button><button type="button" class="t-btn" onclick="gantiBuku(\'pajak\',this)">Buku Pajak</button><button type="button" class="t-btn" onclick="gantiBuku(\'bank\',this)">Buku Bank</button><button type="button" class="t-btn" onclick="gantiBuku(\'realisasi\',this)">Realisasi</button><button type="button" class="t-btn" onclick="gantiBuku(\'rob\',this)">ROB</button></div><div class="box" id="cetakBuku"></div></section>';

h += '<section id="p5" class="page"><div class="tabs no-print"><button type="button" class="t-btn active" onclick="gantiSpjTab(\'spj1\',this)">A. Barang &amp; Foto</button><button type="button" class="t-btn" onclick="gantiSpjTab(\'spj2\',this)">B. Upah &amp; Daftar Hadir</button><button type="button" class="t-btn" onclick="gantiSpjTab(\'spj3\',this)">C. Perjalanan Dinas</button></div>';
h += '<div id="spj1" class="box no-print"><div class="grid3"><div class="fg"><label>No. Bukti</label><input type="text" id="sNo" value="BPU-01"></div><div class="fg"><label>Tanggal</label><input type="date" id="sTgl"></div><div class="fg"><label>Nama Toko</label><input type="text" id="sToko"></div><div class="fg"><label>Pemilik/Kurir</label><input type="text" id="sPemilik"></div><div class="fg"><label>Keperluan</label><input type="text" id="sPerlu"></div><div class="fg"><label>Foto (Maks 3)</label><input type="file" accept="image/*" multiple onchange="muatFoto(event)"></div></div>';
h += '<div class="fg"><label>Rincian Barang (Nama | Vol | Satuan | Harga)</label><textarea id="sBarang" placeholder="Kertas HVS | 5 | Rim | 55000"></textarea></div>';
h += '<div style="display:flex;gap:6px;flex-wrap:wrap;"><button type="button" class="btn btn-blue" onclick="buatSpj(\'kwitansi\')">Kwitansi</button><button type="button" class="btn btn-teal" onclick="buatSpj(\'nota\')">Nota Pesanan</button><button type="button" class="btn btn-dark" onclick="buatSpj(\'bap\')">BA Pemeriksa</button><button type="button" class="btn btn-dark" onclick="buatSpj(\'bast\')">BA Penerima</button><button type="button" class="btn btn-amber" onclick="buatSpj(\'foto\')">Foto</button></div></div>';
h += '<div id="spj2" class="box no-print" style="display:none;"><div class="grid3"><div class="fg"><label>Pekerjaan Pemeliharaan</label><input type="text" id="uKerja"></div><div class="fg"><label>Periode</label><input type="text" id="uPeriode"></div><div class="fg"><label>Hari Kerja</label><input type="number" id="uHari" value="6"></div></div>';
h += '<div class="fg"><label>Daftar Pekerja (Nama | Jabatan | Upah/Hari | Hadir)</label><textarea id="uData" placeholder="Budi | Tukang | 150000 | 6"></textarea></div>';
h += '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-blue" onclick="buatSpj(\'upah\')">Pembayaran Upah</button><button type="button" class="btn btn-teal" onclick="buatSpj(\'hadir\')">Daftar Hadir</button></div></div>';
h += '<div id="spj3" class="box no-print" style="display:none;"><div class="grid3"><div class="fg"><label>Maksud Perjadin</label><input type="text" id="pMaksud"></div><div class="fg"><label>Tujuan</label><input type="text" id="pTujuan"></div><div class="fg"><label>Tanggal</label><input type="text" id="pTgl"></div></div>';
h += '<div class="fg"><label>Pelaksana (Nama | NIP/Jabatan | Transport | Uang Harian | Inap)</label><textarea id="pData" placeholder="Ani | Bendahara | 150000 | 200000 | 0"></textarea></div>';
h += '<div style="display:flex;gap:6px;"><button type="button" class="btn btn-blue" onclick="buatSpj(\'sppd\')">Rincian Perjadin</button><button type="button" class="btn btn-teal" onclick="buatSpj(\'bayar_sppd\')">Daftar Pembayaran</button></div></div>';
h += '<div class="box" id="cetakSpj"><p class="ctr" style="color:var(--mt);">Isi form di atas lalu klik jenis dokumen SPJ untuk dicetak.</p></div></section>';
m.innerHTML = h;
firebase.initializeApp({
  apiKey: "AIzaSyDyL-B8p4qvyNnCO-YxHY4tmold09419IU",
  authDomain: "bosp-sdn-4-pulubala." + "firebaseapp." + "com",
  projectId: "bosp-sdn-4-pulubala",
  storageBucket: "bosp-sdn-4-pulubala." + "firebasestorage." + "app",
  messagingSenderId: "741223287013",
  appId: "1:741223287013:web:39b2c761d0373a3074ec0c"
});

var db = firebase.firestore(), sek = {}, rkas = new Array(), buku = new Array(), tabBuku = 'bku', fotos = new Array();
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
db.collection('bosp_rkas').onSnapshot(function(s) {
  rkas = new Array();
  s.forEach(function(d) { var x = d.data(); x.docId = d.id; rkas.push(x); });
  isiDropRkas(); renderRkas(); renderBuku();
});
db.collection('bosp_buku').onSnapshot(function(s) {
  buku = new Array();
  s.forEach(function(d) { var x = d.data(); x.docId = d.id; buku.push(x); });
  renderBuku();
});

function simpanSekolah(e) {
  e.preventDefault();
  sek = { nama: sNama.value, alamat: sAlamat.value, npsn: sNpsn.value, status: sStatus.value, tahun: sTahun.value, pagu: Number(sPagu.value) || 0, kepsek: sKepsek.value, nipKepsek: sNipKepsek.value, bendahara: sBendahara.value, nipBendahara: sNipBendahara.value, pemeriksa: sPemeriksa.value, nipPemeriksa: sNipPemeriksa.value, penerima: sPenerima.value, nipPenerima: sNipPenerima.value, komite: sKomite.value };
  db.collection('bosp_profil').doc('sdn4_pulubala').set(sek).then(function() { notif('Data Sekolah tersimpan ke Cloud!'); });
}

function muatSekolah() {
  var map = { sNama: 'nama', sAlamat: 'alamat', sNpsn: 'npsn', sStatus: 'status', sTahun: 'tahun', sPagu: 'pagu', sKepsek: 'kepsek', sNipKepsek: 'nipKepsek', sBendahara: 'bendahara', sNipBendahara: 'nipBendahara', sPemeriksa: 'pemeriksa', sNipPemeriksa: 'nipPemeriksa', sPenerima: 'penerima', sNipPenerima: 'nipPenerima', sKomite: 'komite' };
  for (var k in map) if (sek[map[k]]) document.getElementById(k).value = sek[map[k]];
  if (sek.nama) {
    lblSekolah.textContent = sek.nama.toUpperCase();
    lblSub.textContent = 'NPSN: ' + (sek.npsn || '-') + ' | TA ' + (sek.tahun || '2026') + ' | Pagu: ' + rp(sek.pagu) + ' | Pemeriksa: ' + (sek.pemeriksa || '-') + ' | Penerima: ' + (sek.penerima || '-') + ' | Komite: ' + (sek.komite || '-');
  }
}

function hitungRkas() {
  var t = (Number(rVol.value) || 0) * (Number(rHarga.value) || 0);
  rPrev.textContent = rp(t); rT1.value = Math.floor(t / 2); rT2.value = t - Math.floor(t / 2);
}

function simpanRkas(e) {
  e.preventDefault();
  var v = Number(rVol.value) || 1, h = Number(rHarga.value) || 0;
  db.collection('bosp_rkas').add({ id: Date.now(), rapor: rRapor.value, benahi: rBenahi.value, standar: rStandar.value, komponen: rKomponen.value, rob: rRob.value, uraian: rUraian.value, vol: v, satuan: rSatuan.value, harga: h, total: v * h, t1: Number(rT1.value) || 0, t2: Number(rT2.value) || 0 }).then(function() {
    rUraian.value = ''; rHarga.value = ''; rPrev.textContent = 'Rp 0'; notif('Item RKAS tersimpan ke Cloud!');
  });
}

function hapusRkas(id) { if (confirm('Hapus item RKAS ini?')) db.collection('bosp_rkas').doc(id).delete(); }
function kop() { return '<div class="kop"><h3>' + (sek.nama || 'SDN 4 PULUBALA').toUpperCase() + '</h3><p style="font-size:.76rem;">NPSN: ' + (sek.npsn || '-') + ' | Alamat: ' + (sek.alamat || '-') + ' | TA ' + (sek.tahun || '2026') + '</p></div>'; }
function ttd3() { return '<div class="ttd3"><div>Mengetahui,<br>Kepala Sekolah<br><br><br><br><strong>' + (sek.kepsek || '................') + '</strong><br>NIP. ' + (sek.nipKepsek || '-') + '</div><div>Menyetujui,<br>Ketua Komite<br><br><br><br><strong>' + (sek.komite || '................') + '</strong></div><div>Bendahara BOSP<br><br><br><br><br><strong>' + (sek.bendahara || '................') + '</strong><br>NIP. ' + (sek.nipBendahara || '-') + '</div></div>'; }

function renderRkas() {
  var tot = rkas.reduce(function(a, b) { return a + b.total; }, 0);
  rkPagu.textContent = rp(sek.pagu); rkTotal.textContent = rp(tot); rkSisa.textContent = rp((sek.pagu || 0) - tot);
  var r = rkas.map(function(x, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td><strong>' + x.rapor + '</strong><br><small>' + x.benahi + '</small></td><td>' + x.standar + '<br><small style="color:#0f766e">' + x.komponen + '</small></td><td>' + x.uraian + '<br><small>' + x.rob + '</small></td><td class="ctr">' + x.vol + ' ' + x.satuan + '</td><td class="num">' + rp(x.harga) + '</td><td class="num">' + rp(x.t1) + '</td><td class="num">' + rp(x.t2) + '</td><td class="num"><strong>' + rp(x.total) + '</strong></td><td class="no-print"><button class="btn-del" onclick="hapusRkas(\'' + x.docId + '\')">X</button></td></tr>'; }).join('');
  cetakRkas.innerHTML = kop() + '<h4 class="ctr">KERTAS KERJA RKAS</h4><table><thead><tr><th>No</th><th>Rapor &amp; Benahi</th><th>Standar &amp; Komponen</th><th>Uraian &amp; ROB</th><th>Vol</th><th>Harga</th><th>T1</th><th>T2</th><th>Jumlah</th><th class="no-print">Aksi</th></tr></thead><tbody>' + (r || '<tr><td colspan="10" class="ctr">Belum ada data RKAS.</td></tr>') + '</tbody></table>' + ttd3();
}

function aturBuku() {
  var j = bJenis.value;
  gMetode.style.display = (j === 'keluar' || j === 'masuk') ? 'block' : 'none';
  gRkas.style.display = (j === 'keluar') ? 'block' : 'none';
  gPajak.style.display = j.startsWith('pajak') ? 'block' : 'none';
}

function isiDropRkas() {
  bRkas.innerHTML = '<option value="">-- Pilih Item RKAS --</option>' + rkas.map(function(x) { return '<option value="' + x.id + '">[' + x.standar.substring(0, 2) + '] ' + x.uraian + ' (' + rp(x.total) + ')</option>'; }).join('');
}

function pilihRkas() {
  var it = rkas.find(function(x) { return x.id === Number(bRkas.value); });
  if (it) { bUraian.value = it.uraian + ' (' + it.vol + ' ' + it.satuan + ')'; bNominal.value = it.total; }
}

function gantiBuku(t, b) {
  tabBuku = t;
  document.querySelectorAll('#p4 .t-btn').forEach(function(x) { x.classList.remove('active'); });
  b.classList.add('active'); renderBuku();
}

function simpanBuku(e) {
  e.preventDefault();
  var it = rkas.find(function(x) { return x.id === Number(bRkas.value); });
  db.collection('bosp_buku').add({ id: Date.now(), tgl: bTgl.value, bukti: bBukti.value, jenis: bJenis.value, metode: bMetode.value, rkasId: it ? it.id : null, standar: it ? it.standar : 'Non-RKAS', rob: it ? it.rob : '5.1.02 - Belanja Barang dan Jasa', jp: bJp.value, ntpn: bNtpn.value, uraian: bUraian.value, nominal: Number(bNominal.value) || 0 }).then(function() {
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
    var s = 0, r = urut.map(function(t) { var d = (t.jenis === 'masuk' || t.jenis === 'pajak_pungut') ? t.nominal : 0, k = (t.jenis === 'keluar' || t.jenis === 'pajak_setor') ? t.nominal : 0; s += (d - k); return '<tr><td>' + t.tgl + '</td><td><strong>' + t.bukti + '</strong></td><td>' + t.uraian + '</td><td>' + t.jenis.toUpperCase() + '</td><td class="num">' + (d ? rp(d) : '-') + '</td><td class="num">' + (k ? rp(k) : '-') + '</td><td class="num"><strong>' + rp(s) + '</strong></td><td class="no-print"><button class="btn-del" onclick="hapusBuku(\'' + t.docId + '\')">X</button></td></tr>'; }).join('');
    cetakBuku.innerHTML = kop() + '<h4 class="ctr">BUKU KAS UMUM (BKU)</h4>' + buatTabel(['Tanggal','Bukti','Uraian','Jenis','Terima','Keluar','Saldo','Aksi'], r || '<tr><td colspan="8" class="ctr">Belum ada data.</td></tr>') + ttd3();
  } else if (tabBuku === 'pajak') {
    var s = 0, r = urut.filter(function(t) { return t.jenis.startsWith('pajak'); }).map(function(t) { var p = t.jenis === 'pajak_pungut' ? t.nominal : 0, st2 = t.jenis === 'pajak_setor' ? t.nominal : 0; s += (p - st2); return '<tr><td>' + t.tgl + '</td><td>' + t.bukti + '</td><td><strong>' + t.jp + '</strong></td><td>' + t.uraian + '</td><td>' + (t.ntpn || '-') + '</td><td class="num">' + (p ? rp(p) : '-') + '</td><td class="num">' + (st2 ? rp(st2) : '-') + '</td><td class="num"><strong>' + rp(s) + '</strong></td></tr>'; }).join('');
    cetakBuku.innerHTML = kop() + '<h4 class="ctr">BUKU PEMBANTU PAJAK</h4>' + buatTabel(['Tanggal','Bukti','Jenis','Uraian','NTPN','Pungut','Setor','Saldo'], r || '<tr><td colspan="8" class="ctr">Belum ada data pajak.</td></tr>') + ttd3();
  } else if (tabBuku === 'bank') {
    var s = 0, r = urut.filter(function(t) { return t.metode === 'bank' || t.jenis === 'tarik'; }).map(function(t) { var d = t.jenis === 'masuk' ? t.nominal : 0, k = (t.jenis === 'keluar' || t.jenis === 'tarik') ? t.nominal : 0; s += (d - k); return '<tr><td>' + t.tgl + '</td><td>' + t.bukti + '</td><td>' + t.uraian + '</td><td class="num">' + (d ? rp(d) : '-') + '</td><td class="num">' + (k ? rp(k) : '-') + '</td><td class="num"><strong>' + rp(s) + '</strong></td></tr>'; }).join('');
    cetakBuku.innerHTML = kop() + '<h4 class="ctr">BUKU PEMBANTU BANK</h4>' + buatTabel(['Tanggal','Bukti','Uraian','Terima','Keluar','Saldo Bank'], r || '<tr><td colspan="6" class="ctr">Belum ada mutasi bank.</td></tr>') + ttd3();
  } else if (tabBuku === 'realisasi') {
    var r = rkas.map(function(x, i) { var rl = urut.filter(function(b) { return b.jenis === 'keluar' && b.rkasId === x.id; }).reduce(function(a, b) { return a + b.nominal; }, 0), ss = x.total - rl, pc = x.total > 0 ? ((rl / x.total) * 100).toFixed(1) : 0; return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + x.standar + '</td><td>' + x.uraian + '</td><td class="num">' + rp(x.total) + '</td><td class="num">' + rp(rl) + '</td><td class="num">' + rp(ss) + '</td><td class="num">' + pc + '%</td></tr>'; }).join('');
    cetakBuku.innerHTML = kop() + '<h4 class="ctr">REALISASI ANGGARAN</h4>' + buatTabel(['No','Standar','Uraian','Anggaran','Realisasi','Sisa','%'], r || '<tr><td colspan="7" class="ctr">Belum ada data RKAS.</td></tr>') + ttd3();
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

function muatFoto(e) {
  fotos = [];
  Array.from(e.target.files).slice(0, 3).forEach(function(f) { var r = new FileReader(); r.onload = function(v) { fotos.push(v.target.result); }; r.readAsDataURL(f); });
  notif('Foto siap dicetak!');
}

function buatSpj(tp) {
  var no = sNo.value || 'BPU-01', tgl = sTgl.value, toko = sToko.value || 'Penyedia', pemilik = sPemilik.value || '................', perlu = sPerlu.value || 'Operasional Sekolah', items = [], tot = 0;
  sBarang.value.trim().split('\n').forEach(function(l) {
    if (!l.trim()) return;
    var p = l.split('|').map(function(x) { return x.trim(); });
    var v = Number(p[1]) || 1, h = Number(p[3]) || 0, sub = v * h; tot += sub;
    items.push({ nm: p[0] || '-', v: v, sat: p[2] || 'Unit', h: h, sub: sub });
  });
  if (tp === 'kwitansi') {
    cetakSpj.innerHTML = kop() + '<h4 class="ctr">KWITANSI PEMBAYARAN</h4><p>No: ' + no + '</p>' + buatTabel(['Keterangan','Rincian'], '<tr><td>Terima Dari</td><td>Bendahara BOSP ' + (sek.nama || '') + '</td></tr><tr><td>Terbilang</td><td><strong>' + terbilang(tot) + ' Rupiah</strong></td></tr><tr><td>Keperluan</td><td>' + perlu + ' (' + toko + ')</td></tr>') + '<div style="margin:10px 0;padding:8px 12px;border:2px solid #000;display:inline-block;font-weight:700;">Jumlah: ' + rp(tot) + '</div><div class="ttd3"><div>Setuju Dibayar,<br>Kepala Sekolah<br><br><br><br><strong>' + (sek.kepsek || '................') + '</strong><br>NIP. ' + (sek.nipKepsek || '-') + '</div><div>Lunas Tgl ' + tgl + ',<br>Bendahara BOSP<br><br><br><br><strong>' + (sek.bendahara || '................') + '</strong><br>NIP. ' + (sek.nipBendahara || '-') + '</div><div>Penerima,<br>' + toko + '<br><br><br><br><strong>' + pemilik + '</strong></div></div>';
  } else if (tp === 'nota') {
    var r = items.map(function(x, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + x.nm + '</td><td class="ctr">' + x.v + ' ' + x.sat + '</td><td class="num">' + rp(x.h) + '</td><td class="num">' + rp(x.sub) + '</td></tr>'; }).join('') + '<tr><th colspan="4" class="num">TOTAL</th><th class="num">' + rp(tot) + '</th></tr>';
    cetakSpj.innerHTML = kop() + '<h4 class="ctr">NOTA PESANAN</h4><p>No: ' + no + ' | Tgl: ' + tgl + ' | Kepada: <strong>' + toko + '</strong></p>' + buatTabel(['No','Barang','Vol','Harga','Jumlah'], r) + '<div class="ttd2"><div>Penyedia,<br>' + toko + '<br><br><br><br><strong>' + pemilik + '</strong></div><div>Pemesan,<br>Kepala Sekolah<br><br><br><br><strong>' + (sek.kepsek || '................') + '</strong></div></div>';
  } else if (tp === 'bap') {
    var r = items.map(function(x, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + x.nm + '</td><td class="ctr">' + x.v + ' ' + x.sat + '</td><td class="ctr">Baik/Sesuai</td></tr>'; }).join('');
    cetakSpj.innerHTML = kop() + '<h4 class="ctr">BERITA ACARA PEMERIKSAAN BARANG</h4><p>Tgl ' + tgl + ', Pemeriksa Barang (<strong>' + (sek.pemeriksa || '................') + '</strong>) telah memeriksa barang dari <strong>' + toko + '</strong>:</p>' + buatTabel(['No','Barang','Jumlah','Kondisi'], r) + '<div class="ttd2"><div>Penyedia,<br>' + toko + '<br><br><br><br><strong>' + pemilik + '</strong></div><div>Pemeriksa Barang,<br><br><br><br><br><strong>' + (sek.pemeriksa || '................') + '</strong><br>NIP. ' + (sek.nipPemeriksa || '-') + '</div></div>';
  } else if (tp === 'bast') {
    var r = items.map(function(x, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + x.nm + '</td><td class="ctr">' + x.v + ' ' + x.sat + '</td><td class="num">' + rp(x.sub) + '</td></tr>'; }).join('') + '<tr><th colspan="3" class="num">TOTAL</th><th class="num">' + rp(tot) + '</th></tr>';
    cetakSpj.innerHTML = kop() + '<h4 class="ctr">BERITA ACARA PENERIMAAN BARANG</h4><p>Tgl ' + tgl + ', diterima barang dari <strong>' + toko + '</strong> oleh Penerima Barang (<strong>' + (sek.penerima || '................') + '</strong>):</p>' + buatTabel(['No','Barang','Vol','Nilai'], r) + '<div class="ttd3"><div>Menyerahkan,<br>' + toko + '<br><br><br><br><strong>' + pemilik + '</strong></div><div>Penerima Barang,<br><br><br><br><br><strong>' + (sek.penerima || '................') + '</strong><br>NIP. ' + (sek.nipPenerima || '-') + '</div><div>Kepala Sekolah,<br><br><br><br><br><strong>' + (sek.kepsek || '................') + '</strong></div></div>';
  } else if (tp === 'foto') {
    var im = fotos.map(function(s, i) { return '<div class="f-card"><img src="' + s + '"><p style="font-size:.75rem;">Foto ' + (i + 1) + ': ' + perlu + '</p></div>'; }).join('');
    cetakSpj.innerHTML = kop() + '<h4 class="ctr">DOKUMENTASI FOTO</h4><p class="ctr">' + perlu + ' (' + tgl + ')</p><div class="f-grid">' + (im || 'Belum ada foto.') + '</div>' + ttd3();
  } else if (tp === 'upah' || tp === 'hadir') {
    var krj = uKerja.value || 'Pemeliharaan', per = uPeriode.value || '-', jh = Number(uHari.value) || 6, pk = [], tu = 0;
    uData.value.trim().split('\n').forEach(function(l) {
      if (!l.trim()) return;
      var p = l.split('|').map(function(x) { return x.trim(); });
      var u = Number(p[2]) || 0, h = Number(p[3]) || jh, s = u * h; tu += s;
      pk.push({ nm: p[0] || '-', jb: p[1] || 'Pekerja', u: u, h: h, s: s });
    });
    if (tp === 'upah') {
      var r = pk.map(function(p, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + p.nm + '</td><td>' + p.jb + '</td><td class="ctr">' + p.h + ' Hr</td><td class="num">' + rp(p.u) + '</td><td class="num"><strong>' + rp(p.s) + '</strong></td><td style="height:28px;">' + (i + 1) + '. ......</td></tr>'; }).join('') + '<tr><th colspan="5" class="num">TOTAL</th><th class="num">' + rp(tu) + '</th><th></th></tr>';
      cetakSpj.innerHTML = kop() + '<h4 class="ctr">PEMBAYARAN UPAH KERJA PEMELIHARAAN</h4><p>Pekerjaan: ' + krj + ' | Periode: ' + per + '</p>' + buatTabel(['No','Nama','Jabatan','Hadir','Upah','Jumlah','TTD'], r) + ttd3();
    } else {
      var cols = ['No','Nama','Jabatan']; for (var d = 1; d <= jh; d++) cols.push('H' + d); cols.push('Tot');
      var r = pk.map(function(p, i) { var td = ''; for (var d = 1; d <= jh; d++) td += '<td class="ctr">' + (d <= p.h ? '&check;' : '-') + '</td>'; return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + p.nm + '</td><td>' + p.jb + '</td>' + td + '<td class="ctr"><strong>' + p.h + '</strong></td></tr>'; }).join('');
      cetakSpj.innerHTML = kop() + '<h4 class="ctr">DAFTAR HADIR PEKERJA</h4><p>Pekerjaan: ' + krj + ' | Periode: ' + per + '</p>' + buatTabel(cols, r) + ttd3();
    }
  } else if (tp === 'sppd' || tp === 'bayar_sppd') {
    var mk = pMaksud.value || 'Perjalanan Dinas', tj = pTujuan.value || '-', tg = pTgl.value || '-', pl = new Array(), tpd = 0;
    pData.value.trim().split('\n').forEach(function(l) {
      if (!l.trim()) return;
      var p = l.split('|').map(function(x) { return x.trim(); });
      var tr = Number(p.at(2)) || 0, uh = Number(p.at(3)) || 0, pg = Number(p.at(4)) || 0, s = tr + uh + pg; tpd += s;
      pl.push({ nm: p.at(0) || '-', jb: p.at(1) || '-', tr: tr, uh: uh, pg: pg, s: s });
    });
    if (tp === 'sppd') {
      var r = pl.map(function(p, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td><strong>' + p.nm + '</strong><br><small>' + p.jb + '</small></td><td>' + tj + '</td><td>' + tg + '</td><td class="num">' + rp(p.tr) + '</td><td class="num">' + rp(p.uh) + '</td><td class="num">' + rp(p.pg) + '</td><td class="num"><strong>' + rp(p.s) + '</strong></td></tr>'; }).join('') + '<tr><th colspan="7" class="num">TOTAL</th><th class="num">' + rp(tpd) + '</th></tr>';
      cetakSpj.innerHTML = kop() + '<h4 class="ctr">RINCIAN PERJALANAN DINAS</h4><p>Maksud: ' + mk + '</p>' + buatTabel(new Array('No','Nama','Tujuan','Tgl','Transport','Uang Harian','Inap','Jumlah'), r) + ttd3();
    } else {
      var r = pl.map(function(p, i) { return '<tr><td class="ctr">' + (i + 1) + '</td><td>' + p.nm + '</td><td>' + p.jb + '</td><td class="num">' + rp(p.tr) + '</td><td class="num">' + rp(p.uh + p.pg) + '</td><td class="num"><strong>' + rp(p.s) + '</strong></td><td style="height:28px;">' + (i + 1) + '. ......</td></tr>'; }).join('') + '<tr><th colspan="5" class="num">TOTAL</th><th class="num">' + rp(tpd) + '</th><th></th></tr>';
      cetakSpj.innerHTML = kop() + '<h4 class="ctr">DAFTAR PEMBAYARAN PERJALANAN DINAS</h4><p>Kegiatan: ' + mk + ' | Tujuan: ' + tj + ' (' + tg + ')</p>' + buatTabel(new Array('No','Nama','Jabatan','Transport','Harian &amp; Inap','Jumlah','TTD'), r) + ttd3();
    }
  }
}

function eksporCSV() {
  var c = 'Tanggal;Bukti;Jenis;Metode;Standar;Uraian;Nominal\n';
  buku.forEach(function(t) { c += t.tgl + ';"' + t.bukti + '";' + t.jenis + ';' + t.metode + ';"' + t.standar + '";"' + t.uraian + '";' + t.nominal + '\n'; });
  var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([c], { type: 'text/csv;charset=utf-8;' })); a.download = 'Laporan_BOSP_SDN4Pulubala.csv'; a.click();
}
