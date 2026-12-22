# BMAD team workflow

JobTrail uses GitHub to track work and BMAD to write the specs that guide it.
Anyone can read the specs and contribute. Installing BMAD skills is optional.

## Find work

Use the [GitHub project board](https://github.com/users/kalagar/projects/3)
to see progress. Open the issue you want to work on, check its dependencies,
and say you want to take it. Use one branch or worktree per task. If you run
multiple app copies, use a separate test data directory and port for each.

The [JobTrail initiative](../_bmad-output/initiative-jobtrail/initiative-jobtrail.md)
contains the [Application tracking epic](../_bmad-output/initiative-jobtrail/tickets/epic-application-tracking/epic-application-tracking.md)
([GitHub #5](https://github.com/kalagar/JobTrail/issues/5)). The story issues link
to the specs and list the smaller tasks.

| BMAD story | GitHub | Depends on |
| --- | --- | --- |
| Record an application with documents and details | [#6](https://github.com/kalagar/JobTrail/issues/6) | Start with the app scaffold [#9](https://github.com/kalagar/JobTrail/issues/9) |
| Find a company and see what I already applied to | [#7](https://github.com/kalagar/JobTrail/issues/7) | #6 |
| Track meetings, skill gaps and history | [#8](https://github.com/kalagar/JobTrail/issues/8) | #6 |

## Take a change from issue to merge

1. Read the issue, the parent story, and any linked design or architecture.
   A task PR covers the criteria for that task. The story is done when all its
   criteria pass together.
2. Make small fixes directly. For a scoped task or story, you can start a fresh
   chat with `bmad-build`. For one sub-issue, ask for a standalone build using
   that issue's criteria and give the parent spec as context. Use the story
   file as the build target when your work covers the whole story.
3. If the agreed scope or design needs to change, raise it on the issue before
   building. A maintainer can use `bmad-agent-po` to update the story and its
   dependencies. For a new epic, start with `bmad-agent-pm`, involve design or
   architecture where needed, then use `bmad-agent-po` to split it into stories.
4. Open a PR against `master`. Link the task, the parent story when relevant,
   and the checks you ran. A reviewer checks the diff against the criteria and
   [JobTrail's ground rules](../CONTRIBUTING.md#ground-rules). They can also use
   `bmad-code-review` in a fresh chat.
5. After the tasks merge, a maintainer verifies the whole story and marks it
   `done` in BMAD. Include the reviewed status file (`story-…-plan.md`) in a PR
   so the next checkout sees the new status. Close the parent GitHub issue
   once the status update lands. When the epic is finished, use
   `bmad-retrospective` to check the full result before closing it.

## Set up the optional skills

Use Node.js 22.18+, [uv](https://docs.astral.sh/uv/getting-started/installation/),
and an assistant that supports agent skills. From the repo root, restore the
versions in `skills-lock.json`. This example is for Codex. Use
`--agent claude-code` for Claude Code.

```bash
npx --yes skills install --agent codex --frozen-lockfile
uv run _bmad/method/scripts/tickets.py --project-root . status
```

Open the repo in your assistant after installation. Ask for `bmad` to see the
available workflows. The shared config already selects the JobTrail initiative.
GitHub is where contributors claim tasks. The BMAD status command shows story
dependencies and status from this checkout.

Commit agreed specs, story files, and their `tickets.toml` changes under
`_bmad-output/`. Keep draft build plans local and share the checks that matter
for review in the PR. Keep personal settings in the ignored
`_bmad/custom/config.user.toml`. Before committing any BMAD output, review it
for private notes, local paths, and personal data.
