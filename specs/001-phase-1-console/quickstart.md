# Quickstart: Phase I Console App

## Prerequisites
- Python 3.13+
- `uv` installed (`pip install uv`)

## Setup
1. Install dependencies:
   ```bash
   uv sync
   ```

## Running the App
Start the interactive console:
```bash
uv run python -m src.todo.main
```

## Running Tests
Execute the test suite:
```bash
uv run pytest
```
Check coverage:
```bash
uv run pytest --cov=src
```
