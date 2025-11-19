/**
 * ملف إدارة التنقل بين الصفحات
 * يتعامل مع تغيير الصفحات وتحديث حالة التنقل
 */

// كائن لإدارة حالة التطبيق
const AppState = {
    currentPage: 'home',
    previousPage: null
};

// تهيئة نظام التنقل
function initNavigation() {
    // إضافة مستمعي الأحداث لروابط التنقل
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            navigateToPage(pageId);
            
            // إغلاق القائمة المنسدلة للجوال إذا كانت مفتوحة
            if (window.innerWidth < 768) {
                document.getElementById('mobile-menu').classList.add('hidden');
            }
        });
    });
    
    // إضافة مستمع حدث لزر القائمة المنسدلة للجوال
    document.getElementById('mobile-menu-button').addEventListener('click', toggleMobileMenu);
    
    // إضافة مستمعي الأحداث للأزرار التي تنقل بين الصفحات
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('goto-booking') || e.target.closest('.goto-booking')) {
            e.preventDefault();
            navigateToPage('booking');
        }
        
        if (e.target.classList.contains('goto-services') || e.target.closest('.goto-services')) {
            e.preventDefault();
            navigateToPage('services');
        }
        
        if (e.target.classList.contains('goto-doctors') || e.target.closest('.goto-doctors')) {
            e.preventDefault();
            navigateToPage('doctors');
        }
        
        if (e.target.classList.contains('goto-about') || e.target.closest('.goto-about')) {
            e.preventDefault();
            navigateToPage('about');
        }
    });
    
    // تحميل الصفحة الأولى
    loadPageContent('home');
    
    // إضافة مستمع حدث لحجم النافذة لإدارة القائمة المنسدلة
    window.addEventListener('resize', handleWindowResize);
}

// التنقل إلى صفحة معينة
function navigateToPage(pageId) {
    // تحديث حالة التطبيق
    AppState.previousPage = AppState.currentPage;
    AppState.currentPage = pageId;
    
    // تحديث روابط التنقل النشطة
    updateActiveNavLink(pageId);
    
    // تحميل محتوى الصفحة
    loadPageContent(pageId);
    
    // التمرير إلى أعلى الصفحة
    window.scrollTo(0, 0);
    
    // معالجة الإجراءات الخاصة بكل صفحة
    handlePageSpecificActions(pageId);
}

// تحديث رابط التنقل النشط
function updateActiveNavLink(pageId) {
    // إزالة النشاط من جميع الروابط
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
        link.classList.remove('active');
    });
    
    // إضافة النشاط للرابط المحدد
    document.querySelectorAll(`[data-page="${pageId}"]`).forEach(link => {
        link.classList.add('active');
    });
}

// معالجة الإجراءات الخاصة بكل صفحة
function handlePageSpecificActions(pageId) {
    switch(pageId) {
        case 'my-bookings':
            // عرض الحجوزات عند زيارة صفحة المواعيد
            if (typeof displayBookings === 'function') {
                setTimeout(() => {
                    displayBookings();
                }, 100);
            }
            break;
        case 'booking':
            // تهيئة عملية الحجز
            if (typeof initBookingProcess === 'function') {
                setTimeout(() => {
                    initBookingProcess();
                }, 100);
            }
            break;
        case 'services':
            // تهيئة عرض الخدمات
            if (typeof initServicesPage === 'function') {
                setTimeout(() => {
                    initServicesPage();
                }, 100);
            }
            break;
        case 'doctors':
            // تهيئة عرض الأطباء
            if (typeof initDoctorsPage === 'function') {
                setTimeout(() => {
                    initDoctorsPage();
                }, 100);
            }
            break;
        // يمكن إضافة حالات أخرى هنا
    }
}

// تبديل القائمة المنسدلة للجوال
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

// التعامل مع تغيير حجم النافذة
function handleWindowResize() {
    const mobileMenu = document.getElementById('mobile-menu');
    if (window.innerWidth >= 768) {
        mobileMenu.classList.add('hidden');
    }
}

// تهيئة صفحة الخدمات
function initServicesPage() {
    // إضافة أي تفاعلات خاصة بصفحة الخدمات هنا
    console.log('تهيئة صفحة الخدمات...');
}

// تهيئة صفحة الأطباء
function initDoctorsPage() {
    // إضافة أي تفاعلات خاصة بصفحة الأطباء هنا
    console.log('تهيئة صفحة الأطباء...');
}

// تصدير الدوال للاستخدام في ملفات أخرى
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initNavigation,
        navigateToPage,
        updateActiveNavLink,
        toggleMobileMenu
    };
}