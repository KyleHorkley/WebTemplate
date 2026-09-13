import Namespace from "./data.js";

/* Main */
(function main() {
	/* Core */
	function addInteraction(container, selectors, focusableSelectors) {
		const elements = container.querySelectorAll(selectors);

		if (window.matchMedia("(hover: none)").matches) {
			for (const element of elements) {
				element.addEventListener("touchstart", () => element.classList.add("interaction"), { passive: true });
				element.addEventListener("touchend", () => element.classList.remove("interaction"), { passive: true });
				element.addEventListener("touchmove", () => element.classList.remove("interaction"), { passive: true });
				element.addEventListener("touchcancel", () => element.classList.remove("interaction"), { passive: true });
			}
		}

		else {
			for (const element of elements) {
				element.addEventListener("mouseenter", () => element.classList.add("interaction"), { passive: true });
				element.addEventListener("mouseleave", () => element.classList.remove("interaction"), { passive: true });
				element.addEventListener("dragstart", () => element.classList.remove("interaction"), { passive: true });
			}

			if (focusableSelectors) {
				for (const element of container.querySelectorAll(focusableSelectors)) {
					element.addEventListener("focus", () => element.classList.add("interaction"), { passive: true });
					element.addEventListener("blur", () => element.classList.remove("interaction"), { passive: true });
				}
			}
		}
	}

	/* Core */
	function addAction(element, action, esc) {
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

	/* Initializations - All */
	function initializePage() {
		addInteraction(document.body, "a, button");
	}

	/* Initializations */
	const initializations = {
		/* Initializations - {PAGE_TITLE} */
		pageTitle() {
			initializePage();
		}
	};

	window.addEventListener("load", initializations[document.body.dataset.initialization], { once: true });
})();
