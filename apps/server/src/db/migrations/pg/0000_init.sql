CREATE TABLE IF NOT EXISTS "series" (
	"id" text PRIMARY KEY NOT NULL,
	"mangadex_id" text,
	"title" text NOT NULL,
	"sort_title" text NOT NULL,
	"alt_titles_json" text NOT NULL,
	"description" text NOT NULL,
	"status" text NOT NULL,
	"year" integer,
	"authors_json" text NOT NULL,
	"artists_json" text NOT NULL,
	"tags_json" text NOT NULL,
	"demographic" text,
	"content_rating" text,
	"original_language" text,
	"cover_url" text,
	"cover_path" text,
	"root_folder" text NOT NULL,
	"folder_name" text NOT NULL,
	"monitored" boolean NOT NULL,
	"monitor_mode" text NOT NULL,
	"preferred_language" text NOT NULL,
	"preferred_source" text,
	"last_synced_at" text,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "series_mangadex_id_idx" ON "series" USING btree ("mangadex_id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "series_sort_title_idx" ON "series" USING btree ("sort_title");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "series_sources" (
	"id" text PRIMARY KEY NOT NULL,
	"series_id" text NOT NULL REFERENCES "series"("id") ON DELETE CASCADE,
	"provider" text NOT NULL,
	"external_id" text NOT NULL,
	"external_url" text NOT NULL,
	"title" text NOT NULL,
	"priority" integer NOT NULL,
	"enabled" boolean NOT NULL,
	"last_checked_at" text,
	"created_at" text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "series_sources_series_provider_ext_idx" ON "series_sources" USING btree ("series_id","provider","external_id");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "series_sources_series_id_idx" ON "series_sources" USING btree ("series_id");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "chapters" (
	"id" text PRIMARY KEY NOT NULL,
	"series_id" text NOT NULL REFERENCES "series"("id") ON DELETE CASCADE,
	"chapter_number" text NOT NULL,
	"chapter_sort" double precision NOT NULL,
	"volume_number" text,
	"title" text,
	"language" text NOT NULL,
	"scanlation_group" text,
	"source_provider" text,
	"external_chapter_id" text,
	"external_url" text,
	"published_at" text,
	"monitored" boolean NOT NULL,
	"status" text NOT NULL,
	"file_path" text,
	"file_size" bigint,
	"page_count" integer,
	"error_message" text,
	"downloaded_at" text,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS "chapters_series_lang_num_idx" ON "chapters" USING btree ("series_id","language","chapter_number");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "chapters_series_sort_idx" ON "chapters" USING btree ("series_id","chapter_sort");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "chapters_status_monitored_idx" ON "chapters" USING btree ("status","monitored");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "download_jobs" (
	"id" text PRIMARY KEY NOT NULL,
	"series_id" text NOT NULL REFERENCES "series"("id") ON DELETE CASCADE,
	"chapter_id" text NOT NULL REFERENCES "chapters"("id") ON DELETE CASCADE,
	"provider" text NOT NULL,
	"status" text NOT NULL,
	"progress" integer NOT NULL,
	"total_pages" integer,
	"downloaded_pages" integer NOT NULL,
	"attempts" integer NOT NULL,
	"max_attempts" integer NOT NULL,
	"error_message" text,
	"started_at" text,
	"finished_at" text,
	"created_at" text NOT NULL,
	"updated_at" text NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "download_jobs_status_created_idx" ON "download_jobs" USING btree ("status","created_at");
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "download_jobs_chapter_id_idx" ON "download_jobs" USING btree ("chapter_id");
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "settings" (
	"key" text PRIMARY KEY NOT NULL,
	"value_json" text NOT NULL,
	"updated_at" text NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS "activity_logs" (
	"id" text PRIMARY KEY NOT NULL,
	"event_type" text NOT NULL,
	"level" text NOT NULL,
	"message" text NOT NULL,
	"series_id" text,
	"chapter_id" text,
	"metadata_json" text,
	"created_at" text NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "activity_logs_created_at_idx" ON "activity_logs" USING btree ("created_at");
