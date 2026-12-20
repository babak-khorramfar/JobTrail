import unittest
from unittest.mock import patch

from credits import add_authors, contribution


def pull(login, number, merged=True, kind="User"):
    return {"number": number, "merged_at": "today" if merged else None,
            "user": {"login": login, "id": number, "type": kind}}


class CreditsTest(unittest.TestCase):
    @patch("credits.api", return_value=[{"filename": "README.md"}])
    @patch("credits.subprocess.check_output", side_effect=[
        b'{"name":"Sam <Example>"}', b'{"name":null}'
    ])
    def test_only_new_people_once(self, profile, files):
        config = {"contributors": [{"login": "known", "contributions": ["ideas"]}]}
        pulls = [pull("Known", 1), pull("robot", 2, kind="Bot"),
                 pull("closed", 3, merged=False), pull("sam", 4),
                 pull("sam", 5), pull("kim", 6), {"user": None, "merged_at": "today"}]
        add_authors(config, pulls)
        add_authors(config, pulls)
        original, sam, kim = config["contributors"]
        self.assertEqual(original["contributions"], ["ideas"])
        self.assertEqual(sam["name"], "Sam &lt;Example&gt;")
        self.assertEqual(sam["avatar_url"], "https://avatars.githubusercontent.com/u/4?v=4")
        self.assertEqual(sam["profile"], "https://github.com/sam")
        self.assertEqual(sam["contributions"], ["doc"])
        self.assertEqual(kim["name"], "kim")
        self.assertEqual(profile.call_count, 2)
        self.assertEqual(files.call_count, 2)

    def test_file_types(self):
        self.assertEqual(contribution([{"filename": "tests/app.ts"}]), "test")
        self.assertEqual(contribution([{"filename": "README.md"},
                                       {"filename": "src/app.ts"}]), "code")
