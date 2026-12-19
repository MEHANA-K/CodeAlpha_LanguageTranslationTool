
const sourceText = document.getElementById("sourceText");
const translatedText = document.getElementById("translatedText");

const sourceLanguage = document.getElementById("sourceLanguage");
const targetLanguage = document.getElementById("targetLanguage");

const charCount = document.getElementById("charCount");
const message = document.getElementById("message");

const translateButton = document.getElementById("translateButton");
const clearButton = document.getElementById("clearButton");
const swapButton = document.getElementById("swapButton");
const copyButton = document.getElementById("copyButton");

const MAX_BYTES = 500;


// Calculate UTF-8 byte count
function getByteCount(text) {
    return new TextEncoder().encode(text).length;
}


// Update byte counter
function updateByteCounter() {

    const bytes = getByteCount(sourceText.value);

    charCount.textContent = `${bytes} / ${MAX_BYTES} bytes`;

    if (bytes > MAX_BYTES) {
        charCount.classList.add("text-danger");
    } else {
        charCount.classList.remove("text-danger");
    }
}


// Display status message
function showMessage(text, type = "info") {

    message.textContent = text;

    message.className = "text-center mt-3";

    if (type === "success") {
        message.classList.add("text-success");
    } else if (type === "error") {
        message.classList.add("text-danger");
    } else {
        message.classList.add("text-muted");
    }
}


// Clear old translation when source changes
sourceText.addEventListener("input", function () {

    updateByteCounter();

    translatedText.value = "";

    showMessage("");
});


// Clear old translation when language changes
sourceLanguage.addEventListener("change", function () {

    translatedText.value = "";
    showMessage("");

});

targetLanguage.addEventListener("change", function () {

    translatedText.value = "";
    showMessage("");

});


// Translate text
translateButton.addEventListener("click", async function () {

    const text = sourceText.value.trim();
    const source = sourceLanguage.value;
    const target = targetLanguage.value;

    if (!text) {
        showMessage("Please enter text to translate.", "error");
        return;
    }

    if (source === target) {
        showMessage("Please select different languages.", "error");
        return;
    }

    const bytes = getByteCount(text);

    if (bytes > MAX_BYTES) {
        showMessage(
            "Text exceeds the 500-byte API limit.",
            "error"
        );
        return;
    }

    translateButton.disabled = true;
    translateButton.textContent = "Translating...";

    translatedText.value = "";

    showMessage("Please wait while translating...", "info");

    try {

        const response = await fetch("/translate", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                text: text,
                source: source,
                target: target
            })
        });

        const result = await response.json();

        if (!response.ok || !result.success) {
            throw new Error(
                result.message || "Translation failed."
            );
        }

        // Prevent displaying an outdated response
        if (
            sourceText.value.trim() !== text ||
            sourceLanguage.value !== source ||
            targetLanguage.value !== target
        ) {
            showMessage(
                "Input changed. Please translate again.",
                "info"
            );
            return;
        }

        translatedText.value = result.translatedText;

        showMessage(
            "Translation completed successfully!",
            "success"
        );

    } catch (error) {

        showMessage(error.message, "error");

    } finally {

        translateButton.disabled = false;
        translateButton.textContent = "Translate Text";

    }
});


// Clear all text
clearButton.addEventListener("click", function () {

    sourceText.value = "";
    translatedText.value = "";

    updateByteCounter();

    showMessage("");

    sourceText.focus();

});


// Swap languages
swapButton.addEventListener("click", function () {

    const oldSource = sourceLanguage.value;
    const oldTarget = targetLanguage.value;

    const oldSourceText = sourceText.value;
    const oldTranslatedText = translatedText.value;

    sourceLanguage.value = oldTarget;
    targetLanguage.value = oldSource;

    // Swap text only when a translation exists
    if (oldTranslatedText.trim()) {

        sourceText.value = oldTranslatedText;
        translatedText.value = oldSourceText;

    } else {

        translatedText.value = "";

    }

    updateByteCounter();

    showMessage("");

});


// Copy translation
copyButton.addEventListener("click", async function () {

    const text = translatedText.value.trim();

    if (!text) {
        showMessage("No translation to copy.", "error");
        return;
    }

    try {

        await navigator.clipboard.writeText(text);

        showMessage(
            "Translation copied successfully!",
            "success"
        );

    } catch (error) {

        showMessage(
            "Unable to copy translation.",
            "error"
        );

    }

});


// Initialize counter
updateByteCounter();
