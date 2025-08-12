const BACKEND_URL = "https://resume-backend.onrender.com";

async function uploadResume(formData) {
    const res = await fetch(`${BACKEND_URL}/analyze`, {
        method: "POST",
        body: formData
    });
    const data = await res.json();
    console.log(data);
}
