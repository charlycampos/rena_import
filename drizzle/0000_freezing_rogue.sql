CREATE TABLE `catalog_delitos` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_delitos_nombre_unique` ON `catalog_delitos` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_departamento` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_departamento_nombre_unique` ON `catalog_departamento` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_dependencia_policial` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_dependencia_policial_nombre_unique` ON `catalog_dependencia_policial` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_distrito` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`provincia_id` integer,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE TABLE `catalog_distrito_fiscal` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_distrito_fiscal_nombre_unique` ON `catalog_distrito_fiscal` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_distrito_judicial` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_distrito_judicial_nombre_unique` ON `catalog_distrito_judicial` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_establecimiento_penitenciario` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`ubicacion` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_establecimiento_penitenciario_nombre_unique` ON `catalog_establecimiento_penitenciario` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_estado_civil` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_estado_civil_nombre_unique` ON `catalog_estado_civil` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_modalidad` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_modalidad_nombre_unique` ON `catalog_modalidad` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_motivo_detencion` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_motivo_detencion_nombre_unique` ON `catalog_motivo_detencion` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_pais` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_pais_nombre_unique` ON `catalog_pais` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_provincia` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`departamento_id` integer,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE TABLE `catalog_sexo` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_sexo_nombre_unique` ON `catalog_sexo` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_sub_unidad_pnp` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`unidad_policial_id` integer,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_sub_unidad_pnp_nombre_unique` ON `catalog_sub_unidad_pnp` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_tipo_documento` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`abreviatura` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_tipo_documento_nombre_unique` ON `catalog_tipo_documento` (`nombre`);--> statement-breakpoint
CREATE TABLE `catalog_unidad_policial` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nombre` text NOT NULL,
	`codigo` text,
	`activo` integer DEFAULT true
);
--> statement-breakpoint
CREATE UNIQUE INDEX `catalog_unidad_policial_nombre_unique` ON `catalog_unidad_policial` (`nombre`);--> statement-breakpoint
CREATE TABLE `detained_persons` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`apellido_paterno` text NOT NULL,
	`apellido_materno` text NOT NULL,
	`nombres` text NOT NULL,
	`numero_documento_identidad` text NOT NULL,
	`tipo_documento_id` integer,
	`sexo_id` integer,
	`edad` text,
	`pais_id` integer,
	`fecha_nacimiento` text,
	`estado_civil_id` integer,
	`fecha_detencion` text NOT NULL,
	`unidad_policial_id` integer,
	`departamento_id` integer,
	`provincia_id` integer,
	`distrito_id` integer,
	`motivo_detencion_id` integer,
	`delito_id` integer,
	`modalidad_id` integer,
	`numero_documento` text,
	`numero_informe` text,
	`sub_unidad_pnp_id` integer,
	`nombre_fiscal_responsable` text,
	`numero_acta_libertad` text,
	`fecha_libertad` text,
	`imported_at` integer,
	`imported_by` integer,
	`archivo_origen` text
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text,
	`email` text,
	`role` text DEFAULT 'user',
	`created_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);