
import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import './Hero.css';
import heroImage from '../assets/waterfall.jpg'; 

const Hero = () => {
  const location = useLocation();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    if (location.state && location.state.user) {
      setUserData(location.state.user);
    }
  }, [location.state]);

  return (
    <section
      className="hero-container"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          ດຽວພາໄປຮູ້ຈັກກັບເມື່ອງມໍລະໂດກຂອງປະເທດລາວ ຫຼວງພະບາງ
        </h1>
        <p className="hero-subtitle">
          ຄົ້ນພົບປະສົບການທ່ອງທ່ຽວທີ່ໜ້າຕື່ນຕາຕື່ນໃຈ ແລະ ສ້າງຄວາມຊົງຈຳທີ່ບໍ່ມີວັນລືມ.
        </p>

        {/* ສະແດງຂໍ້ມູນທີ່ຜູ້ໃຊ້ລົງທະບຽນ */}
        {userData && (
          <div className="user-info">
            <h2>ສະບາຍດີ, {userData.name} 👋</h2>
            <p>ອີເມວ: {userData.email}</p>
            <p>ບົດບາດ: {userData.role === "customer" ? "ລູກຄ້າ" : "ຜູ້ໃຫ້ບໍລິການ"}</p>
          </div>
        )}

        {/* ປຸ່ມທົດລອງ */}
        {/* <button className="hero-button">ສຳຫຼວດເລີຍ</button>
        <button className="hero-button">ເຂົ້າໄປຊົມໄດ້ເລີ່ຍ</button> */}
      </div>
    </section>
  );
};

export default Hero;
