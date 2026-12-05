This repository contains the website for [linebender.org](https://linebender.org). More details are
available on the website.

# Development

**Note: The site is currently built with Zola version 0.20.0.**

The steps you need to get building the website locally are:

 1. [Install Zola](https://www.getzola.org/documentation/getting-started/installation/)
 2. Run `zola serve` in a terminal
 3. Go to the address logged to the terminal window (usually [localhost:1111](http://localhost:1111)).

To preview search, build the site, index it with Pagefind, and serve the generated
files. The indexing script requires Python 3 and npm.

```sh
zola build
python3 scripts/index-search.py
python3 -m http.server --directory public 8000
```

Open [the search page](http://localhost:8000/search/). Rebuild and reindex after
changing content.

# Deployment

This website is automatically deployed every time a PR is merged using GitHub Actions.
