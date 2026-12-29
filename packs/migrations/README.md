# Database migrations

For projects where a schema change can lose somebody's data.

## Migrations only add

*Decision*

A migration adds columns and tables. Removing one takes a later release, after nothing reads it any more.

**Why:** The previous version keeps working, so a release can be rolled back.

**Turned down:** Renaming or dropping columns in the same release that stops using them

## Every migration can run twice

*Decision*

A migration that ran before does nothing the second time.

**Why:** A crash halfway through can be fixed by running it again.

## Ask before a migration deletes data

*House rule*

Show the affected tables and ask before writing a migration that deletes or rewrites existing rows.

**Why:** Lost data can't be brought back by reverting the code.

By Cairn for Code. CC0-1.0.
