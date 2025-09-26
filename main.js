(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner(0);


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 45) {
            $('.navbar').addClass('sticky-top shadow-sm');
        } else {
            $('.navbar').removeClass('sticky-top shadow-sm');
        }
    });


    // International Tour carousel
    $(".InternationalTour-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        dots: true,
        loop: true,
        margin: 25,
        nav : false,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // packages carousel
    $(".packages-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: false,
        dots: false,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });


    // testimonial carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: true,
        loop: true,
        margin: 25,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsiveClass: true,
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            },
            992:{
                items:2
            },
            1200:{
                items:3
            }
        }
    });

    
   // Back to top button
   $(window).scroll(function () {
    if ($(this).scrollTop() > 300) {
        $('.back-to-top').fadeIn('slow');
    } else {
        $('.back-to-top').fadeOut('slow');
    }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    }); 

})(jQuery);
  document.addEventListener('DOMContentLoaded', function() {
            // Show the consultation modal after 2 seconds
            setTimeout(function() {
                document.getElementById('consultationModal').style.display = 'flex';
            }, 2000);
            
            // Close the modal when the close button is clicked
            document.getElementById('closeConsultation').addEventListener('click', function() {
                document.getElementById('consultationModal').style.display = 'none';
            });
            
            // Close the modal when clicking outside the content
            window.addEventListener('click', function(event) {
                if (event.target === document.getElementById('consultationModal')) {
                    document.getElementById('consultationModal').style.display = 'none';
                }
            });
            
            // Handle form submission
            document.querySelector('.consultation-form').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Thank you for your consultation request! We will contact you shortly.');
                document.getElementById('consultationModal').style.display = 'none';
            });

            
        });
         const form = document.getElementById('assessmentFormInner');
    const status = document.getElementById('status');
    const clearBtn = document.getElementById('clearBtn');

    // Simple client-side validation for time window
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const data = new FormData(form);
        const time = data.get('time');
        if(time){
            const [hh,mm] = time.split(':').map(Number);
            if(hh < 9 || (hh >= 18 && mm>0)){
                alert('Please choose a time between 09:00 and 18:00');
                return;
            }
        }

        // Build summary
        const summary = {
            name: data.get('name'),
            email: data.get('email'),
            phone: data.get('phone'),
            visaType: data.get('visaType'),
            date: data.get('date'),
            time: data.get('time'),
            callType: data.get('callType'),
            payment: data.get('payment') || 'Not chosen'
        };

        status.textContent = 'Submitted — ' + summary.name + ' | ' + summary.visaType + ' | ' + summary.date + ' @ ' + summary.time;

        // Simulate sending to server (here we just log). Replace with real fetch() to backend endpoint.
        console.log('Form submitted (simulate):', Object.fromEntries(data.entries()));
        alert('Form submitted successfully!\nWe will contact you on the chosen date/time.');

        // Optionally reset
        // form.reset();
    });

    clearBtn.addEventListener('click', () => {
        if(confirm('Clear all fields?')) form.reset();
    });
document.getElementById("visaForm").addEventListener("submit", function(e) {
      e.preventDefault();

      let valid = true;

      // Name validation
      const name = document.getElementById("name").value.trim();
      if (!/^[A-Za-z\s]+$/.test(name)) {
        document.getElementById("nameError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("nameError").style.display = "none";
      }

      // Email validation
      const email = document.getElementById("email").value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("emailError").style.display = "none";
      }

      // Phone validation
      const phone = document.getElementById("phone").value.trim();
      if (!/^\d{10,15}$/.test(phone)) {
        document.getElementById("phoneError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("phoneError").style.display = "none";
      }

      // Visa type validation
      const visaType = document.getElementById("visaType").value;
      if (visaType === "") {
        document.getElementById("visaError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("visaError").style.display = "none";
      }

      // Date validation
      const date = document.getElementById("date").value;
      if (date === "") {
        document.getElementById("dateError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("dateError").style.display = "none";
      }

      // Time validation
      const time = document.getElementById("time").value;
      if (time === "") {
        document.getElementById("timeError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("timeError").style.display = "none";
      }

      // Payment validation
      const payment = document.getElementById("payment").value;
      if (payment === "") {
        document.getElementById("paymentError").style.display = "block";
        valid = false;
      } else {
        document.getElementById("paymentError").style.display = "none";
      }

      // If valid → show thank you
      if (valid) {
        document.getElementById("visaForm").style.display = "none";
        document.getElementById("thankyouMessage").style.display = "block";
      }
    });
    AOS.init();
document.getElementById("visaForm").addEventListener("submit", function(event) {
        event.preventDefault();
        
        if (this.checkValidity()) {
            document.getElementById("successMessage").classList.remove("d-none");
            this.reset();
        } else {
            this.reportValidity();
        }
    });
    // Highlight active country card on click
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".country-card");

    cards.forEach(card => {
        card.addEventListener("click", () => {
            // Remove active from all
            cards.forEach(c => c.classList.remove("active"));
            // Add active to selected
            card.classList.add("active");
        });
    });
});
 // Initialize when document is ready
        document.addEventListener('DOMContentLoaded', function() {
            // Set minimum date as today
            const today = new Date();
            const yyyy = today.getFullYear();
            const mm = String(today.getMonth() + 1).padStart(2, '0');
            const dd = String(today.getDate()).padStart(2, '0');
            const todayStr = `${yyyy}-${mm}-${dd}`;
            document.getElementById('appointmentDate').setAttribute('min', todayStr);
            
            // Initialize service option selection
            initServiceOptions();
            
            // Initialize payment method selection
            initPaymentMethods();
            
            // Initialize image preview and drag-drop
            initImageUpload();
            
            // Update progress bar as user fills the form
            initFormProgress();
        });

        // Initialize service options
        function initServiceOptions() {
            const serviceOptions = document.querySelectorAll('.service-option');
            
            serviceOptions.forEach(option => {
                option.addEventListener('click', function() {
                    // Remove selected class from all options
                    serviceOptions.forEach(opt => {
                        opt.classList.remove('selected');
                        const slotsContainer = opt.querySelector('.time-slots-container');
                        if (slotsContainer) {
                            slotsContainer.style.display = 'none';
                        }
                    });
                    
                    // Add selected class to clicked option
                    this.classList.add('selected');
                    
                    // Show time slots for selected option
                    const slotsContainer = this.querySelector('.time-slots-container');
                    if (slotsContainer) {
                        slotsContainer.style.display = 'grid';
                    }
                    
                    // Set consultation type and price
                    const consultationType = this.getAttribute('data-type');
                    const consultationPrice = this.getAttribute('data-price');
                    document.getElementById('consultationType').value = consultationType;
                    document.getElementById('consultationPrice').value = consultationPrice;
                    
                    // Update payment amount
                    document.getElementById('paymentAmount').textContent = `PKR ${consultationPrice}`;
                    document.getElementById('totalAmount').textContent = `PKR ${consultationPrice}`;
                    
                    // Clear any previously selected time slot
                    document.getElementById('selectedTimeSlot').value = '';
                    
                    // Initialize time slot selection
                    initTimeSlots();
                    
                    // Update form progress
                    updateFormProgress();
                });
            });
        }

        // Initialize payment methods
        function initPaymentMethods() {
            const paymentMethods = document.querySelectorAll('.payment-method');
            
            paymentMethods.forEach(method => {
                method.addEventListener('click', function() {
                    // Remove selected class from all methods
                    paymentMethods.forEach(m => m.classList.remove('selected'));
                    
                    // Hide all payment details
                    document.querySelectorAll('.payment-details').forEach(detail => {
                        detail.style.display = 'none';
                    });
                    
                    // Add selected class to clicked method
                    this.classList.add('selected');
                    
                    // Set payment method value
                    const methodType = this.getAttribute('data-method');
                    document.getElementById('paymentMethod').value = methodType;
                    
                    // Show payment details for selected method
                    const detailsElement = document.getElementById(`${methodType}Details`);
                    if (detailsElement) {
                        detailsElement.style.display = 'block';
                    }
                    
                    // Update form progress
                    updateFormProgress();
                });
            });
        }

        // Initialize time slot selection
        function initTimeSlots() {
            const timeSlots = document.querySelectorAll('.time-slot');
            
            timeSlots.forEach(slot => {
                slot.addEventListener('click', function() {
                    // Remove selected class from all time slots
                    timeSlots.forEach(s => s.classList.remove('selected'));
                    
                    // Add selected class to clicked time slot
                    this.classList.add('selected');
                    
                    // Set selected time slot value
                    document.getElementById('selectedTimeSlot').value = this.getAttribute('data-time');
                    
                    // Update form progress
                    updateFormProgress();
                });
            });
        }

        // Initialize image upload with drag and drop
        function initImageUpload() {
            const profileImage = document.getElementById('profileImage');
            const uploadContainer = document.getElementById('uploadContainer');
            const imagePreview = document.getElementById('imagePreview');
            
            // Click to upload
            uploadContainer.addEventListener('click', function(e) {
                if (e.target.tagName !== 'BUTTON') {
                    profileImage.click();
                }
            });
            
            // Drag and drop
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                uploadContainer.addEventListener(eventName, preventDefaults, false);
            });
            
            function preventDefaults(e) {
                e.preventDefault();
                e.stopPropagation();
            }
            
            ['dragenter', 'dragover'].forEach(eventName => {
                uploadContainer.addEventListener(eventName, highlight, false);
            });
            
            ['dragleave', 'drop'].forEach(eventName => {
                uploadContainer.addEventListener(eventName, unhighlight, false);
            });
            
            function highlight() {
                uploadContainer.style.borderColor = 'var(--primary)';
                uploadContainer.style.backgroundColor = 'rgba(0, 102, 204, 0.05)';
            }
            
            function unhighlight() {
                uploadContainer.style.borderColor = '#e1e5eb';
                uploadContainer.style.backgroundColor = '#f8f9fa';
            }
            
            uploadContainer.addEventListener('drop', handleDrop, false);
            
            function handleDrop(e) {
                const dt = e.dataTransfer;
                const files = dt.files;
                profileImage.files = files;
                handleFiles(files);
            }
            
            profileImage.addEventListener('change', function() {
                handleFiles(this.files);
            });
            
            function handleFiles(files) {
                if (files.length > 0) {
                    const file = files[0];
                    if (file.type.match('image.*')) {
                        const reader = new FileReader();
                        reader.onload = function(e) {
                            imagePreview.src = e.target.result;
                            imagePreview.style.display = 'block';
                            uploadContainer.querySelector('p').textContent = 'Image uploaded successfully';
                            
                            // Update form progress
                            updateFormProgress();
                        }
                        reader.readAsDataURL(file);
                    }
                }
            }
        }

        // Initialize form progress tracking
        function initFormProgress() {
            // Listen to all input changes
            const formInputs = document.querySelectorAll('input, select, textarea');
            formInputs.forEach(input => {
                input.addEventListener('change', updateFormProgress);
                input.addEventListener('input', updateFormProgress);
            });
        }

        // Update form progress bar
        function updateFormProgress() {
            const totalFields = 10; // Approximate number of important fields
            let completedFields = 0;
            
            // Check required fields
            if (document.getElementById('fullName').value) completedFields++;
            if (document.getElementById('email').value) completedFields++;
            if (document.getElementById('phone').value) completedFields++;
            if (document.getElementById('address').value) completedFields++;
            if (document.getElementById('assessmentType').value) completedFields++;
            if (document.getElementById('consultationType').value) completedFields++;
            if (document.getElementById('selectedTimeSlot').value) completedFields++;
            if (document.getElementById('appointmentDate').value) completedFields++;
            if (document.getElementById('paymentMethod').value) completedFields++;
            if (document.getElementById('profileImage').files.length > 0) completedFields++;
            
            // Calculate percentage (with a minimum of 10% for starting)
            const percentage = Math.max(10, (completedFields / totalFields) * 100);
            document.getElementById('formProgress').style.width = `${percentage}%`;
        }

        // Form submission handler
        document.getElementById('assessmentForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Validate form
            if (!validateForm()) {
                showAlert('Please fill all required fields and select a consultation type, time slot, and payment method.', 'error');
                return;
            }
            
            // In a real implementation, you would send the form data to your server
            // For demonstration, we'll simulate a successful submission
            
            showAlert('Your assessment has been booked successfully! Our team will contact you shortly.', 'success');
            
            // Reset form after successful submission (optional)
            setTimeout(() => {
                this.reset();
                document.getElementById('paymentAmount').textContent = 'PKR 0';
                document.getElementById('totalAmount').textContent = 'PKR 0';
                document.getElementById('imagePreview').style.display = 'none';
                
                // Reset service options
                document.querySelectorAll('.service-option').forEach(option => {
                    option.classList.remove('selected');
                    const slotsContainer = option.querySelector('.time-slots-container');
                    if (slotsContainer) {
                        slotsContainer.style.display = 'none';
                    }
                });
                
                // Reset payment methods
                document.querySelectorAll('.payment-method').forEach(method => {
                    method.classList.remove('selected');
                });
                
                // Hide payment details
                document.querySelectorAll('.payment-details').forEach(detail => {
                    detail.style.display = 'none';
                });
                
                // Reset progress bar
                document.getElementById('formProgress').style.width = '10%';
            }, 3000);
        });

        // Form validation
        function validateForm() {
            const requiredFields = document.querySelectorAll('[required]');
            let valid = true;
            
            requiredFields.forEach(field => {
                if (!field.value) {
                    valid = false;
                    field.classList.add('is-invalid');
                } else {
                    field.classList.remove('is-invalid');
                }
            });
            
            // Check if consultation type is selected
            if (!document.getElementById('consultationType').value) {
                valid = false;
            }
            
            // Check if time slot is selected
            if (!document.getElementById('selectedTimeSlot').value) {
                valid = false;
            }
            
            // Check if payment method is selected
            if (!document.getElementById('paymentMethod').value) {
                valid = false;
            }
            
            return valid;
        }

        // Show alert message
        function showAlert(message, type) {
            // Remove any existing alerts
            const existingAlert = document.querySelector('.alert');
            if (existingAlert) {
                existingAlert.remove();
            }
            
            // Create alert element
            const alert = document.createElement('div');
            alert.className = `alert alert-${type === 'error' ? 'danger' : 'success'} alert-dismissible fade show`;
            alert.style.position = 'fixed';
            alert.style.top = '20px';
            alert.style.right = '20px';
            alert.style.zIndex = '9999';
            alert.style.minWidth = '300px';
            alert.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
            alert.innerHTML = `
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            `;
            
            // Add to document
            document.body.appendChild(alert);
            
            // Auto dismiss after 5 seconds
            setTimeout(() => {
                if (alert.parentNode) {
                    alert.remove();
                }
            }, 5000);
        }
        window.addEventListener("scroll", function () {
    const socialBar = document.getElementById("socialBar");
    if (window.scrollY > 100) {
        socialBar.style.bottom = "20px"; // slide up visible
    } else {
        socialBar.style.bottom = "-80px"; // hide niche
    }
});
// Counter Animation
document.addEventListener("DOMContentLoaded", () => {
  const counters = document.querySelectorAll("[data-count]");
  counters.forEach(counter => {
    let start = 0;
    let end = parseInt(counter.getAttribute("data-count"));
    let speed = 50;
    let updateCounter = () => {
      start += Math.ceil(end / 100);
      if (start < end) {
        counter.innerText = start;
        setTimeout(updateCounter, speed);
      } else {
        counter.innerText = end;
      }
    };
    updateCounter();
  });
});
$(document).ready(function(){
  $('.partner-slider').slick({
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    arrows: false,
    dots: false,
    pauseOnHover: false,
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } }
    ]
  });
});
 function doLogin() {
      const role = document.getElementById("loginRole").value;
      const email = document.getElementById("loginEmail").value;
      const pass = document.getElementById("loginPass").value;

      // Dummy login check (replace with backend in future)
      if(role === "admin" && email === "admin@gmail.com" && pass === "admin123") {
        window.location.href = "admin.html";
      } else if(role === "user" && email && pass) {
        document.getElementById("loginOverlay").style.display = "none";
        document.getElementById("mainWebsite").style.display = "block";
      } else {
        alert("Invalid login details!");
      }
    }
    
    



    

        

        



