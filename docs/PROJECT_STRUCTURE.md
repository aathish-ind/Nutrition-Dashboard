# Project structure

```text
.
├── index.html              # Standalone nutrition tracker
├── editor/
│   └── index.html          # Separate code-only GitHub editor
├── docs/                   # User and maintainer documentation
├── tests/                  # Manual test plans and cases
└── sample-data/            # Non-personal example data
```

The main app is self-contained: its styles and application logic are embedded in `index.html`. Documentation and sample data do not need to be loaded by the app.
