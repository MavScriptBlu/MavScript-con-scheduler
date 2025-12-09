/**
 * App entry point - initializes controllers based on current page
 * @format
 */

import { FormController } from "./controllers/FormController.js";
import { ScheduleController } from "./controllers/ScheduleController.js";

document.addEventListener("DOMContentLoaded", () => {
	// Registration Page
	const registrationForm = document.getElementById("registrationForm");
	if (registrationForm) {
		new FormController(registrationForm);
		console.log("✅ FormController initialized");
	}

	// Schedule Page
	const scheduleTable = document.getElementById("scheduleTableBody");
	if (scheduleTable) {
		new ScheduleController();
		console.log("✅ ScheduleController initialized");
	}
});
