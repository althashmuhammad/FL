/**
 * Booking and Contact Form Validation Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    const bookingForm = document.getElementById('booking-form');
    
    if (!bookingForm) return;

    const showError = (id) => {
        document.getElementById(`err-${id}`).style.display = 'block';
        document.getElementById(id).style.borderColor = 'var(--clr-primary)';
    };

    const clearError = (id) => {
        document.getElementById(`err-${id}`).style.display = 'none';
        document.getElementById(id).style.borderColor = 'var(--clr-light-gray)';
    };

    const validateEmail = (email) => {
        return String(email).toLowerCase().match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        );
    };

    const validatePhone = (phone) => {
        return phone.length >= 10;
    };

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        const fields = ['b-name', 'b-phone', 'b-email', 'b-date', 'b-time', 'b-guests'];
        
        fields.forEach(field => clearError(field));

        fields.forEach(field => {
            const val = document.getElementById(field).value.trim();
            if (!val) {
                showError(field);
                isValid = false;
            }
        });

        if (isValid) {
            const email = document.getElementById('b-email').value;
            if (!validateEmail(email)) {
                showError('b-email');
                document.getElementById('err-b-email').textContent = "Invalid email format.";
                isValid = false;
            }
        }

        if (isValid) {
            const phone = document.getElementById('b-phone').value;
            if (!validatePhone(phone)) {
                showError('b-phone');
                isValid = false;
            }
        }

        if (isValid) {
            // Form is valid
            const btn = bookingForm.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = 'PROCESSING...';
            btn.disabled = true;

            // Simulate API call
            setTimeout(() => {
                document.getElementById('booking-success').style.display = 'block';
                bookingForm.reset();
                btn.innerHTML = originalText;
                btn.disabled = false;
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    document.getElementById('booking-success').style.display = 'none';
                }, 5000);
            }, 1500);
        }
    });

    // Real-time clearing of errors
    const inputs = bookingForm.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            clearError(input.id);
        });
    });
});
