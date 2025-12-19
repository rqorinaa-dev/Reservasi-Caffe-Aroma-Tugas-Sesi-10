$(document).ready(function() {
  // Event: Tombol Reservasi Sekarang (click)
  $('#btnReservasi').click(function() {
    $('html, body').animate({
      scrollTop: $('#formReservasi').offset().top - 50
    }, 1000);
    $('#formReservasi').show();
    $('#infoBox').addClass('show');
  });

  // Event: Hover pada Menu Card
  $('.menu-card').hover(
    function() {
      $(this).css('background', '#fff8f0');
    },
    function() {
      $(this).css('background', 'white');
    }
  );

  // Event: Focus pada input form
  $('.form-group input, .form-group select').focus(function() {
    $(this).parent().css('transform', 'scale(1.02)');
    $(this).parent().css('transition', 'all 0.3s ease');
  });

  // Event: Blur pada input form
  $('.form-group input, .form-group select').blur(function() {
    $(this).parent().css('transform', 'scale(1)');
  });

  // Event: Submit form (mencegah submit default)
  $('#reservationForm').submit(function(e) {
    e.preventDefault();
    
    var nama = $('#nama').val();
    var telepon = $('#telepon').val();
    var tanggal = $('#tanggal').val();
    var waktu = $('#waktu').val();
    var jumlah = $('#jumlah').val();

    $('#infoBox').html(
      '<strong>✓ Berhasil!</strong><br>' +
      'Reservasi atas nama <strong>' + nama + '</strong> telah dicatat.<br>' +
      'Tanggal: ' + tanggal + ' | Waktu: ' + waktu + ' | Jumlah: ' + jumlah + ' orang'
    );
    $('#infoBox').css('background', '#d4edda');
    $('#infoBox').css('border-left-color', '#28a745');
    
    // Reset form
    this.reset();
  });

  // Event: Hover pada tombol submit
  $('.btn-submit').hover(
    function() {
      $(this).css('background', 'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)');
    },
    function() {
      $(this).css('background', 'linear-gradient(135deg, #ff8c42 0%, #ff6b35 100%)');
    }
  );
});