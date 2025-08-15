import React from "react";

// react router
import { Routes, Route } from "react-router-dom";

// pages
import Home from "@/pages/home";

export default function App() {
	return (
		<main className="App">
			<Routes>
				<Route path="/" element={<Home />} />
			</Routes>
		</main>
	);
}
