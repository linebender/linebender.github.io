This repository contains the website for [linebender.org](https://linebender.org). More details are
available on the website.

# Development

**Note: The site is currently built with Zola version 0.20.0.**

The steps you need to get building the website locally are:

 1. [Install Zola](https://www.getzola.org/documentation/getting-started/installation/)
 2. Run `zola serve` in a terminal
 3. Go to the address logged to the terminal window (usually [localhost:1111](http://localhost:1111)).

## Add your profile

Members of the Linebender GitHub organization can submit their own profiles to [People of Linebender](https://linebender.org/people/).
See [who can add a profile](content/people/_index.md#who-can-add-a-profile) for the distinction between contributors and members.
Create `content/people/<your-github-username>.md` and open a pull request with that one file.
Use the following front matter, leaving the rest of the file empty:

```toml
+++
# title = "Your display name"
# description = "A short description of your work or interests."

[extra]
github = "https://github.com/your-github-username"
zulip = "https://xi.zulipchat.com/#user/12345"
# homepage = "https://example.org/"
# x = "your_handle"
# mastodon = "https://social.example/@your_handle"
+++
```

Your GitHub and Linebender Zulip profile links are required. Use your lowercase GitHub username as the filename and copy your profile link from Linebender Zulip.
Uncomment any optional fields you want to share. The site displays your GitHub username when you omit your name.
Use an HTTPS URL for your homepage or Mastodon profile and omit the leading `@` from your X handle.

Your filename becomes your public URL at `/people/<your-github-username>/`.
After merge, the site lists your profile automatically and search engines can index it.
To update or remove your profile, submit a pull request editing or deleting your file.
Earlier versions remain in the public Git history.

# Deployment

This website is automatically deployed every time a PR is merged using GitHub Actions.
