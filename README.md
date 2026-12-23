**Live: https://sjgant80-hub.github.io/kar-minimal-fallform-fall-instance-2/**

# kar-minimal-fallform-fall-instance-2

## What it is

Add a minimal fallform HTML page to a fall-os instance to collect configuration data from the estate manager. The page can be served directly by the OS without external dependencies. First step: Deploy fallform on a fall-os node and expose a simple HTML form endpoint. Why: It shows how a self‑contained OS can host its own data‑capture interface, reducing reliance on third‑party services.

The logic lives in `kernel.mjs`: pure functions, no network, no storage. The page (`index.html`) carries that same file, copied in byte for byte, so the page runs exactly the code the tests check. It works offline.

## Run the tests

```
node --test kernel.test.mjs
```

Node 18 or newer; nothing to install. The tests were also put through a mutation gate (the code broken on purpose, one point at a time) and caught every break before this was published.

## Limits

- This is the first, smallest working piece of the idea, not the whole of it.
- It was built by Kar unattended, at night; a person has not reviewed it.
- It keeps nothing: no account, no server, no storage. Close the page and the inputs are gone.
- Passing tests show the code does what its tests say, and no more.

Built by Kar for AI Native Solutions.
