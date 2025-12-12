import pandas as pd
import pickle
import os
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, classification_report

# 1. Load Data
# Mendapatkan lokasi folder tempat script ini (train_model.py) berada
current_dir = os.path.dirname(os.path.abspath(__file__))

# Menggabungkan path: folder_sekarang -> mundur satu (..) -> dataset -> nama file
file_path = os.path.join(current_dir, '..', 'dataset', 'weather_forecast_data.csv')

# --- BARIS INI YANG TADI HILANG ---
# Membaca file CSV ke dalam variabel 'df'
df = pd.read_csv(file_path)
# ----------------------------------

# 2. Preprocessing
# Fitur (X) dan Target (y)
X = df[['Temperature', 'Humidity', 'Wind_Speed', 'Cloud_Cover', 'Pressure']]
y = df['Rain']

# Split data (80% training, 20% testing)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# 3. Membuat Model C4.5
# Scikit-learn menggunakan 'entropy' untuk meniru Information Gain pada C4.5
clf = DecisionTreeClassifier(criterion='entropy', max_depth=5, random_state=42)
clf.fit(X_train, y_train)

# 4. Evaluasi (Opsional, untuk melihat akurasi di terminal)
y_pred = clf.predict(X_test)
print("Akurasi Model:", accuracy_score(y_test, y_pred))
print("\nLaporan Klasifikasi:\n", classification_report(y_test, y_pred))

# 5. Simpan Model
# Simpan output model di folder yang sama dengan script ini
output_path = os.path.join(current_dir, 'c45_model.pkl')

with open(output_path, 'wb') as file:
    pickle.dump(clf, file)

print(f"Model berhasil disimpan sebagai: {output_path}")