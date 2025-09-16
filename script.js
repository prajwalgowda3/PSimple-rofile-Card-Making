const subscribeBtn = document.getElementById("subscribeBtn");
const messageBtn = document.getElementById("messageBtn");

subscribeBtn.addEventListener("click", () => {
    if (subscribeBtn.innerText === "Subscribe") {
        subscribeBtn.innerText = "Subscribed ✅";
    } else {
        subscribeBtn.innerText = "Subscribe";
    }
});

messageBtn.addEventListener("click", () => {
    alert("Messaging feature coming soon 🚀");
});