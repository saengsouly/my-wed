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

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    let newErrors = {};

    if (!formData.name) {
      newErrors.name = 'ກະລຸນາໃສ່ຊື່.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = 'ກະລຸນາໃສ່ອີເມວ.';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'ອີເມວບໍ່ຖືກຕ້ອງ.';
    }
    if (!formData.password) {
      newErrors.password = 'ກະລຸນາໃສ່ລະຫັດຜ່ານ.';
    } else if (formData.password.length < 6) {
      newErrors.password = 'ລະຫັດຜ່ານຕ້ອງຢ່າງໜ້ອຍ 6 ຕົວອັກສອນ.';
    }
    if (!formData.confirmPassword) {
        newErrors.confirmPassword = 'ກະລຸນາຢືນຢັນລະຫັດຜ່ານ.';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'ລະຫັດຜ່ານບໍ່ກົງກັນ.';
    }
    if (!formData.role) {
      newErrors.role = 'ກະລຸນາເລືອກບົດບາດ.';
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(); 

    setErrors(validationErrors);

    const isValid = Object.keys(validationErrors).length === 0;

    if (!isValid) {
      return; 
    }

    console.log('ຂໍ້ມູນການລົງທະບຽນ:', formData);
    alert(`ຍິນດີຕ້ອນຮັບ, ${formData.name}! ການລົງທະບຽນສຳເລັດ.`);

    navigate('/Hero', {
      state: {
        user: {
          name: formData.name,
          email: formData.email,
          role: formData.role,
        },
      },
    });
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
          {/* ຊື່ */}
          <div className="form-group">
            <label htmlFor="name">
              ຊື່ <span className="required">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              // ✅ Add error class if there's an error for this field
              className={errors.name ? 'input-error' : ''}
            />
            {/* ✅ Display error message for this specific field */}
            {errors.name && <p className="error-message">{errors.name}</p>}
          </div>

          {/* ອີເມວ */}
          <div className="form-group">
            <label htmlFor="email">
              ອີເມວ <span className="required">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'input-error' : ''}
            />
            {errors.email && <p className="error-message">{errors.email}</p>}
          </div>

          {/* ລະຫັດຜ່ານ */}
          <div className="form-group">
            <label htmlFor="password">
              ລະຫັດຜ່ານ <span className="required">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'input-error' : ''}
            />
            {errors.password && <p className="error-message">{errors.password}</p>}
          </div>

          {/* ຢືນຢັນລະຫັດຜ່ານ */}
          <div className="form-group">
            <label htmlFor="confirmPassword">
              ຢືນຢັນລະຫັດຜ່ານ <span className="required">*</span>
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              className={errors.confirmPassword ? 'input-error' : ''}
            />
            {errors.confirmPassword && <p className="error-message">{errors.confirmPassword}</p>}
          </div>

          {/* ບົດບາດ */}
          <div className="form-group">
            <label htmlFor="role">
              ບົດບາດ <span className="required">*</span>
            </label>
            <select
              id="role"
              name="role"
              value={formData.role}
              onChange={handleChange}
              className={errors.role ? 'input-error' : ''}
            >
              <option value="" disabled>
                -- ກະລຸນາເລືອກ --
              </option>
              <option value="customer">ລູກຄ້າ (ຜູ້ທ່ອງທ່ຽວ)</option>
              <option value="partner">ຜູ້ໃຫ້ບໍລິການ (ຄູ່ຄ້າ)</option>
            </select>
            {errors.role && <p className="error-message">{errors.role}</p>}
          </div>

          <button type="submit" className="signup-btn">
            ລົງທະບຽນ
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignUpPage;