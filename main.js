// MedFlow Clinic Management System - Main JavaScript
// Comprehensive functionality for dashboard and all modules

// Initialize application when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Application initialization
function initializeApp() {
    initializeTypedText();
    initializeCharts();
    initializeAnimations();
    initializeEventListeners();
    loadDashboardData();
}

// Typed text animation for hero section
function initializeTypedText() {
    if (document.getElementById('typed-text')) {
        new Typed('#typed-text', {
            strings: [
                'Comprehensive clinic management made simple and efficient.',
                'Streamline your healthcare practice with intelligent automation.',
                'Empowering medical professionals with modern technology.',
                'Connecting patients, doctors, and staff seamlessly.'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 2000,
            loop: true,
            showCursor: true,
            cursorChar: '|'
        });
    }
}

// Initialize charts using ECharts
function initializeCharts() {
    initializeRevenueChart();
    initializeAppointmentsChart();
}

// Revenue chart initialization
function initializeRevenueChart() {
    const chartElement = document.getElementById('revenue-chart');
    if (!chartElement) return;

    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'cross',
                label: {
                    backgroundColor: '#6a7985'
                }
            }
        },
        legend: {
            data: ['Revenue', 'Expenses', 'Profit']
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: [
            {
                type: 'category',
                boundaryGap: false,
                data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
            }
        ],
        yAxis: [
            {
                type: 'value'
            }
        ],
        series: [
            {
                name: 'Revenue',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#2563eb'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(37, 99, 235, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(37, 99, 235, 0.05)'
                        }]
                    }
                },
                data: [82000, 95000, 88000, 102000, 115000, 108000, 124000, 118000, 126000, 134000, 128000, 142000]
            },
            {
                name: 'Expenses',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#dc2626'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(220, 38, 38, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(220, 38, 38, 0.05)'
                        }]
                    }
                },
                data: [45000, 52000, 48000, 55000, 62000, 58000, 65000, 61000, 64000, 68000, 63000, 71000]
            },
            {
                name: 'Profit',
                type: 'line',
                stack: 'Total',
                smooth: true,
                lineStyle: {
                    color: '#059669'
                },
                areaStyle: {
                    color: {
                        type: 'linear',
                        x: 0,
                        y: 0,
                        x2: 0,
                        y2: 1,
                        colorStops: [{
                            offset: 0, color: 'rgba(5, 150, 105, 0.3)'
                        }, {
                            offset: 1, color: 'rgba(5, 150, 105, 0.05)'
                        }]
                    }
                },
                data: [37000, 43000, 40000, 47000, 53000, 50000, 59000, 57000, 62000, 66000, 65000, 71000]
            }
        ]
    };

    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

// Appointments chart initialization
function initializeAppointmentsChart() {
    const chartElement = document.getElementById('appointments-chart');
    if (!chartElement) return;

    const chart = echarts.init(chartElement);
    
    const option = {
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow'
            }
        },
        legend: {
            data: ['Scheduled', 'Completed', 'Cancelled']
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        },
        yAxis: {
            type: 'value'
        },
        series: [
            {
                name: 'Scheduled',
                type: 'bar',
                stack: 'appointments',
                data: [45, 52, 38, 47, 56, 32, 28],
                itemStyle: {
                    color: '#2563eb'
                }
            },
            {
                name: 'Completed',
                type: 'bar',
                stack: 'appointments',
                data: [42, 48, 35, 44, 52, 30, 25],
                itemStyle: {
                    color: '#059669'
                }
            },
            {
                name: 'Cancelled',
                type: 'bar',
                stack: 'appointments',
                data: [3, 4, 3, 3, 4, 2, 3],
                itemStyle: {
                    color: '#dc2626'
                }
            }
        ]
    };

    chart.setOption(option);
    
    // Make chart responsive
    window.addEventListener('resize', function() {
        chart.resize();
    });
}

// Initialize animations using Anime.js
function initializeAnimations() {
    // Animate dashboard cards on load
    anime({
        targets: '.card-hover',
        translateY: [20, 0],
        opacity: [0, 1],
        delay: anime.stagger(100),
        duration: 800,
        easing: 'easeOutQuart'
    });

    // Animate stats counters
    animateCounters();
}

// Animate number counters
function animateCounters() {
    const counters = [
        { id: 'patient-count', target: 1247 },
        { id: 'doctor-count', target: 23 },
        { id: 'appointment-count', target: 89 },
        { id: 'revenue-count', target: 124560, prefix: '$', format: true }
    ];

    counters.forEach(counter => {
        const element = document.getElementById(counter.id);
        if (element) {
            anime({
                targets: { count: 0 },
                count: counter.target,
                duration: 2000,
                delay: 500,
                easing: 'easeOutQuart',
                update: function(anim) {
                    const value = Math.round(anim.animatables[0].target.count);
                    if (counter.format) {
                        element.textContent = counter.prefix + value.toLocaleString();
                    } else {
                        element.textContent = value;
                    }
                }
            });
        }
    });
}

// Initialize event listeners
function initializeEventListeners() {
    // Quick add patient form
    const quickPatientForm = document.getElementById('quick-patient-form');
    if (quickPatientForm) {
        quickPatientForm.addEventListener('submit', handleQuickPatientSubmit);
    }

    // Quick appointment form
    const quickAppointmentForm = document.getElementById('quick-appointment-form');
    if (quickAppointmentForm) {
        quickAppointmentForm.addEventListener('submit', handleQuickAppointmentSubmit);
    }

    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
}

// Modal functions
function showQuickAddPatient() {
    const modal = document.getElementById('quick-add-patient-modal');
    if (modal) {
        modal.classList.remove('hidden');
        anime({
            targets: modal.querySelector('.bg-white'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
}

function hideQuickAddPatient() {
    const modal = document.getElementById('quick-add-patient-modal');
    if (modal) {
        anime({
            targets: modal.querySelector('.bg-white'),
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuart',
            complete: function() {
                modal.classList.add('hidden');
            }
        });
    }
}

function showQuickAppointment() {
    const modal = document.getElementById('quick-appointment-modal');
    if (modal) {
        modal.classList.remove('hidden');
        anime({
            targets: modal.querySelector('.bg-white'),
            scale: [0.8, 1],
            opacity: [0, 1],
            duration: 300,
            easing: 'easeOutQuart'
        });
    }
}

function hideQuickAppointment() {
    const modal = document.getElementById('quick-appointment-modal');
    if (modal) {
        anime({
            targets: modal.querySelector('.bg-white'),
            scale: [1, 0.8],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuart',
            complete: function() {
                modal.classList.add('hidden');
            }
        });
    }
}

// Form submission handlers
function handleQuickPatientSubmit(event) {
    event.preventDefault();
    
    // Show success notification
    showNotification('Patient added successfully!', 'success');
    
    // Close modal
    hideQuickAddPatient();
    
    // Reset form
    event.target.reset();
}

function handleQuickAppointmentSubmit(event) {
    event.preventDefault();
    
    // Show success notification
    showNotification('Appointment booked successfully!', 'success');
    
    // Close modal
    hideQuickAppointment();
    
    // Reset form
    event.target.reset();
}

// Notification system
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm ${getNotificationClass(type)}`;
    notification.innerHTML = `
        <div class="flex items-center">
            <div class="flex-shrink-0">
                ${getNotificationIcon(type)}
            </div>
            <div class="ml-3">
                <p class="text-sm font-medium">${message}</p>
            </div>
            <div class="ml-auto pl-3">
                <button onclick="this.parentElement.parentElement.remove()" class="text-gray-400 hover:text-gray-600">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                    </svg>
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    anime({
        targets: notification,
        translateX: [300, 0],
        opacity: [0, 1],
        duration: 300,
        easing: 'easeOutQuart'
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        anime({
            targets: notification,
            translateX: [0, 300],
            opacity: [1, 0],
            duration: 200,
            easing: 'easeInQuart',
            complete: function() {
                if (notification.parentElement) {
                    notification.remove();
                }
            }
        });
    }, 5000);
}

function getNotificationClass(type) {
    const classes = {
        success: 'bg-green-50 border border-green-200',
        error: 'bg-red-50 border border-red-200',
        warning: 'bg-yellow-50 border border-yellow-200',
        info: 'bg-blue-50 border border-blue-200'
    };
    return classes[type] || classes.info;
}

function getNotificationIcon(type) {
    const icons = {
        success: '<svg class="w-5 h-5 text-green-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>',
        error: '<svg class="w-5 h-5 text-red-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path></svg>',
        warning: '<svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>',
        info: '<svg class="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path></svg>'
    };
    return icons[type] || icons.info;
}

// Search functionality
function handleSearch(event) {
    const query = event.target.value.toLowerCase();
    // Implement search logic here
    console.log('Searching for:', query);
}

// Reports modal
function showReportsModal() {
    showNotification('Reports feature coming soon!', 'info');
}

// Load dashboard data
function loadDashboardData() {
    // Simulate loading data
    setTimeout(() => {
        // Update any dynamic content here
        console.log('Dashboard data loaded');
    }, 1000);
}

// Utility functions
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(new Date(date));
}

function generateId() {
    return Math.random().toString(36).substr(2, 9);
}

// Patient management functions
function addPatient(patientData) {
    const patients = getPatients();
    patientData.id = generateId();
    patientData.createdAt = new Date().toISOString();
    patients.push(patientData);
    localStorage.setItem('patients', JSON.stringify(patients));
    return patientData;
}

function getPatients() {
    const patients = localStorage.getItem('patients');
    return patients ? JSON.parse(patients) : [];
}

function updatePatient(id, patientData) {
    const patients = getPatients();
    const index = patients.findIndex(p => p.id === id);
    if (index !== -1) {
        patients[index] = { ...patients[index], ...patientData };
        localStorage.setItem('patients', JSON.stringify(patients));
        return patients[index];
    }
    return null;
}

function deletePatient(id) {
    const patients = getPatients();
    const filteredPatients = patients.filter(p => p.id !== id);
    localStorage.setItem('patients', JSON.stringify(filteredPatients));
    return true;
}

// Appointment management functions
function addAppointment(appointmentData) {
    const appointments = getAppointments();
    appointmentData.id = generateId();
    appointmentData.createdAt = new Date().toISOString();
    appointmentData.status = 'scheduled';
    appointments.push(appointmentData);
    localStorage.setItem('appointments', JSON.stringify(appointments));
    return appointmentData;
}

function getAppointments() {
    const appointments = localStorage.getItem('appointments');
    return appointments ? JSON.parse(appointments) : [];
}

function updateAppointment(id, appointmentData) {
    const appointments = getAppointments();
    const index = appointments.findIndex(a => a.id === id);
    if (index !== -1) {
        appointments[index] = { ...appointments[index], ...appointmentData };
        localStorage.setItem('appointments', JSON.stringify(appointments));
        return appointments[index];
    }
    return null;
}

function cancelAppointment(id) {
    return updateAppointment(id, { status: 'cancelled' });
}

function completeAppointment(id) {
    return updateAppointment(id, { status: 'completed' });
}

// Doctor management functions
function getDoctors() {
    const doctors = localStorage.getItem('doctors');
    return doctors ? JSON.parse(doctors) : [
        {
            id: 'dr-1',
            name: 'Dr. Sarah Smith',
            specialization: 'Cardiology',
            email: 'sarah.smith@medflow.com',
            phone: '+1 (555) 123-4567',
            image: 'resources/doctor-1.png',
            availability: 'available',
            consultationFee: 200
        },
        {
            id: 'dr-2',
            name: 'Dr. Michael Johnson',
            specialization: 'Neurology',
            email: 'michael.johnson@medflow.com',
            phone: '+1 (555) 234-5678',
            image: 'resources/doctor-2.png',
            availability: 'available',
            consultationFee: 250
        },
        {
            id: 'dr-3',
            name: 'Dr. Emily Williams',
            specialization: 'Pediatrics',
            email: 'emily.williams@medflow.com',
            phone: '+1 (555) 345-6789',
            image: 'resources/doctor-3.png',
            availability: 'busy',
            consultationFee: 180
        }
    ];
}

// Billing functions
function generateInvoice(invoiceData) {
    const invoices = getInvoices();
    invoiceData.id = generateId();
    invoiceData.invoiceNumber = 'INV-' + Date.now().toString().slice(-6);
    invoiceData.createdAt = new Date().toISOString();
    invoiceData.status = 'pending';
    invoices.push(invoiceData);
    localStorage.setItem('invoices', JSON.stringify(invoices));
    return invoiceData;
}

function getInvoices() {
    const invoices = localStorage.getItem('invoices');
    return invoices ? JSON.parse(invoices) : [];
}

function updateInvoice(id, invoiceData) {
    const invoices = getInvoices();
    const index = invoices.findIndex(i => i.id === id);
    if (index !== -1) {
        invoices[index] = { ...invoices[index], ...invoiceData };
        localStorage.setItem('invoices', JSON.stringify(invoices));
        return invoices[index];
    }
    return null;
}

function markInvoicePaid(id) {
    return updateInvoice(id, { status: 'paid', paidAt: new Date().toISOString() });
}

// Export functions for use in other modules
window.MedFlow = {
    // Utility functions
    formatCurrency,
    formatDate,
    generateId,
    showNotification,
    
    // Patient management
    addPatient,
    getPatients,
    updatePatient,
    deletePatient,
    
    // Appointment management
    addAppointment,
    getAppointments,
    updateAppointment,
    cancelAppointment,
    completeAppointment,
    
    // Doctor management
    getDoctors,
    
    // Billing management
    generateInvoice,
    getInvoices,
    updateInvoice,
    markInvoicePaid
};

console.log('MedFlow Clinic Management System initialized successfully!');