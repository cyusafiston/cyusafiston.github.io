"use strict";

/**
 * CYUSA EDDY FISTON — PORTFOLIO
 * Contact Form Handler
 *
 * Provider: FormSubmit
 * Supports: EN / RW / FR status messages
 */

(() => {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("contact-form-status");

  if (!form || !status) return;

  const submitButton = form.querySelector('button[type="submit"]');

  const statusOutput = document.createElement("span");
  statusOutput.setAttribute("data-contact-status-output", "");
  status.appendChild(statusOutput);

  const getStatusMessage = (type) => {
    const template = status.querySelector(
      `[data-contact-status="${type}"]`
    );

    return template ? template.textContent.trim() : "";
  };

  const showStatus = (type) => {
    statusOutput.textContent = getStatusMessage(type);
    status.dataset.state = type;
  };

  const endpoint = form.action.replace(
    "https://formsubmit.co/",
    "https://formsubmit.co/ajax/"
  );

  let isSubmitting = false;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (isSubmitting || !form.reportValidity()) return;

    if (!submitButton) return;

    isSubmitting = true;
    submitButton.disabled = true;
    showStatus("sending");

    try {
      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (!response.ok || String(data.success) !== "true") {
        throw new Error(
          data.message || "Form submission was unsuccessful."
        );
      }

      form.reset();
      showStatus("success");
    } catch (error) {
      showStatus("error");
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
    }
  });
})();