# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

> **How to use this file**
>
> - Add your line on your feature branch, in the same pull request as your code.
> - Write one short line per change. Say what the snake or project does now, not
>   which file you edited.
> - Skip changes nobody would notice, such as formatting or typo fixes.
> - If Git reports a conflict here, keep the lines from both sides.

## [Unreleased]

> **What goes here:** every change that is finished but not yet in a released
> version. New lines always go in this section, under one of the headings below.

### Added

> **What goes here:** things that did not exist before, such as a new behaviour,
> tool or document.
>
> Example: "Snake avoids head-to-head collisions with equal or longer snakes."

- Snake avoids walls, its own body and other snakes.
- Snake moves towards the closest food.
- Pull request template.

### Changed

> **What goes here:** things that already existed and now work or look different.
>
> Example: "Snake only looks for food when its health is low."

- Snake name, colour, head and tail.

### Removed

> **What goes here:** things that existed before and are now gone.
>
> Example: "Random movement when no food is on the board."

### Fixed

> **What goes here:** bugs that were in a released version and now work. If the
> bug never reached a release, leave it out.
>
> Example: "Snake no longer crashes when there is no food on the board."

## [X.Y.Z] - YYYY-MM-DD

> **What goes here:** the changes in one released version. This heading is a
> placeholder until the first release. Leave it alone when adding a feature.
>
> **When you release** (`develop` is merged into `main`):
>
> 1. Replace `X.Y.Z` with the version number and `YYYY-MM-DD` with the date,
>    for example `[1.0.0] - 2027-01-15`.
> 2. Move everything listed under "Unreleased" here, with its headings.
> 3. Leave out any heading that has no lines.
> 4. Keep the "Unreleased" section above, empty and ready for new changes.
> 5. For later releases, add a new version section above the older ones, so the
>    newest is always first.
>
> **Choosing the next number**, starting from 1.0.0:
>
> - Bug fixes only: 1.0.1
> - New features that don't break anything: 1.1.0
> - Changes that break how the project was used before: 2.0.0
