# Skriptor Benchmarking Suite

This suite allows you to benchmark Whisper models for accuracy (WER/CER) and resource usage.

## Setup

Install the benchmark project from this directory:

```bash
uv sync --locked
```

The benchmark has its own `.venv` and `uv.lock`, separate from the worker
environment. It depends on the local worker project to access the production
transcriber.

## Running the Benchmark

To run the benchmark on all models and all audio files:
```bash
uv run --locked python benchmark.py
```

To limit to a few files or specific models:
```bash
uv run --locked python benchmark.py --limit 5 --models tiny base small
```

The results will be saved to `benchmark_results.json`.

## Generating Reports

After running the benchmark, generate the Markdown and Excel reports:
```bash
uv run --locked python exporter.py
```
- `benchmarking_report.md`: Detailed analysis and summary tables (including WER and CER).
- `benchmarking_raw.xlsx`: Categorized raw data.

## Viewing the Dashboard

To launch the interactive Streamlit dashboard:
```bash
uv run --locked streamlit run dashboard.py
```

## Dataset Structure

The script automatically discovers datasets in the repository-level `audio_dataset/`.
Each dataset folder should contain:
- `.mp3` audio files.
- A `.tsv` file with columns: `Audio file`, `Start`, `End`, `Text`.

The `benchmark` Compose profile mounts `audio_dataset/` read-only and writes
results to a named volume. The dashboard profile reads from that same volume,
so neither datasets nor generated reports are copied into image layers.

## Key Metrics Evaluated
- **WER (Word Error Rate)**: Measure of transcription accuracy at the word level.
- **CER (Character Error Rate)**: Measure of transcription accuracy at the character level.
- **RTF (Real-Time Factor)**: Processing time divided by audio duration.
- **Peak RAM/VRAM**: Maximum memory footprint during inference.
