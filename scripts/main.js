"use strict";

/* Namespace */
window.Namespace ||= {};

const Namespace = window.Namespace;

/* Core */
function addInteraction(elements, focusElements = "") {
	if (window.matchMedia("(hover: none)").matches) {
		for (const element of document.querySelectorAll(elements)) {
			element.addEventListener("touchstart", () => element.classList.add("interaction"));
			element.addEventListener("touchend", () => element.classList.remove("interaction"));
			element.addEventListener("touchmove", () => element.classList.remove("interaction"));
			element.addEventListener("touchcancel", () => element.classList.remove("interaction"));
		}
	}

	else {
		for (const element of document.querySelectorAll(elements)) {
			element.addEventListener("mouseenter", () => element.classList.add("interaction"));
			element.addEventListener("mouseleave", () => element.classList.remove("interaction"));
			element.addEventListener("dragstart", () => element.classList.remove("interaction"));
		}

		if (focusElements) {
			for (const element of document.querySelectorAll(focusElements)) {
				element.addEventListener("focus", () => element.matches(":hover") || element.classList.add("interaction"));
				element.addEventListener("blur", () => element.classList.remove("interaction"));
			}
		}
	}
}

/* Core */
function addAction(element, action, esc = false) {
	element.addEventListener("click", (event) => {
		event.preventDefault();
		action(false, event);
	});

	element.addEventListener("keydown", (event) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			action(true, event);
		}
	});

	esc && document.addEventListener("keydown", (event) => {
		if (event.key === "Escape") {
			event.preventDefault();
			action(true, event);
		}
	});
}

/* Initialize - All */
Namespace.initializePage = () => {
	addInteraction("a, button");
};

/* Initialize - Home */
Namespace.initializeHome = () => {
	Namespace.initializePage();
};
