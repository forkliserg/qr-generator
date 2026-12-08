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

let currentLogoBase64 = "";
let currentDotStyle = "square";
let currentCornerStyle = "square";

// Генерируем в высоком разрешении для четкости, CSS масштабирует
const qrCode = new QRCodeStyling({
    width: 1024, height: 1024,
    data: "https://github.com/forkliserg",
    image: "",
    dotsOptions: { color: "#000000", type: "square" },
    backgroundOptions: { color: "#ffffff" },
    imageOptions: { crossOrigin: "anonymous", margin: 20, imageSize: 0.4 },
    cornersDotOptions: { type: "square" },
    cornersSquareOptions: { type: "square" }
});
qrCode.append(document.getElementById("qr-preview"));

const dataInput = document.getElementById('qr-data');
const dotColorInput = document.getElementById('dot-color');
const bgColorInput = document.getElementById('bg-color');
const logoInput = document.getElementById('logo-input');
const logoPreview = document.getElementById('logo-preview');
const logoImg = document.getElementById('logo-img');
const logoClear = document.getElementById('logo-clear');

function updateQR() {
    qrCode.update({
        data: dataInput.value || " ",
        image: currentLogoBase64,
        dotsOptions: { color: dotColorInput.value, type: currentDotStyle },
        backgroundOptions: { color: bgColorInput.value },
        cornersDotOptions: { type: currentCornerStyle },
        cornersSquareOptions: { type: currentCornerStyle }
    });
}

dataInput.addEventListener('input', updateQR);
dotColorInput.addEventListener('input', updateQR);
bgColorInput.addEventListener('input', updateQR);

document.getElementById('reset-dot-color').addEventListener('click', () => {
    dotColorInput.value = "#000000";
    updateQR();
});
document.getElementById('reset-bg-color').addEventListener('click', () => {
    bgColorInput.value = "#ffffff";
    updateQR();
});

document.querySelectorAll('#dot-style-picker .style-option').forEach(el => {
    el.addEventListener('click', () => {
        document.querySelectorAll('#dot-style-picker .style-option').forEach(o => o.classList.remove('active'));
        el.classList.add('active');
        currentDotStyle = el.dataset.value;
        updateQR();
    });
});

document.querySelectorAll('#corner-style-picker .style-option').forEach(el => {
    el.addEventListener('click', () => {
        document.querySelectorAll('#corner-style-picker .style-option').forEach(o => o.classList.remove('active'));
        el.classList.add('active');
        currentCornerStyle = el.dataset.value;
        updateQR();
    });
});

logoInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
            currentLogoBase64 = event.target.result;
            updateQR();
            logoImg.src = currentLogoBase64;
            logoPreview.style.display = 'flex';
        };
        reader.readAsDataURL(file);
    }
});

logoClear.addEventListener('click', () => {
    currentLogoBase64 = "";
    logoInput.value = "";
    logoPreview.style.display = 'none';
    updateQR();
});

document.getElementById('download-png').addEventListener('click', () => {
    qrCode.download({ name: "qrcode", extension: "png" });
});
document.getElementById('download-svg').addEventListener('click', () => {
    qrCode.download({ name: "qrcode", extension: "svg" });
});

document.getElementById('download-ico').addEventListener('click', async () => {
    try {
        const blob = await qrCode.getRawData("png");
        if (!blob) throw new Error("No blob");
        const icoBlob = await convertPngToIco(blob);
        const url = URL.createObjectURL(icoBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'qrcode.ico';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    } catch (e) {
        alert("Ошибка ICO. Используйте PNG или SVG.");
    }
});

async function convertPngToIco(pngBlob) {
    const pngBuffer = await pngBlob.arrayBuffer();
    const pngUint8 = new Uint8Array(pngBuffer);
    const icoHeader = new Uint8Array([0x00, 0x00, 0x01, 0x00, 0x01, 0x00]);
    const dirEntry = new Uint8Array(16);
    dirEntry[0] = 0; dirEntry[1] = 0;
    dirEntry[4] = 1; dirEntry[5] = 0;
    dirEntry[6] = 32; dirEntry[7] = 0;
    const pngSize = pngUint8.length;
    dirEntry[8] = pngSize & 0xFF;
    dirEntry[9] = (pngSize >> 8) & 0xFF;
    dirEntry[10] = (pngSize >> 16) & 0xFF;
    dirEntry[11] = (pngSize >> 24) & 0xFF;
    const offset = 22;
    dirEntry[12] = offset & 0xFF;
    dirEntry[13] = (offset >> 8) & 0xFF;
    dirEntry[14] = (offset >> 16) & 0xFF;
    dirEntry[15] = (offset >> 24) & 0xFF;
    return new Blob([icoHeader, dirEntry, pngUint8], { type: 'image/x-icon' });
}