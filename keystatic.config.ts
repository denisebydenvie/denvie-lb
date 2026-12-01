// Keystatic schema: the client edits these at /keystatic. The site reads them only through lib/data.
import { collection, config, fields, singleton } from "@keystatic/core";
import { createElement } from "react";
import { photoField } from "@/lib/photo-field";

// Local files in dev (no login). Production always uses GitHub: local mode has no auth.
// Set NEXT_PUBLIC_KEYSTATIC_STORAGE=github in dev only to create or test the GitHub app.
const local = process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE !== "github";

const list = (label: string, itemLabel: string) =>
  fields.array(fields.text({ label: itemLabel }), { label, itemLabel: (p) => p.value || itemLabel });

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default config({
  storage: local ? { kind: "local" } : { kind: "github", repo: "denisebydenvie/denvie-lb" },
  ui: {
    // Square logo (served from app/icon.svg); it has its own background, so it suits light and dark mode.
    brand: { name: "Denvie LB", mark: () => createElement("img", { src: "/icon.svg", alt: "", width: 24, height: 24 }) },
    navigation: { Shop: ["products", "categories"], Settings: ["settings"] },
  },
  collections: {
    products: collection({
      label: "Products",
      slugField: "name",
      path: "content/products/*",
      format: { data: "json" },
      columns: ["name", "category", "price", "availability"],
      schema: {
        name: fields.slug({ name: { label: "Name" }, slug: { label: "Web address", description: "Used in the product link. Changing it breaks old shared links." } }),
        order: fields.integer({ label: "Position", description: "Lower numbers show first in the shop.", defaultValue: 100 }),
        category: fields.relationship({ label: "Category", collection: "categories", validation: { isRequired: true } }),
        description: fields.text({ label: "Description", multiline: true }),
        price: fields.number({ label: "Price (USD)", description: "Leave empty if you don't want to show a price." }),
        priceDisplay: fields.select({
          label: "Price display",
          options: [
            { label: "Show the price", value: "show" },
            { label: "Price on request", value: "on_request" },
          ],
          defaultValue: "show",
        }),
        photos: fields.array(
          photoField({ label: "Photo", directory: "public/media/products", publicPath: "/media/products/", validation: { isRequired: true } }),
          { label: "Photos", description: "First = main photo, second = shown on hover.", itemLabel: (p) => p.value?.filename ?? "Photo" },
        ),
        sizes: list("Sizes", "Size"),
        colors: list("Colours", "Colour"),
        materials: fields.text({ label: "Material" }),
        availability: fields.select({
          label: "Stock",
          options: [
            { label: "In stock", value: "in_stock" },
            { label: "Only a few left", value: "low_stock" },
            { label: "Out of stock", value: "out_of_stock" },
          ],
          defaultValue: "in_stock",
        }),
        featured: fields.checkbox({ label: "Show in “This season's favourites”" }),
        enquiryAction: fields.select({
          label: "How customers ask about it",
          options: [
            { label: "Site default (WhatsApp)", value: "default" },
            { label: "WhatsApp", value: "whatsapp" },
            { label: "Instagram message", value: "instagram" },
            { label: "Phone call", value: "phone" },
            { label: "Visit the shop", value: "visit" },
            { label: "No button", value: "none" },
          ],
          defaultValue: "default",
        }),
        enquiryMessage: fields.text({ label: "Custom WhatsApp message (optional)", multiline: true }),
        mock: list("To confirm", "Note"),
      },
    }),
    categories: collection({
      label: "Categories",
      slugField: "name",
      path: "content/categories/*",
      format: { data: "json" },
      columns: ["name", "order"],
      schema: {
        name: fields.slug({ name: { label: "Name" } }),
        order: fields.integer({ label: "Position", description: "Lower numbers show first.", defaultValue: 100 }),
      },
    }),
  },
  singletons: {
    settings: singleton({
      label: "Shop details",
      path: "content/settings",
      format: { data: "json" },
      schema: {
        contact: fields.object(
          {
            whatsapp: fields.text({ label: "WhatsApp number", description: "With country code, e.g. +96171713236" }),
            phone: fields.text({ label: "Phone number" }),
            email: fields.text({ label: "Email", description: "Hidden on the site while empty." }),
            delivery: fields.text({ label: "Delivery note" }),
          },
          { label: "Contact" },
        ),
        instagramHandle: fields.text({ label: "Instagram username", description: "Without the @" }),
        address: fields.object(
          {
            lines: list("Address lines", "Line"),
            geo: fields.object({ lat: fields.number({ label: "Latitude" }), lng: fields.number({ label: "Longitude" }) }, { label: "Map position" }),
            plusCode: fields.text({ label: "Plus code" }),
            mapsUrl: fields.url({ label: "Google Maps link" }),
          },
          { label: "Address" },
        ),
        timezone: fields.text({ label: "Time zone", defaultValue: "Asia/Beirut" }),
        hours: fields.array(
          fields.object({
            label: fields.text({ label: "Label", description: "e.g. Monday – Saturday" }),
            days: fields.multiselect({ label: "Days", options: days.map((d, i) => ({ label: d, value: String(i) })) }),
            open: fields.text({ label: "Opens", description: "24-hour time, e.g. 10:00. Empty = closed." }),
            close: fields.text({ label: "Closes", description: "e.g. 19:00" }),
          }),
          { label: "Opening hours", itemLabel: (p) => p.fields.label.value || "Hours" },
        ),
        socials: fields.array(
          fields.object({
            platform: fields.text({ label: "Platform", description: "e.g. instagram" }),
            label: fields.text({ label: "Label" }),
            url: fields.url({ label: "Link" }),
          }),
          { label: "Social links", itemLabel: (p) => p.fields.label.value || "Link" },
        ),
        mock: list("To confirm", "Note"),
      },
    }),
  },
});
