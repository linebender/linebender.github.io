// Suggest one insertion, deletion, substitution, or adjacent transposition per word.
function oneEditApart(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length < b.length) return a.slice(i) === b.slice(i + 1);
    if (a.length > b.length) return a.slice(i + 1) === b.slice(i);
    return a.slice(i + 1) === b.slice(i + 1) ||
        (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
}

if (window.PagefindComponents) {
    document.querySelector("#search-unavailable").hidden = true;
    const search = PagefindComponents.getInstanceManager().getInstance();
    const button = document.querySelector("#suggestion");
    let vocabulary;
    let suggestion;
    search.on("search", () => { button.hidden = true; });
    search.on("results", async ({ results }) => {
        const query = search.searchTerm;
        if (!query || query.length > 100 || !/^[a-z_ ]+$/i.test(query)) return;
        try {
            vocabulary ??= fetch("/pagefind/words.txt").then(async response => {
                if (!response.ok) throw new Error(response.statusText);
                return (await response.text()).split("\n");
            });
            const words = await vocabulary;
            if (query !== search.searchTerm) return;
            const term = query.trim().toLowerCase();
            const corrected = term.replace(/\b[a-z_]{3,32}\b/g, word => {
                // Preserve successful prefix searches as the user types.
                if (words.includes(word) || (results.length && words.some(w => w.startsWith(word)))) {
                    return word;
                }
                return words.find(candidate => oneEditApart(word, candidate)) ?? word;
            });
            if (corrected === term) return;
            const pagefind = await import("/pagefind/pagefind.js");
            const matches = await pagefind.search(corrected);
            if (matches.results.length && query === search.searchTerm) {
                suggestion = corrected;
                button.textContent = `Did you mean “${suggestion}”?`;
                button.hidden = false;
            }
        } catch {
            vocabulary = undefined;
        }
    });
    button.addEventListener("click", () => {
        search.triggerSearch(suggestion);
        document.querySelector("pagefind-input").focus();
    });
}
