/**
 * ملف منطق عملية الحجز
 * يتعامل مع جميع خطوات عملية حجز الموعد
 */

// كائن لحالة عملية الحجز
const BookingState = {
    currentStep: 1,
    selectedSpecialty: null,
    selectedDoctor: null,
    selectedDate: null,
    selectedTime: null,
    patientInfo: {}
};

// تهيئة عملية الحجز
function initBookingProcess() {
    console.log('🚀 بدء تهيئة عملية الحجز...');
    
    // إعادة تعيين حالة الحجز
    resetBookingState();
    
    // تحميل محتوى صفحة الحجز مباشرة
    loadBookingPageContent();
}

// تحميل محتوى صفحة الحجز
function loadBookingPageContent() {
    const bookingContent = document.getElementById('booking-content');
    if (!bookingContent) {
        console.error('❌ لم يتم العثور على عنصر booking-content');
        return;
    }
    
    console.log('✅ تحميل محتوى صفحة الحجز...');
    
    bookingContent.innerHTML = `
        <div class="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div class="bg-blue-600 px-8 py-6">
                <h3 class="text-2xl font-bold text-white">خطوات الحجز</h3>
            </div>
            <div class="p-6">
                <div class="flex justify-between mb-8">
                    <div class="step flex-1 text-center">
                        <div class="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">1</div>
                        <p class="text-sm font-medium text-blue-600">اختر التخصص</p>
                    </div>
                    <div class="step flex-1 text-center">
                        <div class="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">2</div>
                        <p class="text-sm font-medium text-gray-500">اختر الطبيب</p>
                    </div>
                    <div class="step flex-1 text-center">
                        <div class="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">3</div>
                        <p class="text-sm font-medium text-gray-500">حدد الموعد</p>
                    </div>
                    <div class="step flex-1 text-center">
                        <div class="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">4</div>
                        <p class="text-sm font-medium text-gray-500">المعلومات الشخصية</p>
                    </div>
                    <div class="step flex-1 text-center">
                        <div class="w-10 h-10 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mx-auto mb-2">5</div>
                        <p class="text-sm font-medium text-gray-500">التأكيد</p>
                    </div>
                </div>

                <!-- الخطوة 1: اختيار التخصص -->
                <div id="step-1" class="step-content">
                    <h4 class="text-lg font-medium text-gray-900 mb-4">اختر التخصص الطبي</h4>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="أمراض القلب">
                            <div class="flex items-center">
                                <div class="bg-blue-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-heartbeat text-blue-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">أمراض القلب</h5>
                                    <p class="text-sm text-gray-500">12 طبيب متاح</p>
                                </div>
                            </div>
                        </div>
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="الأعصاب">
                            <div class="flex items-center">
                                <div class="bg-green-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-brain text-green-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">الأعصاب</h5>
                                    <p class="text-sm text-gray-500">8 أطباء متاحون</p>
                                </div>
                            </div>
                        </div>
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="العظام">
                            <div class="flex items-center">
                                <div class="bg-yellow-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-bone text-yellow-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">العظام</h5>
                                    <p class="text-sm text-gray-500">15 طبيب متاح</p>
                                </div>
                            </div>
                        </div>
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="العيون">
                            <div class="flex items-center">
                                <div class="bg-red-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-eye text-red-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">العيون</h5>
                                    <p class="text-sm text-gray-500">10 أطباء متاحون</p>
                                </div>
                            </div>
                        </div>
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="الأسنان">
                            <div class="flex items-center">
                                <div class="bg-purple-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-tooth text-purple-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">الأسنان</h5>
                                    <p class="text-sm text-gray-500">18 طبيب متاح</p>
                                </div>
                            </div>
                        </div>
                        <div class="specialty-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" data-specialty="الأطفال">
                            <div class="flex items-center">
                                <div class="bg-pink-100 p-2 rounded-lg mr-3">
                                    <i class="fas fa-baby text-pink-600"></i>
                                </div>
                                <div>
                                    <h5 class="font-medium text-gray-900">الأطفال</h5>
                                    <p class="text-sm text-gray-500">14 طبيب متاح</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-end">
                        <button class="next-step bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-300">
                            التالي
                            <i class="fas fa-arrow-left mr-2"></i>
                        </button>
                    </div>
                </div>

                <!-- الخطوة 2: اختيار الطبيب -->
                <div id="step-2" class="step-content hidden">
                    <h4 class="text-lg font-medium text-gray-900 mb-4">اختر الطبيب</h4>
                    <div class="space-y-4" id="doctors-list">
                        <div class="text-center py-8">
                            <p class="text-gray-500">يرجى اختيار التخصص أولاً</p>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-between">
                        <button class="prev-step bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition duration-300">
                            <i class="fas fa-arrow-right mr-2"></i>
                            السابق
                        </button>
                        <button class="next-step bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-300">
                            التالي
                            <i class="fas fa-arrow-left mr-2"></i>
                        </button>
                    </div>
                </div>

                <!-- الخطوة 3: اختيار التاريخ والوقت -->
                <div id="step-3" class="step-content hidden">
                    <h4 class="text-lg font-medium text-gray-900 mb-4">حدد الموعد</h4>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">التاريخ</label>
                            <div class="mt-1 relative">
                                <input type="date" id="appointment-date" class="block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                            </div>
                            <div class="mt-4">
                                <h5 class="text-sm font-medium text-gray-700 mb-2">الأيام المتاحة</h5>
                                <div class="flex flex-wrap gap-2">
                                    <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">السبت</span>
                                    <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">الأحد</span>
                                    <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">الاثنين</span>
                                    <span class="px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">الثلاثاء</span>
                                </div>
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">الوقت</label>
                            <div class="time-slots grid grid-cols-3 gap-2" id="time-slots-container">
                                <div class="text-center py-4">
                                    <p class="text-gray-500">يرجى اختيار التاريخ أولاً</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-between">
                        <button class="prev-step bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition duration-300">
                            <i class="fas fa-arrow-right mr-2"></i>
                            السابق
                        </button>
                        <button class="next-step bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-300">
                            التالي
                            <i class="fas fa-arrow-left mr-2"></i>
                        </button>
                    </div>
                </div>

                <!-- الخطوة 4: المعلومات الشخصية -->
                <div id="step-4" class="step-content hidden">
                    <h4 class="text-lg font-medium text-gray-900 mb-4">المعلومات الشخصية</h4>
                    <div class="grid grid-cols-1 gap-6 sm:grid-cols-2">
                        <div>
                            <label for="name" class="block text-sm font-medium text-gray-700 mb-2">الاسم الكامل</label>
                            <input type="text" id="name" name="name" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        </div>
                        <div>
                            <label for="phone" class="block text-sm font-medium text-gray-700 mb-2">رقم الجوال</label>
                            <input type="tel" id="phone" name="phone" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        </div>
                        <div>
                            <label for="whatsapp" class="block text-sm font-medium text-gray-700 mb-2">رقم الواتساب <span class="text-red-500">*</span></label>
                            <input type="tel" id="whatsapp" name="whatsapp" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500" required>
                        </div>
                        <div>
                            <label for="age" class="block text-sm font-medium text-gray-700 mb-2">العمر</label>
                            <input type="number" id="age" name="age" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        </div>
                        <div class="sm:col-span-2">
                            <label for="email" class="block text-sm font-medium text-gray-700 mb-2">البريد الإلكتروني (اختياري)</label>
                            <input type="email" id="email" name="email" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500">
                        </div>
                    </div>
                    <div class="mt-6">
                        <label for="notes" class="block text-sm font-medium text-gray-700 mb-2">ملاحظات (اختياري)</label>
                        <textarea id="notes" name="notes" rows="3" class="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 py-2 px-3"></textarea>
                    </div>
                    <div class="mt-6 flex items-start">
                        <input id="terms" name="terms" type="checkbox" class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded mt-1">
                        <label for="terms" class="mr-3 block text-sm text-gray-700">
                            أوافق على <a href="#" class="text-blue-600 hover:text-blue-500 font-medium">الشروط والأحكام</a> و <a href="#" class="text-blue-600 hover:text-blue-500 font-medium">سياسة الخصوصية</a>
                        </label>
                    </div>
                    <div class="mt-8 flex justify-between">
                        <button class="prev-step bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition duration-300">
                            <i class="fas fa-arrow-right mr-2"></i>
                            السابق
                        </button>
                        <button class="next-step bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-300">
                            التالي
                            <i class="fas fa-arrow-left mr-2"></i>
                        </button>
                    </div>
                </div>

                <!-- الخطوة 5: التأكيد -->
                <div id="step-5" class="step-content hidden">
                    <h4 class="text-lg font-medium text-gray-900 mb-4">تأكيد الحجز</h4>
                    <div class="booking-summary">
                        <h5 class="font-medium text-gray-900 mb-4">ملخص الحجز</h5>
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <p class="text-sm text-gray-600">التخصص</p>
                                <p class="font-medium" id="summary-specialty">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">الطبيب</p>
                                <p class="font-medium" id="summary-doctor">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">التاريخ</p>
                                <p class="font-medium" id="summary-date">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">الوقت</p>
                                <p class="font-medium" id="summary-time">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">المريض</p>
                                <p class="font-medium" id="summary-patient">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">رقم الحجز</p>
                                <p class="font-medium" id="booking-reference">-</p>
                            </div>
                            <div>
                                <p class="text-sm text-gray-600">التكلفة</p>
                                <p class="font-medium" id="summary-price">-</p>
                            </div>
                        </div>
                    </div>
                    <div class="mt-8 flex justify-between">
                        <button class="prev-step bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-2 rounded-lg transition duration-300">
                            <i class="fas fa-arrow-right mr-2"></i>
                            السابق
                        </button>
                        <button id="confirm-booking" class="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg transition duration-300">
                            تأكيد الحجز
                            <i class="fas fa-check mr-2"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // إعداد مستمعي الأحداث بعد تحميل المحتوى
    setTimeout(() => {
        setupBookingEventListeners();
    }, 100);
}

// إعداد مستمعي الأحداث للحجز
function setupBookingEventListeners() {
    console.log('✅ إعداد مستمعي الأحداث للحجز...');
    
    // إضافة مستمعي الأحداث لخيارات التخصص
    document.querySelectorAll('.specialty-option').forEach(option => {
        option.addEventListener('click', function() {
            selectSpecialty(this);
        });
    });
    
    // إضافة مستمعي الأحداث لأزرار التالي والسابق
    document.querySelectorAll('.next-step').forEach(button => {
        button.addEventListener('click', function() {
            goToNextStep();
        });
    });
    
    document.querySelectorAll('.prev-step').forEach(button => {
        button.addEventListener('click', function() {
            goToPreviousStep();
        });
    });
    
    // إضافة مستمع حدث لزر تأكيد الحجز
    const confirmButton = document.getElementById('confirm-booking');
    if (confirmButton) {
        confirmButton.addEventListener('click', function() {
            confirmBooking();
        });
    }
    
    // إضافة مستمع حدث لتاريخ الموعد
    const dateInput = document.getElementById('appointment-date');
    if (dateInput) {
        dateInput.addEventListener('change', function() {
            BookingState.selectedDate = this.value;
            updateTimeSlots();
        });
        
        // تعيين الحد الأدنى للتاريخ إلى اليوم
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
    
    // تحديث حالة الخطوات
    updateStepIndicators();
}

// باقي الدوال تبقى كما هي (بدون تغيير)
// [يتبع نفس الدوال السابقة من selectSpecialty إلى cancelBooking]

// إعادة تعيين حالة الحجز
function resetBookingState() {
    BookingState.currentStep = 1;
    BookingState.selectedSpecialty = null;
    BookingState.selectedDoctor = null;
    BookingState.selectedDate = null;
    BookingState.selectedTime = null;
    BookingState.patientInfo = {};
}

// اختيار التخصص
function selectSpecialty(option) {
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.specialty-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // إضافة التحديد للخيار المحدد
    option.classList.add('selected');
    
    // حفظ التخصص المختار
    BookingState.selectedSpecialty = option.getAttribute('data-specialty');
    
    // تحديث قائمة الأطباء المتاحة
    updateDoctorsList(BookingState.selectedSpecialty);
}

// تحديث قائمة الأطباء بناءً على التخصص
function updateDoctorsList(specialty) {
    const doctorsList = document.getElementById('doctors-list');
    if (!doctorsList) return;
    
    // بيانات الأطباء
    const doctors = {
        'أمراض القلب': [
            { name: 'د. ايمان محمد', specialty: 'أمراض القلب', price: '250', experience: '15 سنة', rating: 4.5, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60' },
            { name: 'د. حسين حسن', specialty: 'أمراض القلب', price: '300', experience: '12 سنة', rating: 5, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' }
        ],
        'الأعصاب': [
            { name: 'د. الفاضل الجراح', specialty: 'الأعصاب', price: '280', experience: '18 سنة', rating: 4, image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' }
        ],
        'العظام': [
            { name: 'د.مزمل علي عثمان', specialty: 'العظام', price: '350', experience: '12 سنة', rating: 5, image: 'https://images.unsplash.com/photo-1591604021695-0c69b7c05981?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' }
        ],
        'العيون': [
            { name: 'د.مصطفي', specialty: 'العيون', price: '200', experience: '14 سنة', rating: 5, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60' }
        ],
        'الأسنان': [
            { name: 'د. نورة السعد', specialty: 'الأسنان', price: '180', experience: '11 سنة', rating: 5, image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60' }
        ],
        'الأطفال': [
            { name: 'د.ايات عزالدين', specialty: 'الأطفال', price: '220', experience: '16 سنة', rating: 4.5, image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60' }
        ]
    };
    
    const specialtyDoctors = doctors[specialty] || [];
    
    doctorsList.innerHTML = specialtyDoctors.map(doctor => `
        <div class="doctor-option border border-gray-200 rounded-lg p-4 cursor-pointer hover:border-blue-500 transition duration-200" 
             data-doctor="${doctor.name}" 
             data-specialty="${doctor.specialty}" 
             data-price="${doctor.price}">
            <div class="flex items-center">
                <img class="h-16 w-16 rounded-full object-cover mr-4" src="${doctor.image}" alt="${doctor.name}">
                <div class="flex-1">
                    <h5 class="font-medium text-gray-900">${doctor.name}</h5>
                    <p class="text-sm text-gray-500">${doctor.specialty}</p>
                    <div class="flex items-center mt-1">
                        <div class="flex text-yellow-400">
                            ${getStarRating(doctor.rating)}
                        </div>
                        <span class="mr-2 text-sm text-gray-500">(${doctor.experience})</span>
                    </div>
                </div>
                <div class="text-left">
                    <p class="text-sm font-medium text-gray-900">السعر: ${doctor.price} ر.س</p>
                    <p class="text-sm text-gray-500">مدة الكشف: 30 دقيقة</p>
                </div>
            </div>
        </div>
    `).join('');
    
    // إضافة مستمعي الأحداث للأطباء
    document.querySelectorAll('.doctor-option').forEach(option => {
        option.addEventListener('click', function() {
            selectDoctor(this);
        });
    });
}

// الحصول على تقييم النجوم
function getStarRating(rating) {
    let stars = '';
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
    }
    
    if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
    }
    
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
    }
    
    return stars;
}

// اختيار الطبيب
function selectDoctor(option) {
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.doctor-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    // إضافة التحديد للخيار المحدد
    option.classList.add('selected');
    
    // حفظ الطبيب المختار
    BookingState.selectedDoctor = {
        name: option.getAttribute('data-doctor'),
        specialty: option.getAttribute('data-specialty'),
        price: option.getAttribute('data-price')
    };
}

// تحديث أوقات العمل
function updateTimeSlots() {
    const timeSlotsContainer = document.getElementById('time-slots-container');
    if (!timeSlotsContainer) return;
    
    if (!BookingState.selectedDate) {
        timeSlotsContainer.innerHTML = '<div class="text-center py-4 col-span-3"><p class="text-gray-500">يرجى اختيار التاريخ أولاً</p></div>';
        return;
    }
    
    // أوقات العمل المتاحة (9 صباحاً إلى 5 مساءً)
    const timeSlots = [
        '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'
    ];
    
    timeSlotsContainer.innerHTML = timeSlots.map(time => {
        const isUnavailable = Math.random() < 0.3; // محاكاة لأوقات غير متاحة
        return `
            <div class="time-slot ${isUnavailable ? 'unavailable' : ''}" 
                 data-time="${time}" 
                 ${isUnavailable ? '' : 'onclick="selectTimeSlot(this)"'}>
                ${formatTime(time)}
            </div>
        `;
    }).join('');
}

// اختيار الوقت (يجب أن تكون عامة للوصول من HTML)
window.selectTimeSlot = function(slot) {
    // إزالة التحديد من جميع الخيارات
    document.querySelectorAll('.time-slot').forEach(s => {
        s.classList.remove('selected');
    });
    
    // إضافة التحديد للخيار المحدد
    slot.classList.add('selected');
    
    // حفظ الوقت المختار
    BookingState.selectedTime = slot.getAttribute('data-time');
}

// الانتقال إلى الخطوة التالية
function goToNextStep() {
    if (validateCurrentStep()) {
        BookingState.currentStep++;
        updateStepDisplay();
        updateStepIndicators();
        
        // إذا كانت الخطوة الأخيرة، تحديث ملخص الحجز
        if (BookingState.currentStep === 5) {
            updateBookingSummary();
        }
    }
}

// الانتقال إلى الخطوة السابقة
function goToPreviousStep() {
    BookingState.currentStep--;
    updateStepDisplay();
    updateStepIndicators();
}

// تحديث عرض الخطوة الحالية
function updateStepDisplay() {
    // إخفاء جميع محتويات الخطوات
    document.querySelectorAll('.step-content').forEach(content => {
        content.classList.add('hidden');
    });
    
    // إظهار محتوى الخطوة الحالية
    const currentStep = document.getElementById(`step-${BookingState.currentStep}`);
    if (currentStep) {
        currentStep.classList.remove('hidden');
    }
}

// تحديث مؤشرات الخطوات
function updateStepIndicators() {
    const steps = document.querySelectorAll('.step');
    steps.forEach((indicator, index) => {
        const indicatorNumber = indicator.querySelector('div');
        if (index + 1 < BookingState.currentStep) {
            indicatorNumber.classList.remove('bg-gray-200', 'text-gray-500');
            indicatorNumber.classList.add('bg-green-500', 'text-white');
        } else if (index + 1 === BookingState.currentStep) {
            indicatorNumber.classList.remove('bg-gray-200', 'text-gray-500');
            indicatorNumber.classList.add('bg-blue-600', 'text-white');
        } else {
            indicatorNumber.classList.remove('bg-blue-600', 'text-white', 'bg-green-500');
            indicatorNumber.classList.add('bg-gray-200', 'text-gray-500');
        }
    });
}

// التحقق من صحة الخطوة الحالية
function validateCurrentStep() {
    switch(BookingState.currentStep) {
        case 1:
            if (!BookingState.selectedSpecialty) {
                showNotification('يرجى اختيار التخصص الطبي', 'error');
                return false;
            }
            return true;
        case 2:
            if (!BookingState.selectedDoctor) {
                showNotification('يرجى اختيار الطبيب', 'error');
                return false;
            }
            return true;
        case 3:
            if (!BookingState.selectedDate || !BookingState.selectedTime) {
                showNotification('يرجى اختيار التاريخ والوقت', 'error');
                return false;
            }
            return true;
        case 4:
            return validatePersonalInfo();
        default:
            return true;
    }
}

// التحقق من المعلومات الشخصية
function validatePersonalInfo() {
    const nameInput = document.getElementById('name');
    const phoneInput = document.getElementById('phone');
    const whatsappInput = document.getElementById('whatsapp');
    const termsCheckbox = document.getElementById('terms');
    
    if (!nameInput || !nameInput.value.trim()) {
        showNotification('يرجى إدخال الاسم الكامل', 'error');
        return false;
    }
    
    if (!phoneInput || !phoneInput.value.trim()) {
        showNotification('يرجى إدخال رقم الجوال', 'error');
        return false;
    }
    
    if (!isValidPhone(phoneInput.value)) {
        showNotification('يرجى إدخال رقم جوال صحيح', 'error');
        return false;
    }
    
    if (!whatsappInput || !whatsappInput.value.trim()) {
        showNotification('يرجى إدخال رقم الواتساب', 'error');
        return false;
    }
    
    if (!isValidPhone(whatsappInput.value)) {
        showNotification('يرجى إدخال رقم واتساب صحيح', 'error');
        return false;
    }
    
    if (!termsCheckbox || !termsCheckbox.checked) {
        showNotification('يرجى الموافقة على الشروط والأحكام', 'error');
        return false;
    }
    
    // حفظ المعلومات الشخصية
    BookingState.patientInfo = {
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        whatsapp: whatsappInput.value.trim(),
        age: document.getElementById('age') ? document.getElementById('age').value : '',
        email: document.getElementById('email') ? document.getElementById('email').value : '',
        notes: document.getElementById('notes') ? document.getElementById('notes').value : ''
    };
    
    return true;
}

// تحديث ملخص الحجز
function updateBookingSummary() {
    document.getElementById('summary-specialty').textContent = BookingState.selectedSpecialty || '-';
    
    if (BookingState.selectedDoctor) {
        document.getElementById('summary-doctor').textContent = BookingState.selectedDoctor.name || '-';
    }
    
    document.getElementById('summary-date').textContent = BookingState.selectedDate ? formatDate(BookingState.selectedDate) : '-';
    document.getElementById('summary-time').textContent = BookingState.selectedTime ? formatTime(BookingState.selectedTime) : '-';
    document.getElementById('summary-patient').textContent = BookingState.patientInfo.name || '-';
    
    if (BookingState.selectedDoctor) {
        document.getElementById('summary-price').textContent = `${BookingState.selectedDoctor.price} ر.س` || '-';
    }
    
    const bookingReference = generateBookingReference();
    document.getElementById('booking-reference').textContent = bookingReference;
}

// توليد رقم مرجعي للحجز
function generateBookingReference() {
    const doctorInitials = BookingState.selectedDoctor ? 
        BookingState.selectedDoctor.name.split(' ').map(word => word[0]).join('') : 'DOC';
    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, '');
    const bookingNumber = generateId().slice(-3);
    
    return `${doctorInitials}-${datePart}-${bookingNumber}`;
}

// تأكيد الحجز
function confirmBooking() {
    if (!checkAppointmentAvailability(
        BookingState.selectedDoctor.name, 
        BookingState.selectedDate, 
        BookingState.selectedTime
    )) {
        showNotification('عذراً، هذا الموعد لم يعد متاحاً. يرجى اختيار موعد آخر', 'warning');
        return;
    }
    
    const bookingData = {
        id: generateId(),
        specialty: BookingState.selectedSpecialty,
        doctor: BookingState.selectedDoctor.name,
        doctorSpecialty: BookingState.selectedDoctor.specialty,
        date: BookingState.selectedDate,
        time: BookingState.selectedTime,
        patientName: BookingState.patientInfo.name,
        phone: BookingState.patientInfo.phone,
        whatsapp: BookingState.patientInfo.whatsapp,
        age: BookingState.patientInfo.age,
        email: BookingState.patientInfo.email,
        notes: BookingState.patientInfo.notes,
        price: BookingState.selectedDoctor.price,
        bookingReference: document.getElementById('booking-reference').textContent,
        status: 'confirmed',
        createdAt: new Date().toISOString()
    };
    
    saveBooking(bookingData);
    showNotification('تم حجز الموعد بنجاح! رقم الحجز: ' + bookingData.bookingReference, 'success');
    
    setTimeout(() => {
        navigateToPage('my-bookings');
    }, 3000);
}

// حفظ الحجز في التخزين المحلي
function saveBooking(bookingData) {
    const bookings = loadFromStorage('bookings') || [];
    bookings.push(bookingData);
    saveToStorage('bookings', bookings);
}

// عرض الحجوزات
function displayBookings() {
    const bookings = loadFromStorage('bookings') || [];
    const upcomingContainer = document.getElementById('upcoming-bookings-list');
    const pastContainer = document.getElementById('past-bookings-list');
    
    if (!upcomingContainer || !pastContainer) return;
    
    const now = new Date();
    
    const upcomingBookings = bookings.filter(booking => 
        new Date(booking.date) >= now && booking.status !== 'cancelled'
    );
    
    const pastBookings = bookings.filter(booking => 
        new Date(booking.date) < now || booking.status === 'cancelled'
    );
    
    // عرض المواعيد القادمة
    if (upcomingBookings.length > 0) {
        upcomingContainer.innerHTML = upcomingBookings.map(booking => createBookingCard(booking)).join('');
    } else {
        upcomingContainer.innerHTML = `
            <div class="p-8 text-center">
                <i class="fas fa-calendar-times text-4xl text-gray-300 mb-4"></i>
                <p class="text-gray-500">لا توجد مواعيد قادمة</p>
                <a href="#" class="goto-booking mt-4 inline-block text-blue-600 hover:text-blue-800">احجز موعدك الآن</a>
            </div>
        `;
    }
    
    // عرض المواعيد السابقة
    if (pastBookings.length > 0) {
        pastContainer.innerHTML = pastBookings.map(booking => createBookingCard(booking)).join('');
    } else {
        pastContainer.innerHTML = `
            <div class="p-8 text-center">
                <i class="fas fa-history text-4xl text-gray-300 mb-4"></i>
                <p class="text-gray-500">لا توجد مواعيد سابقة</p>
            </div>
        `;
    }
    
    // إضافة مستمعي الأحداث لأزرار الإلغاء
    document.querySelectorAll('.cancel-booking').forEach(button => {
        button.addEventListener('click', function() {
            const bookingId = this.getAttribute('data-id');
            if (confirm('هل أنت متأكد من إلغاء هذا الموعد؟')) {
                cancelBooking(bookingId);
            }
        });
    });
}

// إنشاء بطاقة الحجز
function createBookingCard(booking) {
    const isPast = new Date(booking.date) < new Date() || booking.status === 'cancelled';
    const isCancelled = booking.status === 'cancelled';
    
    return `
        <div class="border-b border-gray-200 last:border-b-0">
            <div class="px-4 py-4 sm:px-6">
                <div class="flex items-center justify-between">
                    <div class="flex items-center">
                        <div class="ml-4">
                            <div class="flex items-center">
                                <h4 class="text-sm font-medium text-blue-600">${booking.doctor}</h4>
                                <span class="ml-2 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                    ${booking.specialty}
                                </span>
                            </div>
                            <p class="text-sm text-gray-500">${formatDate(booking.date)} - ${formatTime(booking.time)}</p>
                            <p class="text-sm text-gray-500">المريض: ${booking.patientName}</p>
                            <p class="text-sm text-gray-500">رقم الحجز: ${booking.bookingReference}</p>
                        </div>
                    </div>
                    <div class="flex flex-col items-end">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            isCancelled ? 'bg-red-100 text-red-800' : 
                            isPast ? 'bg-gray-100 text-gray-800' : 
                            'bg-green-100 text-green-800'
                        }">
                            ${isCancelled ? 'ملغى' : 
                              isPast ? 'منتهي' : 
                              'مؤكد'}
                        </span>
                        <p class="mt-1 text-sm font-medium text-gray-900">${booking.price} ر.س</p>
                    </div>
                </div>
                ${!isPast && !isCancelled ? `
                <div class="mt-2 flex justify-end space-x-3">
                    <button class="cancel-booking inline-flex items-center px-3 py-1.5 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50" data-id="${booking.id}">
                        إلغاء الموعد
                    </button>
                </div>
                ` : ''}
            </div>
        </div>
    `;
}

// إلغاء الحجز
function cancelBooking(bookingId) {
    const bookings = loadFromStorage('bookings');
    const updatedBookings = bookings.map(booking => {
        if (booking.id === bookingId) {
            return { ...booking, status: 'cancelled' };
        }
        return booking;
    });
    
    saveToStorage('bookings', updatedBookings);
    displayBookings();
    showNotification('تم إلغاء الموعد بنجاح', 'success');
}