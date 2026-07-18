CREATE TABLE "clients" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"whatsapp_alert_number" text DEFAULT '' NOT NULL,
	"pdf_url" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "leads" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"unit_id" uuid NOT NULL,
	"phone_number" text NOT NULL,
	"utm_source" text DEFAULT '' NOT NULL,
	"emi_budget" numeric(12, 2),
	"agency_notified" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "properties" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"client_id" uuid NOT NULL,
	"name" text NOT NULL,
	"tower_id" text NOT NULL,
	"model_url" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "units" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"property_id" uuid NOT NULL,
	"unit_code" text NOT NULL,
	"mesh_id" text NOT NULL,
	"bhk_type" text NOT NULL,
	"tower_id" text NOT NULL,
	"floor" integer NOT NULL,
	"carpet_area_sqft" numeric(10, 2) NOT NULL,
	"balcony_area_sqft" numeric(10, 2) NOT NULL,
	"bua_sqft" numeric(10, 2) NOT NULL,
	"terrace_area_sqft" numeric(10, 2) DEFAULT '0' NOT NULL,
	"cam_area_sqft" numeric(10, 2) NOT NULL,
	"price" numeric(14, 2) NOT NULL,
	"facing_pond" boolean DEFAULT false NOT NULL,
	"facing_river" boolean DEFAULT false NOT NULL,
	"facing_angular_river" boolean DEFAULT false NOT NULL,
	"facing_south" boolean DEFAULT false NOT NULL,
	"status" text DEFAULT 'available' NOT NULL,
	"description" text DEFAULT '' NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "leads" ADD CONSTRAINT "leads_unit_id_units_id_fk" FOREIGN KEY ("unit_id") REFERENCES "public"."units"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "properties" ADD CONSTRAINT "properties_client_id_clients_id_fk" FOREIGN KEY ("client_id") REFERENCES "public"."clients"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "units" ADD CONSTRAINT "units_property_id_properties_id_fk" FOREIGN KEY ("property_id") REFERENCES "public"."properties"("id") ON DELETE cascade ON UPDATE no action;