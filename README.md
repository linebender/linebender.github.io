This repository contains the website for [linebender.org](https://linebender.org). More details are
available on the website.

# Development

**Note: The site is currently built with Zola version 0.20.0.**

The steps you need to get building the website locally are:

 1. [Install Zola](https://www.getzola.org/documentation/getting-started/installation/)
 2. Run `zola serve` in a terminal
 3. Go to the address logged to the terminal window (usually [localhost:1111](http://localhost:1111)).

## Add your profile

Anyone who uses or contributes to Linebender projects can join [People of Linebender](https://linebender.org/people/).
Create `content/people/<your-github-username>.md` and open a pull request with that one file.
For example:

```markdown
+++
title = "Your display name"
+++

A short introduction in your own words. You can include links to your projects or website.
```

Your filename becomes your public URL at `/people/<your-github-username>/`.
After merge, the site lists your profile automatically and search engines can index it.
To update or remove your profile, submit a pull request editing or deleting your file.
Earlier versions remain in the public Git history.

# Deployment

This website is automatically deployed every time a PR is merged using GitHub Actions.
