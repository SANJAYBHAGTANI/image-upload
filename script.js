// Selecting all required elements
const fileInput = document.getElementById('file-input');
const dropZone = document.getElementById('drop-zone');
const previewContainer = document.getElementById('preview-container');
const imagePreview = document.getElementById('image-preview');
const uploadBtn = document.getElementById('upload-btn');
const promptText = document.querySelector('.drop-zone__prompt');

const uploadScreen = document.getElementById('upload-screen');
const galleryScreen = document.getElementById('gallery-screen');
const finalImage = document.getElementById('final-image');

// 1. Click to trigger hidden file input
dropZone.addEventListener('click', () => fileInput.click());

// 2. Drag and Drop Visual Effects
dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.style.borderColor = "#fff";
    dropZone.style.background = "rgba(255, 255, 255, 0.2)";
});

dropZone.addEventListener('dragleave', () => {
    dropZone.style.borderColor = "rgba(255, 255, 255, 0.5)";
    dropZone.style.background = "rgba(255, 255, 255, 0.05)";
});

dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        fileInput.files = files;
        handleFile(files[0]);
    }
});

// 3. Handle File Selection from Input
fileInput.addEventListener('change', function() {
    if (this.files && this.files[0]) {
        handleFile(this.files[0]);
    }
});

// 4. Main function to process the file
function handleFile(file) {
    // Check if it's an image
    if (!file.type.startsWith('image/')) {
        alert("Please select only image files!");
        return;
    }

    // Size Check (Max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
        alert("File is too large! Maximum limit is 5MB.");
        return;
    }

    const reader = new FileReader();
    
    reader.onload = function(e) {
        // Show Preview
        imagePreview.src = e.target.result;
        previewContainer.classList.remove('hidden');
        promptText.classList.add('hidden');
        
        // Style adjustments for preview
        dropZone.style.borderColor = "#fff";
        
        // Enable Button with animation
        uploadBtn.classList.remove('disabled');
        uploadBtn.disabled = false;
        uploadBtn.innerHTML = '<i class="fas fa-cloud-upload-alt"></i> Upload Now';
    }

    reader.readAsDataURL(file);
}

// 5. Handle Final Upload Click
uploadBtn.addEventListener('click', () => {
    // Fake Progress State
    uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
    uploadBtn.disabled = true;

    // Simulating a short delay (1.5 seconds) for the "Upload" effect
    setTimeout(() => {
        // Set image in gallery
        finalImage.src = imagePreview.src;
        
        // Switch Screens
        uploadScreen.style.opacity = "0";
        setTimeout(() => {
            uploadScreen.classList.add('hidden');
            galleryScreen.classList.remove('hidden');
            galleryScreen.style.opacity = "1";
        }, 900);
        
    }, 500);
});