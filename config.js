// SETTINGS. This is the only file you edit for a new client.
// 1. Copy the whole built site folder.
// 2. Change the text between the quotes below.
// 3. Set sample to false. The form stays locked until everything it needs is real.

window.PAGE = {
  // true  = demo. Shows the "sample page" banner, and the form sends nothing.
  // false = a real client's page.
  sample: true,

  // The HVAC company
  clientName: "Sample Heating",  // Shown at the top of every page
  city: "Burlington",            // Used in the headline
  serviceArea: "Burlington",     // Used in "Heating in ..." and the wrong-area message
  mailingAddress: "1 Sample Street, Burlington, ON",
  contactPhone: "905-555-0100",  // Made up. 555-01 numbers are set aside for examples.
  contactEmail: "office@example.com",
  tssaNumber: "",                // Look it up on tssa.org. Never guess it.

  // The first 3 characters of each postal code they serve.
  // The demo lets any postal code through. A real client's page only accepts these.
  postalPrefixes: ["L7L", "L7M", "L7N", "L7P", "L7R", "L7S", "L7T"],

  // The buttons under "What do you need?"
  jobs: ["Replace my furnace", "Repair or replace, not sure", "Switch from electric or oil heat"],

  // A real photo of the client's work. Put the file in this folder, then write
  // its name here, like "job.jpg". A wide photo works best. Leave both blank for no photo.
  photo: "",
  photoAlt: "",

  // Us
  operatorName: "Leadshore",
  operatorEmail: "hello@example.com",
  operatorAddress: "2 Sample Street, Burlington, ON",

  // The Leadshore ad and film as the opening screen, and "what the company receives" after the form.
  // Only ever shown in the demo. A real client's page (sample: false) never has them.
  campaign: true,
  // Where "Message us for a demo" goes: an Instagram, email or phone link, like "mailto:you@yourname.ca"
  // or "https://ig.me/m/yourname". While this is empty, that button is not shown.
  demoContact: "",

  // Web address of the lead tracker. Real clients only. The demo never uses it.
  endpoint: "",

  privacyUpdated: "December 27, 2026"
};
