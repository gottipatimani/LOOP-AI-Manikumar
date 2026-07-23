//#region node_modules/.nitro/vite/services/ssr/assets/api-DIMqU7i5.js
var API_BASE = "http://localhost:4000";
async function request(path, options = {}, requireAuth = true) {
	const headers = {
		"Content-Type": "application/json",
		...options.headers
	};
	const token = localStorage.getItem("loop_token");
	if (requireAuth && token) headers.Authorization = `Bearer ${token}`;
	const response = await fetch(`${API_BASE}${path}`, {
		...options,
		headers
	});
	const data = await response.json().catch(() => ({}));
	if (!response.ok) throw new Error(data.message || "Request failed");
	return data;
}
async function loginUser(email, password) {
	const data = await request("/api/auth/login", {
		method: "POST",
		body: JSON.stringify({
			email,
			password
		})
	}, false);
	localStorage.setItem("loop_token", data.token);
	return data;
}
async function registerUser(name, email, password) {
	const data = await request("/api/auth/register", {
		method: "POST",
		body: JSON.stringify({
			name,
			email,
			password
		})
	}, false);
	localStorage.setItem("loop_token", data.token);
	return data;
}
async function getCurrentUser() {
	return request("/api/auth/me");
}
async function updateProfile(payload) {
	return request("/api/profile", {
		method: "PUT",
		body: JSON.stringify(payload)
	});
}
async function getDashboardData() {
	return request("/api/dashboard");
}
async function getFeedbackData() {
	return request("/api/feedback");
}
async function addFeedback(payload) {
	return request("/api/feedback", {
		method: "POST",
		body: JSON.stringify(payload)
	});
}
async function updateFeedbackStatus(id) {
	return request(`/api/feedback/${id}`, { method: "PATCH" });
}
//#endregion
export { loginUser as a, updateProfile as c, getFeedbackData as i, getCurrentUser as n, registerUser as o, getDashboardData as r, updateFeedbackStatus as s, addFeedback as t };
