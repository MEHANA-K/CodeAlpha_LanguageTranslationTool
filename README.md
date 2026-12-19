

# Language Translation Tool

A web-based Language Translation Tool developed using Python Flask, HTML, CSS, Bootstrap, and JavaScript. It uses the MyMemory Translation API to translate text between multiple languages.

## Features

- Translate text between multiple languages.
- Supports English, Malayalam, Hindi, Arabic, French, German, and Spanish.
- Swap source and target languages.
- Clear source and translated text.
- Copy translated text to the clipboard.
- UTF-8 byte counter with a 500-byte input limit.
- Input validation and error handling.
- Responsive user interface.
- Translation loading indicator and status messages.

## Technologies Used

- **Backend:** Python, Flask
- **Frontend:** HTML5, CSS3, Bootstrap 5, JavaScript
- **API Integration:** MyMemory Translation API
- **HTTP Requests:** Python Requests library
- **Browser Communication:** JavaScript Fetch API

## Project Structure

```text
CodeAlpha_LanguageTranslationTool/
│
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    │
    └── js/
        └── script.js
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool.git
```

### 2. Navigate to the project folder

```bash
cd CodeAlpha_LanguageTranslationTool
```

### 3. Create a virtual environment (optional)

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Run the application

```bash
python app.py
```

### 6. Open the application

Open your browser and visit:

http://127.0.0.1:5000

## API Information

This project uses the **MyMemory Translation API** to process translation requests.

**API Endpoint:**

https://api.mymemory.translated.net/get

The application sends the source text and selected language pair to the API and displays the translated response.

No Google Cloud or Microsoft Azure billing account is required for this implementation.

## Application Screenshots

### 1. Home Page

![Home Page](https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool/raw/main/home.png)

### 2. Arabic to English

![Arabic to English](https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool/raw/main/Arabic-English.png)

### 3. Hindi to Arabic

![Hindi to Arabic](https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool/raw/main/Hindi-Arabic.png)

### 4. Malayalam to Hindi

![Malayalam to Hindi](https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool/raw/main/Malayalam-Hindi.png)

### 5. Malayalam to English

![Malayalam to English](https://github.com/MEHANA-K/CodeAlpha_LanguageTranslationTool/raw/main/Malayalm-English.png)

## Project Information

Developed as part of the **CodeAlpha Internship Project**.

## Author

**MEHANA-K**

GitHub: https://github.com/MEHANA-K

## License

This project is developed for educational and internship purposes.


