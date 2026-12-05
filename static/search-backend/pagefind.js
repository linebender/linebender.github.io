let vocabulary;

export function loadVocabulary() {
    vocabulary ??= fetch("/pagefind/words.txt").then(async response => {
        if (!response.ok) throw new Error(response.statusText);
        return (await response.text()).split("\n");
    }).catch(() => {
        vocabulary = undefined;
        return null;
    });
    return vocabulary;
}

export function matchesVocabulary(query, words) {
    const tokens = query.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim().split(/\s+/);
    // Leave tokens with punctuation or digits to Pagefind's own parser.
    return tokens.every(token => !/^[a-z][a-z_]*$/.test(token) ||
        words.some(word => word.startsWith(token)));
}

// Pagefind Component UI uses this factory from its configured bundle path.
export function createInstance({ onUnavailable, ...options }) {
    const metaCacheTag = String(Date.now());
    // Check the entry before Pagefind starts its background initialization.
    const index = Promise.all([
        import("/pagefind/pagefind.js"),
        fetch(`/pagefind/pagefind-entry.json?ts=${metaCacheTag}`),
    ]).then(async ([pagefind, entry]) => {
        if (!entry.ok || !(await entry.json()).languages) {
            throw new Error("Search index entry is unavailable");
        }
        return pagefind.createInstance({ ...options, metaCacheTag });
    });
    return {
        async filters() {
            try {
                return await (await index).filters();
            } catch {
                onUnavailable();
                return {};
            }
        },
        async search(query, searchOptions) {
            try {
                const matches = await (await index).search(query, searchOptions);
                if (!query || !matches?.results.length || /^\s*".+"\s*$/.test(query)) return matches;

                // Pagefind can fall back to an indexed word shorter than the query token.
                const words = await loadVocabulary();
                if (!words || matchesVocabulary(query, words)) return matches;
                return { ...matches, results: [], unfilteredResultCount: 0 };
            } catch {
                onUnavailable(query);
                return null;
            }
        },
    };
}
