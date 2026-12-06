import unittest

from worker.modes import resolve_job_model, resolve_model


class TranscriptionModeTests(unittest.TestCase):
    def test_modes_map_to_worker_models(self):
        self.assertEqual(resolve_model("fast"), "small")
        self.assertEqual(resolve_model("balanced"), "turbo")
        self.assertEqual(resolve_model("accurate"), "large")

    def test_unknown_mode_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Unsupported transcription mode"):
            resolve_model("turbo")

    def test_legacy_queued_jobs_remain_supported(self):
        self.assertEqual(resolve_job_model({"model": "turbo"}), "turbo")

    def test_unknown_job_mode_is_rejected_even_with_legacy_model(self):
        with self.assertRaisesRegex(ValueError, "Unsupported transcription mode"):
            resolve_job_model({"mode": "unknown", "model": "turbo"})


if __name__ == "__main__":
    unittest.main()
