let daftarPasien = [
  { antrean: 'U-001', rm: 'RM-202601', nama: 'Siti Aminah', jenis: 'BPJS Kesehatan', poli: 'Poli Umum', status: 'Diperiksa', waktu: '08:15 WIB' },
  { antrean: 'G-001', rm: 'RM-202602', nama: 'Ahmad Fauzi', jenis: 'UHC Kota Semarang', poli: 'Poli Gigi & Mulut', status: 'Menunggu', waktu: '08:30 WIB' },
  { antrean: 'L-001', rm: 'RM-202603', nama: 'Sri Wahyuni', jenis: 'BPJS Kesehatan', poli: 'Poli Lansia', status: 'Selesai', waktu: '08:05 WIB' }
];

const kodePoli = {
  'Poli Umum': 'U',
  'Poli Gigi & Mulut': 'G',
  'Poli KIA / KB': 'K',
  'Poli Lansia': 'L',
  'Poli MTBS / Anak': 'A'
};

const formPasien = document.getElementById('formPasien');
const tabelPasien = document.getElementById('tabelPasien');
const cariPasien = document.getElementById('cariPasien');
const filterStatus = document.getElementById('filterStatus');

function perbaruiStatistik() {
  document.getElementById('statTotal').textContent = daftarPasien.length;
  document.getElementById('statMenunggu').textContent = daftarPasien.filter(p => p.status === 'Menunggu').length;
  document.getElementById('statDiperiksa').textContent = daftarPasien.filter(p => p.status === 'Diperiksa').length;
  document.getElementById('statSelesai').textContent = daftarPasien.filter(p => p.status === 'Selesai').length;
}

function renderTabel() {
  const kataKunci = cariPasien.value.toLowerCase();
  const statusPilihan = filterStatus.value;
  tabelPasien.innerHTML = '';

  const hasilFilter = daftarPasien.filter(p => {
    const cocokNama = p.nama.toLowerCase().includes(kataKunci) || p.rm.toLowerCase().includes(kataKunci) || p.antrean.toLowerCase().includes(kataKunci);
    const cocokStatus = statusPilihan === 'Semua' || p.status === statusPilihan;
    return cocokNama && cocokStatus;
  });

  hasilFilter.forEach((pasien) => {
    const indexAsli = daftarPasien.indexOf(pasien);
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td><strong>${pasien.antrean}</strong><br><small style="color:#64748b">${pasien.rm}</small></td>
      <td>${pasien.nama}<br><small style="color:#64748b">${pasien.jenis}</small></td>
      <td>${pasien.poli}</td>
      <td><span class="badge badge-${pasien.status}">${pasien.status}</span></td>
      <td>
        <button class="btn-aksi btn-print" onclick="bukaStruk(${indexAsli})">Cetak</button>
        ${pasien.status !== 'Selesai' ? `<button class="btn-aksi btn-next" onclick="ubahStatus(${indexAsli})">Lanjut</button>` : ''}
        <button class="btn-aksi btn-del" onclick="hapusPasien(${indexAsli})">Hapus</button>
      </td>
    `;
    tabelPasien.appendChild(tr);
  });

  perbaruiStatistik();
}

formPasien.addEventListener('submit', function(e) {
  e.preventDefault();
  const poliTerpilih = document.getElementById('poli').value;
  const awalan = kodePoli[poliTerpilih] || 'P';
  const jumlahDiPoli = daftarPasien.filter(p => p.poli === poliTerpilih).length + 1;
  const nomorAntrean = `${awalan}-${String(jumlahDiPoli).padStart(3, '0')}`;
  const nomorRM = `RM-2026${String(daftarPasien.length + 1).padStart(2, '0')}`;
  const jamSekarang = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) + ' WIB';

  const pasienBaru = {
    antrean: nomorAntrean,
    rm: nomorRM,
    nama: document.getElementById('nama').value.trim(),
    jenis: document.getElementById('jenisPasien').value,
    poli: poliTerpilih,
    status: 'Menunggu',
    waktu: jamSekarang
  };

  daftarPasien.unshift(pasienBaru);
  formPasien.reset();
  renderTabel();
  bukaStruk(0);
});

window.bukaStruk = function(index) {
  const p = daftarPasien[index];
  document.getElementById('cetakNomor').textContent = p.antrean;
  document.getElementById('cetakPoli').textContent = p.poli;
  document.getElementById('cetakNama').textContent = p.nama;
  document.getElementById('cetakRM').textContent = p.rm;
  document.getElementById('cetakJenis').textContent = p.jenis;
  document.getElementById('cetakWaktu').textContent = p.waktu;
  document.getElementById('modalAntrean').classList.remove('hidden');
};

window.tutupModal = function() {
  document.getElementById('modalAntrean').classList.add('hidden');
};

window.ubahStatus = function(index) {
  const urutan = ['Menunggu', 'Diperiksa', 'Selesai'];
  const saatIni = urutan.indexOf(daftarPasien[index].status);
  if (saatIni < urutan.length - 1) {
    daftarPasien[index].status = urutan[saatIni + 1];
    renderTabel();
  }
};

window.hapusPasien = function(index) {
  daftarPasien.splice(index, 1);
  renderTabel();
};

cariPasien.addEventListener('input', renderTabel);
filterStatus.addEventListener('change', renderTabel);

renderTabel();
