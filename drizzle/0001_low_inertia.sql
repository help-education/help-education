CREATE TABLE `news` (
	`id` int AUTO_INCREMENT NOT NULL,
	`title` varchar(500) NOT NULL,
	`summary` text,
	`contentZh` text,
	`titleEn` varchar(500),
	`summaryEn` text,
	`contentEn` text,
	`category` enum('official','academic','campus','achievement') NOT NULL DEFAULT 'official',
	`image` varchar(1000),
	`url` varchar(1000),
	`isFeatured` boolean DEFAULT false,
	`isPublished` boolean DEFAULT false,
	`publishDate` timestamp,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	`createdBy` int,
	CONSTRAINT `news_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `programs` (
	`id` int AUTO_INCREMENT NOT NULL,
	`programType` enum('undergraduate','postgraduate') NOT NULL,
	`faculty` varchar(200) NOT NULL,
	`name` varchar(500) NOT NULL,
	`description` text,
	`nameEn` varchar(500),
	`descriptionEn` text,
	`tags` text,
	`tagsEn` text,
	`isEnabled` boolean DEFAULT true,
	`hasContent` boolean DEFAULT false,
	`contentUrl` varchar(500),
	`sortOrder` int DEFAULT 0,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `programs_id` PRIMARY KEY(`id`)
);
