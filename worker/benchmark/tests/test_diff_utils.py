import re
import unittest

from worker.benchmark.diff_utils import build_word_diff


class BuildWordDiffTests(unittest.TestCase):
    def test_identical_repeated_words_are_not_marked_as_changes(self):
        source, generated = build_word_diff(
            "the word word is here", "the word word is here"
        )

        self.assertEqual(source, "the word word is here")
        self.assertEqual(generated, "the word word is here")
        self.assertNotIn("<del", source)
        self.assertNotIn("<ins", generated)

    def test_one_repeated_word_insertion_is_aligned_as_an_insertion(self):
        source, generated = build_word_diff("go home now", "go go home now")

        self.assertEqual(source, "go home now")
        self.assertEqual(generated.count("<ins"), 1)
        visible_generated = re.sub(r"</?(?:del|ins)\b[^>]*>", "", generated)
        self.assertEqual(visible_generated, "go go home now")
        self.assertNotIn("<del", source)

    def test_frequent_words_remain_matchable(self):
        source_text = " ".join(["begin", *["echo"] * 300, "end"])
        generated_text = " ".join(["begin", *["echo"] * 301, "end"])

        source, generated = build_word_diff(source_text, generated_text)

        self.assertNotIn("<del", source)
        self.assertEqual(generated.count("<ins"), 1)

    def test_changed_text_is_escaped_before_rendering(self):
        source, generated = build_word_diff("<script> safe", "<script> altered")

        self.assertIn("&lt;script&gt;", source)
        self.assertIn("&lt;script&gt;", generated)
        self.assertNotIn("<script>", source)
        self.assertNotIn("<script>", generated)
        self.assertIn("<del", source)
        self.assertIn("<ins", generated)


if __name__ == "__main__":
    unittest.main()
