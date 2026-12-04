from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]
DIRECTOR = ROOT / "skills" / "frontend-director"
PIN = "87ebe2e9b99ae22ae76deaa2a20aae66b43adb63"

class ImageParityContractTests(unittest.TestCase):
    def test_route_requires_reference_and_comparator(self):
        skill = (DIRECTOR / "SKILL.md").read_text(encoding="utf-8")
        for marker in ("Ixe1/ui-from-image", "UI from image gate", "resolve-ui-from-image.ps1", "compare_screenshots.py", "NEEDS_REVISION", "BLOCKED", "report.json"):
            with self.subTest(marker=marker):
                self.assertIn(marker, skill)

    def test_pinned_resolver_preserves_full_upstream(self):
        resolver = (DIRECTOR / "scripts" / "resolve-ui-from-image.ps1").read_text(encoding="utf-8")
        for marker in (PIN, "https://github.com/Ixe1/ui-from-image.git", "clone", "--detach", "status --porcelain", "examples/concept-source.png", "examples/implementation-full-page.png", "references/visual-qa.md", "references/asset-prompts.md", "scripts/compare_screenshots.py", "agents/openai.yaml", "AGENTS.md.template", "SKILL.md", "README.md"):
            with self.subTest(marker=marker):
                self.assertIn(marker, resolver)

if __name__ == "__main__":
    unittest.main()
