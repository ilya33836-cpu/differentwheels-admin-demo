# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS, and JavaScript hosted on GitHub Pages. The owner selected a public, open demo. Data and edits stay in the current browser; no backend or live bot mutation is connected.

## Users

The primary user is the demo owner, who presents an auto-service Telegram assistant and its management experience to workshop staff or prospective clients. This audience and use are inferred from the request and surrounding project context.

## Product Purpose

An interactive public demo of an admin panel for the Telegram assistant adapted to the Pavlovo workshop «Разные колёса». Success means a visitor can navigate and use the important panel screens without confusion, and understand which information comes from the workshop's published materials.

## Positioning

A service-business demo that organizes the workshop's published prices and knowledge for an auto-service assistant, rather than a generic receptionist dashboard. This framing is inferred from the request.

## Operating Context

The site is open to everyone and has no sign-in. Screens are exercised in a browser during a product demonstration. Demo edits persist locally in that browser only.

## Capabilities and Constraints

The requested sections are overview, conversations, requests, services and prices, knowledge base, AI assistant settings/test, and business settings. The conversations screen should use a two-pane inbox and transcript layout inspired by the supplied Lumi reference, with working local search, filters, conversation selection, operator handoff, employee replies displayed as sent on behalf of the bot, and completion actions. All controls should have a working demo action. GitHub Pages is static, so conversations use synthetic names, test numbers, and messages; employee replies and other edits stay local and are not sent to Telegram or applied to the deployed bot. Any simulated AI response must be labeled as a demo.

## Brand Commitments

Use the workshop name «Разные колёса» and the logo/avatar supplied in the project at `outputs/differentwheels-bot/assets/avatar.png`. The public VK material is the source for workshop information.

## Evidence on Hand

- Published service catalog in `outputs/differentwheels-bot/worker/index.js`: 33 priced services and one product.
- Public profile details in the same source: г. Павлово, ул. Трудовая, 1Г; +7 (910) 877-99-30; an additional number +7 (999) 136-26-98.
- The VK cover says weekdays 10:00–20:00 and weekends closed; another community post says daily 10:00–20:00. The source conflict must remain visible and be presented as needing confirmation.
- User-supplied screenshots include the VK avatar, service cards, prices, and a description of the workshop.
- No production request list, dialog transcripts, or live bot settings API are available to this static site.

## Product Principles

- Show published service prices as listed and distinguish them from vehicle-specific estimates.
- Keep workshop facts traceable to the supplied VK materials and flag source conflicts.
- Keep the demo open while marking synthetic data clearly.
- Every visible control has an understandable action and feedback.
