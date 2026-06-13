const URL = "https://teachablemachine.withgoogle.com/models/jaMBXn0_A/";

let model;

// Elements
const upload = document.getElementById("imageUpload");
const preview = document.getElementById("previewImage");

// Load Teachable Machine Model
async function loadModel() {

    try {

        const modelURL = URL + "model.json";
        const metadataURL = URL + "metadata.json";

        model = await tmImage.load(
            modelURL,
            metadataURL
        );

        console.log("✅ Model Loaded Successfully!");

    } catch (error) {

        console.error("❌ Error Loading Model:", error);
    }
}

// Load model automatically
loadModel();


// Preview Uploaded Image
upload.addEventListener("change", function () {

    const file = this.files[0];

    if (file) {

        const reader = new FileReader();

        reader.onload = function (e) {

            preview.src = e.target.result;
        };

        reader.readAsDataURL(file);
    }
});


// Detect Sticker
async function detectSticker() {

    if (!model) {

        alert("Model is still loading. Please wait.");
        return;
    }

    if (!preview.src) {

        alert("Please upload an image first.");
        return;
    }

    try {

        const prediction = await model.predict(preview);

        let student = 0;
        let staff = 0;
        let nosticker = 0;

        prediction.forEach(item => {

            if (item.className === "STUDENT_STICKER") {

                student =
                    (item.probability * 100).toFixed(1);
            }

            if (item.className === "STAFF_STICKER") {

                staff =
                    (item.probability * 100).toFixed(1);
            }

            if (item.className === "NO_STICKER") {

                nosticker =
                    (item.probability * 100).toFixed(1);
            }

        });

        // Display Percentages
        document.getElementById("student").innerHTML =
            student + "%";

        document.getElementById("staff").innerHTML =
            staff + "%";

        document.getElementById("nosticker").innerHTML =
            nosticker + "%";


        // Update Progress Bars
        document.getElementById("studentBar").style.width =
            student + "%";

        document.getElementById("staffBar").style.width =
            staff + "%";

        document.getElementById("nostickerBar").style.width =
            nosticker + "%";


        // Final Prediction
        let finalPrediction = "";

        if (
            parseFloat(student) >= parseFloat(staff) &&
            parseFloat(student) >= parseFloat(nosticker)
        ) {

            finalPrediction = "🎓 STUDENT STICKER";
        }

        else if (
            parseFloat(staff) >= parseFloat(student) &&
            parseFloat(staff) >= parseFloat(nosticker)
        ) {

            finalPrediction = "👨‍💼 STAFF STICKER";
        }

        else {

            finalPrediction = "🚫 NO STICKER";
        }

        document.getElementById("finalPrediction")
            .innerHTML = finalPrediction;


        console.log(prediction);

    } catch (error) {

        console.error("Prediction Error:", error);
    }
}