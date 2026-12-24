export const studioServices = [
  { id: "cut", name: "Haircut & style", duration: 60, price: 55, specialist: "Maya Chen", description: "Consultation, wash, tailored cut and blow-dry." },
  { id: "gloss", name: "Gloss & finish", duration: 75, price: 78, specialist: "Maya Chen", description: "A shine-enhancing gloss finished with a soft blowout." },
  { id: "facial", name: "Signature facial", duration: 60, price: 68, specialist: "Leah Morgan", description: "A gentle cleanse, facial massage and mask tailored to your skin." },
  { id: "brows", name: "Brow shape & tint", duration: 30, price: 34, specialist: "Leah Morgan", description: "A tidy, softly defined shape and a custom-blended tint." },
];

export const studioTeam = [
  { name: "Maya Chen", role: "Hair stylist", bio: "Maya specialises in easy-to-wear cuts and glossy, natural-looking colour." },
  { name: "Leah Morgan", role: "Skin & brow specialist", bio: "Leah focuses on gentle treatments and brows shaped to suit your features." },
];

export function dateLabel(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat("en-US", options).format(new Date(`${value}T12:00:00`));
}

export function upcomingDates() {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  return Array.from({ length: 21 }, () => {
    date.setDate(date.getDate() + 1);
    return {
      value: [date.getFullYear(), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-"),
      day: date.getDay(),
    };
  });
}

export function timeSlots(value: string, service: (typeof studioServices)[number]) {
  const date = new Date(`${value}T12:00:00`);
  const day = date.getDay();
  if (day < 2) return [];
  const times = service.specialist === "Maya Chen" ? ["10:30 AM", "12:00 PM", "2:30 PM", "4:00 PM"] : ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM"];
  return times.filter((_, index) => index !== date.getDate() % times.length && (day !== 6 || index < 3));
}
