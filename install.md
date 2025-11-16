## Backend Installation
 -  run `docker compose up -d`
 - docker compose -p containerName up -d
 - if you get error, first run `docker compose down -v` to clean up and try again
 - # Extension to use
   - directus-extension-schema-management-module
   - @timio23/directus-group-tabs
   - directus-extension-input-slug


## Frontend Installation

  # shadcn:
      bunx shadcn@latest add

  # other packages:
      bun add framer-motion @directus/sdk jotai nuqs @unpic/react @iconify/react





## VSCODE Setting

{
  "files.watcherExclude": {
    "**/routeTree.gen.ts": true
  },
  "search.exclude": {
    "**/routeTree.gen.ts": true
  },
  "files.readonlyInclude": {
    "**/routeTree.gen.ts": true
  },

  // "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "eslint.format.enable": true,
  "editor.codeActionsOnSave": {
    "source.fixAll": "explicit",
    "source.fixAll.eslint": "explicit"
  },
  "[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
