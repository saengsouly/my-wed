// File: src/components/ContactPage.jsx (ສະບັບສົມບູນ)

import React, { useState } from 'react';
import './ContactPage.css';

function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('ຂໍມູນທີ່ສົ່ງ:', formData);
    alert('ຂອບໃຈສຳລັບການຕິດຕໍ່! ພວກເຮົາຈະຕອບກັບທ່ານໂດຍໄວທີ່ສຸດ');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };

  return (
    <div className="contact-container">
      <h1>ຕິດຕໍ່ພວກເຮົາ ແລະ ບໍລິການລູກຄ້າ</h1>
      <p className="contact-intro">
        ທີມງານຂອງພວກເຮົາຍິນດີໃຫ້ຄວາມຊ່ວຍເຫຼືອ. ຫາກທ່ານມີຄຳຖາມ, ຂໍ້ສົງໄສ ຫຼື ຕ້ອງການຂໍ້ມູນເພີ່ມເຕີມກ່ຽວກັບການທ່ອງທ່ຽວໃນຫຼວງພະບາງ, ກະລຸນາຕິດຕໍ່ພວກເຮົາຜ່ານຊ່ອງທາງລຸ່ມນີ້.
      </p>

      <div className="contact-content-wrapper">
        {/* ----- ສ່ວນຂອງແບບຟອມ ----- */}
        <div className="contact-form-section">
          <h2>ສົ່ງຂໍ້ຄວາມຫາພວກເຮົາ</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">ຊື່ຂອງທ່ານ:</label>
              <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="email">ອີເມວ:</label>
              <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">ຫົວຂໍ້:</label>
              <input type="text" id="subject" name="subject" value={formData.subject} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label htmlFor="message">ຂໍ້ຄວາມ:</label>
              <textarea id="message" name="message" rows="6" value={formData.message} onChange={handleChange} required></textarea>
            </div>
            <button type="submit" className="submit-btn">ສົ່ງຂໍ້ຄວາມ</button>
          </form>
        </div>

        {/* ----- ສ່ວນຂອງຂໍ້ມູນການຕິດຕໍ່ ແລະ FAQ (ສ່ວນທີ່ຂາດໄປ) ----- */}
        <div className="contact-info-section">
          <h2>ຂໍ້ມູນການຕິດຕໍ່</h2>
          <ul className="info-list">
            <li><strong>📞 ເບີໂທ:</strong> +856 20 527527954</li>
            <li><strong>✉️ ອີເມວ:</strong> info@luangprabang-tours.com</li>
            <li><strong>📍 ທີ່ຢູ່:</strong> ຖະໜົນ ສັກກະລິນ, ບ້ານວັດເສັ້ນ, ເມືອງຫຼວງພະບາງ, ສປປ. ລາວ</li>
          </ul>

          <div className="faq-section">
            <h2>ຄຳຖາມທີ່ພົບເລື້ອຍ (FAQ)</h2>
            <div className="faq-item">
              <h3>Q: ເວລາທີ່ເໝາະສົມທີ່ສຸດໃນການທ່ຽວຫຼວງພະບາງແມ່ນຊ່ວງໃດ?</h3>
              <p>A: ຊ່ວງທີ່ອາກາດດີທີ່ສຸດແມ່ນລະຫວ່າງເດືອນຕຸລາ ຫາ ເດືອນເມສາ ເຊິ່ງອາກາດຈະເຢັນສະບາຍ.</p>
            </div>
            <div className="faq-item">
              <h3>Q: ຂ້ອຍສາມາດຍົກເລີກການຈອງໄດ້ບໍ່?</h3>
              <p>A: ໄດ້, ກະລຸນາອ່ານນະໂຍບາຍການຍົກເລີກຂອງພວກເຮົາໃນໜ້າ "ເງື່ອນໄຂ ແລະ ຂໍ້ກຳນົດ" ຫຼື ຕິດຕໍ່ພວກເຮົາໂດຍກົງກ່ອນ 48 ຊົ່ວໂມງ.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactPage;