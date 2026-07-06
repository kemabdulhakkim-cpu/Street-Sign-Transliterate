const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const previewSection = document.getElementById('previewSection');
const loading = document.getElementById('loading');
const resultSection = document.getElementById('resultSection');
const placeholder = document.getElementById('placeholder');
const detectedText = document.getElementById('detectedText');
const translatedText = document.getElementById('translatedText');
const transliteratedText = document.getElementById('transliteratedText');
const sourceLang = document.getElementById('sourceLang');
const targetLang = document.getElementById('targetLang');
const manualText = document.getElementById('manualText');

imageInput.addEventListener('change', handleImageUpload);

function processManualText() {
    const text = manualText.value.trim();
    if (!text) {
        alert('Please enter some text');
        return;
    }
    processText(text);
}

async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
        preview.src = event.target.result;
        previewSection.style.display = 'block';
        await processImage(event.target.result);
    };
    reader.readAsDataURL(file);
}

async function processImage(imageSrc) {
    placeholder.style.display = 'none';
    loading.style.display = 'block';
    resultSection.style.display = 'none';
    
    try {
        const selectedLang = sourceLang.value;
        
        // Enhanced OCR with preprocessing
        const result = await Tesseract.recognize(
            imageSrc,
            selectedLang + '+eng',
            {
                logger: m => console.log(m),
                tessedit_char_whitelist: 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ',
                tessedit_pageseg_mode: Tesseract.PSM.AUTO
            }
        );
        
        let extractedText = result.data.text.trim();
        
        // If no text found, try with different settings
        if (!extractedText || extractedText.length < 2) {
            const result2 = await Tesseract.recognize(
                imageSrc,
                'eng',
                {
                    logger: m => console.log(m),
                    tessedit_pageseg_mode: Tesseract.PSM.SINGLE_BLOCK
                }
            );
            extractedText = result2.data.text.trim();
        }
        
        if (extractedText && extractedText.length > 0) {
            await processText(extractedText);
        } else {
            detectedText.textContent = 'No text detected. Try adjusting the image or language selection.';
            translatedText.textContent = '-';
            transliteratedText.textContent = '-';
            loading.style.display = 'none';
            resultSection.style.display = 'block';
        }
    } catch (error) {
        console.error('Error:', error);
        loading.style.display = 'none';
        placeholder.style.display = 'block';
        alert('Error processing image. Please try again.');
    }
}

async function processText(text) {
    placeholder.style.display = 'none';
    loading.style.display = 'block';
    resultSection.style.display = 'none';
    
    try {
        detectedText.textContent = text;
        
        const langMap = {
            'eng': 'en', 'hin': 'hi', 'tam': 'ta', 'mal': 'ml',
            'tel': 'te', 'kan': 'kn', 'ben': 'bn'
        };
        const sourceLangCode = langMap[sourceLang.value] || 'en';
        
        const translated = await translateText(text, sourceLangCode, targetLang.value);
        translatedText.textContent = translated;
        
        const romanized = await transliterateToLatin(text, sourceLangCode);
        transliteratedText.textContent = romanized;
        
        loading.style.display = 'none';
        resultSection.style.display = 'block';
    } catch (error) {
        console.error('Error:', error);
        loading.style.display = 'none';
        placeholder.style.display = 'block';
        alert('Error processing text. Please try again.');
    }
}

async function translateText(text, sourceLang, targetLang) {
    // If same language, return original
    if (sourceLang === targetLang) {
        return text;
    }
    
    try {
        // Try Google Translate API (free tier)
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`);
        const data = await response.json();
        
        if (data && data[0] && data[0][0] && data[0][0][0]) {
            return data[0][0][0];
        }
        
        // Fallback to MyMemory
        const fallbackResponse = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${sourceLang}|${targetLang}`);
        const fallbackData = await fallbackResponse.json();
        return fallbackData.responseData.translatedText;
    } catch (error) {
        console.error('Translation error:', error);
        return text + ' (Translation unavailable)';
    }
}

async function transliterateToLatin(text, sourceLang) {
    // If already English, return as is
    if (sourceLang === 'en') {
        return text;
    }
    
    try {
        // Use Google Translate for romanization
        const response = await fetch(`https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=en&dt=t&dt=rm&q=${encodeURIComponent(text)}`);
        const data = await response.json();
        
        // Try to get romanization
        if (data && data[0]) {
            let romanized = '';
            for (let i = 0; i < data[0].length; i++) {
                if (data[0][i][0]) {
                    romanized += data[0][i][0];
                }
            }
            return romanized || text;
        }
        
        return text;
    } catch (error) {
        console.error('Transliteration error:', error);
        return text;
    }
}
