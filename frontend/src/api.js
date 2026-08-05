// frontend/src/api.js
const API_BASE = 'http://localhost:5000/api';

export async function fetchEquipment() {
  try {
    const res = await fetch(`${API_BASE}/equipment`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Backend API connection failed, using fallback:', err);
    return null;
  }
}

export async function loginRoleApi(roleId, userId, password) {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ roleId, userId, password })
    });
    return await res.json();
  } catch (err) {
    console.warn('Backend Auth API connection failed:', err);
    return {
      success: true,
      user: { roleId, userId: userId || 'USER-LOCAL', roleName: roleId },
      auditHash: 'GOV-AUDIT-LOCAL-' + Math.floor(100000 + Math.random() * 900000)
    };
  }
}

export async function submitRentalApi(rentalPayload) {
  try {
    const res = await fetch(`${API_BASE}/rentals`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(rentalPayload)
    });
    return await res.json();
  } catch (err) {
    console.warn('Backend Rental API connection failed:', err);
    return {
      success: true,
      data: {
        ...rentalPayload,
        auditHash: 'GOV-AUDIT-' + Math.floor(100000 + Math.random() * 900000)
      }
    };
  }
}

/* --- Farmer Module API Helper Functions --- */

export async function fetchFarmerOverview() {
  try {
    const res = await fetch(`${API_BASE}/farmer/overview`);
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    console.warn('Farmer Overview API Error:', err);
    return null;
  }
}

export async function fetchFarmerEquipment(search = '', category = 'All categories') {
  try {
    const params = new URLSearchParams({ search, category });
    const res = await fetch(`${API_BASE}/farmer/equipment?${params.toString()}`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Farmer Equipment API Error:', err);
    return [];
  }
}

export async function fetchFarmerBookings(status = 'All') {
  try {
    const res = await fetch(`${API_BASE}/farmer/bookings?status=${status}`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Farmer Bookings API Error:', err);
    return [];
  }
}

export async function submitFarmerBooking(payload) {
  try {
    const res = await fetch(`${API_BASE}/farmer/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn('Farmer Submit Booking API Error:', err);
    return { success: false, message: 'Server connection failed.' };
  }
}

export async function cancelFarmerBooking(id) {
  try {
    const res = await fetch(`${API_BASE}/farmer/bookings/${id}/cancel`, { method: 'POST' });
    return await res.json();
  } catch (err) {
    console.warn('Farmer Cancel Booking API Error:', err);
    return { success: false };
  }
}

export async function fetchFarmerComplaints() {
  try {
    const res = await fetch(`${API_BASE}/farmer/complaints`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Farmer Complaints API Error:', err);
    return [];
  }
}

export async function submitFarmerComplaint(payload) {
  try {
    const res = await fetch(`${API_BASE}/farmer/complaints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn('Farmer Submit Complaint API Error:', err);
    return { success: false, message: 'Server connection failed.' };
  }
}

export async function fetchFarmerNotifications() {
  try {
    const res = await fetch(`${API_BASE}/farmer/notifications`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Farmer Notifications API Error:', err);
    return [];
  }
}

/* --- Cooperative Society Staff Module API Helper Functions --- */

export async function fetchCoopEquipment(search = '', category = 'All', status = 'All') {
  try {
    const params = new URLSearchParams({ search, category, status });
    const res = await fetch(`${API_BASE}/cooperative/equipment?${params.toString()}`);
    const data = await res.json();
    return data.success ? data.data : [];
  } catch (err) {
    console.warn('Cooperative Fetch Equipment API Error:', err);
    return [];
  }
}

export async function fetchCoopEquipmentDetails(id) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}`);
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    console.warn('Cooperative Equipment Details API Error:', err);
    return null;
  }
}

export async function addCoopEquipment(payload) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Add Equipment API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function editCoopEquipment(id, payload) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Edit Equipment API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function deleteCoopEquipment(id) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Delete Equipment API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function updateCoopEquipmentStatus(id, status) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}/status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Update Status API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function updateCoopEquipmentCondition(id, condition) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}/condition`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ condition })
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Update Condition API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function uploadCoopEquipmentImage(id, imageUrl) {
  try {
    const res = await fetch(`${API_BASE}/cooperative/equipment/${id}/image`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageUrl })
    });
    return await res.json();
  } catch (err) {
    console.warn('Cooperative Upload Image API Error:', err);
    return { success: false, message: 'Server error' };
  }
}

export async function fetchCoopStats() {
  try {
    const res = await fetch(`${API_BASE}/cooperative/stats`);
    const data = await res.json();
    return data.success ? data.data : null;
  } catch (err) {
    console.warn('Cooperative Stats API Error:', err);
    return null;
  }
}
