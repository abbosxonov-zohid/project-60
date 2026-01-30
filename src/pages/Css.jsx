const Css = () => {
  return (
    <div className="container">
      <h1>CSS</h1>
      <div className="big-card">
        <div className="card">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968242.png"
            alt="Css"
          />
        </div>
        <div className="text">
          <p>
            <b>CSS</b> (Cascading Style Sheets) — bu veb-hujjatlarning (HTML
            yoki XML) tashqi koʻrinishi va uslubini belgilash uchun
            ishlatiladigan til. Agar HTML veb-saytning "suyagi" (tuzilishi)
            boʻlsa, CSS uning "kiyimi" (dizayni) hisoblanadi.
          </p>
          <h2>Asosiy xususiyatlari:</h2>
          <ul>
            <li>
              <strong> Vazifasi:</strong> Ranglar, shriftlar, elementlarning
              joylashuvi (layout), animatsiyalar va turli qurilmalar (mobil,
              planshet, monitor) uchun moslashuvchan (responsive) dizayn
              yaratishni boshqaradi.
            </li>
            <li>
              <strong>Kaskadlanish (Cascading):</strong> Bu nom bir xil
              elementga bir nechta qoida qoʻllanganda, ularning ustuvorlik
              tartibi (brauzer standarti, tashqi fayl yoki inline uslub)
              boʻyicha tanlanishini anglatadi.
            </li>
            <li>
              <strong>Sintaksis:</strong> Har bir CSS qoidasi selektor (target
              element) va deklaratsiya blokidan (jingalak qavslar ichidagi
              xususiyatlar) iborat.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Css;
