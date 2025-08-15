import React from "react";

// react router
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// tailwind css
import "../css/app.css";

// app
import App from "./main";

// eslint-disable-next-line @typescript-eslint/no-unused-vars
// mount app
const root = ReactDOM.createRoot(
	document.getElementById("root") as HTMLElement
).render(
	<React.StrictMode>
		<BrowserRouter>
			<App />
		</BrowserRouter>
	</React.StrictMode>
);
