# CLAUDE.md

A library of React components, compiled by the app that uses it. The [README](README.md) explains how to use it, and its "Development" section lists the commands.

## Commands

- No GitHub Actions here: before a commit, run `bun check`, `bun test`, then `bun test-storybook`.
- Never run two `bun test-storybook` at the same time: stories with a popup then fail.
- After you import a new dependency, the first `bun test-storybook` fails with "Invalid hook call" (cache of Vite): run it again.
- Release: the version is in `package.json` and in the install command of the README. Commit `Version X.Y.Z`, annotated tag `vX.Y.Z`, then push `main` and the tag.

## A new component

1. `src/components/<Group>/<Name>/<Name>.tsx`, with its `<Name>.stories.tsx`: each story is also a test in Chrome, accessibility included.
2. Its export in `src/index.ts`, and its element in `src/index.test.tsx`, which fails if one is missing.
3. Its name in the table of the README.

## Rules

- **Look at what Base UI provides first,** even for a small function (`useFilter` compares without accents).
- **After each change, read the whole component again,** not only the lines that changed. Say whether it is still simple, and propose something simpler when a request makes it heavy.
- **It must render on the server:** `window` and `document` only in an event or an effect.
- **Colors:** a component writes `data-tone`, then only uses `--tone` and `--on-tone` (see `src/theme.css`).
- **Animations:** an `--animate-*` token in `src/theme.css`, that the apps can use too, never keyframes hidden in a component. Nothing moves with `prefers-reduced-motion`.
- **Texts** are in English, and each one has a prop.
- This package does not know `pizi-chat`: each app chooses what it puts in `actions` of `MenuApp`.
