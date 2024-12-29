function addInteraction(elements) {
	if (window.matchMedia("(hover: none)").matches) {
		for (const element of document.querySelectorAll(elements)) {
			element.addEventListener("touchstart", () => {
				element.classList.add("interaction");
			});

			element.addEventListener("touchend", () => {
				element.classList.remove("interaction");
			});

			element.addEventListener("touchmove", () => {
				element.classList.remove("interaction");
			});

			element.addEventListener("touchcancel", () => {
				element.classList.remove("interaction");
			});
		}
	}

	else {
		for (const element of document.querySelectorAll(elements)) {
			element.addEventListener("mouseenter", () => {
				element.classList.add("interaction");
			});

			element.addEventListener("mouseleave", () => {
				element.classList.remove("interaction");
			});

			element.addEventListener("dragstart", () => {
				element.classList.remove("interaction");
			});
		}
	}
}
