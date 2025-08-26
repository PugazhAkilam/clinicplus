import React from 'react';
import { Routes, Route } from 'react-router-dom';


import AuthPage from '../pages/AuthPage';
import AdminLayout from '../pages/LayOut';
import WelcomeDashboard from '../pages/WelcomeDashboard';

import NotFound from '../pages/NotFoundPage';
import Unauthorized from '../pages/UnAuth';

import ProtectedRoute from './protect.routes';
import Appointment from '../components/Appointment';
import NewPatient from '../components/NewPatient';
import RegPatient from '../components/RegPatient';
import Report from '../components/Report';

import VisitHis from '../components/VisitHis';
import LoginPage from '../pages/Login';
import ForgotPassword from '../pages/ForgotPassword';

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<AdminLayout />} />
      <Route path="/login" element={<LoginPage />} />
       <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/401" element={<Unauthorized />} />
  
      {/* Admin Routes */}
      <Route path="/admin" element={<AdminLayout />}>
        {/* <Route element={<ProtectedRoute />}> */}
          <Route index element={<WelcomeDashboard />} />
          <Route path="appointment" element={<Appointment />} />
          <Route path="newpatient" element={<NewPatient />} />
          <Route path="regpatient" element={<RegPatient />} />
          <Route path="visitorhistory" element={<VisitHis />} />
          <Route path="report" element={<Report />} />
        
      
      </Route>

    
      {/* Fallback Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
