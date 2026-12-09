const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const canvas = document.getElementById("imageCanvas");
const ctx = canvas.getContext("2d");

const secretKeyInput = document.getElementById("secretKey");

const encryptBtn = document.getElementById("encryptBtn");
const decryptBtn = document.getElementById("decryptBtn");
const downloadBtn = document.getElementById("downloadBtn");

const status = document.getElementById("status");

let originalImageData = null;
let encrypted = false;
let activeKey = null;

// Initial button state
encryptBtn.disabled = true;
decryptBtn.disabled = true;
downloadBtn.disabled = true;

// Upload Image
imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        status.textContent = "Please select a valid image.";
        return;
    }

    const imageURL = URL.createObjectURL(file);

    preview.onload = function () {

        try {
            canvas.width = preview.naturalWidth;
            canvas.height = preview.naturalHeight;

            ctx.drawImage(preview, 0, 0);

            originalImageData = ctx.getImageData(
                0, 0,
                canvas.width,
                canvas.height
            );

            preview.style.display = "block";
            canvas.style.display = "block";

            encrypted = false;
            activeKey = null;

            encryptBtn.disabled = false;
            decryptBtn.disabled = true;
            downloadBtn.disabled = false;

            status.textContent = "Image uploaded successfully!";

        } catch (error) {
            status.textContent = "Upload error: " + error.message;
        }

        URL.revokeObjectURL(imageURL);
    };

    preview.onerror = function () {
        status.textContent = "Unable to load the selected image.";
        URL.revokeObjectURL(imageURL);
    };

    preview.src = imageURL;
});

// Encrypt Image
encryptBtn.addEventListener("click", function () {

    if (!originalImageData || encrypted) return;

    const key = Number(secretKeyInput.value);

    if (!Number.isInteger(key) || key < 1 || key > 255) {
        status.textContent = "Enter a key between 1 and 255.";
        return;
    }

    try {
        const imageData = new ImageData(
            new Uint8ClampedArray(originalImageData.data),
            originalImageData.width,
            originalImageData.height
        );

        const pixels = imageData.data;

        for (let i = 0; i < pixels.length; i += 4) {

            // Swap Red and Blue
            const red = pixels[i];
            pixels[i] = pixels[i + 2];
            pixels[i + 2] = red;

            // Apply XOR key
            pixels[i] ^= key;
            pixels[i + 1] ^= key;
            pixels[i + 2] ^= key;
        }

        ctx.putImageData(imageData, 0, 0);

        encrypted = true;
        activeKey = key;

        encryptBtn.disabled = true;
        decryptBtn.disabled = false;

        status.textContent = "Image encrypted successfully!";

    } catch (error) {
        status.textContent = "Encryption error: " + error.message;
    }
});

// Decrypt Image
decryptBtn.addEventListener("click", function () {

    if (!originalImageData || !encrypted) return;

    const key = Number(secretKeyInput.value);

    if (key !== activeKey) {
        status.textContent = "Incorrect key! Enter the same key.";
        return;
    }

    try {
        const imageData = ctx.getImageData(
            0, 0,
            canvas.width,
            canvas.height
        );

        const pixels = imageData.data;

        for (let i = 0; i < pixels.length; i += 4) {

            // Reverse XOR
            pixels[i] ^= key;
            pixels[i + 1] ^= key;
            pixels[i + 2] ^= key;

            // Swap Red and Blue back
            const red = pixels[i];
            pixels[i] = pixels[i + 2];
            pixels[i + 2] = red;
        }

        ctx.putImageData(imageData, 0, 0);

        encrypted = false;
        activeKey = null;

        encryptBtn.disabled = false;
        decryptBtn.disabled = true;

        status.textContent = "Image decrypted successfully!";

    } catch (error) {
        status.textContent = "Decryption error: " + error.message;
    }
});

// Download Image
downloadBtn.addEventListener("click", function () {

    if (!originalImageData) return;

    try {
        const link = document.createElement("a");

        link.download = encrypted
            ? "encrypted-image.png"
            : "decrypted-image.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

        status.textContent = "Image downloaded successfully!";

    } catch (error) {
        status.textContent = "Download error: " + error.message;
    }
});
