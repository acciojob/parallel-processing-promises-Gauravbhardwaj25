// 1️⃣ Image URLs
const imageUrls = [
  "https://via.placeholder.com/150",
  "https://via.placeholder.com/200",
  "https://invalid-url.com/image.jpg" // ये एक error case दिखाने के लिए
];

// 2️⃣ Single Image Download Function
function downloadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = url;

    img.onload = () => resolve(img); // image load हो गई
    img.onerror = () => reject(`Image failed to load: ${url}`); // error आ गया
  });
}

// 3️⃣ Main Function
function downloadImages(urls) {
  const loadingDiv = document.getElementById("loading");
  const outputDiv = document.getElementById("output");
  const errorDiv = document.getElementById("error");

  // सबसे पहले loading spinner दिखाओ
  loadingDiv.style.display = "block";
  errorDiv.textContent = "";
  outputDiv.innerHTML = "";

  // Promise.all() → सब images एक साथ load होंगी
  Promise.all(urls.map(downloadImage))
    .then(images => {
      loadingDiv.style.display = "none"; // loading छुपा दो
      images.forEach(img => outputDiv.appendChild(img)); // images दिखा दो
    })
    .catch(err => {
      loadingDiv.style.display = "none"; // loading छुपा दो
      errorDiv.textContent = err; // error message दिखाओ
    });
}

// Call the main function
downloadImages(imageUrls);
