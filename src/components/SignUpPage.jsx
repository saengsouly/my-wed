

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SignUpPage.css';

function SignUpPage() {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('ລະຫັດຜ່ານ ແລະ ການຢືນຢັນລະຫັດຜ່ານບໍ່ກົງກັນ!');
      return;
    }
    if (!formData.role) {
      setError('ກະລຸນາເລືອກບົດບາດຂອງທ່ານ');
      return;
    }

    console.log('ຂໍ້ມູນການລົງທະບຽນ:', formData);
    alert(`ຍິນດີຕ້ອນຮັບ, ${formData.name}! ການລົງທະບຽນສຳເລັດ.`);
    
    // ----- ຈຸດທີ່ແກ້ໄຂເພື່ອສົ່ງຂໍ້ມູນໄປໜ້າ Hero -----
    navigate('/Hero', { state: { user: { name: formData.name, email: formData.email, role: formData.role } } }); 
  };

  return (
    <div className="signup-page-container">
      <div className="signup-form-wrapper">
        <h1 className="brand-title">Luang Prabang Tours</h1>
        <h2>ລົງທະບຽນ</h2>
        <p className="signin-link">
          ຫຼື <a href="/login">ເຂົ້າສູ່ລະບົບ</a>
        </p>

        <form onSubmit={handleSubmit}>
          {/* ... ສ່ວນທີ່ເຫຼືອຂອງ form ຂອງທ່ານແມ່ນຖືກຕ້ອງສົມບູນແລ້ວ ... */}
          <div className="form-group">
            <label htmlFor="name">ຊື່ <span className="required">*</span></label>
            <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="email">ອີເມວ <span className="required">*</span></label>
            <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="password">ລະຫັດຜ່ານ <span className="required">*</span></label>
            <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="confirmPassword">ຢືນຢັນລະຫັດຜ່ານ <span className="required">*</span></label>
            <input type="password" id="confirmPassword" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="role">ບົດບາດ <span className="required">*</span></label>
            <select id="role" name="role" value={formData.role} onChange={handleChange} required>
              <option value="" disabled>-- ກະລຸນາເລືອກ --</option>
              <option value="customer">ລູກຄ້າ (ຜູ້ທ່ອງທ່ຽວ)</option>
              <option value="partner">ຜູ້ໃຫ້ບໍລິການ (ຄູ່ຄ້າ)</option>
            </select>
          </div>
          {error && <p className="error-message">{error}</p>}
          <button type="submit" className="signup-btn">ລົງທະບຽນ</button>
        </form>
      </div>
    </div>
  );
}

export default SignUpPage;