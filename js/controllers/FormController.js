/**
 * Form Controller - handles registration page
 * @format
 */

import { sessionData } from "../data/sessionData.js";
import { Validator } from "../services/Validator.js";
import { StorageService } from "../services/StorageService.js";

export class FormController {
	constructor(formElement) {
		this.form = formElement;
		this.fandomSelect = document.getElementById("fandom");
		this.sessionSelect = document.getElementById("sessionTitle");
		this.timeSelect = document.getElementById("timeSlot");

		this.init();
	}

	init() {
		this.setupDynamicDropdown();
		this.setupTimeAutoFill();
		this.setupRealTimeValidation();
		this.setupRandomPlaceholder();
		this.setupFormSubmission();
	}

	setupDynamicDropdown() {
		this.fandomSelect.addEventListener("change", () => {
			const selectedFandom = this.fandomSelect.value;
			this.sessionSelect.innerHTML =
				'<option value="">-- Select a Session --</option>';

			// Reset time slot when fandom changes
			this.timeSelect.value = "";

			// Filter sessions by selected fandom
			const filteredSessions = sessionData.filter(
				(item) => item.fandom === selectedFandom
			);

			// Get unique titles (remove duplicates)
			const uniqueTitles = [...new Set(filteredSessions.map((s) => s.title))];

			// Populate session dropdown
			uniqueTitles.forEach((title) => {
				const option = document.createElement("option");
				option.value = title;
				option.textContent = title;
				this.sessionSelect.appendChild(option);
			});
		});
	}

	// Populate time slots based on selected session
	setupTimeAutoFill() {
		this.sessionSelect.addEventListener("change", () => {
			const selectedTitle = this.sessionSelect.value;

			this.timeSelect.innerHTML = '<option value="">-- Select Time --</option>';

			if (!selectedTitle) return;

			// Find available time slots for this session
			const availableTimes = sessionData
				.filter((item) => item.title === selectedTitle)
				.map((item) => item.time);

			// Add time options to dropdown
			availableTimes.forEach((time) => {
				const option = document.createElement("option");
				option.value = time;
				option.textContent = time;
				this.timeSelect.appendChild(option);
			});

			// Show animation, remove class when animation finishes
			this.timeSelect.classList.add("highlight-change");
			this.timeSelect.addEventListener(
				"animationend",
				() => {
					this.timeSelect.classList.remove("highlight-change");
				},
				{ once: true }
			);
		});
	}

	setupRealTimeValidation() {
		Validator.setupRealTimeValidation(this.form);
	}

	// Random placeholder generator for notes field
	setupRandomPlaceholder() {
		const notesInput = document.getElementById("cosplayNotes");

		// Database of prompts
		const prompts = [
			"Need extra chair for my Buster Sword...",
			"In character as Iron Man - need parking for the suit...",
			"Bringing a Level 50 Paladin support group...",
			"Allergic to Kryptonite, please advise...",
			"Requesting a table near the TARDIS landing zone...",
			"Need power outlet for mech suit cooling fans...",
		];

		// Pick a random index
		const randomIndex = Math.floor(Math.random() * prompts.length);

		if (notesInput) {
			notesInput.placeholder = prompts[randomIndex];
		}
	}

	getFormFields() {
		return {
			nameInput: document.getElementById("attendeeName"),
			emailInput: document.getElementById("email"),
			fandomInput: document.getElementById("fandom"),
			timeInput: document.getElementById("timeSlot"),
			sessionInput: document.getElementById("sessionTitle"),
			notesInput: document.getElementById("cosplayNotes"),
		};
	}

	setupFormSubmission() {
		this.form.addEventListener("submit", (e) => {
			e.preventDefault();

			const fields = this.getFormFields();
			const hasErrors = Validator.validateForm(fields);

			if (hasErrors) return;

			const newSession = {
				attendee: fields.nameInput.value,
				email: fields.emailInput.value,
				fandom: fields.fandomInput.value,
				time: fields.timeInput.value,
				title: fields.sessionInput.value,
				notes: fields.notesInput.value || "None",
			};

			// Save the data
			StorageService.save(newSession);

			// Visual feedback instead of redirect
			const saveBtn = document.getElementById("saveBtn");
			const originalText = saveBtn.textContent;

			saveBtn.textContent = "✅ Saved!";
			saveBtn.style.backgroundColor = "#4CAF50";
			saveBtn.disabled = true;

			// Reset form for next entry
			this.form.reset();

			// Keep name and email filled for convenience
			fields.nameInput.value = newSession.attendee;
			fields.emailInput.value = newSession.email;

			// Reset button after feedback
			setTimeout(() => {
				saveBtn.textContent = originalText;
				saveBtn.style.backgroundColor = "";
				saveBtn.disabled = false;
			}, 1500);
		});
	}
}
