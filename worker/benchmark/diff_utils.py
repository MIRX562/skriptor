import difflib
from html import escape


def build_word_diff(source: str, generated: str) -> tuple[str, str]:
    source_words = str(source).split()
    generated_words = str(generated).split()
    source_parts = []
    generated_parts = []

    matcher = difflib.SequenceMatcher(
        None, source_words, generated_words, autojunk=False
    )

    for tag, source_start, source_end, generated_start, generated_end in (
        matcher.get_opcodes()
    ):
        source_text = escape(" ".join(source_words[source_start:source_end]))
        generated_text = escape(
            " ".join(generated_words[generated_start:generated_end])
        )

        if tag == "equal":
            source_parts.append(source_text)
            generated_parts.append(generated_text)
        elif tag == "delete":
            source_parts.append(
                f"<del style='color: #ff8a80; background-color: rgba(255, 82, 82, 0.15);'>{source_text}</del>"
            )
        elif tag == "insert":
            generated_parts.append(
                f"<ins style='color: #69f0ae; background-color: rgba(105, 240, 174, 0.15);'>{generated_text}</ins>"
            )
        else:
            source_parts.append(
                f"<del style='color: #ff8a80; background-color: rgba(255, 82, 82, 0.15);'>{source_text}</del>"
            )
            generated_parts.append(
                f"<ins style='color: #69f0ae; background-color: rgba(105, 240, 174, 0.15);'>{generated_text}</ins>"
            )

    return (
        " ".join(filter(None, source_parts)),
        " ".join(filter(None, generated_parts)),
    )
