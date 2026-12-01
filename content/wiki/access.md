+++
title = "Linebender access"
description = "How to become a Linebender contributor or organization member and add a profile to People of Linebender."
+++

## Access levels

**Contributor.** Anyone can submit a pull request to a Linebender project. Once you’ve submitted one, you’re a contributor.

**Member.** You become a member when you accept an invitation from an owner of the [Linebender GitHub organization](https://github.com/linebender). This usually follows a conversation on [Linebender Zulip](https://xi.zulipchat.com/). Members can submit a pull request to list themselves in [People of Linebender](@/people/_index.md).

**Owner.** Owners invite members to the Linebender GitHub organization, approve new committers, and manage organization settings. The [contributor guidelines](@/contributor-guidelines.md#code-reviews) list the organization owners.

## Optional (Members) - Add your profile

1. In the [website repository](https://github.com/linebender/linebender.github.io), create `content/people/<your-github-username>.md` using your lowercase GitHub username.
2. Copy the template below into the file. Enter your lowercase GitHub username and your numeric Linebender Zulip user ID. You can find the ID after `#user/` in your Zulip profile link. Uncomment any optional fields you want to share. If you omit your display name, the directory shows your GitHub username.
3. Open a pull request with that file. Once it’s merged, your public profile appears at `/people/<your-github-username>/` and search engines can index it.

```toml
+++
# title = "Your display name"
# description = "A short description of your work or interests."

[extra]
github = "your-github-username"
zulip = 12345
# homepage = "https://example.org/"
# x = "your_handle"
# mastodon = "https://social.example/@your_handle"
+++
```

Use an HTTPS URL for your homepage or Mastodon profile and omit the leading `@` from your X handle. Leave the file body empty.

To update or remove your profile, submit a pull request editing or deleting the file. Earlier versions remain in the public Git history.
