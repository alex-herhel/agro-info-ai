import json

from app.llm_connect.client import get_partial_answer


def test_answer_can_be_read_at_every_moment_while_it_arrives() -> None:
    answer = 'Так, "пшениця" підходить \U0001f33e\nAlso barley.'
    # json.dumps writes every letter that is not ASCII as an escape, such as \u0422.
    json_text = json.dumps({"answer": answer, "charts": ["temperature"]})

    for length in range(len(json_text) + 1):
        assert answer.startswith(get_partial_answer(json_text[:length]))

    assert get_partial_answer(json_text) == answer
