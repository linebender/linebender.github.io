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

function enableSpellingSuggestions(search, { loadVocabulary, matchesVocabulary }) {
    const button = document.querySelector("#suggestion");
    let suggestion;
    search.on("search", () => { button.hidden = true; });
    search.on("results", async ({ results }) => {
        const query = search.searchTerm;
        if (!query || query.length > 100 || !/^[a-z_ ]+$/i.test(query)) return;
        try {
            const words = await loadVocabulary();
            if (!words || query !== search.searchTerm) return;
            const term = query.trim().toLowerCase();
            const corrected = term.replace(/\b[a-z_]{3,32}\b/g, word => {
                // Preserve successful prefix searches as the user types.
                if (words.includes(word) || (results.length && words.some(w => w.startsWith(word)))) {
                    return word;
                }
                return words.find(candidate => candidate.length >= 3 && oneEditApart(word, candidate)) ?? word;
            });
            if (corrected === term || !matchesVocabulary(corrected, words)) return;
            const pagefind = await import("/pagefind/pagefind.js");
            const matches = await pagefind.search(corrected);
            if (matches.results.length && query === search.searchTerm) {
                suggestion = corrected;
                button.textContent = `Did you mean “${suggestion}”?`;
                button.hidden = false;
            }
        } catch {
            // An unavailable suggestion should never stop the original search.
        }
    });
    button.addEventListener("click", () => {
        search.triggerSearch(suggestion);
        document.querySelector("pagefind-input").focus();
    });
}

const status = document.querySelector("#search-status");
const loadingMessage = "Loading search…";
const unavailableMessage = "Search is temporarily unavailable.";

function setSearchStatus(message) {
    status.textContent = message;
    status.closest(".site-search").classList.toggle("search-unavailable", message === unavailableMessage);
}

async function loadSearch() {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "/pagefind/pagefind-component-ui.css";
    const stylesheet = new Promise((resolve, reject) => {
        css.onload = resolve;
        css.onerror = reject;
    });
    document.head.append(css);
    const [backend] = await Promise.all([
        import("/search-backend/pagefind.js"),
        stylesheet,
        import("/pagefind/pagefind-component-ui.js"),
    ]);
    const search = window.PagefindComponents.configureInstance("default", {
        bundlePath: "/search-backend/",
        onUnavailable(query) {
            if (query == null || query === search.searchTerm) setSearchStatus(unavailableMessage);
        },
    });
    search.on("error", () => setSearchStatus(unavailableMessage));
    search.on("search", query => {
        if (query && status.textContent === unavailableMessage) setSearchStatus("");
    });
    enableSpellingSuggestions(search, backend);
    return search;
}

const modal = document.querySelector("pagefind-modal");
const link = document.querySelector(".search-link");

if (modal && typeof window.HTMLDialogElement?.prototype.showModal === "function") {
    link.setAttribute("role", "button");
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-keyshortcuts", "Control+K Meta+K");

    let ready;
    function openSearch() {
        ready ??= loadSearch();
        ready.then(() => {
            if (modal.isOpen) return;
            if (document.activeElement === document.body) link.focus({ preventScroll: true });
            modal.open();
        }).catch(() => location.assign(link.href));
    }

    link.addEventListener("click", event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        link.focus({ preventScroll: true });
        openSearch();
    });

    link.addEventListener("keydown", event => {
        if (event.key !== " ") return;
        event.preventDefault();
        if (!event.repeat) link.click();
    });

    document.addEventListener("keydown", event => {
        if (event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.shiftKey) return;
        if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== "k") return;
        if (event.target instanceof Element &&
            (event.target.isContentEditable || event.target.closest("input, textarea, select"))) return;
        event.preventDefault();
        openSearch();
    });
} else if (!modal) {
    setSearchStatus(loadingMessage);
    loadSearch().then(async search => {
        document.querySelector("pagefind-input").hidden = false;
        await search.triggerLoad();
        if (status.textContent === loadingMessage) setSearchStatus("");
    }).catch(() => setSearchStatus(unavailableMessage));
}
