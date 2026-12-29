-- 0006 · Data: the four themes on the home page, marked as selected for the hackathon.
-- Only adds rows. A theme that already exists (same slug) is left as it is, so edits by organisers are kept.
INSERT INTO "themes" ("slug", "title", "description", "status", "sort_order") VALUES
  ('innovations-for-peacebuilders', 'Innovations for peacebuilders', '', 'adopted', 1),
  ('investable-solutions-for-peace', 'Developing investable solutions for peace', '', 'adopted', 2),
  ('global-movement-of-peacebuilders', 'Mobilising a global movement of peacebuilders', '', 'adopted', 3),
  ('future-possibilities-for-peace', 'Rethinking future possibilities for peace', '', 'adopted', 4)
ON CONFLICT ("slug") DO NOTHING;
