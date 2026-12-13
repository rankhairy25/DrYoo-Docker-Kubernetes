
async function loadProducts() {
    try {
        const response = await fetch("/api/products");

        if (!response.ok) {
            throw new Error("Failed to load products");
        }

        const result = await response.json();

        console.log("Products from Backend:", result.data);

        const container = document.getElementById("api-products");

        if (!container) return;

        container.innerHTML = result.data.map(product => `
            <div class="card">
                <h3>${escapeHTML(product.name)}</h3>
                <p>${product.price} ${escapeHTML(product.currency)}</p>
                <p>${escapeHTML(product.description)}</p>
            </div>
        `).join("");

    } catch (error) {
        console.error("Backend connection error:", error);

        const container = document.getElementById("api-products");

        if (container) {
            container.textContent = "Unable to load products.";
        }
    }
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

async function sendContactMessage(name, email, message) {
    const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || "Request failed");
    }

    return result;
}

document.addEventListener("DOMContentLoaded", loadProducts);
