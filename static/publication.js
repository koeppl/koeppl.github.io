(() => {
	const dialog = document.getElementById("publication-abstract-dialog");
	if (!dialog) return;

	const content = dialog.querySelector(".publication-abstract-content");
	const mathJaxScript = document.getElementById("MathJax-script");
	const mathJaxScriptReady = window.MathJax?.typesetPromise || !mathJaxScript
		? Promise.resolve()
		: new Promise((resolve) => {
			mathJaxScript.addEventListener("load", resolve, { once: true });
			mathJaxScript.addEventListener("error", resolve, { once: true });
		});
	let typesetQueue = Promise.resolve();

	document.addEventListener("click", (event) => {
		const button = event.target.closest(".publication-abstract-button");
		if (!button) return;

		if (typeof window.MathJax?.typesetClear === "function") {
			window.MathJax.typesetClear([content]);
		}
		content.textContent = button.dataset.abstract || "";
		if (typeof dialog.showModal === "function") {
			dialog.showModal();
		} else {
			dialog.setAttribute("open", "");
		}

		typesetQueue = typesetQueue.catch(() => {}).then(async () => {
			await mathJaxScriptReady;
			await window.MathJax?.startup?.promise;
			if (typeof window.MathJax?.typesetPromise === "function") {
				await window.MathJax.typesetPromise([content]);
			}
		});
	});
})();
