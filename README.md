# Street Sign Transliterator

## 🚀 How to Use

### Method 1: Upload Image
1. Click "📷 Upload Image" button
2. Select any sample street sign image
3. Choose source and target languages
4. View results on the right side

### Method 2: Manual Text Input
1. Type text in the textarea (e.g., சென்னை, मुंबई, Bangalore)
2. Select source language (Tamil, Hindi, etc.)
3. Select target language (English, etc.)
4. Click "🔄 Translate"

## 📸 Sample Images Included

1. **sample-street-sign.svg** - Tamil (சென்னை - Chennai) - Green sign
2. **sample-hindi-sign.svg** - Hindi (मुंबई - Mumbai) - Blue sign
3. **sample-malayalam-sign.svg** - Malayalam (കൊച്ചി - Kochi) - Red sign
4. **sample-telugu-sign.svg** - Telugu (హైదరాబాద్ - Hyderabad) - Orange sign

## 💡 Try These Manual Inputs

- Tamil: `சென்னை` (Chennai)
- Hindi: `मुंबई` (Mumbai)
- Malayalam: `കൊച്ചി` (Kochi)
- Telugu: `హైదరాబాద్` (Hyderabad)
- Kannada: `ಬೆಂಗಳೂರು` (Bangalore)
- Bengali: `কলকাতা` (Kolkata)

## 🌐 Supported Languages
- English, Hindi, Tamil, Malayalam, Telugu, Kannada, Bengali

## 🛠️ Run the Project
```bash
# Open in browser
start index.html

# Or use Python server
python -m http.server 8000
```

Then open: http://localhost:8000

## ✨ Features
- Side-by-side layout (Input left, Output right)
- No scrolling - compact design
- Real-time OCR with Tesseract.js
- Bidirectional translation
- Romanization support
