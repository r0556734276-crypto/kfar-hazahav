"""בדיקות לסוכן, בלי אינטרנט, בלי שרת ובלי AI. הרצה: python test_agent.py"""
import copy
import json
import os
import unittest
from pathlib import Path
from unittest.mock import patch

os.environ["AGENT_MODE"] = "demo"

import calculations as calc  # noqa: E402
from agent import decide, run_order_guide  # noqa: E402
from config import AgentError  # noqa: E402
from logger import AgentLogger  # noqa: E402
from production_plan import finish_plan, start_plan  # noqa: E402

SAMPLE = json.loads(Path(__file__).with_name("sample_data.json").read_text(encoding="utf-8"))
CONFIG = SAMPLE["gameConfig"]


class AgentTests(unittest.TestCase):
    def setUp(self):
        self.village = copy.deepcopy(SAMPLE["village"])
        self.logger = AgentLogger()
        patcher = patch("tools.get_village", lambda token: copy.deepcopy(self.village))
        patcher.start()
        self.addCleanup(patcher.stop)

    # ---------- פעולה 1 ----------
    def test_order_steps(self):
        steps = calc.order_steps({"snack": 2}, self.village, CONFIG)
        self.assertEqual(
            [(s["kind"], s["item"], s["qty"], s["place"]) for s in steps],
            [("make", "cornmeal", 1, "mill"), ("harvest", "peanut", 2, "field-peanut"),
             ("make", "snack", 2, "factory")])

    def test_order_uses_products_in_queue(self):
        steps = calc.order_steps({"yogurt": 2}, self.village, CONFIG)
        self.assertEqual([(s["kind"], s["place"]) for s in steps], [("collect", "dairy")])

    def test_order_guide_actions(self):
        text, actions = run_order_guide("o1", self.village, CONFIG, self.logger)
        self.assertIn("חנות הממתקים", text)
        self.assertEqual([(a.type, a.place, a.recipe) for a in actions],
                         [("navigate", "mill", None), ("highlight", "mill", 1)])

    def test_unknown_order_asks(self):
        text, actions = run_order_guide("foo", self.village, CONFIG, self.logger)
        self.assertIn("על איזו הזמנה", text)
        self.assertEqual(actions, [])

    def test_decide(self):
        self.assertEqual(decide("מה חסר להזמנה של המכולת?", self.village, self.logger).orderId, "o3")
        self.assertEqual(decide("מה כדאי להכין?", self.village, self.logger).action, "production_plan")
        self.assertEqual(decide("Lorem ipsum", self.village, self.logger).action, "other")

    # ---------- פעולה 2 ----------
    def test_plan(self):
        jobs = calc.calculate_plan(self.village, CONFIG)
        self.assertEqual([j["output"] for j in jobs],
                         ["cake", "snack", "goatmilk", "goatmilk", "goatmilk", "popcorn", "yogurt", "flour"])
        self.assertEqual(sum(j["profit"] for j in jobs), 91)

    def test_warning(self):
        jobs = calc.calculate_plan(self.village, CONFIG)
        warnings = calc.find_warnings(jobs, self.village, CONFIG)
        self.assertEqual([(w["item"], w["used"], w["neededForOrders"]) for w in warnings], [("flour", 1, 2)])

    def test_approve(self):
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        _, actions = finish_plan(approval["threadId"], True, "foo", "token")
        self.assertEqual(len(actions), 8)
        self.assertEqual(actions[0], {"type": "make", "building": "bakery", "recipe": 2})

    def test_cancel(self):
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        _, actions = finish_plan(approval["threadId"], False, "foo", "token")
        self.assertEqual(actions, [])

    def test_approve_twice(self):
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        finish_plan(approval["threadId"], True, "foo", "token")
        with self.assertRaises(AgentError):
            finish_plan(approval["threadId"], True, "foo", "token")

    def test_other_player_cannot_approve(self):
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        with self.assertRaises(AgentError):
            finish_plan(approval["threadId"], True, "bar", "token")

    def test_village_changed_before_approval(self):
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        self.village["inventory"]["eggs"] = 0
        text, actions = finish_plan(approval["threadId"], True, "foo", "token")
        self.assertEqual(len(actions), 7)
        self.assertIn("השתנה", text)

    def test_nothing_to_make(self):
        self.village["inventory"] = {}
        _, approval = start_plan("foo", "token", CONFIG, self.logger)
        self.assertIsNone(approval)

    # ---------- לוגים ----------
    def test_log_and_limit(self):
        logger = AgentLogger(used_today=1, limit=2)
        decide("Lorem ipsum", self.village, logger)
        self.assertEqual(logger.records[0]["feature"], "decide")
        with self.assertRaises(AgentError):
            decide("Lorem ipsum", self.village, logger)


if __name__ == "__main__":
    unittest.main()
