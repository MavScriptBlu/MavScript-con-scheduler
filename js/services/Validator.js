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
	 * Marks a field as invalid (adds red styling)
	 * @param {HTMLElement} inputElement - The input to mark
	 */
	static markAsInvalid(inputElement) {
		if (inputElement) {
			inputElement.classList.add("input-error");
		}
	}

	/**
	 * Marks a field as valid (removes red styling)
	 * @param {HTMLElement} inputElement - The input to clear
	 */
	static markAsValid(inputElement) {
		if (inputElement) {
			inputElement.classList.remove("input-error");
		}
	}

	/**
	 * Validates a single field and applies visual feedback
	 * @param {HTMLElement} inputElement - The field to validate
	 * @param {boolean} isInvalid - Whether the field is invalid
	 * @returns {boolean} - Returns true if field has errors
	 */
	static validateField(inputElement, isInvalid) {
		if (isInvalid) {
			this.markAsInvalid(inputElement);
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

		// Validate each field
		if (this.validateField(fields.nameInput, fields.nameInput.value.trim() === "")) {
			hasErrors = true;
		}

		if (this.validateField(fields.emailInput, !this.validateEmail(fields.emailInput.value))) {
			hasErrors = true;
		}

		if (this.validateField(fields.fandomInput, fields.fandomInput.value === "")) {
			hasErrors = true;
		}

		if (this.validateField(fields.timeInput, fields.timeInput.value === "")) {
			hasErrors = true;
		}

		if (this.validateField(fields.sessionInput, fields.sessionInput.value === "")) {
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
