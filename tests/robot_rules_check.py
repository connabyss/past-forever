"""Offline checks for .github/robot_rules.py, the rule every robot follows before it talks to an outside
contributor, and for the mute switch (CH 12-12 "ok mute")."""
import importlib.util
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("robot_rules", ROOT / ".github" / "robot_rules.py")
rr = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rr)


def said(login, when, kind="User", assoc="NONE"):
    return {"user": {"login": login, "type": kind}, "author_association": assoc, "created_at": when, "body": "x"}


def test_a_maintainer_spoke_only_counts_people_who_run_the_repo_after_the_time_given():
    since = "2026-12-12T02:20:00Z"
    assert rr.maintainer_spoke([said("connabyss", "2026-12-12T02:35:19Z")], "connabyss", since)
    assert rr.maintainer_spoke([said("helper", "2026-12-12T02:35:19Z", assoc="COLLABORATOR")], "connabyss", since)
    assert not rr.maintainer_spoke([said("connabyss", "2026-12-12T02:00:00Z")], "connabyss", since)  # before it
    assert not rr.maintainer_spoke([said("aaqib", "2026-12-12T02:35:19Z")], "connabyss", since)  # the contributor
    assert not rr.maintainer_spoke([said("github-actions[bot]", "2026-12-12T02:35:19Z", "Bot", "OWNER")],
                                   "connabyss", since)  # a robot never counts
    assert rr.maintainer_spoke([said("connabyss", "2026-12-12T02:35:19Z")], "connabyss", 0)  # 0 = ever


def test_the_mute_switch_reads_robots_quiet():
    import os
    saved = os.environ.pop("ROBOTS_QUIET", None)
    try:
        assert not rr.muted()
        os.environ["ROBOTS_QUIET"] = "true"
        assert rr.muted()
        os.environ["ROBOTS_QUIET"] = "false"
        assert not rr.muted()
    finally:
        os.environ.pop("ROBOTS_QUIET", None)
        if saved is not None:
            os.environ["ROBOTS_QUIET"] = saved


def test_the_greeter_is_muted_and_says_no_hello_while_it_is():
    # CH 12-12 "ok mute": every Greeter job sees ROBOTS_QUIET; hellos stop, the merge thank-you stays
    flow = (ROOT / ".github" / "workflows" / "welcome.yml").read_text(encoding="utf-8")
    assert re.search(r'\n  ROBOTS_QUIET: "true"\n', flow.split("\njobs:", 1)[0])
    first_issue = flow.split("\n  first-issue:\n", 1)[1].split("\n  pull-requests:\n", 1)[0]
    assert first_issue.index('"${ROBOTS_QUIET:-}" = "true"') < first_issue.index('/comments" -f body=')
    hello = flow.split('elif [ "$state" = "open" ]; then\n', 1)[1].split("\n", 1)[0]
    assert '"${ROBOTS_QUIET:-}" = "true"' in hello and "continue" in hello


if __name__ == "__main__":
    tests = [f for name, f in sorted(globals().items()) if name.startswith("test_") and callable(f)]
    for t in tests:
        t()
    print(f"ok: robot rules, {len(tests)} checks")
