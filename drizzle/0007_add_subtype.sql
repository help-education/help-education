ALTER TABLE `programs` ADD COLUMN `subType` varchar(50) DEFAULT 'degree';

-- Update existing programs with correct subType based on name patterns
UPDATE `programs` SET `subType` = 'diploma' WHERE `name` LIKE '%文凭%' OR `nameEn` LIKE '%Diploma%';
UPDATE `programs` SET `subType` = 'master' WHERE `name` LIKE '%硕士%' OR `nameEn` LIKE '%Master%';
UPDATE `programs` SET `subType` = 'phd' WHERE `name` LIKE '%博士%' OR `nameEn` LIKE '%PhD%' OR `nameEn` LIKE '%Doctor%';
UPDATE `programs` SET `subType` = 'degree' WHERE `subType` IS NULL OR `subType` = 'degree';
