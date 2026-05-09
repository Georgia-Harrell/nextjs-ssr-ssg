/*
  - Formats ISO timestamps into a readable date/time string for display
*/

export function formatDateTime(isoString) {
  if (!isoString) return "";

  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) return isoString;

  const datePart = date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const timePart = date.toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit",
  });  

  const milliseconds = String(date.getMilliseconds()).padStart(3, "0");

  // Split AM/PM off the end so milliseconds appear before it
  const parts = timePart.split(" ");
  const time = parts[0];
  const ampm = parts[1] || "";

  return `${datePart} at ${time} (${milliseconds} ms) ${ampm}`;
}