
# Levitate — @levitate-ui scope

Packages are ready to publish under the **@levitate-ui** org.

## Packages
- @levitate-ui/core
- @levitate-ui/dom
- @levitate-ui/jsx
- @levitate-ui/router
- @levitate-ui/resource

## Manual publish (if you want to ship now)
```bash
npm login
cd packages/core     && npm publish --access public
cd ../dom            && npm publish --access public
cd ../jsx            && npm publish --access public
cd ../router         && npm publish --access public
cd ../resource       && npm publish --access public
```

## GitHub Actions (recommended)
1) Create a repo in https://github.com/levitate-ui (e.g., `levitate`)
2) Push this folder to that repo
3) Add repo secret **NPM_TOKEN** with publish access to @levitate-ui
4) Create a tag `v0.2.0` (or any `v*` tag) and push it. The action will publish all packages.
