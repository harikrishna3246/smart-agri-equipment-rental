// src/components/cooperative/CoopPortal.jsx
import React, { useState, useEffect } from 'react';
import CoopStaffLayout from './CoopStaffLayout';
import CoopEquipmentView from './CoopEquipmentView';
import AddEquipmentModal from './AddEquipmentModal';
import EditEquipmentModal from './EditEquipmentModal';
import EquipmentDetailsModal from './EquipmentDetailsModal';
import UploadImageModal from './UploadImageModal';
import { 
  fetchCoopEquipment, 
  fetchCoopStats, 
  addCoopEquipment, 
  editCoopEquipment, 
  deleteCoopEquipment, 
  updateCoopEquipmentStatus, 
  updateCoopEquipmentCondition, 
  uploadCoopEquipmentImage 
} from '../../api';

export default function CoopPortal({ onLogout }) {
  const [activeTab, setActiveTab] = useState('inventory');
  const [equipmentList, setEquipmentList] = useState([]);
  const [stats, setStats] = useState(null);

  // Modals
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [detailsItem, setDetailsItem] = useState(null);
  const [uploadItem, setUploadItem] = useState(null);

  useEffect(() => {
    loadCoopData();
  }, []);

  const loadCoopData = async () => {
    const list = await fetchCoopEquipment();
    setEquipmentList(list || []);

    const st = await fetchCoopStats();
    if (st) setStats(st);
  };

  // Add Equipment Handler
  const handleAddEquipment = async (payload) => {
    await addCoopEquipment(payload);
    loadCoopData();
  };

  // Edit Equipment Handler
  const handleSaveEdit = async (id, payload) => {
    await editCoopEquipment(id, payload);
    loadCoopData();
  };

  // Delete Equipment Handler
  const handleDeleteEquipment = async (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name} from Hub Inventory?`)) {
      await deleteCoopEquipment(id);
      loadCoopData();
    }
  };

  // Status Change Handler (Available / Under Maintenance)
  const handleUpdateStatus = async (id, status) => {
    await updateCoopEquipmentStatus(id, status);
    loadCoopData();
  };

  // Condition Change Handler
  const handleUpdateCondition = async (id, condition) => {
    await updateCoopEquipmentCondition(id, condition);
    loadCoopData();
  };

  // Upload Image Handler
  const handleUploadImage = async (id, imageUrl) => {
    await uploadCoopEquipmentImage(id, imageUrl);
    loadCoopData();
  };

  return (
    <CoopStaffLayout
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      onLogout={onLogout}
      onOpenAddModal={() => setIsAddOpen(true)}
    >
      {activeTab === 'inventory' && (
        <CoopEquipmentView
          equipmentList={equipmentList}
          stats={stats}
          onOpenAddModal={() => setIsAddOpen(true)}
          onViewDetails={(item) => setDetailsItem(item)}
          onEditEquipment={(item) => setEditingItem(item)}
          onDeleteEquipment={handleDeleteEquipment}
          onUploadImage={(item) => setUploadItem(item)}
          onUpdateStatus={handleUpdateStatus}
          onUpdateCondition={handleUpdateCondition}
        />
      )}

      {activeTab === 'requests' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', color: '#94a3b8' }}>
          <span className="section-tag">COOPERATIVE DISPATCH</span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Farmer Rental Applications
          </h1>
          <div style={{ backgroundColor: '#131d35', padding: '4rem 2rem', borderRadius: '20px', textAlign: 'center' }}>
            All farmer rental applications for Ludhiana Hub #1 are up to date.
          </div>
        </div>
      )}

      {activeTab === 'maintenance' && (
        <div style={{ maxWidth: '1200px', margin: '0 auto', color: '#94a3b8' }}>
          <span className="section-tag">TECHNICAL SERVICE</span>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, color: '#ffffff', marginBottom: '1rem' }}>
            Equipment Maintenance Ledger
          </h1>
          <div style={{ backgroundColor: '#131d35', padding: '4rem 2rem', borderRadius: '20px', textAlign: 'center' }}>
            Hub machinery health passport records synced with State Maintenance Engineers.
          </div>
        </div>
      )}

      {/* Add Equipment Modal */}
      <AddEquipmentModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onAddEquipment={handleAddEquipment}
      />

      {/* Edit Equipment Modal */}
      <EditEquipmentModal
        equipment={editingItem}
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        onSaveEdit={handleSaveEdit}
      />

      {/* Equipment Details Modal */}
      <EquipmentDetailsModal
        equipment={detailsItem}
        isOpen={!!detailsItem}
        onClose={() => setDetailsItem(null)}
      />

      {/* Upload Image Modal */}
      <UploadImageModal
        equipment={uploadItem}
        isOpen={!!uploadItem}
        onClose={() => setUploadItem(null)}
        onUploadImage={handleUploadImage}
      />
    </CoopStaffLayout>
  );
}
