
# Language Translation Tool

A web-based Language Translation Tool developed using Python Flask, HTML, CSS, Bootstrap, and JavaScript. It uses the MyMemory Translation API to translate text between multiple languages.

## Features

- Translate text between multiple languages.
- Supports English, Malayalam, Hindi, Arabic, French, German, and Spanish.
- Swap source and target languages.
- Clear source and translated text.
- Copy translated text.
- UTF-8 byte counter with a 500-byte limit.
- Input validation and error handling.
- Responsive user interface.
- Translation loading and status messages.

## Technologies Used

- Python
- Flask
- HTML5
- CSS3
- Bootstrap 5
- JavaScript
- Fetch API
- MyMemory Translation API

## Project Structure

```text
CodeAlpha_LanguageTranslationTool/
├── app.py
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── css/
    │   └── style.css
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

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Run the application

```bash
python app.py
```

### 5. Open in your browser

```text
http://127.0.0.1:5000
```

## API

This project uses the MyMemory Translation API.

API endpoint: https://api.mymemory.translated.net/get

## Project Information

Developed as part of the CodeAlpha Internship Project.

## Application Screenshots

### Home Page
![Home Page](home.png)

### Arabic to English
![Arabic to English](Arabic-English.png)

### Hindi to Arabic
![Hindi to Arabic](Hindi-Arabic.png)

### Malayalam to Hindi
![Malayalam to Hindi](Malayalam-Hindi.png)

### Malayalam to English
![Malayalam to English](Malayalm-English.png)

## Author

MEHANA-K

