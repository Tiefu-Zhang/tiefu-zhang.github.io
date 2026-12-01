# Tiefu Zhang — Academic Website

Target URL: https://tiefu-zhang.github.io/

A minimal white academic website based on Academic Pages, including research, publications, teaching, projects, talks and academic background.

## Publish

1. Log in to the **Tiefu-Zhang** GitHub account.
2. Create the repository **tiefu-zhang.github.io** and upload these source files, including `.github/workflows/`.
3. In **Settings → Pages → Build and deployment**, select **GitHub Actions**.
4. Push to `main` or `master`; the included workflow builds and deploys the website.

## Update

Edit `_pages/`, `_publications/`, or `_data/` and push changes.

## Build locally

Requires Ruby 3.3+, Bundler, and dependencies from the Gemfile.

```sh
bundle install
bundle exec jekyll build --destination dist
```

Based on [Academic Pages](https://github.com/academicpages/academicpages.github.io), derived from Minimal Mistakes. The MIT licence is retained in LICENSE.
