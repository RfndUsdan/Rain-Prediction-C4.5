from flask import Flask, request, jsonify, render_template
import pickle
import numpy as np
import os

app = Flask(__name__)

base_dir = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(base_dir, 'model', 'c45_model.pkl')

try:
    with open(model_path, 'rb') as file:
        model = pickle.load(file)
    print(f"Model berhasil dimuat dari: {model_path}")
except FileNotFoundError:
    print("ERROR: Model tidak ditemukan. Pastikan file ada di folder 'model/'")
    model = None

# --- Route untuk Halaman Depan (Landing Page) ---
@app.route('/')
def landing_page():
    return render_template('landing.html')

# --- Route untuk Halaman Prediksi (Aplikasi Utama) ---
@app.route('/app')
def prediction_page():
    return render_template('index.html')

# --- Route API untuk Proses Prediksi ---
@app.route('/predict', methods=['POST'])
def predict():
    if not model:
        return jsonify({'error': 'Model belum dimuat. Cek log server.'})

    try:
        data = request.get_json()
        
        features = [
            float(data['temperature']),
            float(data['humidity']),
            float(data['wind_speed']),
            float(data['cloud_cover']),
            float(data['pressure'])
        ]
        
        final_features = [np.array(features)]
        
        prediction = model.predict(final_features)
        result = prediction[0]
        
        return jsonify({'prediction': result})

    except Exception as e:
        return jsonify({'error': str(e)})

if __name__ == "__main__":
    app.run(debug=True, port=5001)