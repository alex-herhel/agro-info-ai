from ..common.constants import WarningCode


# The visitor gets a fixed text instead of an answer, and no model is called.
class ChatRefusedError(Exception):
    def __init__(self, code: WarningCode) -> None:
        super().__init__(code)
        self.code = code
