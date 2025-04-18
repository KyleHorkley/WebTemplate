"use strict";

/* Namespace */
window.Namespace ||= {};

const Namespace = window.Namespace;

/* Core */
function addInteraction(elements) {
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
	}
}

/* Core */
function addAction(element, action) {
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
}

/* Initialize - All */
Namespace.initializePage = () => {
	addInteraction("a, button");
};
