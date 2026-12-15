# zephyrq-z.github.io

Academic homepage of Zhengqi Zhuang (PhD student, Nanjing University).

Single-page résumé-style layout based on [acad-homepage](https://github.com/RayeRen/acad-homepage.github.io), with BibTeX-driven publication list from [al-folio](https://github.com/alshedivat/al-folio) via `jekyll-scholar`. Theme color: NJU purple `#7a1c82`.

## Before publishing

Edit the email, ORCID and Semantic Scholar links in `_data/contacts.yml`.

Replace the Google Scholar placeholder in `_config.yml`:

| Field | Placeholder | Replace with |
|---|---|---|
| `author.googlescholar` | `YOUR_GOOGLE_SCHOLAR_ID` | Google Scholar user ID |

Put a profile photo at `images/avatar.png` (original aspect ratio, no cropping).

## Deploy

1. Push this repo to `github.com/zephyrq-z/zephyrq-z.github.io`.
2. Repo **Settings → Pages → Source** → *GitHub Actions*.
3. Push to `main` triggers `.github/workflows/jekyll.yml`; site goes live at `https://zephyrq-z.github.io` in ~1 min.

## Add a publication

Append a BibTeX entry to `_bibliography/papers.bib`. For an optional thumbnail, place the image in `images/papers/` and set `preview = {filename.png}`. The current thumbnails are OpenCodeReview Fig. 2, AACR-Bench Fig. 1 and ConceptRM Fig. 1. Other optional fields include `url`, `arxiv`, `doi`, `pdf`, `code`, `html`, `slides`, `poster`, `abstract`. Your name is auto-bolded (`scholar.last_name` in `_config.yml`).

## Local preview (Docker)

Run from this directory. The named volume caches installed gems between runs.

```sh
docker run --rm -p 127.0.0.1:4000:4000 -v "$PWD":/srv/jekyll -v jekyll-bundle-31:/usr/local/bundle -w /srv/jekyll ruby:3.1 sh -c '(bundle check || bundle install) && bundle exec jekyll serve --host 0.0.0.0'
```

Open http://localhost:4000/. Restart after changing `_config.yml`. The profile omits the photo until you add one. Placeholder contacts are hidden.
