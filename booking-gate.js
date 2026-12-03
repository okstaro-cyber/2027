const consent = document.querySelector('#data-consent');
const channels = document.querySelector('#booking-channels');
const status = document.querySelector('#booking-status');

function updateBookingAccess() {
  channels.disabled = !consent.checked;
  status.textContent = consent.checked
    ? 'Выберите удобный мессенджер.'
    : 'Поставьте галочку согласия, чтобы открыть кнопки записи.';
}

consent.addEventListener('change', updateBookingAccess);
window.addEventListener('pageshow', updateBookingAccess);

channels.addEventListener('click', event => {
  const button = event.target.closest('button[data-href]');
  if (button && consent.checked) {
    window.location.assign(button.dataset.href);
  }
});

updateBookingAccess();
