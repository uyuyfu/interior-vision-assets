# Asset preflight validator

Run from the repository root with Node.js 20 or newer:

```bash
node scripts/validate-assets.mjs
```

The script uses Node built-ins only. It checks catalog-to-manifest references, duplicate IDs, canonical categories, required manifest fields, license/attribution safety, repository-relative file paths, and the existence of files listed in each manifest.

Warnings for assets whose validation status is not `passed` are intentional. A draft can remain in the private working library, but must not be presented as production-ready. A model must never be marked `passed` while redistribution rights are unverified.

This is a repository preflight check, not a substitute for Khronos glTF Validator, visual review, scale inspection, mobile browser testing, or native AR testing.
