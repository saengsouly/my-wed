// File: src/components/CustomerConvenience.jsx

import React from 'react';
import './CustomerConvenience.css'; // ເຮົາຈະສ້າງໄຟລ໌ CSS ນີ້ຕໍ່ไป

const servicesData = [
  {
    icon: '✈️',
    title: 'ບໍລິການຮັບ-ສົ່ງສະໜາມບິນ',
    description: 'ພວກເຮົາບໍລິການລົດຮັບ-ສົ່ງສ່ວນຕົວທີ່ສະດວກສະບາຍ ຈາກສະໜາມບິນສູ່ທີ່ພັກຂອງທ່ານຢ່າງປອດໄພ.'
  },
  {
    icon: '🗺️',
    title: 'ໃຫ້ຄຳປຶກສາ ແລະ ວາງແຜນທົວ',
    description: 'ທີມງານຜູ້ຊ່ຽວຊານຂອງພວກເຮົາພ້ອມຊ່ວຍວາງແຜນການເດີນທາງໃຫ້ເໝາະສົມກັບຄວາມຕ້ອງການ ແລະ ງົບປະມານຂອງທ່ານ.'
  },
  {
    icon: '📱',
    title: 'ຊິມກາດ ແລະ ອິນເຕີເນັດ',
    description: 'ອຳນວຍຄວາມສະດວກໃນການຈັດຫາຊິມກາດທ້ອງຖິ່ນ ເພື່ອໃຫ້ທ່ານເຊື່ອມຕໍ່ອອນລາຍໄດ້ຕະຫຼອດການເດີນທາງ.'
  },
  {
    icon: '⛑️',
    title: 'ສາຍດ່ວນຊ່ວຍເຫຼືອ 24/7',
    description: 'ເກີດເຫດສຸກເສີນ ຫຼື ມີບັນຫາ? ທ່ານສາມາດຕິດຕໍ່ສາຍດ່ວນຂອງພວກເຮົາໄດ້ຕະຫຼອດ 24 ຊົ່ວໂມງ.'
  },
  {
    icon: '🏨',
    title: 'ຊ່ວຍເຫຼືອການຈອງທີ່ພັກ',
    description: 'ແນະນຳ ແລະ ຊ່ວຍປະສານງານຈອງໂຮງແຮມ, ຣີສອດ, ຫຼື ເຮືອນພັກທີ່ໄດ້ມາດຕະຖານໃນລາຄາທີ່ດີທີ່ສຸດ.'
  },
  {
    icon: '🍽️',
    title: 'ແນະນຳຮ້ານອາຫານ ແລະ ຈອງໂຕະ',
    description: 'ພວກເຮົາສາມາດແນະນຳຮ້ານອາຫານທ້ອງຖິ່ນທີ່ດີທີ່ສຸດ ແລະ ຊ່ວຍຈອງໂຕະອາຫານຄ່ຳສຸດພິເສດໃຫ້ທ່ານ.'
  },
  {
    icon: '🧳',
    title: 'ບໍລິການຮັບຝາກກະເປົາ',
    description: 'ຕ້ອງການເດີນທາງຕົວເບົາກ່ອນເຊັກອິນ ຫຼື ຫຼັງເຊັກເອົ້າ? ພວກເຮົາມີບໍລິການຮັບຝາກກະເປົາທີ່ປອດໄພ.'
  },
  {
    icon: '📸',
    title: 'ບໍລິການຖ່າຍຮູບ',
    description: 'ຕ້ອງການບັນທຶກຄວາມຊົງຈຳທີ່ສວຍງາມ? ເຮົາມີບໍລິການຈັດຫາຊ່າງຖ່າຍຮູບມືອາຊີບໃຫ້ທ່ານ.'
  }
];

function CustomerConvenience() {
  return (
    <div className="convenience-container">
      <h1>ການບໍລິການ ແລະ ສິ່ງອຳນວຍຄວາມສະດວກ</h1>
      <p className="intro-text">
        ເພາະວ່າຄວາມສະດວກສະບາຍ ແລະ ຄວາມປອດໄພຂອງທ່ານຄືສິ່ງສຳຄັນທີ່ສຸດ, ພວກເຮົາຈຶ່ງມີບໍລິການເສີມຕ່າງໆ ເພື່ອເຮັດໃຫ້ການທ່ອງທ່ຽວຫຼວງພະບາງຂອງທ່ານເປັນປະສົບການທີ່ໜ້າປະທັບໃຈ.
      </p>
      <div className="services-grid">
        {servicesData.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CustomerConvenience;