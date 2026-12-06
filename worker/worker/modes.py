from collections.abc import Mapping


MODE_TO_MODEL = {
    "fast": "small",
    "balanced": "turbo",
    "accurate": "large",
}

_LEGACY_MODEL_TO_MODE = {
    "small": "fast",
    "turbo": "balanced",
    "large": "accurate",
}


def resolve_model(mode: str) -> str:
    try:
        return MODE_TO_MODEL[mode]
    except KeyError:
        raise ValueError(f"Unsupported transcription mode: {mode}") from None


def resolve_job_model(job_data: Mapping[str, object]) -> str:
    mode = job_data.get("mode")
    if mode is None:
        legacy_model = job_data.get("model")
        mode = (
            _LEGACY_MODEL_TO_MODE.get(legacy_model)
            if isinstance(legacy_model, str)
            else None
        )

    if not isinstance(mode, str):
        raise ValueError("Job must include a valid transcription mode")

    return resolve_model(mode)
