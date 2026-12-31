import tempfile
import unittest
from pathlib import Path
from world import World

class WorldTests(unittest.TestCase):
    def test_presence_motion_reset_and_persistence(self):
        with tempfile.TemporaryDirectory() as temp:
            path=Path(temp)/"fictional-world.json"
            world=World(path,max_memory=3)
            self.assertEqual(world.snapshot()["mood"],"dormant")
            a=world.apply("presence",{"count":2})
            self.assertEqual(a["active_visitors"],2)
            self.assertEqual(a["visitors_seen"],2)
            self.assertEqual(a["mood"],"social")
            self.assertEqual(world.apply("motion",{"level":0.9})["mood"],"volatile")
            for _ in range(5): world.apply("motion",{"level":0})
            self.assertEqual(len(world.snapshot()["memory"]),3)
            self.assertEqual(World(path).snapshot(),world.snapshot())
            reset=world.apply("reset",{})
            self.assertEqual(reset["active_visitors"],0)
            self.assertEqual(reset["visitors_seen"],0)
            self.assertEqual(reset["mood"],"dormant")
