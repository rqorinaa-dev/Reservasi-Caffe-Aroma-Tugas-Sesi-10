$(document).ready(function() {
  let reservasiData = [];
  let editIndex = -1;

  console.log('Script loaded successfully!');

  // Fungsi untuk menampilkan notifikasi
  function showNotification(type, title, message) {
    $('#notification').removeClass('success error warning').addClass(type);
    $('#notifTitle').text(title);
    $('#notifMessage').text(message);
    $('#notification').fadeIn(400).delay(3000).fadeOut(400);
  }

  // Fungsi untuk update statistik
  function updateStats() {
    let totalPending = reservasiData.filter(item => item.status === 'pending').length;
    let totalConfirmed = reservasiData.filter(item => item.status === 'confirmed').length;
    let totalOrang = reservasiData.reduce((sum, item) => sum + parseInt(item.jumlah), 0);

    $('#totalReservasi').text(reservasiData.length);
    $('#totalPending').text(totalPending);
    $('#totalConfirmed').text(totalConfirmed);
    $('#totalOrang').text(totalOrang);
  }

  // Fungsi untuk render tabel
  function renderTable(searchTerm = '') {
    let html = '';
    let filteredData = reservasiData;

    if (searchTerm) {
      filteredData = reservasiData.filter(item => 
        item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.telepon.includes(searchTerm)
      );
    }
    
    if (filteredData.length === 0) {
      html = '<tr><td colspan="8" class="empty-state"><strong>Tidak ada data</strong><br>' + 
             (searchTerm ? 'Tidak ditemukan hasil pencarian' : 'Klik tombol "Buat Reservasi Baru" untuk menambahkan data') + 
             '</td></tr>';
    } else {
      filteredData.forEach(function(item, index) {
        let actualIndex = reservasiData.indexOf(item);
        html += '<tr data-index="' + actualIndex + '">';
        html += '<td>' + (index + 1) + '</td>';
        html += '<td>' + item.nama + '</td>';
        html += '<td>' + item.telepon + '</td>';
        html += '<td>' + item.tanggal + '</td>';
        html += '<td>' + item.waktu + '</td>';
        html += '<td>' + item.jumlah + ' orang</td>';
        html += '<td><span class="status-badge status-' + item.status + '" data-index="' + actualIndex + '">' + 
                (item.status === 'pending' ? '⏳ Pending' : '✓ Confirmed') + '</span></td>';
        html += '<td>';
        html += '<button class="btn-edit" data-index="' + actualIndex + '">✏️ Edit</button>';
        html += '<button class="btn-hapus" data-index="' + actualIndex + '">🗑️ Hapus</button>';
        html += '</td>';
        html += '</tr>';
      });
    }
    
    $('#tableBody').html(html);
    updateStats();
  }

  // Validasi form
  function validateForm() {
    let isValid = true;

    $('.form-error').hide();

    if ($('#nama').val().length < 3) {
      $('#errorNama').show();
      isValid = false;
    }

    if ($('#telepon').val().length < 10) {
      $('#errorTelepon').show();
      isValid = false;
    }

    if (!$('#tanggal').val()) {
      $('#errorTanggal').show();
      isValid = false;
    }

    if (!$('#waktu').val()) {
      $('#errorWaktu').show();
      isValid = false;
    }

    let jumlah = parseInt($('#jumlah').val());
    if (jumlah < 1 || jumlah > 20) {
      $('#errorJumlah').show();
      isValid = false;
    }

    return isValid;
  }

  // Event: Show/Hide Form dengan animasi
  $('#btnShowForm').click(function() {
    if ($('#formSection').is(':visible')) {
      $('#formSection').slideUp(500);
      $(this).text('+ Buat Reservasi Baru');
    } else {
      $('#formSection').slideDown(500, function() {
        $('html, body').animate({
          scrollTop: $('#formSection').offset().top - 20
        }, 500);
      });
      $(this).text('− Sembunyikan Form');
    }
  });

  // Event: Submit Form
  $('#formReservasi').submit(function(e) {
    e.preventDefault();
    
    if (!validateForm()) {
      showNotification('error', 'Validasi Gagal', 'Periksa kembali data yang Anda masukkan');
      return;
    }

    let data = {
      nama: $('#nama').val(),
      telepon: $('#telepon').val(),
      tanggal: $('#tanggal').val(),
      waktu: $('#waktu').val(),
      jumlah: $('#jumlah').val(),
      status: 'pending'
    };

    if (editIndex === -1) {
      reservasiData.push(data);
      showNotification('success', 'Berhasil!', 'Reservasi atas nama ' + data.nama + ' telah ditambahkan');
    } else {
      reservasiData[editIndex] = data;
      showNotification('success', 'Berhasil!', 'Data reservasi telah diperbarui');
      $('tr[data-index="' + editIndex + '"]').removeClass('editing');
      editIndex = -1;
      $('#btnSubmit').text('+ Tambah Reservasi');
    }

    renderTable();
    $('#formReservasi')[0].reset();
    $('#formSection').slideUp(500);
    $('#btnShowForm').text('+ Buat Reservasi Baru');
  });

  // Event: Reset Form
  $('#btnReset').click(function() {
    $('#formReservasi')[0].reset();
    $('.form-error').hide();
    $('tr.editing').removeClass('editing');
    editIndex = -1;
    $('#btnSubmit').text('+ Tambah Reservasi');
  });

  // Event: Edit Data dengan highlight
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
    
    $('tr.editing').removeClass('editing');
    $('tr[data-index="' + index + '"]').addClass('editing');
    
    if (!$('#formSection').is(':visible')) {
      $('#formSection').slideDown(500);
      $('#btnShowForm').text('− Sembunyikan Form');
    }
    
    $('html, body').animate({
      scrollTop: $('#formSection').offset().top - 20
    }, 500);

    showNotification('warning', 'Mode Edit', 'Anda sedang mengedit data reservasi');
  });

  // Event: Hapus Data
  $(document).on('click', '.btn-hapus', function() {
    let index = $(this).data('index');
    let nama = reservasiData[index].nama;
    
    if (confirm('Yakin ingin menghapus reservasi atas nama "' + nama + '"?')) {
      let row = $('tr[data-index="' + index + '"]');
      row.fadeOut(400, function() {
        reservasiData.splice(index, 1);
        renderTable();
        showNotification('success', 'Terhapus!', 'Reservasi telah dihapus dari sistem');
      });
    }
  });

  // Event: Toggle Status
  $(document).on('click', '.status-badge', function() {
    let index = $(this).data('index');
    reservasiData[index].status = reservasiData[index].status === 'pending' ? 'confirmed' : 'pending';
    renderTable();
    showNotification('success', 'Status Diubah', 'Status reservasi telah diperbarui');
  });

  // Event: Search dengan animasi
  $('#searchInput').on('keyup', function() {
    let searchTerm = $(this).val();
    $('#tableBody').fadeOut(200, function() {
      renderTable(searchTerm);
      $(this).fadeIn(200);
    });
  });

  // Inisialisasi
  renderTable();
});