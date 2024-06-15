function initializePage() {
	for (const element of document.querySelectorAll("a, input, textarea")) {
		element.addEventListener("mouseenter", function() {
			this.classList.add("hover");
		});

		element.addEventListener("mouseleave", function() {
			this.classList.remove("hover");
		});
	}
}
