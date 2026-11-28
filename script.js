// Paste the DoorDash store URL here when the owner has it.
// Leave this empty, or set it to "#", until then.
const DOORDASH_STORE_URL = "";

// Every Order on DoorDash control calls this function.
function orderOnDoorDash(event) {
  if (event) {
    event.preventDefault();
  }

  const url = typeof DOORDASH_STORE_URL === "string" ? DOORDASH_STORE_URL.trim() : "";
  if (url === "" || url === "#") {
    return;
  }

  let destination;
  try {
    destination = new URL(url);
  } catch {
    return;
  }

  if (destination.protocol !== "http:" && destination.protocol !== "https:") {
    return;
  }

  window.open(destination.href, "_blank", "noopener,noreferrer");
}
