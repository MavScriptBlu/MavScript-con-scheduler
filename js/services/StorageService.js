/**
 * Storage Service - localStorage operations for session data
 * @format
 */

export class StorageService {
	static STORAGE_KEY = "conSchedule";

	/**
	 * Retrieves all sessions from localStorage
	 * @returns {Array} - Array of session objects
	 */
	static getAll() {
		const data = localStorage.getItem(this.STORAGE_KEY);
		return data ? JSON.parse(data) : [];
	}

	/**
	 * Saves a new session to localStorage
	 * @param {Object} newSession - The session object to save
	 */
	static save(newSession) {
		const currentSchedule = this.getAll();
		currentSchedule.push(newSession);
		localStorage.setItem(this.STORAGE_KEY, JSON.stringify(currentSchedule));
	}

	/**
	 * Deletes a session by index
	 * @param {number} index - The index of the session to delete
	 */
	static delete(index) {
		const currentSchedule = this.getAll();
		currentSchedule.splice(index, 1);
		localStorage.setItem(this.STORAGE_KEY, JSON.stringify(currentSchedule));
	}

	/**
	 * Clears all sessions from localStorage
	 */
	static clear() {
		localStorage.removeItem(this.STORAGE_KEY);
	}
}
