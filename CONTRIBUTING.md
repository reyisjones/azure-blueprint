# Contributing

Thanks for helping. Corrections to the Azure content, new Practice exercises and Spanish fixes are all welcome.

- Read `README.md` for how lessons, Practice, Cheatsheets and the Spanish overlay work.
- Use placeholders only (`rg-demo-dev`, `demoapp`, `MY-ORG`). Never commit real tenant or subscription IDs,
  keys, connection strings, internal URLs, personal data or machine-specific paths.
- Before you open a pull request, open `index.html` in a browser and step through what you changed, and run
  `node tools/check_es.js` if you touched lessons or translations (it must report `problems: 0`).

By contributing, you agree to dedicate your contribution to the public domain under CC0 1.0 Universal (`LICENSE`),
the same as the rest of the project. Only contribute work you wrote yourself or that is already public domain or
under a compatible licence (credit third-party material in `THIRD_PARTY_NOTICES.md`).

Security problems: please follow `SECURITY.md` instead of opening an issue. Other questions: info@techtaris.net.
