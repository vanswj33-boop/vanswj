document.addEventListener('DOMContentLoaded', () => {
    const userName = prompt("Silahkan masukkan Nama Anda");

    const greetingElement = document.getElementById('greeting-message');
    if (greetingElement && userName) {
        const capitalizedName = userName.charAt(0).toUpperCase() + userName.slice(1).toLowerCase();
        greetingElement.textContent = `Hi ${capitalizedName}, Welcome to Website`;
    }

    const form = document.getElementById('message-form');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');
    const nameError = document.getElementById('name-error');
    const emailError = document.getElementById('email-error');
    const messageError = document.getElementById('message-error');
    const formResult = document.getElementById('form-result');

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        let isValid = true;

        // Clear previous errors
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';
        formResult.innerHTML = '';

        // Validate name
        if (nameInput.value.trim() === '' || nameInput.value.trim().length < 2) {
            nameError.textContent = 'Nama Harus diisi minimal 2 karakter.';
            isValid = false;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = 'Format Email tidak valid.';
            isValid = false;
        }

        // Validate message
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Pesan harus diisi.';
            isValid = false;
        }

        if (isValid) {
            const resultHtml = `
                <strong>FORM SUBMITTED SUCCESSFULLY!</strong><br>
                ---<br>
                <strong>Name:</strong> ${nameInput.value.trim()}<br>
                <strong>Email:</strong> ${emailInput.value.trim()}<br>
                <strong>Message:</strong> ${messageInput.value.trim()}<br>
                ---<br>
                <em>Showing value on HTML with JavaScript</em>
            `;
            formResult.innerHTML = resultHtml;

            console.log("Form Data:", {
                name: nameInput.value.trim(),
                email: emailInput.value.trim(),
                message: messageInput.value.trim()
            });
        } else {
            formResult.textContent = 'Validasi Gagal. Mohon Periksa Kembali input Anda.';
        }
    });
});
