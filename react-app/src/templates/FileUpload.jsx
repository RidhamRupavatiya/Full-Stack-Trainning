import { useState } from "react";

const FileUpload = () => {
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleFileChange = (event) => {
        const selectedFile = event.target.files[0];

        if (!selectedFile) {
            setMessage("No file selected.");
            return;
        }

        setFile(selectedFile);
        setMessage(""); // Clear previous messages
    };

    const handleUpload = async () => {
        if (!file) {
            setMessage("Please select a file first.");
            return;
        }
    
        const formData = new FormData();
        formData.append("file", file);
        setLoading(true);
    
        try {
            const response = await fetch("http://127.0.0.1:8002/fileupload/upload/", {
                method: "POST",
                body: formData,
            });
    
            const data = await response.json();
            console.log("Response Data:", data); // ✅ Debugging
    
            if (response.ok) {
                setMessage(`✅ File uploaded successfully: ${data.file_url} at ${data.uploaded_at}`);
            } else {
                setMessage(`❌ Upload failed: ${data.error || "Unknown error"}`);
            }
        } catch (error) {
            console.error("Upload error:", error);
            setMessage("❌ File upload failed! Check console for details.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <h2>File Upload</h2>
            <input type="file" id="id_file" name="file" onChange={handleFileChange} />
            <button onClick={handleUpload} disabled={loading}>
                {loading ? "Uploading..." : "Upload"}
            </button>
            <p>{message}</p>
        </div>
    );
};

export default FileUpload;