// --- BAGIAN PREDIKSI (YANG LAMA) ---
document.getElementById('weatherForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const data = {
        temperature: document.getElementById('temperature').value,
        humidity: document.getElementById('humidity').value,
        wind_speed: document.getElementById('wind_speed').value,
        cloud_cover: document.getElementById('cloud_cover').value,
        pressure: document.getElementById('pressure').value
    };

    fetch('/predict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
    .then(response => response.json())
    .then(data => {
        const resultDiv = document.getElementById('result');
        const textSpan = document.getElementById('predictionText');
        
        resultDiv.style.display = 'block';
        textSpan.innerText = data.prediction;

        if (data.prediction && data.prediction.toLowerCase().includes('no rain')) {
            resultDiv.className = 'result-box no-rain';
            textSpan.innerText = "Tidak Hujan ☀️";
        } else {
            resultDiv.className = 'result-box rain';
            textSpan.innerText = "Hujan 🌧️";
        }
    })
    .catch((error) => console.error('Error:', error));
});

// --- BAGIAN BARU: TOMBOL ULANGI ---
document.getElementById('resetBtn').addEventListener('click', function() {
    // 1. Kosongkan semua input form
    document.getElementById('weatherForm').reset();
    
    // 2. Sembunyikan kotak hasil
    document.getElementById('result').style.display = 'none';
});