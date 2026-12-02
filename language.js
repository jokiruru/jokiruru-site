document.addEventListener("DOMContentLoaded", () => {
    // Load saved language (default: 'en')
    const savedLang = localStorage.getItem("preferredLanguage") || "en";
    document.documentElement.lang = savedLang; // Sets <html lang="en/zh">
    document.body.className = savedLang; // Sets <body class="en/zh">

    // Only run toggle logic if the toggle button exists (e.g., warning page)
    const toggleButton = document.getElementById("toggle-language");
    if (toggleButton) {
        toggleButton.addEventListener("click", () => {
            const newLang = document.body.className === "en" ? "zh" : "en";
            document.body.className = newLang;
            localStorage.setItem("preferredLanguage", newLang);
            toggleButton.textContent = newLang === "zh" ? "English" : "中文";
        });
    }
});