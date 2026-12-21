const items = document.querySelectorAll('.things');

function closeAllItems() {
  items.forEach(item => {
    item.classList.remove('active');
  });
}

items.forEach(item => {
  item.addEventListener('click', () => {
    const isAlreadyActive = item.classList.contains('active');
    closeAllItems();
    if (!isAlreadyActive) {
      item.classList.add('active');
    }
  });

  item.addEventListener('mouseenter', () => {
    closeAllItems();
    item.classList.add('active');
  });
});

const container = document.querySelector('.timeline-container');
container.addEventListener('mouseleave', () => {
  closeAllItems();
});