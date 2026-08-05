// src/App.jsx
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EquipmentCatalog from './components/EquipmentCatalog';
import Features from './components/Features';
import HowItWorks from './components/HowItWorks';
import FAQ from './components/FAQ';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import RentalModal from './components/RentalModal';
import RoleSelectionPage from './components/RoleSelectionPage';
import RoleLoginPage from './components/RoleLoginPage';
import FarmerPortal from './components/farmer/FarmerPortal';
import CoopPortal from './components/cooperative/CoopPortal';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing' | 'role-selection' | 'role-login' | 'farmer-portal' | 'coop-portal'
  const [selectedRoleId, setSelectedRoleId] = useState('farmer');
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [isRentalModalOpen, setIsRentalModalOpen] = useState(false);

  const handleOpenRental = (equipmentObj = null) => {
    setSelectedEquipment(equipmentObj);
    setIsRentalModalOpen(true);
  };

  const handleCloseRental = () => {
    setIsRentalModalOpen(false);
    setSelectedEquipment(null);
  };

  const handleRoleCardClick = (roleId) => {
    setSelectedRoleId(roleId);
    if (roleId === 'farmer') {
      setView('farmer-portal');
    } else if (roleId === 'coop-staff') {
      setView('coop-portal');
    } else {
      setView('role-login');
    }
  };

  if (view === 'farmer-portal') {
    return <FarmerPortal onLogout={() => setView('landing')} />;
  }

  if (view === 'coop-portal') {
    return <CoopPortal onLogout={() => setView('landing')} />;
  }

  if (view === 'role-selection') {
    return (
      <RoleSelectionPage
        onSelectRole={handleRoleCardClick}
        onBackToHome={() => setView('landing')}
      />
    );
  }

  if (view === 'role-login') {
    return (
      <RoleLoginPage
        roleId={selectedRoleId}
        onBackToRoles={() => setView('role-selection')}
        onBackToHome={() => setView('landing')}
      />
    );
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-dark)' }}>
      <Header onSelectRole={() => setView('role-selection')} />

      <main style={{ flexGrow: 1 }}>
        <Hero onSelectRole={() => setView('role-selection')} />
        <EquipmentCatalog
          onSelectEquipment={handleOpenRental}
          onOpenFullCatalog={() => handleOpenRental(null)}
        />
        <Features />
        <HowItWorks />
        <FAQ />
        <CtaBanner onSelectRole={() => setView('role-selection')} />
      </main>

      <Footer onOpenContact={() => setView('role-selection')} />

      {/* Rental Booking Modal */}
      <RentalModal
        equipment={selectedEquipment}
        isOpen={isRentalModalOpen}
        onClose={handleCloseRental}
      />
    </div>
  );
}
