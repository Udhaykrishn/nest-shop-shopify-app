import axios from "axios";

export const api = axios.create({
	baseURL: "/app/api",
	headers: {
		"Content-Type": "application/json",
	},
	withCredentials: true,
});
