# Display name formatter

`formatName(value)` converts a value to text and trims surrounding whitespace.
Missing or blank names become `Guest`. A numeric zero remains `0`.

Run the checks with Node.js from the repository root.

```sh
node test/check.mjs
```

There are no external dependencies. A failed check sets a nonzero exit code.
