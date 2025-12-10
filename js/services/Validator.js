/**
 * Validator Service - form validation with visual feedback
 * @format
 */

export class Validator {
	/**
	 * Validates an email address using regex
	 * @param {string} email - The email to validate
	 * @returns {boolean} - True if valid, false otherwise
	 */
	static validateEmail(email) {
		return String(email)
			.toLowerCase()
			.match(
				/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
			);
	}

	/**
	 * Marks a field as invalid (adds red styling and error message)
	 * @param {HTMLElement} inputElement - The input to mark
	 * @param {string} message - The error message to display
	 */
	static markAsInvalid(inputElement, message) {
		if (inputElement) {
			inputElement.classList.add("input-error");
			// Show error message
			const errorId = inputElement.getAttribute("aria-describedby");
			if (errorId) {
				const errorElement = document.getElementById(errorId);
				if (errorElement) {
					errorElement.textContent = message;
					errorElement.classList.add("visible");
				}
			}
		}
	}

	/**
	 * Marks a field as valid (removes red styling and error message)
	 * @param {HTMLElement} inputElement - The input to clear
	 */
	static markAsValid(inputElement) {
		if (inputElement) {
			inputElement.classList.remove("input-error");
			// Hide error message
			const errorId = inputElement.getAttribute("aria-describedby");
			if (errorId) {
				const errorElement = document.getElementById(errorId);
				if (errorElement) {
					errorElement.textContent = "";
					errorElement.classList.remove("visible");
				}
			}
		}
	}

	/**
	 * Validates a single field and applies visual feedback
	 * @param {HTMLElement} inputElement - The field to validate
	 * @param {boolean} isInvalid - Whether the field is invalid
	 * @param {string} errorMessage - The error message to display
	 * @returns {boolean} - Returns true if field has errors
	 */
	static validateField(inputElement, isInvalid, errorMessage = "This field is required") {
		if (isInvalid) {
			this.markAsInvalid(inputElement, errorMessage);
			return true; // Has error
		} else {
			this.markAsValid(inputElement);
			return false; // No error
		}
	}

	/**
	 * Validates all required fields in a form
	 * @param {Object} fields - Object containing all form fields
	 * @returns {boolean} - True if form has errors, false if valid
	 */
	static validateForm(fields) {
		let hasErrors = false;

		// Validate each field with friendly error messages
		if (
			this.validateField(
				fields.nameInput,
				fields.nameInput.value.trim() === "",
				"Please enter your name so we know who you are!"
			)
		) {
			hasErrors = true;
		}

		if (
			this.validateField(
				fields.emailInput,
				!this.validateEmail(fields.emailInput.value),
				"Please enter a valid email address (e.g., tony@stark.com)"
			)
		) {
			hasErrors = true;
		}

		if (
			this.validateField(
				fields.fandomInput,
				fields.fandomInput.value === "",
				"Please select a fandom category to see available sessions"
			)
		) {
			hasErrors = true;
		}

		if (
			this.validateField(
				fields.sessionInput,
				fields.sessionInput.value === "",
				"Please choose a session you'd like to attend"
			)
		) {
			hasErrors = true;
		}

		if (
			this.validateField(
				fields.timeInput,
				fields.timeInput.value === "",
				"Please select a time slot for your session"
			)
		) {
			hasErrors = true;
		}

		return hasErrors;
	}

	/**
	 * Sets up real-time error clearing on input
	 * @param {HTMLFormElement} form - The form element
	 */
	static setupRealTimeValidation(form) {
		const allInputs = form.querySelectorAll("input, select, textarea");
		allInputs.forEach((input) => {
			input.addEventListener("input", function () {
				Validator.markAsValid(this);
			});
		});
	}
}
