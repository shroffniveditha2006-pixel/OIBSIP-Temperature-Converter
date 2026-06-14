/* =====================================================
   TempConvert Pro — Vanilla JS
   Handles validation, conversion, UI feedback.
   ===================================================== */
(function () {
  "use strict";

  // --- DOM refs ---
  const tempInput   = document.getElementById("temp-input");
  const fromUnit    = document.getElementById("from-unit");
  const toUnit      = document.getElementById("to-unit");
  const convertBtn  = document.getElementById("convert-btn");
  const resetBtn    = document.getElementById("reset-btn");
  const errorMsg    = document.getElementById("error-msg");
  const resultBox   = document.getElementById("result");
  const resultOrig  = document.getElementById("result-original");
  const resultConv  = document.getElementById("result-converted");

  const SYMBOL = { C: "°C", F: "°F", K: "K" };

  /**
   * Convert any temperature between C / F / K.
   * Strategy: convert input -> Celsius -> target.
   */
  function convert(value, from, to) {
    if (from === to) return value;

    // 1) Normalize to Celsius
    let celsius;
    switch (from) {
      case "C": celsius = value; break;
      case "F": celsius = (value - 32) * (5 / 9); break;
      case "K": celsius = value - 273.15; break;
    }

    // 2) Celsius -> target
    switch (to) {
      case "C": return celsius;
      case "F": return celsius * (9 / 5) + 32;
      case "K": return celsius + 273.15;
    }
  }

  /** Format a number: up to 2 decimals, trim trailing zeros. */
  function fmt(n) {
    if (!Number.isFinite(n)) return String(n);
    const rounded = Math.round(n * 100) / 100;
    return rounded.toString();
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.add("show");
    tempInput.setAttribute("aria-invalid", "true");
  }

  function clearError() {
    errorMsg.textContent = "";
    errorMsg.classList.remove("show");
    tempInput.removeAttribute("aria-invalid");
  }

  function hideResult() {
    resultBox.hidden = true;
  }

  function showResult(originalValue, from, convertedValue, to) {
    resultOrig.textContent = `${fmt(originalValue)}${SYMBOL[from]}`;
    resultConv.textContent = `${fmt(convertedValue)}${SYMBOL[to]}`;
    // Re-trigger entrance animation
    resultBox.hidden = false;
    resultBox.style.animation = "none";
    // force reflow
    void resultBox.offsetWidth;
    resultBox.style.animation = "";
  }

  function handleConvert() {
    const raw = tempInput.value.trim();

    if (raw === "") {
      hideResult();
      showError("Please enter a valid number");
      tempInput.focus();
      return;
    }

    const value = Number(raw);
    if (!Number.isFinite(value)) {
      hideResult();
      showError("Please enter a valid number");
      tempInput.focus();
      return;
    }

    clearError();
    const result = convert(value, fromUnit.value, toUnit.value);
    showResult(value, fromUnit.value, result, toUnit.value);
  }

  function handleReset() {
    tempInput.value = "";
    fromUnit.value = "C";
    toUnit.value = "F";
    clearError();
    hideResult();
    tempInput.focus();
  }

  // --- Events ---
  convertBtn.addEventListener("click", handleConvert);
  resetBtn.addEventListener("click", handleReset);

  // Enter key submits
  tempInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleConvert();
    }
  });

  // Clear error as user types
  tempInput.addEventListener("input", function () {
    if (errorMsg.classList.contains("show")) clearError();
  });
})();
