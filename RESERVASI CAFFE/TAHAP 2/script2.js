$(document).ready(function() {
  let reservasiData = [];
  let editIndex = -1;

  // Fungsi untuk render tabel
  function renderTable() {
    let html = '';
    
    if (reservasiData.length === 0) {
      html = '<tr><td colspan="8" class="empty-state"><strong>Belum ada data reservasi</strong><br>Silakan tambahkan reservasi baru menggunakan form di atas</td></tr>';
    } else {
      reservasiData.forEach(function(item, index) {
        html += '<tr>';
        html += '<td>' + (index + 1) + '</td>';
        html += '<td>' + item.nama + '</td>';
        html += '<td>' + item.telepon + '</td>';
        html += '<td>' + item.tanggal + '</td>';
        html += '<td>' + item.waktu + '</td>';
        html += '<td>' + item.jumlah + ' orang</td>';
        html += '<td><span class="status-badge status-' + item.status + '">' + (item.status === 'pending' ? 'Pending' : 'Confirmed') + '</span></td>';
        html += '<td>';
        html += '<button class="btn-edit" data-index="' + index + '">Edit</button>';
        html += '<button class="btn-hapus" data-index="' + index + '">Hapus</button>';
        html += '</td>';
        html += '</tr>';
      });
    }
    
    $('#tableBody').html(html);
  }

  // Event: Submit Form
  $('#formReservasi').submit(function(e) {
    e.preventDefault();
    
    let data = {
      nama: $('#nama').val(),
      telepon: $('#telepon').val(),
      tanggal: $('#tanggal').val(),
      waktu: $('#waktu').val(),
      jumlah: $('#jumlah').val(),
      status: 'pending'
    };

    if (editIndex === -1) {
      // Tambah data baru
      reservasiData.push(data);
    } else {
      // Update data
      reservasiData[editIndex] = data;
      editIndex = -1;
      $('#btnSubmit').text('+ Tambah Reservasi');
    }

    renderTable();
    $('#formReservasi')[0].reset();
  });

  // Event: Reset Form
  $('#btnReset').click(function() {
    $('#formReservasi')[0].reset();
    editIndex = -1;
    $('#btnSubmit').text('+ Tambah Reservasi');
  });

  // Event: Edit Data
  $(document).on('click', '.btn-edit', function() {
    let index = $(this).data('index');
    let data = reservasiData[index];
    
    $('#nama').val(data.nama);
    $('#telepon').val(data.telepon);
    $('#tanggal').val(data.tanggal);
    $('#waktu').val(data.waktu);
    $('#jumlah').val(data.jumlah);
    
    editIndex = index;
    $('#btnSubmit').text('💾 Update Reservasi');
    
    $('html, body').animate({
      scrollTop: $('.form-section').offset().top - 20
    }, 500);
  });

  // Event: Hapus Data
  $(document).on('click', '.btn-hapus', function() {
    if (confirm('Yakin ingin menghapus reservasi ini?')) {
      let index = $(this).data('index');
      reservasiData.splice(index, 1);
      renderTable();
    }
  });

  // Inisialisasi
  renderTable();
});