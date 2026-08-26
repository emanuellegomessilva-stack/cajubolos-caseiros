document.addEventListener('DOMContentLoaded', () => {
    // Menu Mobile
    const menuBtn = document.getElementById('menuBtn');
    const primaryNav = document.getElementById('primaryNav');

    if (menuBtn && primaryNav) {
        menuBtn.addEventListener('click', () => {
            const isExpanded = menuBtn.getAttribute('aria-expanded') === 'true';
            menuBtn.setAttribute('aria-expanded', !isExpanded);
            primaryNav.classList.toggle('active');
        });
    }

    // Filtros do Cardápio
    const filterButtons = document.querySelectorAll('.filter-btn');
    const cardProducts = document.querySelectorAll('.card-product');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            cardProducts.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
});