/**
 * Schedule Controller - handles schedule page
 * @format
 */

import { StorageService } from "../services/StorageService.js";

export class ScheduleController {
	constructor() {
		this.tableBody = document.getElementById("scheduleTableBody");
		this.footerTotal = document.getElementById("totalSessions");
		this.clearBtn = document.getElementById("clearBtn");
		this.printBtn = document.getElementById("printBtn");
		this.schedule = [];

		this.init();
	}

	init() {
		this.loadSchedule();
		this.renderTable();
		this.updateFooter();
		this.setupClearButton();
		this.setupPrintButton();
	}

	loadSchedule() {
		this.schedule = StorageService.getAll();

		// Sort by time
		const timeMap = {
			"9 AM": 9,
			"11 AM": 11,
			"1 PM": 13,
			"3 PM": 15,
			"5 PM": 17,
		};

		this.schedule.sort((a, b) => {
			const timeA = timeMap[a.time] || 0;
			const timeB = timeMap[b.time] || 0;
			return timeA - timeB;
		});
	}

	renderTable() {
		this.tableBody.innerHTML = "";

		if (this.schedule.length === 0) {
			this.tableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align:center; padding: 20px; color: #666;">
                        <em>No sessions added yet. Go register for some!</em>
                    </td>
                </tr>`;
			return;
		}

		// Count sessions at each time to detect conflicts
		const timeCounts = {};
		this.schedule.forEach((session) => {
			timeCounts[session.time] = (timeCounts[session.time] || 0) + 1;
		});

		// Build all HTML rows first, then assign once (prevents N reflows)
		let allRows = "";
		this.schedule.forEach((session, index) => {
			const isConflict = timeCounts[session.time] > 1;
			const badgeClass = this.getFandomBadgeClass(session.fandom);
			const rowClass = isConflict ? "conflict-row" : "";
			const warningIcon = isConflict ? "⚠️ " : "";
			const timeDisplay = isConflict
				? `<strong style="color:red;">${session.time} (CONFLICT)</strong>`
				: session.time;

			const row = `
                <tr class="${rowClass}">
                    <td>${warningIcon}${timeDisplay}</td>
                    <td><strong>${session.title}</strong></td>
                    <td><span class="badge ${badgeClass}">${session.fandom}</span></td>
                    <td>${session.notes}</td>
                    <td>
                        <button class="delete-btn" data-index="${index}">
                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <polyline points="3 6 5 6 21 6"></polyline>
                                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                <line x1="10" y1="11" x2="10" y2="17"></line>
                                <line x1="14" y1="11" x2="14" y2="17"></line>
                            </svg>
                            Delete
                        </button>
                    </td>
                </tr>
            `;
			allRows += row;
		});

		// Single DOM write instead of N writes (better performance)
		this.tableBody.innerHTML = allRows;

		this.setupDeleteButtons();
	}

	getFandomBadgeClass(fandom) {
		const fandomMap = {
			"Sci-Fi": "badge-sci-fi",
			Anime: "badge-anime",
			Gaming: "badge-gaming",
			Superheroes: "badge-superheroes",
			Fantasy: "badge-fantasy",
		};
		return fandomMap[fandom] || "badge-sci-fi";
	}

	updateFooter() {
		this.footerTotal.textContent = `Total Sessions: ${this.schedule.length}`;
	}

	setupDeleteButtons() {
		const deleteButtons = this.tableBody.querySelectorAll(".delete-btn");
		deleteButtons.forEach((btn) => {
			btn.addEventListener("click", (e) => {
				const button = e.currentTarget;
				const index = parseInt(button.getAttribute("data-index"));
				this.deleteSession(index);
			});
		});
	}

	deleteSession(index) {
		if (confirm("Remove this session?")) {
			StorageService.delete(index);
			// Reloading re-runs the sort automatically!
			this.loadSchedule();
			this.renderTable();
			this.updateFooter();
		}
	}

	setupClearButton() {
		if (this.clearBtn) {
			this.clearBtn.addEventListener("click", () => {
				if (confirm("Are you sure you want to wipe your entire schedule?")) {
					StorageService.clear();
					location.reload();
				}
			});
		}
	}

	setupPrintButton() {
		if (this.printBtn) {
			this.printBtn.addEventListener("click", () => {
				window.print();
			});
		}
	}
}
