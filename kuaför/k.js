let currentUser = null;
let isAdmin = false;
let currentDate = new Date();
const ADMIN_PASSWORD = "admin123";

// Başlangıç Randevuları
const initialAppointments = [
    { id: 1, service: 'haircut', serviceName: '✂️ Saç Kesimi', salon: 'salon1', salonName: '👑 Güzellik Sarayı', time: '09:00', date: '2024-12-21', status: 'booked', price: 150, originalPrice: 150, bookedBy: 'Ayşe', bookedPhone: '05551234567' },
    { id: 2, service: 'nails', serviceName: '💅 Protez Tırnak', salon: 'salon3', salonName: '🌟 Modern Kuaför Studio', time: '11:00', date: '2024-12-21', status: 'available', price: 280, originalPrice: 280 },
    { id: 3, service: 'massage', serviceName: '🧖 Masaj', salon: 'salon1', salonName: '👑 Güzellik Sarayı', time: '14:30', date: '2024-12-21', status: 'booked', price: 350, originalPrice: 350, bookedBy: 'Fatma', bookedPhone: '05559876543' },
    { id: 4, service: 'coloring', serviceName: '🎨 Saç Boyama', salon: 'salon2', salonName: '💎 Lüks Güzellik Merkezi', time: '10:30', date: '2024-12-21', status: 'transferable', price: 177, originalPrice: 300, discount: 41, transferredFrom: 'Zeynep' },
    { id: 5, service: 'lashes', serviceName: '👁️ İpek Kirpik', salon: 'salon4', salonName: '✨ Estetik Merkezi', time: '13:00', date: '2024-12-21', status: 'transferable', price: 189, originalPrice: 350, discount: 46, transferredFrom: 'Merve' },
    { id: 6, service: 'keratin', serviceName: '💆 Keratin Bakımı', salon: 'salon5', salonName: '🎀 Premium Beauty', time: '15:00', date: '2024-12-21', status: 'booked', price: 250, originalPrice: 250, bookedBy: 'Seda', bookedPhone: '05551111111' },
    { id: 7, service: 'manicure', serviceName: '💄 Manikür', salon: 'salon2', salonName: '💎 Lüks Güzellik Merkezi', time: '16:00', date: '2024-12-21', status: 'booked', price: 120, originalPrice: 120, bookedBy: 'Elif', bookedPhone: '05552222222' },
    { id: 8, service: 'facial', serviceName: '🧴 Yüz Bakımı', salon: 'salon6', salonName: '💫 Zen Spa Center', time: '12:00', date: '2024-12-21', status: 'available', price: 200, originalPrice: 200 },
];

// Veri Yönetimi
function loadData() {
    if (!localStorage.getItem('appointments')) {
        localStorage.setItem('appointments', JSON.stringify(initialAppointments));
    }
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { id: 1, name: 'Ayşe', phone: '05551234567', credit: 850, appointments: [1], createdAt: new Date().toISOString() },
            { id: 2, name: 'Fatma', phone: '05559876543', credit: 650, appointments: [3], createdAt: new Date().toISOString() },
            { id: 3, name: 'Zeynep', phone: '05553333333', credit: 1200, appointments: [], createdAt: new Date().toISOString() },
            { id: 4, name: 'Merve', phone: '05554444444', credit: 900, appointments: [], createdAt: new Date().toISOString() },
            { id: 5, name: 'Seda', phone: '05551111111', credit: 750, appointments: [6], createdAt: new Date().toISOString() },
            { id: 6, name: 'Elif', phone: '05552222222', credit: 880, appointments: [7], createdAt: new Date().toISOString() },
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
    if (!localStorage.getItem('messages')) {
        const defaultMessages = [
            { from: 'Ayşe', to: 'Admin', text: 'Merhaba, randevum için ne zaman hazırlanmalıyım?', date: new Date(Date.now() - 3600000).toISOString() },
            { from: 'Fatma', to: 'Admin', text: 'Masaj randevusu için masaj yağı öneriniz var mı?', date: new Date(Date.now() - 7200000).toISOString() },
            { from: 'Zeynep', to: 'Admin', text: 'Saç boyama randevusu için ne kadar süre alır?', date: new Date(Date.now() - 10800000).toISOString() },
            { from: 'Merve', to: 'Admin', text: 'İpek kirpik randevusu çok merak ediyorum, tavsiye eder misiniz?', date: new Date(Date.now() - 14400000).toISOString() },
            { from: 'Seda', to: 'Admin', text: 'Keratin bakımından sonra saçlarımı nasıl bakmalıyım?', date: new Date(Date.now() - 18000000).toISOString() },
            { from: 'Dükkan Sahibi', to: 'Ayşe', text: 'Merhaba Ayşe, randevunuz için sabah 09:00\'de hazır olabilirsiniz.', date: new Date(Date.now() - 1800000).toISOString() },
        ];
        localStorage.setItem('messages', JSON.stringify(defaultMessages));
    }
    if (!localStorage.getItem('pendingTransfers')) {
        localStorage.setItem('pendingTransfers', JSON.stringify([]));
    }
}

function getAppointments() {
    return JSON.parse(localStorage.getItem('appointments')) || [];
}

function getUsers() {
    return JSON.parse(localStorage.getItem('users')) || [];
}

function getMessages() {
    return JSON.parse(localStorage.getItem('messages')) || [];
}

function getPendingTransfers() {
    return JSON.parse(localStorage.getItem('pendingTransfers')) || [];
}

function saveAppointments(data) {
    localStorage.setItem('appointments', JSON.stringify(data));
}

function saveUsers(data) {
    localStorage.setItem('users', JSON.stringify(data));
}

function saveMessages(data) {
    localStorage.setItem('messages', JSON.stringify(data));
}

function savePendingTransfers(data) {
    localStorage.setItem('pendingTransfers', JSON.stringify(data));
}

// SAYFA YÖNETİMİ
function showLoginForm() {
    document.getElementById('adminLoginPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
}

function showAdminLoginForm() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('adminLoginPage').classList.add('active');
}

function showCustomerPage() {
    document.getElementById('loginPage').classList.remove('active');
    document.getElementById('customerPage').classList.add('active');
    updateBalance();
    renderAppointments();
}

function showAdminPage() {
    document.getElementById('adminLoginPage').classList.remove('active');
    document.getElementById('adminPage').classList.add('active');
    renderAdminPanel();
}

function showLoginPage() {
    document.getElementById('customerPage').classList.remove('active');
    document.getElementById('adminPage').classList.remove('active');
    document.getElementById('loginPage').classList.add('active');
}

// GİRİŞ İŞLEMLERİ
function handleLogin(event) {
    event.preventDefault();
    const name = document.getElementById('loginName').value.trim();
    const phone = document.getElementById('loginPhone').value.trim();
    const credit = parseInt(document.getElementById('loginCredit').value);

    if (!name || !phone) {
        alert('Lütfen adınızı ve telefon numaranızı girin!');
        return;
    }

    let users = getUsers();
    let user = users.find(u => u.name.toLowerCase() === name.toLowerCase());

    if (!user) {
        user = {
            id: Date.now(),
            name: name,
            phone: phone,
            credit: credit,
            appointments: [],
            createdAt: new Date().toISOString()
        };
        users.push(user);
        saveUsers(users);
    }

    currentUser = user;
    isAdmin = false;
    document.getElementById('loginName').value = '';
    document.getElementById('loginPhone').value = '';
    document.getElementById('loginCredit').value = '1000';
    
    showCustomerPage();
}

function handleAdminLogin(event) {
    event.preventDefault();
    const password = document.getElementById('adminPassword').value;

    if (password !== ADMIN_PASSWORD) {
        alert('Yanlış şifre!');
        return;
    }

    isAdmin = true;
    currentUser = { name: 'Admin', id: 'admin', phone: 'admin' };
    document.getElementById('adminPassword').value = '';
    
    showAdminPage();
}

function handleLogout() {
    if (confirm('Çıkış yapmak istediğinize emin misiniz?')) {
        currentUser = null;
        isAdmin = false;
        showLoginPage();
    }
}

// MÜŞTERI RANDEVU İŞLEMLERİ
function filterAppointments() {
    renderAppointments();
}

function renderAppointments() {
    const appointments = getAppointments();
    const serviceFilter = document.getElementById('serviceFilter').value;
    const salonFilter = document.getElementById('salonFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;

    let filtered = appointments.filter(apt => {
        if (serviceFilter && apt.service !== serviceFilter) return false;
        if (salonFilter && apt.salon !== salonFilter) return false;
        if (statusFilter && apt.status !== statusFilter) return false;
        return apt.status !== 'booked';
    });

    const container = document.getElementById('appointmentsList');
    container.innerHTML = '';

    if (filtered.length === 0) {
        container.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: #999;">Uygun randevu bulunamadı</p>';
        return;
    }

    filtered.forEach(apt => {
        const card = document.createElement('div');
        card.className = `appointment-card ${apt.status}`;
        
        let priceHTML = `<div class="appointment-price">₺${apt.price}</div>`;
        if (apt.status === 'transferable') {
            priceHTML = `
                <div style="margin-bottom: 0.5rem;">
                    <span class="appointment-original-price">₺${apt.originalPrice}</span>
                    <span class="appointment-discount">%${apt.discount} indirim</span>
                </div>
                <div class="appointment-price">₺${apt.price}</div>
            `;
        }

        let buttonHTML = '';
        if (apt.status === 'available') {
            buttonHTML = `
                <div class="appointment-actions">
                    <button class="btn btn-success" onclick="showAppointmentDetail(${apt.id})">
                        ✓ Randevu Al
                    </button>
                </div>
            `;
        } else if (apt.status === 'transferable') {
            buttonHTML = `
                <div class="appointment-actions">
                    <button class="btn btn-warning" onclick="showAppointmentDetail(${apt.id})">
                        ⚡ Devral
                    </button>
                </div>
            `;
        }

        card.innerHTML = `
            <span class="status-badge ${apt.status}">
                ${apt.status === 'available' ? '✓ Müsait' : '⚡ Devralınabilir'}
            </span>
            <div class="appointment-time">${apt.time}</div>
            <div class="appointment-service">${apt.serviceName}</div>
            <div class="appointment-salon">${apt.salonName}</div>
            ${priceHTML}
            ${buttonHTML}
        `;
        container.appendChild(card);
    });
}

function showAppointmentDetail(appointmentId) {
    if (!currentUser) {
        alert('Lütfen önce giriş yapın!');
        return;
    }

    const appointments = getAppointments();
    const appointment = appointments.find(a => a.id === appointmentId);

    const modal = document.getElementById('appointmentModal');
    const detail = document.getElementById('appointmentDetail');

    let actionHTML = '';
    if (appointment.status === 'available') {
        actionHTML = `
            <button class="btn btn-success" onclick="bookAppointment(${appointmentId})">
                ✓ ₺${appointment.price} ile Randevu Al
            </button>
        `;
    } else if (appointment.status === 'transferable') {
        actionHTML = `
            <button class="btn btn-warning" onclick="transferAppointment(${appointmentId})">
                ⚡ ₺${appointment.price} ile Devral
            </button>
        `;
    }

    const creditStatus = currentUser.credit >= appointment.price 
        ? `<span style="color: green;">✓ Yeterli Kredi</span>` 
        : `<span style="color: red;">✗ Yetersiz Kredi</span>`;

    detail.innerHTML = `
        <div class="appointment-detail-content">
            <h3>${appointment.serviceName}</h3>
            <div class="detail-row">
                <span class="detail-label">Salon:</span>
                <span class="detail-value">${appointment.salonName}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Saat:</span>
                <span class="detail-value">${appointment.time}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Fiyat:</span>
                <span class="detail-value">₺${appointment.price}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Sizin Kredi:</span>
                <span class="detail-value">₺${currentUser.credit}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Durum:</span>
                <span class="detail-value">${creditStatus}</span>
            </div>
            ${actionHTML}
        </div>
    `;

    modal.classList.add('active');
}

function closeAppointmentModal() {
    document.getElementById('appointmentModal').classList.remove('active');
}

function bookAppointment(appointmentId) {
    const appointments = getAppointments();
    const appointment = appointments.find(a => a.id === appointmentId);

    if (currentUser.credit < appointment.price) {
        alert('Yetersiz kredi!');
        return;
    }

    currentUser.credit -= appointment.price;
    let users = getUsers();
    users = users.map(u => u.id === currentUser.id ? currentUser : u);
    saveUsers(users);

    appointment.status = 'booked';
    appointment.bookedBy = currentUser.name;
    appointment.bookedPhone = currentUser.phone;
    appointment.bookedAt = new Date().toISOString();
    
    if (!currentUser.appointments) currentUser.appointments = [];
    currentUser.appointments.push(appointmentId);
    
    saveAppointments(appointments);

    updateBalance();
    closeAppointmentModal();
    renderAppointments();
    alert(`✓ Randevu başarıyla alındı!\n${appointment.serviceName}\n${appointment.salonName}\nSaat: ${appointment.time}`);
}

function transferAppointment(appointmentId) {
    const appointments = getAppointments();
    const appointment = appointments.find(a => a.id === appointmentId);

    if (currentUser.credit < appointment.price) {
        alert('Yetersiz kredi!');
        return;
    }

    // Onay bekleyen devir olarak kaydet
    const pendingTransfers = getPendingTransfers();
    pendingTransfers.push({
        id: Date.now(),
        appointmentId: appointmentId,
        originalOwner: appointment.transferredFrom,
        newOwner: currentUser.name,
        newOwnerPhone: currentUser.phone,
        serviceName: appointment.serviceName,
        salonName: appointment.salonName,
        time: appointment.time,
        originalPrice: appointment.originalPrice,
        transferPrice: appointment.price,
        status: 'pending',
        createdAt: new Date().toISOString()
    });
    savePendingTransfers(pendingTransfers);

    closeAppointmentModal();
    renderAppointments();
    alert('⏳ Devir talebi gönderildi. Dükkan sahibi onayını bekliyoruz...');
}

// BAKİYE YÖNETİMİ
function updateBalance() {
    if (currentUser && !isAdmin) {
        document.getElementById('balanceDisplay').textContent = `₺${currentUser.credit}`;
    }
}

function showBalanceModal() {
    if (!currentUser || isAdmin) return;
    
    document.getElementById('currentBalance').textContent = `₺${currentUser.credit}`;
    document.getElementById('balanceModal').classList.add('active');
}

function closeBalanceModal() {
    document.getElementById('balanceModal').classList.remove('active');
    document.getElementById('creditAmount').value = '';
    document.getElementById('cardName').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('cardExpiry').value = '';
    document.getElementById('cardCVV').value = '';
}

function addCredit() {
    const amount = parseInt(document.getElementById('creditAmount').value);
    const cardName = document.getElementById('cardName').value.trim();
    const cardNumber = document.getElementById('cardNumber').value.trim();
    const cardExpiry = document.getElementById('cardExpiry').value.trim();
    const cardCVV = document.getElementById('cardCVV').value.trim();
    
    if (!amount || amount <= 0 || !cardName || !cardNumber || !cardExpiry || !cardCVV) {
        alert('Lütfen tüm bilgileri girin!');
        return;
    }

    currentUser.credit += amount;
    let users = getUsers();
    users = users.map(u => u.id === currentUser.id ? currentUser : u);
    saveUsers(users);

    document.getElementById('creditAmount').value = '';
    document.getElementById('cardName').value = '';
    document.getElementById('cardNumber').value = '';
    document.getElementById('cardExpiry').value = '';
    document.getElementById('cardCVV').value = '';
    
    document.getElementById('currentBalance').textContent = `₺${currentUser.credit}`;
    updateBalance();
    alert(`✓ ₺${amount} kredi başarıyla yüklendi!`);
}

// ADMIN PANEL
function renderAdminPanel() {
    renderCalendar();
    renderCustomersList();
    renderMessagesList();
    renderPendingTransfers();
}

function renderCalendar() {
    const appointments = getAppointments();
    const dateStr = currentDate.toISOString().split('T')[0];
    const dayAppointments = appointments.filter(a => a.date === dateStr);

    document.getElementById('currentDate').textContent = new Date(currentDate).toLocaleDateString('tr-TR', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const calendarView = document.getElementById('calendarView');
    calendarView.innerHTML = '';

    const times = ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'];
    
    times.forEach(time => {
        const apt = dayAppointments.find(a => a.time === time);
        const slot = document.createElement('div');
        
        if (apt) {
            slot.className = `time-slot ${apt.status}`;
            slot.innerHTML = `
                <div class="time-slot-time">${time}</div>
                <div class="time-slot-service">${apt.serviceName}</div>
                <div class="time-slot-customer">${apt.bookedBy || 'Müsait'}</div>
                <button class="btn btn-danger" style="width: 100%; margin-top: 0.5rem; padding: 0.3rem; font-size: 0.8rem;" onclick="cancelAppointmentAdmin(${apt.id})">İptal</button>
            `;
        } else {
            slot.className = 'time-slot available';
            slot.innerHTML = `
                <div class="time-slot-time">${time}</div>
                <div class="time-slot-service">Müsait</div>
            `;
        }
        
        calendarView.appendChild(slot);
    });
}

function previousDay() {
    currentDate.setDate(currentDate.getDate() - 1);
    renderCalendar();
}

function nextDay() {
    currentDate.setDate(currentDate.getDate() + 1);
    renderCalendar();
}

function renderCustomersList() {
    const users = getUsers();
    const container = document.getElementById('customersList');
    container.innerHTML = '';

    if (users.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Müşteri bulunmamaktadır</p>';
        return;
    }

    users.forEach(user => {
        const item = document.createElement('div');
        item.className = 'customer-item';
        item.onclick = () => showCustomerDetail(user.id);
        item.innerHTML = `
            <div class="customer-name">${user.name}</div>
            <div class="customer-phone">📱 ${user.phone}</div>
            <div class="customer-appointments">📅 ${user.appointments ? user.appointments.length : 0} randevu</div>
        `;
        container.appendChild(item);
    });
}

function showCustomerDetail(userId) {
    const users = getUsers();
    const user = users.find(u => u.id == userId);
    const appointments = getAppointments();
    const userAppointments = appointments.filter(a => a.id && user.appointments && user.appointments.includes(a.id));

    const modal = document.getElementById('customerDetailModal');
    const detail = document.getElementById('customerDetail');

    detail.innerHTML = `
        <div class="customer-detail-content">
            <h3>${user.name}</h3>
            <div class="customer-info-box">
                <h4>Kişisel Bilgiler</h4>
                <p><strong>Telefon:</strong> ${user.phone}</p>
                <p><strong>Kredi:</strong> ₺${user.credit}</p>
                <p><strong>Kayıt Tarihi:</strong> ${new Date(user.createdAt).toLocaleDateString('tr-TR')}</p>
            </div>
            <div class="customer-info-box">
                <h4>Randevular (${userAppointments.length})</h4>
                ${userAppointments.length === 0 ? '<p>Randevu bulunmamaktadır</p>' : 
                userAppointments.map(apt => `
                    <p>📅 ${apt.serviceName} - ${apt.salonName} - ${apt.time}</p>
                `).join('')}
            </div>
            <button class="btn btn-primary" onclick="showSendMessageModal('${user.name}')">💬 Mesaj Gönder</button>
            <button class="btn btn-danger" onclick="closeCustomerDetailModal()">Kapat</button>
        </div>
    `;

    modal.classList.add('active');
}

function closeCustomerDetailModal() {
    document.getElementById('customerDetailModal').classList.remove('active');
}

function renderMessagesList() {
    const messages = getMessages();
    const container = document.getElementById('messagesList');
    container.innerHTML = '';

    if (messages.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Mesaj bulunmamaktadır</p>';
        return;
    }

    const sortedMessages = [...messages].reverse().slice(0, 10);
    sortedMessages.forEach(msg => {
        const item = document.createElement('div');
        item.className = 'message-item';
        item.innerHTML = `
            <div class="message-from">👤 ${msg.from}</div>
            <div class="message-text">${msg.text}</div>
            <div class="message-time">${new Date(msg.date).toLocaleString('tr-TR')}</div>
        `;
        container.appendChild(item);
    });
}

function showSendMessageModal(recipientName) {
    document.getElementById('messageRecipient').value = recipientName;
    document.getElementById('sendMessageModal').classList.add('active');
}

function closeMessageModal() {
    document.getElementById('sendMessageModal').classList.remove('active');
    document.getElementById('messageText').value = '';
}

function sendMessage(event) {
    event.preventDefault();
    const recipient = document.getElementById('messageRecipient').value;
    const text = document.getElementById('messageText').value.trim();

    if (!text) {
        alert('Lütfen mesaj yazın!');
        return;
    }

    const messages = getMessages();
    messages.push({
        from: 'Dükkan Sahibi',
        to: recipient,
        text: text,
        date: new Date().toISOString()
    });
    saveMessages(messages);

    closeMessageModal();
    renderMessagesList();
    alert('✓ Mesaj başarıyla gönderildi!');
}

function renderPendingTransfers() {
    const pending = getPendingTransfers();
    const container = document.getElementById('pendingTransfers');
    container.innerHTML = '';

    if (pending.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999;">Onay bekleyen devir bulunmamaktadır</p>';
        return;
    }

    pending.filter(p => p.status === 'pending').forEach(transfer => {
        const item = document.createElement('div');
        item.className = 'pending-item';
        item.innerHTML = `
            <div class="pending-header">⏳ ${transfer.newOwner} → ${transfer.serviceName}</div>
            <div class="pending-details">
                <p><strong>Orijinal Sahibi:</strong> ${transfer.originalOwner}</p>
                <p><strong>Yeni Sahibi:</strong> ${transfer.newOwner} (${transfer.newOwnerPhone})</p>
                <p><strong>Orijinal Fiyat:</strong> ₺${transfer.originalPrice}</p>
                <p><strong>Devir Fiyatı:</strong> ₺${transfer.transferPrice}</p>
            </div>
            <div class="pending-actions">
                <button class="btn btn-success" onclick="approveTransfer(${transfer.id})">✓ Onayla</button>
                <button class="btn btn-danger" onclick="rejectTransfer(${transfer.id})">✗ Reddet</button>
            </div>
        `;
        container.appendChild(item);
    });
}

function approveTransfer(transferId) {
    const pending = getPendingTransfers();
    const transfer = pending.find(p => p.id == transferId);
    
    if (!transfer) return;

    // Devri tamamla
    const appointments = getAppointments();
    const appointment = appointments.find(a => a.id === transfer.appointmentId);
    
    if (appointment) {
        appointment.status = 'booked';
        appointment.bookedBy = transfer.newOwner;
        appointment.bookedPhone = transfer.newOwnerPhone;
        appointment.bookedAt = new Date().toISOString();
        saveAppointments(appointments);
    }

    // Kredi işlemlerini yap
    let users = getUsers();
    const newOwner = users.find(u => u.name === transfer.newOwner);
    const originalOwner = users.find(u => u.name === transfer.originalOwner);

    if (newOwner) {
        newOwner.credit -= transfer.transferPrice;
    }
    if (originalOwner) {
        originalOwner.credit += transfer.originalPrice;
    }
    saveUsers(users);

    // Devri onaylandı olarak işaretle
    transfer.status = 'approved';
    savePendingTransfers(pending);

    renderPendingTransfers();
    renderCalendar();
    alert('✓ Devir onaylandı!');
}

function rejectTransfer(transferId) {
    const pending = getPendingTransfers();
    const transfer = pending.find(p => p.id == transferId);
    
    if (!transfer) return;

    transfer.status = 'rejected';
    savePendingTransfers(pending);

    renderPendingTransfers();
    alert('✗ Devir reddedildi!');
}

function cancelAppointmentAdmin(appointmentId) {
    if (confirm('Bu randevuyu iptal etmek istediğinize emin misiniz?')) {
        const appointments = getAppointments();
        const appointment = appointments.find(a => a.id === appointmentId);
        
        if (appointment && appointment.bookedBy) {
            // Müşteriye krediyi geri ver
            let users = getUsers();
            const customer = users.find(u => u.name === appointment.bookedBy);
            if (customer) {
                customer.credit += appointment.price;
                saveUsers(users);
            }

            // Randevuyu müsait yap
            appointment.status = 'available';
            appointment.bookedBy = null;
            appointment.bookedPhone = null;
            appointment.bookedAt = null;
            saveAppointments(appointments);

            renderCalendar();
            alert('✓ Randevu iptal edildi!');
        }
    }
}

// BAŞLATMA
document.addEventListener('DOMContentLoaded', function() {
    loadData();
});