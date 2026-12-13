"use strict";

/**
 * CYUSA EDDY FISTON - PORTFOLIO
 * Contact Form Handler
 *
 * Provider: Web3Forms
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

    // Preserve trailing spaces between the translated text and email link.
    return template ? template.textContent : "";
  };

  const showStatus = (type) => {
    statusOutput.replaceChildren();

    if (type === "error") {
      statusOutput.appendChild(
        document.createTextNode(getStatusMessage("error-prefix"))
      );

      const emailLink = document.createElement("a");
      emailLink.href = "mailto:cyusaeddyfiston@gmail.com";
      emailLink.textContent = getStatusMessage("error-link");

      statusOutput.appendChild(emailLink);
    } else {
      statusOutput.textContent = getStatusMessage(type);
    }

    status.dataset.state = type;
  };

  const endpoint = "https://api.web3forms.com/submit";
  const accessKey = "26fd9fa4-5c84-4dd0-8c2f-85486e376701";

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

      payload.access_key = accessKey;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const responseText = await response.text();

      let data;
      try {
        data = JSON.parse(responseText);
      } catch {
        data = {};
      }

      // Log response metadata only, never submitted form contents.
      console.info("[Contact form] Web3Forms response", {
        status: response.status,
        ok: response.ok,
        success: data.success === true,
        message: data.message || ""
      });

      if (!response.ok || data.success !== true) {
        throw new Error(
          data.message || `Web3Forms returned HTTP ${response.status}`
        );
      }

      form.reset();
      showStatus("success");
    } catch (error) {
      console.error("[Contact form] Submission failed", {
        name: error.name,
        message: error.message
      });

      showStatus("error");
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
    }
  });
})();