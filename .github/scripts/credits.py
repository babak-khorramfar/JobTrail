"""Rebuild pending credits from all merged PRs, even after skipped runs."""
import html
import json
from pathlib import Path
import subprocess


def api(path):
    output = subprocess.check_output(
        ["gh", "api", "--paginate", "--slurp", "repos/{owner}/{repo}/" + path]
    )
    return [item for page in json.loads(output) for item in page]


def contribution(files):
    paths = [item["filename"].lower() for item in files]
    if paths and all(p.endswith((".md", ".mdx")) or p.startswith("docs/") for p in paths):
        return "doc"
    if paths and all(p.startswith("tests/") or ".test." in p for p in paths):
        return "test"
    return "code"


def add_authors(config, pulls):
    known = {item["login"].lower() for item in config["contributors"]}
    for pr in pulls:
        user = pr.get("user") or {}
        if not pr["merged_at"] or user.get("type") != "User":
            continue
        login = user["login"]
        if login.lower() in known or login == "ghost":
            continue
        profile = json.loads(subprocess.check_output(["gh", "api", f"users/{login}"]))
        name = " ".join((profile.get("name") or "").split()) or login
        files = api(f"pulls/{pr['number']}/files?per_page=100")
        config["contributors"].append({
            "login": login,
            "name": html.escape(name),
            "avatar_url": f"https://avatars.githubusercontent.com/u/{user['id']}?v=4",
            "profile": f"https://github.com/{login}",
            "contributions": [contribution(files)],
        })
        known.add(login.lower())


if __name__ == "__main__":
    path = Path(".all-contributorsrc")
    config = json.loads(path.read_text())
    before = len(config["contributors"])
    add_authors(config, api("pulls?state=closed&base=master&per_page=100"))
    if len(config["contributors"]) != before:
        path.write_text(json.dumps(config, ensure_ascii=False, indent=2) + "\n")
