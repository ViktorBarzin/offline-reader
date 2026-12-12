# Offline Reader Constitution

## Core Principles

### Captured pages are untrusted and script-free
A Page is one self-contained HTML file with its scripts stripped. The Reader renders it in a sandboxed iframe without `allow-scripts`. This is the security boundary between third-party content and our origin, so no plan may let captured JavaScript run (ADR-0006).

### The Reader works with no network
A Downloaded Capture lives in IndexedDB, and the service worker precaches the app shell. A feature must keep the offline cold start and offline reading working. Treat a Capture on the device as re-downloadable, because iOS may evict it.

### One Kubernetes Job per Capture
The FastAPI app creates one bounded Job per Crawl, with its own resource limits and deadline. Crawls never run inside the web pod (ADR-0002).

### All state lives on one PVC
Pages, manifests and the SQLite metadata file share one NFS volume. The app runs as a single replica with the Recreate strategy, to suit SQLite's single writer (ADR-0004).

### Data is owner-only behind /api
`/api` and `/metrics` sit behind Authentik forward-auth. The static app shell is public so an old service worker can update itself while signed out, and it must hold no capture data and no secrets (ADR-0008).

### Use the glossary words
Name things with the terms in CONTEXT.md: Capture, Page, Crawl, Scope, Library, Download, Refresh, Reader. Specs and code use the same word for the same thing.

Working rules for agents live in AGENTS.md; this file holds only what a plan for this repo must respect.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
