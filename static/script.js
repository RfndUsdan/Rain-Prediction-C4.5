document.addEventListener('DOMContentLoaded', function() {
    
    // Inisialisasi Element
    const form = document.getElementById('weatherForm');
    const resetBtn = document.getElementById('resetBtn');
    const resultDiv = document.getElementById('result');         // Pastikan ada div dengan ID 'result' di HTML
    const textSpan = document.getElementById('predictionText');  // Pastikan ada span dengan ID 'predictionText' di HTML

    // --- 1. LOGIKA SUBMIT (VALIDASI + PREDIKSI) ---
    form.addEventListener('submit', function(e) {
        e.preventDefault(); // Mencegah reload halaman

        // Ambil nilai dari input
        const temp = parseFloat(document.getElementById('temperature').value);
        const hum = parseFloat(document.getElementById('humidity').value);
        const wind = parseFloat(document.getElementById('wind_speed').value);
        const cloud = parseFloat(document.getElementById('cloud_cover').value);
        const press = parseFloat(document.getElementById('pressure').value);

        let isValid = true;
        let errorMessage = "";

        // === A. MULAI VALIDASI ===

        // Validasi Suhu (0 - 60 derajat Celcius)
        if (temp < 0 || temp > 60) {
            isValid = false;
            errorMessage += "- Suhu harus antara 0°C dan 60°C\n";
        }

        // Validasi Kelembaban (0 - 100 persen)
        if (hum < 0 || hum > 100) {
            isValid = false;
            errorMessage += "- Kelembaban harus antara 0% dan 100%\n";
        }

        // Validasi Angin (0 - 200 km/h)
        if (wind < 0 || wind > 200) {
            isValid = false;
            errorMessage += "- Kecepatan angin tidak wajar (0 - 200 km/h)\n";
        }

        // Validasi Tutupan Awan (0 - 100 persen)
        if (cloud < 0 || cloud > 100) {
            isValid = false;
            errorMessage += "- Tutupan awan harus antara 0% dan 100%\n";
        }

        // Validasi Tekanan Udara (850 - 1100 hPa)
        if (press < 850 || press > 1100) {
            isValid = false;
            errorMessage += "- Tekanan udara harus dalam batas wajar (850 - 1100 hPa)\n";
        }

        // === B. CEK HASIL VALIDASI ===

        if (!isValid) {
            // JIKA ERROR: Tampilkan alert dan BERHENTI DI SINI
            alert("⚠️ Mohon periksa input Anda:\n" + errorMessage);
            return; // Stop, jangan lanjut ke fetch
        }

        // === C. KIRIM DATA KE BACKEND (FETCH) ===
        
        // Siapkan data objek
        const requestData = {
            temperature: temp,
            humidity: hum,
            wind_speed: wind,
            cloud_cover: cloud,
            pressure: press
        };

        // Tampilkan loading (opsional, agar user tahu sedang proses)
        if(textSpan) textSpan.innerText = "Memproses...";
        if(resultDiv) resultDiv.style.display = 'block';

        fetch('/predict', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(requestData),
        })
        .then(response => response.json())
        .then(data => {
            // Pastikan elemen result ada sebelum diubah
            if (resultDiv && textSpan) {
                resultDiv.style.display = 'block';
                
                // Logika tampilan hasil (Hujan / Tidak)
                if (data.prediction && data.prediction.toLowerCase().includes('no rain')) {
                    resultDiv.className = 'result-box no-rain';
                    textSpan.innerText = "Tidak Hujan ☀️";
                } else {
                    resultDiv.className = 'result-box rain';
                    textSpan.innerText = "Hujan 🌧️";
                }
            } else {
                console.error("Elemen ID 'result' atau 'predictionText' tidak ditemukan di HTML.");
            }
        })
        .catch((error) => {
            console.error('Error:', error);
            alert("Terjadi kesalahan saat menghubungi server.");
        });
    });

    // --- 2. LOGIKA RESET ---
    resetBtn.addEventListener('click', function() {
        // Kosongkan form input
        form.reset();
        
        // Sembunyikan hasil prediksi jika ada
        if (resultDiv) {
            resultDiv.style.display = 'none';
        }
        console.log("Form dan hasil telah di-reset.");
    });

});