import unittest

from backend.tools.health_tool import calorie_targets


class CalorieTargetTests(unittest.TestCase):
    def test_activity_level_changes_maintenance_estimate(self):
        inputs = {
            "weight_kg": 70,
            "height_cm": 170,
            "age": 30,
        }

        sedentary = calorie_targets.invoke(
            {**inputs, "activity_level": "sedentary"}
        )
        moderate = calorie_targets.invoke(
            {**inputs, "activity_level": "moderate"}
        )

        self.assertIn("1941 kcal/day", sedentary)
        self.assertIn("2507 kcal/day", moderate)

    def test_unknown_activity_level_is_rejected(self):
        result = calorie_targets.invoke(
            {
                "weight_kg": 70,
                "height_cm": 170,
                "age": 30,
                "activity_level": "sometimes",
            }
        )

        self.assertIn("Activity level must be", result)


if __name__ == "__main__":
    unittest.main()
