
const form = document.getElementById("propertyForm");
const resetBtn = document.getElementById("resetBtn");
const downloadBtn = document.getElementById("downloadBtn");
const copyBtn = document.getElementById("copyBtn");
const message = document.getElementById("message");
const copyMessage = document.getElementById("copyMessage");

const previewProperty = document.getElementById("previewProperty");
const previewLocation = document.getElementById("previewLocation");
const previewPrice = document.getElementById("previewPrice");
const previewHighlights = document.getElementById("previewHighlights");

const propertyCard = document.getElementById("propertyCard");


form.addEventListener("submit", async function (event) {
    event.preventDefault();

    message.textContent = "";
    message.className = "message";

    const property_name = document.getElementById("property_name").value.trim();
    const location = document.getElementById("location").value.trim();
    const price = document.getElementById("price").value.trim();
    const highlights = document.getElementById("highlights").value.trim();

    if (!property_name || !location || !price || !highlights) {
        message.textContent = "Please fill in all four property details.";
        message.className = "message error";
        return;
    }

    const button = form.querySelector(".generate-btn");
    const originalText = button.innerHTML;

    button.disabled = true;
    button.innerHTML = "<span>Generating...</span><span>✦</span>";

    try {
        const response = await fetch("/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                property_name,
                location,
                price,
                highlights
            })
        });

        const data = await response.json();

        if (!response.ok || !data.success) {
            throw new Error(data.error || "Unable to generate the post.");
        }

        previewProperty.textContent = data.property_name;
        previewLocation.textContent = data.location;
        previewPrice.textContent = data.price;
        previewHighlights.textContent = data.highlights;

        // Enable both actions after successful generation
        downloadBtn.disabled = false;
        copyBtn.disabled = false;

        message.textContent = "Property post generated successfully.";
        message.className = "message success";

        propertyCard.classList.remove("card-pop");
        void propertyCard.offsetWidth;
        propertyCard.classList.add("card-pop");

    } catch (error) {
        console.error(error);

        message.textContent =
            error.message || "Something went wrong. Please try again.";

        message.className = "message error";

    } finally {
        button.disabled = false;
        button.innerHTML = originalText;
    }
});


resetBtn.addEventListener("click", function () {

    form.reset();

    previewProperty.textContent = "Your property title";
    previewLocation.textContent = "Your property location";
    previewPrice.textContent = "₹ —";
    previewHighlights.textContent =
        "Your property highlights will appear here.";

    message.textContent = "";
    message.className = "message";

    downloadBtn.disabled = true;
    copyBtn.disabled = true;

    copyMessage.textContent =
        "Your download will be generated as a high-quality PNG image.";
});


copyBtn.addEventListener("click", async function () {

    if (copyBtn.disabled) {
        return;
    }

    const postText =
`🏠 PROPERTY FOR SALE

${previewProperty.textContent}

📍 ${previewLocation.textContent}

💰 ${previewPrice.textContent}

✨ Highlights:
${previewHighlights.textContent}

📞 Enquire Now: +91 98765 43210

Created by Apurva Kimbhune
PROPERTY PRO`;

    try {

        await navigator.clipboard.writeText(postText);

        copyBtn.textContent = "✓ Copied!";
        copyMessage.textContent =
            "✓ Property post copied successfully!";

        setTimeout(() => {
            copyBtn.textContent = "📋 Copy Post";
            copyMessage.textContent =
                "Your download will be generated as a high-quality PNG image.";
        }, 2000);

    } catch (error) {

        console.error(error);

        copyMessage.textContent =
            "Unable to copy. Please copy the post manually.";

    }
});


downloadBtn.addEventListener("click", async function () {

    if (downloadBtn.disabled) {
        return;
    }

    const originalText = downloadBtn.textContent;

    downloadBtn.disabled = true;
    downloadBtn.textContent = "Preparing PNG...";

    try {

        const canvas = await html2canvas(propertyCard, {
            scale: 2,
            useCORS: true,
            backgroundColor: "#0b0f15",
            logging: false
        });

        const link = document.createElement("a");

        link.download = "property-pro-post.png";
        link.href = canvas.toDataURL("image/png");

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    } catch (error) {

        console.error(error);

        message.textContent =
            "Unable to download the PNG. Please try again.";

        message.className = "message error";

    } finally {

        downloadBtn.disabled = false;
        downloadBtn.textContent = originalText;

    }
});
