// ===============================
// CleanCity User Script
// Part 1
// ===============================

let latitude = "";
let longitude = "";

const CLOUD_NAME = "wwvylynf";
const UPLOAD_PRESET = "garbage_uploads";

const form = document.getElementById("reportForm");
const locationBtn = document.getElementById("locationBtn");
const locationText = document.getElementById("locationText");

// Get Current Location
locationBtn.onclick = function () {

    if (!navigator.geolocation) {
        alert("Geolocation is not supported.");
        return;
    }

    locationText.innerHTML = "📍 Getting location...";

    navigator.geolocation.getCurrentPosition(

        function (position) {

            latitude = position.coords.latitude;
            longitude = position.coords.longitude;

            locationText.innerHTML =
                "✅ Location Found<br>" +
                latitude + "<br>" +
                longitude;

        },

        function () {

            alert("Unable to get location.");

        }

    );

};

// Upload Image to Cloudinary
async function uploadImage(file) {

    const data = new FormData();

    data.append("file", file);
    data.append("upload_preset", UPLOAD_PRESET);

    const response = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        {
            method: "POST",
            body: data
        }
    );

    const result = await response.json();

    return result.secure_url;

}



// ===============================
// CleanCity User Script
// Part 2
// ===============================

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    try {

        const name = document.getElementById("name").value.trim();

        const garbageType = document.getElementById("garbageType").value;
        const amount = document.getElementById("amount").value;
        const description = document.getElementById("description").value.trim();

        const imageFile = document.getElementById("photo").files[0];

        if (!imageFile) {
            alert("Please upload a photo.");
            return;
        }

        if (latitude === "" || longitude === "") {
            alert("Please get your location first.");
            return;
        }

        alert("Uploading image...");

        const imageUrl = await uploadImage(imageFile);

        alert("Saving report...");

        await db.collection("reports").add({

            name: name,
         
            garbageType: garbageType,
            amount: amount,
            description: description,

            imageUrl: imageUrl,

            latitude: latitude,
            longitude: longitude,

            status: "Pending",

            timestamp: firebase.firestore.FieldValue.serverTimestamp()

        });
        // ===============================
// CleanCity User Script
// Part 3
// ===============================

        alert("✅ Report submitted successfully!");

        form.reset();

        latitude = "";
        longitude = "";

        locationText.innerHTML = "Location not selected";

    } catch (error) {

        console.error(error);

        alert("❌ Error: " + error.message);

    }

});