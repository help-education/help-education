-- Update subType for existing programs based on name patterns
-- Diplomas
UPDATE programs SET subType = 'diploma' WHERE name LIKE '%文凭%' OR nameEn LIKE '%Diploma%';
-- Masters
UPDATE programs SET subType = 'master' WHERE (name LIKE '%硕士%' OR nameEn LIKE '%Master%') AND nameEn NOT LIKE '%Philosophy%';
-- Research (MPhil)
UPDATE programs SET subType = 'research' WHERE nameEn LIKE '%Philosophy%' AND nameEn LIKE '%Master%';
-- PhD
UPDATE programs SET subType = 'phd' WHERE name LIKE '%博士%' OR nameEn LIKE '%PhD%' OR nameEn LIKE '%Doctor%';
-- Everything else defaults to degree
UPDATE programs SET subType = 'degree' WHERE subType IS NULL OR subType = '';
-- Verify
SELECT id, name, nameEn, subType, faculty FROM programs ORDER BY faculty, subType;
