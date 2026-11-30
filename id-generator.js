// --- SECURITY PIN LOGIC (PIN: 8877) ---
const ENCODED_PIN = "ODg3Nw==";

function checkPin() {
    let enteredPin = document.getElementById("adminPin").value;
    if (btoa(enteredPin) === ENCODED_PIN) {
        document.getElementById("pinScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        document.getElementById("pinError").style.display = "block";
        document.getElementById("adminPin").value = "";
    }
}

document.getElementById("adminPin").addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        event.preventDefault();
        checkPin();
    }
});

// --- ID GENERATOR LOGIC ---
function updateField(inputId, outputId) {
    let value = document.getElementById(inputId).value;
    if (value === "") {
        if (inputId === 'inpName') value = "MUKESH KUMAR";
        if (inputId === 'inpFather') value = "SHEONATH";
        if (inputId === 'inpDesig') value = "JUNIOR INSTRUCTOR";
        if (inputId === 'inpEmpId') value = "RJCR202612003377";
        if (inputId === 'inpMobile') value = "9660608859";
        if (inputId === 'inpBlood') value = "O+";
        if (inputId === 'inpUid') value = "[Aadhaar Redacted]";
        if (inputId === 'inpPan') value = "BYZPB1353D";
        if (inputId === 'inpAddress') value = "WARD NO.02, CHURU";
    }
    document.getElementById(outputId).innerText = value;
}

function updateDate(inputId, outputId) {
    let dVal = document.getElementById(inputId).value;
    if (dVal) {
        let p = dVal.split('-');
        document.getElementById(outputId).innerText = `${p[2]}/${p[1]}/${p[0]}`;
    } else {
        document.getElementById(outputId).innerText = "23/06/1995";
    }
}

// --- IMAGE UPLOAD HANDLERS ---
document.getElementById('inpPhoto').addEventListener('change', function (e) {
    const f = e.target.files[0];
    if (f) {
        const r = new FileReader();
        r.onload = function (event) {
            document.getElementById('outPhoto').src = event.target.result;
        };
        r.readAsDataURL(f);
    }
});

document.getElementById('inpEmpSign').addEventListener('change', function (e) {
    const f = e.target.files[0];
    if (f) {
        const r = new FileReader();
        r.onload = function (event) {
            const img = document.getElementById('outEmpSign');
            img.src = event.target.result;
            img.style.display = 'block';
        };
        r.readAsDataURL(f);
    }
});

document.getElementById('inpPrinSign').addEventListener('change', function (e) {
    const f = e.target.files[0];
    if (f) {
        const r = new FileReader();
        r.onload = function (event) {
            const img = document.getElementById('outPrinSign');
            img.src = event.target.result;
            img.style.display = 'block';
        };
        r.readAsDataURL(f);
    }
});

// --- EXACT SIZE DUAL DOWNLOAD ENGINE (5.5x8.5 cm OR 5.8x8.8 cm at 600 DPI) ---
function downloadCard(elementId, side, btnElement) {
    const originalText = btnElement.innerHTML;
    const element = document.getElementById(elementId);
    const sizeMode = document.getElementById('cardSizeMode')
        ? document.getElementById('cardSizeMode').value
        : 'bleed';

    btnElement.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Downloading...';
    btnElement.style.opacity = '0.8';
    btnElement.disabled = true;

    html2canvas(element, {
        scale: 4,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false
    }).then(capturedCanvas => {
        // 600 DPI exact pixel sizes:
        // 5.5 x 8.5 cm = 1299 x 2008 px
        // 5.8 x 8.8 cm = 1370 x 2079 px (1.5 mm bleed on all 4 sides)
        const cardW = 1299;
        const cardH = 2008;
        const finalW = sizeMode === 'bleed' ? 1370 : cardW;
        const finalH = sizeMode === 'bleed' ? 2079 : cardH;

        const finalCanvas = document.createElement('canvas');
        finalCanvas.width = finalW;
        finalCanvas.height = finalH;

        const ctx = finalCanvas.getContext('2d');
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, finalW, finalH);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        const offsetX = Math.round((finalW - cardW) / 2);
        const offsetY = Math.round((finalH - cardH) / 2);
        ctx.drawImage(capturedCanvas, offsetX, offsetY, cardW, cardH);

        let name = document.getElementById('inpName').value || "Employee";
        let sizeTag = sizeMode === 'bleed' ? '5.8x8.8cm' : '5.5x8.5cm';
        const triggerLink = document.createElement('a');
        triggerLink.download = `ID_Card_${name.replace(/ /g, "_")}_${side}_${sizeTag}.png`;
        triggerLink.href = finalCanvas.toDataURL('image/png');
        triggerLink.click();

        btnElement.innerHTML = originalText;
        btnElement.style.opacity = '1';
        btnElement.disabled = false;
    }).catch(error => {
        alert("Download Failed! " + error.message);
        btnElement.innerHTML = originalText;
        btnElement.style.opacity = '1';
        btnElement.disabled = false;
    });
}

// --- EXACT SIZE PRINT ENGINE (55mm x 85mm OR 58mm x 88mm) ---
function printCard(elementId, btnElement) {
    const originalText = btnElement.innerHTML;
    const element = document.getElementById(elementId);
    const sizeMode = document.getElementById('cardSizeMode')
        ? document.getElementById('cardSizeMode').value
        : 'bleed';

    const pageW = sizeMode === 'bleed' ? '58mm' : '55mm';
    const pageH = sizeMode === 'bleed' ? '88mm' : '85mm';

    btnElement.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Preparing Print...';
    btnElement.style.opacity = '0.8';
    btnElement.disabled = true;

    html2canvas(element, {
        scale: 4,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false
    }).then(canvas => {
        const imgData = canvas.toDataURL('image/png');

        const printWindow = window.open('', '_blank');
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Print ID Card (${pageW} x ${pageH})</title>
                <style>
                    @page {
                        size: ${pageW} ${pageH};
                        margin: 0;
                    }
                    html, body {
                        width: ${pageW};
                        height: ${pageH};
                        margin: 0;
                        padding: 0;
                        display: flex;
                        justify-content: center;
                        align-items: center;
                        background: #ffffff;
                    }
                    img {
                        width: 55mm;
                        height: 85mm;
                        display: block;
                        object-fit: fill;
                    }
                    @media print {
                        body {
                            -webkit-print-color-adjust: exact;
                            print-color-adjust: exact;
                        }
                    }
                </style>
            </head>
            <body>
                <img src="${imgData}" onload="setTimeout(() => { window.print(); window.close(); }, 500);" />
            </body>
            </html>
        `);
        printWindow.document.close();

        btnElement.innerHTML = originalText;
        btnElement.style.opacity = '1';
        btnElement.disabled = false;
    }).catch(error => {
        alert("Print Failed! " + error.message);
        btnElement.innerHTML = originalText;
        btnElement.style.opacity = '1';
        btnElement.disabled = false;
    });
}
