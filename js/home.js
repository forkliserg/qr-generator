// Загрузка шрифта
const fontSelect = document.getElementById('font-select');
const savedFont = localStorage.getItem('qr-font');
if (savedFont) {
    document.documentElement.style.setProperty('--font-family', savedFont);
    fontSelect.value = savedFont;
}
fontSelect.addEventListener('change', (e) => {
    document.documentElement.style.setProperty('--font-family', e.target.value);
    localStorage.setItem('qr-font', e.target.value);
});

// Темы
const themeBtns = document.querySelectorAll('.theme-btn');
themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        themeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const theme = btn.dataset.theme;
        if (theme === 'default') {
            document.documentElement.removeAttribute('data-theme');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
        }
    });
});

// QR-код на главной
const homeQr = new QRCodeStyling({
    width: 200, height: 200,
    data: "https://github.com/forkliserg/qr-gen",
    image: "/logo.ico",
    dotsOptions: { color: "#3b82f6", type: "rounded" },
    backgroundOptions: { color: "#ffffff" },
    imageOptions: { crossOrigin: "anonymous", margin: 5, imageSize: 0.3 },
    cornersDotOptions: { type: "dot" },
    cornersSquareOptions: { type: "extra-rounded" }
});
homeQr.append(document.getElementById("home-qr"));