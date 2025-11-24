// fetchAgent: placeholder/stub for future scraping of college website.
// For now returns mocked announcements.

export async function fetchCollegeWebsite() {
  // In future this will fetch & parse the college website.
  return [
    { title: "New semester fee due", date: new Date(), content: "Pay by next Friday." },
    { title: "Guest lecture on AI", date: new Date(Date.now() + 5 * 24 * 3600 * 1000), content: "Room A1" }
  ];
}
