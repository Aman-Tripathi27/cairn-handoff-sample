# Offline-first storage

For apps people use without a connection.

## Work in progress stays on the device

*Decision*

Drafts and unfinished work are saved on the device. They go to the server only when the person publishes or shares them.

**Why:** People keep working without a signal, and nothing unfinished leaves their device.

**Turned down:** Saving every draft to the server

## The local copy is what the screen shows

*Decision*

Screens read from local storage. Syncing updates that copy in the background.

**Why:** The app opens at once and works the same with a slow connection or none.

**Turned down:** Asking the server each time a screen opens

## Say what a new feature does without a network

*House rule*

Before building a feature, say how it behaves offline and test that case.

**Why:** Offline problems are easy to miss on an office connection.

By Cairn for Code. CC0-1.0.
