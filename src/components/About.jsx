import React from 'react';
import './About.css'; // ຢ່າລືມສ້າງໄຟລ໌ CSS ນີ້

// ===== ສ່ວນທີ່ແກ້ໄຂ: ເປີດການນຳໃຊ້ຮູບພາບ =====
import heroImage from '../assets/curtuer.jpg';
 import templeImage from '../assets/wat-xiengthong.jpg';
import waterfallImage from '../assets/waterfall.jpg';
 import monksImage from '../assets/alms-giving.jpg';

const About = () => {
  return (
    <div className="about-page">
      {/* ===== 1. ສ່ວນຫົວເລື່ອງ (Hero Section) ===== */}
      <section className="about-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="hero-overlay">
          <h1>ກ່ຽວກັບຫຼວງພະບາງ</h1>
          <p>ເມືອງມໍລະດົກໂລກ, ບ່ອນທີ່ເວລາເດີນຊ້າລົງ</p>
        </div>
      </section>

      {/* ===== 2. ເນື້ອໃນຫຼັກ ===== */}
      <main className="about-content">
        <section className="about-section">
          <h2>ອັນລະມະນີແຫ່ງນໍ້າຂອງ</h2>
          <p>
            ຫຼວງພະບາງ, ອະດີດរាជທານີຂອງອານາຈັກລ້ານຊ້າງ, ຄືເມືອງທີ່ເຕັມໄປດ້ວຍມົນສະເໜ່ອັນງຽບສະຫງົບ, ຕັ້ງຢູ່ຈຸດທີ່ແມ່ນ້ຳຄານໄຫຼມາບັນຈົບກັບແມ່ນ້ຳຂອງ. ເມືອງແຫ່ງນີ້ບໍ່ແມ່ນພຽງຈຸດໝາຍປາຍທາງ, ແຕ່ຄືການເດີນທາງຍ້ອນເວລາກັບໄປສູ່ອະດີດທີ່ງົດງາມ, ບ່ອນທີ່ວັດທະນະທຳອັນຮຸ່ງເຮືອງ ແລະ ທຳມະຊາດອັນບໍລິສຸດໄດ້ຖືກຮັກສາໄວ້ຢ່າງສົມບູນ. ໃນປີ 1995, ອົງການ UNESCO ໄດ້ຈົດທະບຽນໃຫ້ຫຼວງພະບາງເປັນເມືອງມໍລະດົກໂລກ, ເປັນການຢືນຢັນເຖິງຄຸນຄ່າທາງປະຫວັດສາດ ແລະ ສະຖາປັດຕະຍະກຳທີ່ເປັນເອກະລັກ.
          </p>
        </section>

        <hr className="divider" />

        <h2 className="section-title">ສິ່ງທີ່ທ່ານຈະໄດ້ພົບພໍ້ທີ່ຫຼວງພະບາງ</h2>

        {/* --- ຈຸດເດັ່ນທີ 1: ວັດວາອາຮາມ --- */}
        <section className="about-section feature">
          <div className="feature-image">
            { <img src={templeImage} alt="ວັດຊຽງທອງ" /> }
          </div>
          <div className="feature-text">
            <h3>ຈິດວິນຍານແຫ່ງເມືອງພຸດ</h3>
            <p>
              ຫົວໃຈຂອງຫຼວງພະບາງຄືວັດວາອາຮາມເກົ່າແກ່ທີ່ຕັ້ງສະຫງ່າຢູ່ທົ່ວເມືອງ. ຈາກ <strong>ວັດຊຽງທອງ</strong> ທີ່ຖືກຂະໜານນາມວ່າເປັນ "ມະນີແຫ່ງສິລະປະລ້ານຊ້າງ", ໄປຈົນເຖິງການຂຶ້ນໄປຍັງยอด <strong>ພູສີ</strong> ເພື່ອຊົມທິວທັດຂອງເມືອງແບບ 360 ອົງສາໃນຍາມຕາເວັນຕົກດິນ, ແຕ່ລະສະຖານທີ່ລ້ວນແຕ່ເຕັມໄປດ້ວຍເລື່ອງເລົ່າ ແລະ ຄວາມສັກສິດ.
            </p>
          </div>
        </section>

        {/* --- ຈຸດເດັ່ນທີ 2: ທຳມະຊາດ --- */}
        <section className="about-section feature reverse">
          <div className="feature-text">
            <h3>ທຳມະຊາດອັນບໍລິສຸດ</h3>
            <p>
              ນອກເໜືອຈາກຕົວເມືອງ, ທຳມະຊາດທີ່ອ້ອມຮອບກໍມີຄວາມງົດງາມບໍ່ແພ້ກັນ. <strong>ນ້ຳຕົກຕາດກວາງຊີ</strong> ຄືສະຫວັນເທິງດິນ, ບ່ອນທີ່ສາຍນ້ຳສີຄາມໄຫຼລົງມາເປັນຊັ້ນໆ. ນອກຈາກນີ້, ຍັງມີ <strong>ຕາດແສ້</strong> ແລະ <strong>ຖ້ຳຕິ່ງ</strong>, ທີ່ເຕັມໄປດ້ວຍພະພຸດທະຮູບຫຼາຍພັນອົງ.
            </p>
          </div>
          <div className="feature-image">
            {<img src={waterfallImage} alt="ນ້ຳຕົກຕາດກວາງຊີ" /> }
          </div>
        </section>

        {/* --- ຈຸດເດັ່ນທີ 3: ວິຖີຊີວິດ --- */}
        <section className="about-section feature">
          <div className="feature-image">
            {<img src={monksImage} alt="ການໃສ່ບາດເຂົ້າໜຽວ" /> }
          </div>
          <div className="feature-text">
            <h3>ວິຖີຊີວິດທີ່ຍັງຄົງເອກະລັກ</h3>
            <p>
              ໜຶ່ງໃນປະສົບການທີ່ຕ້ອງສຳຜັດຄືການ <strong>ໃສ່ບາດເຂົ້າໜຽວ</strong> ໃນຍາມເຊົ້າ, ເປັນປະເພນີອັນສັກສິດທີ່ສືບທອດກັນມາຫຼາຍຮ້ອຍປີ. ຍ່າງເລາະຊົມ <strong>ຕະຫຼາດເຊົ້າ</strong> ເພື່ອເບິ່ງວິຖີຊີວິດຂອງຊາວບ້ານ ແລະ ລິ້ມລອງອາຫານພື້ນເມືອງ, ຫຼື ເລືອກຊື້ຂອງທີ່ລະນຶກຈາກ <strong>ຕະຫຼາດກາງຄືນ</strong>.
            </p>
          </div>
        </section>

        <section className="about-section closing-remarks">
          <h2>ມາສຳຜັດຫຼວງພະບາງດ້ວຍຕົວທ່ານເອງ</h2>
          <p>
            ຫຼວງພະບາງບໍ່ແມ່ນພຽງເມືອງທ່ອງທ່ຽວ, ແຕ່ຄືປະສົບການທີ່ຈະເຮັດໃຫ້ທ່ານປະທັບໃຈບໍ່ມີວັນລືມ. ພວກເຮົາເຊື່ອວ່າການເດີນທາງຄືການສ້າງຄວາມຊົງຈຳ, ແລະ ທີ່ນີ້... ຄືບ່ອນທີ່ຄວາມຊົງຈຳອັນລ້ຳຄ່າຂອງທ່ານຈະເລີ່ມຕົ້ນ.
          </p>
        </section>
      </main>
    </div>
  );
};

export default About;