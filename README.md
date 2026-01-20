# GitHub User Activity

CLI utility that fetches the latest public events for a GitHub user. Built with TypeScript and compiled to CommonJS for distribution.

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or later (needed for the built-in `fetch` API)
- npm (ships with Node.js)

## Getting Started

```bash
# Install dependencies
npm install

# Compile TypeScript to JavaScript in dist/
npm run build

# Run the CLI (after building)
npm start -- <github-username>
```

The `--` ensures anything following is passed to the CLI and made available as process arguments.

### Direct CLI invocation

Once built, you can also invoke the executable exposed in `package.json`:

```bash
./node_modules/.bin/github-activity <github-username>
# or, if installed globally
npm install -g .
github-activity <github-username>
```

## Development Workflow

- `npm run build` – compile TypeScript
- `npm start -- <user>` – run the compiled output
- `npm test` – placeholder (no tests yet)

## Project Structure

- `src/index.ts` – main TypeScript entry point
- `dist/index.js` – generated JavaScript after building

## Troubleshooting

- If you modify TypeScript files, rerun `npm run build` before `npm start`.
- Ensure the provided GitHub username is public and spelled correctly; otherwise GitHub will respond with a 404.

Project page URL: https://roadmap.sh/projects/github-user-activity
# github-user-activity
# github-user-activity
# github-user-activity
