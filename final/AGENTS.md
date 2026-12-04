# Tacos Sideways project workflow

- Any code written or edited by an AI assistant must be reviewed and explicitly approved by Greyson before committing it. A request to implement code is not approval to commit it.
- Present the changes and verification results for review. Do not commit or push AI-authored code until Greyson approves the changes and authorizes that step.
- Keep AI-assisted changes in separate commits from Greyson's own work. Do not stage unrelated user changes or label them AI-assisted.
- Give every approved commit containing AI-authored code an annotated Git tag named `AI-assisted-<short-commit-hash>`, with an annotation beginning `[AI-assisted]` and describing the contribution. Publish that specific tag with the authorized push. Git tag names cannot contain square brackets.
- Do not rewrite existing commits or retroactively tag other work without explicit authorization.
- Use VS Code for code edits and GitHub Desktop for commits and pushes, unless Greyson authorizes a different method. A past exception for pushing tags does not replace this default.
- The course project allows AI assistance for vanilla HTML and CSS. Do not generate the project's JavaScript or reflection; preserve Greyson's work in those areas.
