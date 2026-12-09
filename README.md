# SCT_CS_Task-2
Image Encryption and Decryption using pixel manipulation (Swapping pixel values or Applying mathematical operations to each pixel).

🔐 Image Encryption Tool

A simple web-based Image Encryption and Decryption Tool developed using HTML, CSS, and JavaScript.

This project demonstrates image pixel manipulation techniques to transform image colours using RGB channel swapping and XOR operations with a user-defined secret key.

📌 Project Overview

The Image Encryption Tool allows users to upload an image, apply pixel-level transformations, decrypt the processed image using the same secret key, and download the resulting image.

It demonstrates the basic concepts of image processing and pixel manipulation using JavaScript Canvas API.

✨ Key Features

- Image Upload and Preview
- RGB Channel Swapping (Red and Blue)
- XOR-Based Pixel Transformation
- Secret Key Input (1–255)
- Image Encryption
- Image Decryption
- Download Processed Image
- Responsive User Interface

🛠️ Technologies Used

- HTML5 – Structure of the application
- CSS3 – Styling and responsive design
- JavaScript – Encryption and decryption logic
- HTML5 Canvas API – Image pixel manipulation
- GitHub – Version control and project hosting
- GitHub Pages – Website deployment

⚙️ How It Works

1. Image Upload

Users can select an image from their device and preview it.

2. Pixel Manipulation

The application reads image pixel data using the Canvas API.

3. Encryption

- Red and Blue pixel channels are swapped.
- XOR operation is applied to RGB values using the secret key.

4. Decryption

The reverse operations are applied using the same secret key to restore the original image.

5. Download

Users can download the processed image in PNG format.

📂 Project Structure

Image-Encryption-Tool/
│
├── index.html
├── style.css
├── script.js
└── README.md

🚀 How to Run the Project

1. Clone or download this repository.
2. Open the project folder in Visual Studio Code.
3. Open "index.html" using Live Server or a web browser.
4. Upload an image.
5. Enter a secret key between 1 and 255.
6. Click Encrypt Image.
7. Use Decrypt Image with the same key to restore the image.
8. Download the processed image.

🌐 Live Demo

  https://pavanithaparthiban-ux.github.io/SCT_CS_Task-2/

🔮 Future Enhancements

- Support for additional image formats.
- Improved encryption techniques.
- Enhanced user interface.
- Pixel-level RGB value visualization.

⚠️ Disclaimer

This project is an educational demonstration of pixel manipulation using RGB channel swapping and XOR operations. It is not intended for real-world secure image encryption.

👩‍💻 Author

Pavanitha P

Computer Science and Engineering Student

⭐ Acknowledgement

Developed as part of the SkillCraft Technology Internship.
