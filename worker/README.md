# Skriptor Worker

The Python transcription worker lives in `worker/worker` and runs WhisperX
using the transcription mode selected by the application.

## Local development

```bash
task worker:install
task worker:run
task worker:test
```

The worker's locked Python environment is defined by
[`worker/pyproject.toml`](./worker/pyproject.toml) and `worker/uv.lock`.

## Container images

All container definitions are in `container/`. Build or run the worker with:

```bash
task image:build:worker
task stack:up
```

The worker image contains its Python/CUDA runtime and application only. Model
artifacts are downloaded on demand and persisted in the `huggingface_cache`
volume; they are not included in image layers. The full stack requests an
NVIDIA GPU, so the host must have NVIDIA Container Toolkit installed.

The benchmark project and audio datasets are repository-level directories:
`benchmark/` and `audio_dataset/`. See [the benchmark guide](../benchmark/README.md)
for local runs and the Compose benchmark profile.
