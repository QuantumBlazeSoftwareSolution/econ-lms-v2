CREATE TABLE "premium_resources" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"course_id" uuid NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"type" "resource_type" NOT NULL,
	"url" text NOT NULL,
	"thumbnail_url" text,
	"order" integer DEFAULT 0 NOT NULL,
	"duration" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "premium_resources" ADD CONSTRAINT "premium_resources_course_id_premium_courses_id_fk" FOREIGN KEY ("course_id") REFERENCES "public"."premium_courses"("id") ON DELETE cascade ON UPDATE no action;