CREATE TABLE `media` (
	`id` int AUTO_INCREMENT NOT NULL,
	`filename` varchar(500) NOT NULL,
	`originalName` varchar(500),
	`mimeType` varchar(100),
	`size` int,
	`url` varchar(1000) NOT NULL,
	`fileKey` varchar(500) NOT NULL,
	`folder` varchar(200) DEFAULT 'general',
	`alt` varchar(500),
	`description` text,
	`width` int,
	`height` int,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`uploadedBy` int,
	CONSTRAINT `media_id` PRIMARY KEY(`id`)
);
