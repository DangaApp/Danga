CREATE TABLE `users` (
	`username` text PRIMARY KEY NOT NULL,
	`password` text NOT NULL,
	`role` text NOT NULL,
	`created_at` integer DEFAULT CURRENT_TIMESTAMP NOT NULL
);
