function showPage(pageId) {
    // Tüm sayfaları gizle
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Sadece tıklanan sayfayı aktif et
    const activePage = document.getElementById(pageId);
    if (activePage) {
        activePage.classList.add('active');
        // Sayfa değiştiğinde en yukarı kaydır
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}