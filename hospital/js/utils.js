/**
 * ملف الدوال المساعدة لنظام حجز المواعيد
 * يحتوي على دوال عامة تستخدم في أجزاء مختلفة من التطبيق
 */

// دالة لعرض الإشعارات
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    notification.textContent = message;
    notification.className = 'notification';
    notification.classList.add(type, 'show');
    
    // إخفاء الإشعار بعد 5 ثوانٍ
    setTimeout(() => {
        notification.classList.remove('show');
    }, 5000);
}

// دالة لتحميل البيانات من localStorage
function loadFromStorage(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        console.error('خطأ في تحميل البيانات من التخزين المحلي:', error);
        return [];
    }
}

// دالة لحفظ البيانات في localStorage
function saveToStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('خطأ في حفظ البيانات في التخزين المحلي:', error);
        return false;
    }
}

// دالة لتحميل الشعار من localStorage
function loadLogo() {
    const logoData = localStorage.getItem('hospital-logo');
    if (logoData) {
        const logoContainer = document.getElementById('hospital-logo');
        const footerLogo = document.getElementById('footer-logo');
        
        if (logoContainer) {
            logoContainer.innerHTML = `<img src="${logoData}" alt="شعار المستشفى" class="max-h-10">`;
        }
        if (footerLogo) {
            footerLogo.innerHTML = `<img src="${logoData}" alt="شعار المستشفى" class="max-h-10">`;
        }
    }
}

// دالة لحفظ الشعار في localStorage
function saveLogo(logoData) {
    localStorage.setItem('hospital-logo', logoData);
    loadLogo(); // إعادة تحميل الشعار فوراً
}

// دالة لتحويل الصورة إلى Base64
function convertImageToBase64(file, callback) {
    const reader = new FileReader();
    reader.onload = function(e) {
        callback(e.target.result);
    };
    reader.onerror = function(error) {
        console.error('خطأ في تحويل الصورة:', error);
        showNotification('خطأ في تحميل الصورة', 'error');
    };
    reader.readAsDataURL(file);
}

// دالة للتحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    if (!email) return true; // اختياري
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// دالة للتحقق من صحة رقم الهاتف
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9]{10,15}$/;
    return phoneRegex.test(phone);
}

// دالة لتنسيق التاريخ
function formatDate(dateString) {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

// دالة لتنسيق الوقت
function formatTime(timeString) {
    if (!timeString) return '';
    const timeParts = timeString.split(':');
    let hours = parseInt(timeParts[0]);
    const minutes = timeParts[1];
    const ampm = hours >= 12 ? 'م' : 'ص';
    hours = hours % 12;
    hours = hours ? hours : 12; // الساعة '0' تصبح '12'
    return `${hours}:${minutes} ${ampm}`;
}

// دالة لتوليد معرف فريد
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// دالة للتحقق من توفر الموعد
function checkAppointmentAvailability(doctor, date, time) {
    const bookings = loadFromStorage('bookings');
    const conflictingBooking = bookings.find(booking => 
        booking.doctor === doctor && 
        booking.date === date && 
        booking.time === time &&
        booking.status !== 'cancelled'
    );
    
    return !conflictingBooking;
}

// دالة لتحميل محتوى الصفحة
function loadPageContent(pageId) {
    // في تطبيق حقيقي، يمكن جلب المحتوى من ملف منفصل أو من الخادم
    const pages = {
        'home': getHomePageContent(),
        'services': getServicesPageContent(),
        'doctors': getDoctorsPageContent(),
        'booking': getBookingPageContent(),
        'my-bookings': getMyBookingsPageContent(),
        'about': getAboutPageContent()
    };
    
    const pageContainer = document.getElementById('page-container');
    if (pageContainer && pages[pageId]) {
        pageContainer.innerHTML = pages[pageId];
    }
}

// دالة للحصول على محتوى الصفحة الرئيسية
function getHomePageContent() {
    return `
        <!-- شعار الطوارئ -->
        <div class="emergency-banner text-white py-3">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="flex items-center justify-center">
                    <i class="fas fa-ambulance text-xl mr-3"></i>
                    <span class="font-bold">للطوارئ والإسعاف: اتصل على <span class="text-yellow-300">12345</span></span>
                </div>
            </div>
        </div>

        <!-- القسم الرئيسي -->
        <div class="hero-gradient text-white">
            <div class="max-w-7xl mx-auto py-20 px-4 sm:py-24 sm:px-6 lg:px-8">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div class="text-center lg:text-right">
                        <h1 class="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-tight">
                            رعاية صحية استثنائية <br> <span class="text-blue-100">عندما تحتاجها</span>
                        </h1>
                        <p class="mt-6 text-xl max-w-xl mx-auto lg:mr-0">
                            نظام حجز المواعيد الإلكتروني الذي يجعل الرعاية الصحية في متناول يدك
                        </p>
                        <div class="mt-10 flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
                            <a href="#" class="goto-booking inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-xl shadow-lg text-blue-700 bg-white hover:bg-blue-50 transition duration-300">
                                احجز موعدك الآن
                                <i class="fas fa-calendar-check mr-3 text-lg"></i>
                            </a>
                            <a href="#" class="goto-services inline-flex items-center justify-center px-8 py-4 border-2 border-white text-base font-medium rounded-xl text-white bg-transparent hover:bg-white/10 transition duration-300">
                                اكتشف خدماتنا
                                <i class="fas fa-arrow-left mr-3 text-lg"></i>
                            </a>
                        </div>
                    </div>
                    <div class="hidden lg:block">
                        <div class="relative">
                            <div class="absolute -top-6 -left-6 w-24 h-24 bg-yellow-400 rounded-full opacity-20 animate-pulse"></div>
                            <div class="absolute -bottom-6 -right-6 w-32 h-32 bg-blue-300 rounded-full opacity-20 animate-pulse"></div>
                            <div class="relative bg-white/10 backdrop-blur-sm rounded-3xl p-1 border border-white/20">
                                <img class="rounded-2xl w-full h-auto" src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80" alt="مستشفى الشفاء">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- قسم الإحصائيات -->
        <div class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="grid grid-cols-2 gap-8 md:grid-cols-4">
                    <div class="text-center p-6 bg-blue-50 rounded-2xl">
                        <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                            <i class="fas fa-user-md text-blue-600 text-2xl"></i>
                        </div>
                        <p class="mt-4 text-3xl font-bold text-blue-600">50+</p>
                        <p class="mt-2 text-sm font-medium text-gray-600">أطباء متخصصين</p>
                    </div>
                    <div class="text-center p-6 bg-blue-50 rounded-2xl">
                        <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                            <i class="fas fa-stethoscope text-blue-600 text-2xl"></i>
                        </div>
                        <p class="mt-4 text-3xl font-bold text-blue-600">10+</p>
                        <p class="mt-2 text-sm font-medium text-gray-600">تخصصات طبية</p>
                    </div>
                    <div class="text-center p-6 bg-blue-50 rounded-2xl">
                        <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                            <i class="fas fa-smile text-blue-600 text-2xl"></i>
                        </div>
                        <p class="mt-4 text-3xl font-bold text-blue-600">15,000+</p>
                        <p class="mt-2 text-sm font-medium text-gray-600">مريض راضٍ</p>
                    </div>
                    <div class="text-center p-6 bg-blue-50 rounded-2xl">
                        <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                            <i class="fas fa-headset text-blue-600 text-2xl"></i>
                        </div>
                        <p class="mt-4 text-3xl font-bold text-blue-600">24/7</p>
                        <p class="mt-2 text-sm font-medium text-gray-600">دعم فني</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- قسم الخدمات المصغرة -->
        <div class="py-16 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">خدماتنا الطبية</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        نقدم مجموعة واسعة من الخدمات الطبية المتخصصة لتلبية جميع احتياجاتك الصحية
                    </p>
                </div>

                <div class="mt-12">
                    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        <!-- خدمة 1 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-blue-100 text-blue-600">
                                        <i class="fas fa-heartbeat text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">أمراض القلب</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            تشخيص وعلاج أمراض القلب والأوعية الدموية مع أحدث التقنيات وأفضل الأطباء المتخصصين.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="cardiology">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 2 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-green-100 text-green-600">
                                        <i class="fas fa-brain text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">الأعصاب</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            علاج اضطرابات الجهاز العصبي بما في ذلك الصداع المزمن، الصرع، وأمراض الأعصاب الطرفية.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="neurology">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 3 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-yellow-100 text-yellow-600">
                                        <i class="fas fa-bone text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">العظام</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            جراحات العظام والمفاصل، علاج الكسور، وإعادة التأهيل بمساعدة أحدث الأجهزة الطبية.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="orthopedics">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-12 text-center">
                    <a href="#" class="goto-services inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-md text-white bg-blue-600 hover:bg-blue-700 transition duration-300">
                        عرض جميع الخدمات
                        <i class="fas fa-chevron-left mr-3"></i>
                    </a>
                </div>
            </div>
        </div>

        <!-- قسم الأطباء المصغر -->
        <div class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">فريقنا الطبي</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        تعرف على أطبائنا المتخصصين ذوي الخبرة الواسعة في مختلف المجالات الطبية
                    </p>
                </div>

                <div class="mt-12">
                    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        <!-- طبيب 1 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" alt="الدكتور أحمد محمد">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د. ايمان محمد</h3>
                                    <p class="text-sm text-blue-300">استشاري أمراض القلب</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star-half-alt"></i>
                                    </div>
                                </div>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 15 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 2 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتورة سارة عبدالله">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د.مزمل علي عثمان</h3>
                                    <p class="text-sm text-blue-300">استشارية جراحة العظام</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 12 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 3 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتور خالد إبراهيم">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د. الفاضل الجراح</h3>
                                    <p class="text-sm text-blue-300">استشاري طب الأعصاب</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="far fa-star"></i>
                                    </div>
                                </div>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 18 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="mt-12 text-center">
                        <a href="#" class="goto-doctors inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-md text-white bg-blue-600 hover:bg-blue-700 transition duration-300">
                            عرض جميع الأطباء
                            <i class="fas fa-chevron-left mr-3"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <!-- قسم عن المستشفى المصغر -->
        <div class="py-16 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                    <div class="relative">
                        <img class="rounded-2xl shadow-xl w-full" src="https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="مستشفى الشفاء">
                        <div class="absolute -bottom-5 -right-5 bg-blue-600 text-white p-5 rounded-xl shadow-lg">
                            <p class="text-2xl font-bold">15+</p>
                            <p class="text-sm">سنة من الخبرة</p>
                        </div>
                    </div>
                    <div class="mt-12 lg:mt-0">
                        <h2 class="text-3xl font-extrabold text-gray-900">عن مستشفى الشفاء</h2>
                        <p class="mt-6 text-lg text-gray-600">
                            مستشفى الشفاء هي مؤسسة طبية رائدة تقدم خدمات صحية متكاملة بمعايير عالمية. نلتزم بتقديم رعاية صحية استثنائية من خلال فريق طبي متخصص وأحدث التقنيات الطبية.
                        </p>
                        <div class="mt-8">
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">اعتماد دولي من JCI</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">أحدث الأجهزة والتقنيات الطبية</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">فريق طبي على أعلى مستوى من الخبرة</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">بيئة علاجية نظيفة وآمنة</span>
                            </div>
                        </div>
                        <div class="mt-8">
                            <a href="#" class="goto-about inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-md text-white bg-blue-600 hover:bg-blue-700 transition duration-300">
                                المزيد عن المستشفى
                                <i class="fas fa-chevron-left mr-3"></i>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- قسم خطوات الحجز -->
        <div class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">كيفية حجز موعد</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        عملية حجز الموعد بسيطة وسهلة وتتم في خطوات قليلة
                    </p>
                </div>

                <div class="mt-16">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="step-card bg-white p-6">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl mb-4">
                                1
                            </div>
                            <h3 class="text-xl font-bold text-gray-900">اختر التخصص الطبي</h3>
                            <p class="mt-3 text-gray-600">
                                اختر من بين التخصصات الطبية المتاحة لدينا أو استخدم مساعد الذكاء الاصطناعي لمساعدتك في الاختيار
                            </p>
                        </div>
                        
                        <div class="step-card bg-white p-6">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl mb-4">
                                2
                            </div>
                            <h3 class="text-xl font-bold text-gray-900">اختر الطبيب</h3>
                            <p class="mt-3 text-gray-600">
                                تصفح قائمة الأطباء المتخصصين واختر الطبيب الذي تفضله بناءً على الخبرة والتقييمات
                            </p>
                        </div>
                        
                        <div class="step-card bg-white p-6">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl mb-4">
                                3
                            </div>
                            <h3 class="text-xl font-bold text-gray-900">حدد الموعد</h3>
                            <p class="mt-3 text-gray-600">
                                اختر التاريخ والوقت المناسبين لك من بين المواعيد المتاحة للطبيب
                            </p>
                        </div>
                        
                        <div class="step-card bg-white p-6">
                            <div class="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl mb-4">
                                4
                            </div>
                            <h3 class="text-xl font-bold text-gray-900">تأكيد الحجز</h3>
                            <p class="mt-3 text-gray-600">
                                أدخل معلوماتك الشخصية واحصل على رقم الحجز وتأكيد عبر البريد الإلكتروني والرسائل النصية
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- قسم الذكاء الاصطناعي -->
        <div class="py-16">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="ai-section p-8">
                    <div class="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                        <div>
                            <h2 class="text-3xl font-bold text-white">مساعد الذكاء الاصطناعي</h2>
                            <p class="mt-4 text-lg text-blue-100">
                                ليس متأكدًا من التخصص الطبي الذي تحتاجه؟ مساعدنا الذكي يمكنه مساعدتك في تحديد التخصص المناسب بناءً على الأعراض التي تعاني منها.
                            </p>
                            <div class="mt-8">
                                <button class="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition duration-300 flex items-center">
                                    تحدث مع المساعد الآن
                                    <i class="fas fa-robot mr-3 text-xl"></i>
                                </button>
                            </div>
                        </div>
                        <div class="mt-12 lg:mt-0">
                            <div class="bg-white/10 backdrop-blur-sm rounded-2xl p-1 border border-white/20">
                                <img class="rounded-xl w-full" src="https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="مساعد الذكاء الاصطناعي">
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// دوال الحصول على محتوى الصفحات الأخرى
function getServicesPageContent() {
    return `
        <div class="py-16 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">خدماتنا الطبية</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        نقدم مجموعة واسعة من الخدمات الطبية المتخصصة لتلبية جميع احتياجاتك الصحية
                    </p>
                </div>

                <div class="mt-12">
                    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        <!-- خدمة 1 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-blue-100 text-blue-600">
                                        <i class="fas fa-heartbeat text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">أمراض القلب</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            تشخيص وعلاج أمراض القلب والأوعية الدموية مع أحدث التقنيات وأفضل الأطباء المتخصصين.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="cardiology">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 2 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-green-100 text-green-600">
                                        <i class="fas fa-brain text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">الأعصاب</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            علاج اضطرابات الجهاز العصبي بما في ذلك الصداع المزمن، الصرع، وأمراض الأعصاب الطرفية.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="neurology">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 3 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-yellow-100 text-yellow-600">
                                        <i class="fas fa-bone text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">العظام</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            جراحات العظام والمفاصل، علاج الكسور، وإعادة التأهيل بمساعدة أحدث الأجهزة الطبية.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="orthopedics">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 4 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-red-100 text-red-600">
                                        <i class="fas fa-eye text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">العيون</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            فحوصات العيون الشاملة، جراحات الليزك، وعلاج أمراض الشبكية والجلوكوما.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="ophthalmology">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 5 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-purple-100 text-purple-600">
                                        <i class="fas fa-tooth text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">الأسنان</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            علاجات تجميل الأسنان، زراعة الأسنان، و علاج اللثة بأحدث التقنيات العالمية.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="dentistry">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 6 -->
                        <div class="service-card bg-white">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-pink-100 text-pink-600">
                                        <i class="fas fa-baby text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">الأطفال</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            رعاية صحية متكاملة للأطفال من الولادة حتى المراهقة مع أطباء متخصصين في طب الأطفال.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-blue-600 font-medium text-sm inline-flex items-center" data-service="pediatrics">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>

                        <!-- خدمة 7 - الطوارئ -->
                        <div class="service-card bg-white border-2 border-red-200">
                            <div class="px-6 py-8">
                                <div class="flex items-start">
                                    <div class="service-icon bg-red-100 text-red-600">
                                        <i class="fas fa-ambulance text-2xl"></i>
                                    </div>
                                    <div class="mr-4">
                                        <h3 class="text-xl font-bold text-gray-900">الطوارئ والإسعاف</h3>
                                        <p class="mt-3 text-gray-600 text-sm">
                                            خدمات الطوارئ والإسعاف على مدار الساعة مع فريق طبي مدرب للتعامل مع الحالات الحرجة.
                                        </p>
                                    </div>
                                </div>
                                <div class="mt-6">
                                    <a href="#" class="show-service-details text-red-600 font-medium text-sm inline-flex items-center" data-service="emergency">
                                        معرفة المزيد
                                        <i class="fas fa-arrow-left mr-2 text-xs mt-0.5"></i>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getDoctorsPageContent() {
    return `
        <div class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">فريقنا الطبي</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        تعرف على أطبائنا المتخصصين ذوي الخبرة الواسعة في مختلف المجالات الطبية
                    </p>
                </div>

                <div class="mt-12">
                    <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                        <!-- طبيب 1 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" alt="الدكتور أحمد محمد">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د. ايمان محمد</h3>
                                    <p class="text-sm text-blue-300">استشاري أمراض القلب</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star-half-alt"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    حاصل على البورد الأمريكي في أمراض القلب، متخصص في قسطرة القلب والشرايين التاجية.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 15 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 2 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتورة سارة عبدالله">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د.مزمل علي عثمان</h3>
                                    <p class="text-sm text-blue-300">استشارية جراحة العظام</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    متخصصة في جراحات المفاصل والمناظير، حاصلة على شهادة الزمالة الألمانية في جراحة العظام.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 12 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 3 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتور خالد إبراهيم">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د. الفاضل الجراح</h3>
                                    <p class="text-sm text-blue-300">استشاري طب الأعصاب</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="far fa-star"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    متخصص في علاج الصرع والاضطرابات العصبية، حاصل على الزمالة البريطانية في طب الأعصاب.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 18 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 4 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1591604021695-0c69b7c05981?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTd8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتورة لمى التميمي">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د.مصطفي</h3>
                                    <p class="text-sm text-blue-300">استشارية طب العيون</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    متخصصة في جراحات الليزك وعلاج أمراض الشبكية، حاصلة على البورد الأمريكي في طب العيون.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 14 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 5 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZG9jdG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=500&q=60" alt="الدكتور وليد حسن">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د.ايات عزالدين</h3>
                                    <p class="text-sm text-blue-300">استشاري طب الأطفال</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star-half-alt"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    متخصص في أمراض الأطفال حديثي الولادة، حاصل على الزمالة الكندية في طب الأطفال.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 16 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>

                        <!-- طبيب 6 -->
                        <div class="doctor-card bg-white">
                            <div class="relative pb-48 overflow-hidden">
                                <img class="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGRvY3RvcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60" alt="الدكتورة نورة السعد">
                                <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                                    <h3 class="text-xl font-bold text-white">د. نورة السعد</h3>
                                    <p class="text-sm text-blue-300">استشارية طب الأسنان</p>
                                </div>
                            </div>
                            <div class="p-5">
                                <div class="flex items-center">
                                    <div class="flex text-yellow-400">
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                        <i class="fas fa-star"></i>
                                    </div>
                                </div>
                                <p class="mt-3 text-gray-600 text-sm">
                                    متخصصة في زراعة وتجميل الأسنان، حاصلة على الماجستير من جامعة هارفارد في طب الأسنان التجميلي.
                                </p>
                                <div class="mt-4 flex justify-between items-center">
                                    <span class="text-sm text-gray-500"><i class="fas fa-briefcase mr-1"></i> 11 سنة خبرة</span>
                                    <button class="goto-booking text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300">
                                        احجز موعد
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-12 flex justify-center">
                    <nav class="inline-flex rounded-md shadow">
                        <a href="#" class="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-r-md">
                            <span>السابق</span>
                        </a>
                        <a href="#" class="py-2 px-4 border border-gray-300 bg-blue-600 text-sm font-medium text-white hover:bg-blue-700">
                            <span>1</span>
                        </a>
                        <a href="#" class="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                            <span>2</span>
                        </a>
                        <a href="#" class="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50">
                            <span>3</span>
                        </a>
                        <a href="#" class="py-2 px-4 border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 rounded-l-md">
                            <span>التالي</span>
                        </a>
                    </nav>
                </div>
            </div>
        </div>
    `;
}

function getAboutPageContent() {
    return `
        <div class="py-16 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
                    <div class="relative">
                        <img class="rounded-2xl shadow-xl w-full" src="https://images.unsplash.com/photo-1530026186672-2cd00ffc50fe?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" alt="مستشفى الشفاء">
                        <div class="absolute -bottom-5 -right-5 bg-blue-600 text-white p-5 rounded-xl shadow-lg">
                            <p class="text-2xl font-bold">15+</p>
                            <p class="text-sm">سنة من الخبرة</p>
                        </div>
                    </div>
                    <div class="mt-12 lg:mt-0">
                        <h2 class="text-3xl font-extrabold text-gray-900">عن مستشفى الشفاء</h2>
                        <p class="mt-6 text-lg text-gray-600">
                            مستشفى الشفاء هي مؤسسة طبية رائدة تقدم خدمات صحية متكاملة بمعايير عالمية. نلتزم بتقديم رعاية صحية استثنائية من خلال فريق طبي متخصص وأحدث التقنيات الطبية.
                        </p>
                        <div class="mt-8">
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">اعتماد دولي من JCI</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">أحدث الأجهزة والتقنيات الطبية</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">فريق طبي على أعلى مستوى من الخبرة</span>
                            </div>
                            <div class="flex items-center mt-4">
                                <i class="fas fa-check-circle text-green-500 text-xl"></i>
                                <span class="mr-3 text-gray-700 font-medium">بيئة علاجية نظيفة وآمنة</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="mt-16">
                    <h2 class="text-2xl font-extrabold text-gray-900">رؤيتنا ورسالتنا</h2>
                    <div class="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2">
                        <div class="bg-blue-50 p-6 rounded-2xl">
                            <div class="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-eye text-blue-600 text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 text-center">رؤيتنا</h3>
                            <p class="mt-4 text-gray-600 text-center">
                                أن نكون الوجهة الأولى للرعاية الصحية في المنطقة من خلال تقديم خدمات طبية متميزة تلبي أعلى المعايير العالمية.
                            </p>
                        </div>
                        <div class="bg-green-50 p-6 rounded-2xl">
                            <div class="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <i class="fas fa-bullseye text-green-600 text-2xl"></i>
                            </div>
                            <h3 class="text-xl font-bold text-gray-900 text-center">رسالتنا</h3>
                            <p class="mt-4 text-gray-600 text-center">
                                تقديم رعاية صحية شاملة ومتميزة من خلال كوادر طبية مؤهلة وتقنيات متطورة، مع التركيز على راحة المريض ورضاه.
                            </p>
                        </div>
                    </div>
                </div>

                <div class="mt-16">
                    <h2 class="text-2xl font-extrabold text-gray-900">قيمنا</h2>
                    <div class="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <div class="bg-white p-6 rounded-2xl border border-gray-200">
                            <div class="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-heart text-purple-600"></i>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">الرعاية المتمحورة حول المريض</h3>
                            <p class="mt-2 text-gray-600">نضع احتياجات المرضى في صميم كل ما نقوم به.</p>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border border-gray-200">
                            <div class="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-award text-blue-600"></i>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">الجودة والتميز</h3>
                            <p class="mt-2 text-gray-600">نسعى لتحقيق أعلى معايير الجودة في جميع خدماتنا.</p>
                        </div>
                        <div class="bg-white p-6 rounded-2xl border border-gray-200">
                            <div class="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mb-4">
                                <i class="fas fa-hand-holding-heart text-green-600"></i>
                            </div>
                            <h3 class="text-lg font-bold text-gray-900">النزاهة والشفافية</h3>
                            <p class="mt-2 text-gray-600">نعمل بشفافية كاملة ونلتزم بأعلى معايير النزاهة.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}
// دالة الحصول على محتوى صفحة الحجز
function getBookingPageContent() {
    return `
        <div class="py-16 bg-gray-50">
            <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">حجز موعد جديد</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        اتبع الخطوات التالية لإكمال عملية الحجز
                    </p>
                </div>
                <div id="booking-content">
                    <!-- محتوى الحجز سيتم تحميله هنا -->
                </div>
            </div>
        </div>
    `;
}

// دالة الحصول على محتوى صفحة مواعيدي
function getMyBookingsPageContent() {
    return `
        <div class="py-16 bg-gray-50">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div class="text-center mb-12">
                    <h2 class="section-title text-3xl font-extrabold text-gray-900">مواعيدي</h2>
                    <p class="mt-4 max-w-2xl text-xl text-gray-600 mx-auto">
                        إدارة مواعيدك الطبية وعرض سجل الحجوزات
                    </p>
                </div>

                <div class="bg-white shadow rounded-lg overflow-hidden mb-8">
                    <div class="bg-gray-50 px-4 py-5 border-b border-gray-200 sm:px-6">
                        <h3 class="text-lg font-medium leading-6 text-gray-900">المواعيد القادمة</h3>
                    </div>
                    <div id="upcoming-bookings-list">
                        <!-- سيتم تعبئة المواعيد القادمة هنا -->
                    </div>
                </div>

                <div class="bg-white shadow rounded-lg overflow-hidden">
                    <div class="bg-gray-50 px-4 py-5 border-b border-gray-200 sm:px-6">
                        <h3 class="text-lg font-medium leading-6 text-gray-900">المواعيد السابقة</h3>
                    </div>
                    <div id="past-bookings-list">
                        <!-- سيتم تعبئة المواعيد السابقة هنا -->
                    </div>
                </div>
            </div>
        </div>
    `;
}