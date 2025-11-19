/**
 * ملف التطبيق الرئيسي
 * يجمع بين جميع الوحدات ويدير تهيئة التطبيق
 */

// تهيئة التطبيق عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة التطبيق
    initApp();
});

// تهيئة التطبيق
function initApp() {
    console.log('🚀 تهيئة نظام حجز مواعيد المستشفى...');
    
    // تحميل الشعار المخصص إذا كان موجوداً
    loadLogo();
    
    // تهيئة نظام التنقل
    initNavigation();
    
    // تهيئة نظام رفع الشعار
    initLogoUpload();
    
    // تهيئة نافذة تفاصيل الخدمات
    initServiceModal();
    
    // تهيئة نموذج الاتصال
    initContactForm();
    
    console.log('✅ تم تهيئة التطبيق بنجاح');
}

// تهيئة نظام رفع الشعار
function initLogoUpload() {
    // إضافة مستمعي الأحداث لأزرار تغيير الشعار
    const changeLogoBtn = document.getElementById('change-logo');
    const changeLogoMobileBtn = document.getElementById('change-logo-mobile');
    
    if (changeLogoBtn) {
        changeLogoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openLogoModal();
        });
    }
    
    if (changeLogoMobileBtn) {
        changeLogoMobileBtn.addEventListener('click', function(e) {
            e.preventDefault();
            openLogoModal();
        });
    }
    
    // إضافة مستمع حدث لرفع الصورة
    const logoUpload = document.getElementById('logo-upload');
    if (logoUpload) {
        logoUpload.addEventListener('change', function(e) {
            if (e.target.files && e.target.files[0]) {
                handleLogoUpload(e.target.files[0]);
            }
        });
    }
    
    // إضافة مستمع حدث لحفظ الشعار
    const saveLogoBtn = document.getElementById('save-logo');
    if (saveLogoBtn) {
        saveLogoBtn.addEventListener('click', saveLogoHandler);
    }
    
    // إضافة مستمعي الأحداث لإغلاق النوافذ المنبثقة
    document.querySelectorAll('.close-modal').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            this.closest('.modal').classList.remove('active');
        });
    });
    
    // إغلاق النوافذ المنبثقة عند النقر خارجها
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// فتح نافذة رفع الشعار
function openLogoModal() {
    const logoModal = document.getElementById('logo-modal');
    if (logoModal) {
        logoModal.classList.add('active');
    }
}

// معالجة رفع الشعار
function handleLogoUpload(file) {
    if (!file) return;
    
    // التحقق من نوع الملف
    if (!file.type.match('image.*')) {
        showNotification('يرجى اختيار ملف صورة فقط', 'error');
        return;
    }
    
    // التحقق من حجم الملف (2MB كحد أقصى)
    if (file.size > 2 * 1024 * 1024) {
        showNotification('حجم الصورة كبير جداً. الحد الأقصى 2MB', 'error');
        return;
    }
    
    // تحويل الصورة إلى Base64 وعرض المعاينة
    convertImageToBase64(file, function(base64) {
        const preview = document.getElementById('logo-preview');
        if (preview) {
            preview.innerHTML = `<img src="${base64}" alt="معاينة الشعار" class="max-h-24 rounded-lg">`;
            
            // حفظ الصورة مؤقتاً
            preview.dataset.tempLogo = base64;
        }
    });
}

// معالجة حفظ الشعار
function saveLogoHandler() {
    const preview = document.getElementById('logo-preview');
    if (!preview) return;
    
    const tempLogo = preview.dataset.tempLogo;
    
    if (!tempLogo) {
        showNotification('يرجى اختيار صورة أولاً', 'error');
        return;
    }
    
    // حفظ الشعار
    saveLogo(tempLogo);
    
    // إغلاق النافذة المنبثقة
    const logoModal = document.getElementById('logo-modal');
    if (logoModal) {
        logoModal.classList.remove('active');
    }
    
    // عرض رسالة النجاح
    showNotification('تم حفظ الشعار بنجاح', 'success');
}

// تهيئة نموذج الاتصال
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // جمع بيانات النموذج
            const formData = {
                name: document.getElementById('full-name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };
            
            // التحقق من صحة البيانات
            if (!formData.name || !formData.email || !formData.message) {
                showNotification('يرجى ملء جميع الحقول المطلوبة', 'error');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                showNotification('يرجى إدخال بريد إلكتروني صحيح', 'error');
                return;
            }
            
            // محاكاة إرسال النموذج
            console.log('بيانات الاتصال:', formData);
            showNotification('تم إرسال رسالتك بنجاح، سنرد عليك في أقرب وقت', 'success');
            this.reset();
        });
    }
}

// تهيئة نافذة تفاصيل الخدمات
function initServiceModal() {
    // بيانات تفاصيل الخدمات
    const serviceDetails = {
        cardiology: {
            title: "أمراض القلب",
            icon: "fas fa-heartbeat",
            description: "نقدم في مستشفى الشفاء أفضل خدمات تشخيص وعلاج أمراض القلب والأوعية الدموية باستخدام أحدث التقنيات الطبية وأجهزة التشخيص المتطورة. فريقنا من أطباء القلب المتخصصين يقدم رعاية شاملة تشمل التشخيص الدقيق والعلاج المتقدم.",
            features: [
                "قسطرة القلب التشخيصية والعلاجية",
                "جراحات القلب المفتوح",
                "تركيب دعامات الشرايين التاجية",
                "علاج اضطرابات نظم القلب",
                "فحوصات القلب الشاملة (إيكو، رسم قلب، اختبار جهد)",
                "برامج إعادة تأهيل القلب"
            ],
            doctors: 12,
            price: "تبدأ من 250 ر.س"
        },
        neurology: {
            title: "الأعصاب",
            icon: "fas fa-brain",
            description: "قسم الأعصاب في مستشفى الشفاء يقدم رعاية متكاملة لعلاج الأمراض العصبية بمختلف أنواعها، مع فريق طبي متخصص وذو خبرة عالية. نستخدم أحدث التقنيات للتشخيص والعلاج لضمان أفضل النتائج للمرضى.",
            features: [
                "تشخيص وعلاج الصرع",
                "علاج الصداع المزمن والشقيقة",
                "تشخيص وعلاج أمراض الأعصاب الطرفية",
                "علاج الاضطرابات الحركية",
                "تشخيص وعلاج التصلب المتعدد",
                "تخطيط الأعصاب والعضلات"
            ],
            doctors: 8,
            price: "تبدأ من 300 ر.س"
        },
        orthopedics: {
            title: "العظام",
            icon: "fas fa-bone",
            description: "يقدم قسم العظام في مستشفى الشفاء أحدث العلاجات المتقدمة لجميع مشاكل الجهاز العضلي الهيكلي، من الكسور إلى جراحات المفاصل المعقدة. نستخدم التقنيات الحديثة مثل المناظير والجراحة الروبوتية لتحقيق أفضل النتائج.",
            features: [
                "جراحات المفاصل والمناظير",
                "علاج الكسور وإصابات الملاعب",
                "جراحات العمود الفقري",
                "استبدال المفاصل (الركبة والورك)",
                "علاج إصابات الرباط الصليبي",
                "جراحات اليد والطرف العلوي"
            ],
            doctors: 15,
            price: "تبدأ من 350 ر.س"
        },
        ophthalmology: {
            title: "العيون",
            icon: "fas fa-eye",
            description: "قسم العيون في مستشفى الشفاء مجهز بأحدث التقنيات لتشخيص وعلاج أمراض العيون، بما في ذلك جراحات الليزك المتطورة. فريقنا من أطباء العيون المتخصصين يقدم رعاية شاملة لجميع مشاكل العيون.",
            features: [
                "جراحات الليزك لتصحيح النظر",
                "علاج أمراض الشبكية والجلوكوما",
                "جراحات الساد (المياه البيضاء)",
                "علاج أمراض القرنية",
                "فحوصات العيون الشاملة",
                "علاج أمراض العيون عند الأطفال"
            ],
            doctors: 10,
            price: "تبدأ من 200 ر.س"
        },
        dentistry: {
            title: "الأسنان",
            icon: "fas fa-tooth",
            description: "يقدم قسم طب الأسنان في مستشفى الشفاء مجموعة شاملة من خدمات العناية بالأسنان، من العناية الوقائية إلى العلاجات التجميلية المتطورة. نستخدم أحدث التقنيات والأجهزة لضمان راحة المرضى ونتائج ممتازة.",
            features: [
                "زراعة الأسنان",
                "تقويم الأسنان",
                "تبييض الأسنان",
                "علاج جذور الأسنان",
                "تركيب التيجان والجسور",
                "علاج أمراض اللثة"
            ],
            doctors: 18,
            price: "تبدأ من 150 ر.س"
        },
        pediatrics: {
            title: "الأطفال",
            icon: "fas fa-baby",
            description: "قسم الأطفال في مستشفى الشفاء يقدم رعاية شاملة للأطفال من الولادة حتى سن المراهقة، مع تركيز خاص على الطب الوقائي والتشخيص المبكر. فريقنا من أطباء الأطفال المتخصصين يقدم رعاية متميزة في بيئة ملائمة للأطفال.",
            features: [
                "رعاية حديثي الولادة",
                "التطعيمات والتحصين",
                "علاج أمراض الأطفال الشائعة",
                "متابعة النمو والتطور",
                "رعاية الأطفال ذوي الاحتياجات الخاصة",
                "استشارات الرضاعة الطبيعية"
            ],
            doctors: 14,
            price: "تبدأ من 180 ر.س"
        },
        emergency: {
            title: "الطوارئ والإسعاف",
            icon: "fas fa-ambulance",
            description: "قسم الطوارئ والإسعاف في مستشفى الشفاء يعمل على مدار الساعة لتقديم الرعاية الطبية الفورية للحالات الحرجة والإصابات الخطيرة. فريقنا الطبي المدرب جاهز للتعامل مع جميع أنواع الحالات الطارئة بأعلى مستويات الكفاءة.",
            features: [
                "خدمة الإسعاف على مدار 24 ساعة",
                "غرف طوارئ مجهزة بأحدث الأجهزة",
                "فريق طبي متخصص في الحالات الحرجة",
                "استقبال وإسعاف الحوادث والإصابات",
                "التعامل مع حالات السكتة القلبية والدماغية",
                "وحدة العناية المركزة للطوارئ"
            ],
            doctors: "فريق متكامل",
            price: "حسب الحالة"
        }
    };
    
    // إضافة مستمعي الأحداث لعرض تفاصيل الخدمات
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('show-service-details') || 
            e.target.closest('.show-service-details')) {
            e.preventDefault();
            const link = e.target.classList.contains('show-service-details') ? 
                e.target : e.target.closest('.show-service-details');
            const serviceId = link.getAttribute('data-service');
            const service = serviceDetails[serviceId];
            
            if (service) {
                showServiceDetails(service);
            } else {
                showNotification('عذراً، معلومات هذه الخدمة غير متوفرة حالياً', 'warning');
            }
        }
    });
}

// عرض تفاصيل الخدمة
function showServiceDetails(service) {
    const modalContent = document.getElementById('modal-content');
    if (!modalContent) return;
    
    modalContent.innerHTML = `
        <div class="text-center mb-6">
            <div class="bg-blue-100 inline-flex rounded-lg p-4 mb-4">
                <i class="${service.icon} text-blue-600 text-3xl"></i>
            </div>
            <h3 class="text-2xl font-bold text-gray-900">${service.title}</h3>
        </div>
        
        <p class="text-gray-600 mb-6 text-lg leading-relaxed">${service.description}</p>
        
        <div class="bg-gray-50 p-4 rounded-lg mb-6">
            <h4 class="font-medium text-gray-900 mb-3 text-lg">الخدمات المقدمة:</h4>
            <ul class="list-disc list-inside space-y-2 text-gray-600">
                ${service.features.map(feature => `<li class="text-base">${feature}</li>`).join('')}
            </ul>
        </div>
        
        <div class="grid grid-cols-2 gap-4 mb-6">
            <div class="bg-blue-50 p-3 rounded-lg text-center">
                <p class="text-sm text-gray-600">عدد الأطباء</p>
                <p class="font-bold text-blue-600 text-xl">${service.doctors}</p>
            </div>
            <div class="bg-green-50 p-3 rounded-lg text-center">
                <p class="text-sm text-gray-600">سعر الكشف</p>
                <p class="font-bold text-green-600 text-xl">${service.price}</p>
            </div>
        </div>
        
        <button class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg transition duration-300 goto-booking text-lg font-medium">
            احجز موعد الآن
            <i class="fas fa-arrow-left mr-2"></i>
        </button>
    `;
    
    // إضافة مستمع حدث لزر الحجز في النافذة المنبثقة
    const bookingButton = modalContent.querySelector('.goto-booking');
    if (bookingButton) {
        bookingButton.addEventListener('click', function() {
            const serviceModal = document.getElementById('service-modal');
            if (serviceModal) {
                serviceModal.classList.remove('active');
            }
            navigateToPage('booking');
        });
    }
    
    // عرض النافذة المنبثقة
    const serviceModal = document.getElementById('service-modal');
    if (serviceModal) {
        serviceModal.classList.add('active');
    }
}

// دالة الحصول على محتوى صفحة الحجز (للاستخدام في utils.js)

// دالة الحصول على محتوى صفحة مواعيدي (للاستخدام في utils.js)

// تصدير الدوال للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initApp,
        initLogoUpload,
        openLogoModal,
        handleLogoUpload,
        saveLogoHandler,
        initContactForm,
        initServiceModal,
        showServiceDetails,
        getBookingPageContent,
        getMyBookingsPageContent
    };
}