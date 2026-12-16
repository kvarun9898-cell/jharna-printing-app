const SHOP_WHATSAPP = "919885979805"; // Country code + number, no + or spaces

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("orderForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const customer = document.getElementById("customer").value.trim();
  const service = document.getElementById("service").value;
  const quantity = document.getElementById("quantity").value.trim() || "Not specified";
  const details = document.getElementById("details").value.trim() || "No extra instructions";
  const fileInput = document.getElementById("document");
  const fileName = fileInput.files.length ? fileInput.files[0].name : "Will share later / Not selected";

  const message = [
    "Hello Jharna Xerox & Printing,",
    "I would like to place an order.",
    "",
    "Name: " + customer,
    "Service: " + service,
    "Quantity/pages: " + quantity,
    "Instructions: " + details,
    "Document: " + fileName,
    "",
    "Please confirm the price and collection time."
  ].join("\\n");

  const whatsappUrl = "https://wa.me/" + SHOP_WHATSAPP + "?text=" + encodeURIComponent(message);
  window.open(whatsappUrl, "_blank", "noopener");

  if (fileInput.files.length) {
    alert("WhatsApp is opening. Please attach your selected document in the WhatsApp chat. This website does not upload files automatically.");
  }
});

if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.log("Service worker registration failed:", error);
    });
  });
}
