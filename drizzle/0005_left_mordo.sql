CREATE TABLE `pageViews` (
	`id` int AUTO_INCREMENT NOT NULL,
	`contentType` enum('news','program') NOT NULL,
	`contentId` int NOT NULL,
	`viewedAt` timestamp NOT NULL DEFAULT (now()),
	`userAgent` varchar(500),
	`ipAddress` varchar(45),
	`referrer` varchar(1000),
	CONSTRAINT `pageViews_id` PRIMARY KEY(`id`)
);
