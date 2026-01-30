const JavaScript = () => {
  return (
    <div className="container">
      <h1>JavaScript</h1>
      <div className="big-card">
        <div className="card">
          <img
            src="https://www.freepnglogos.com/uploads/javascript-png/png-javascript-badge-picture-8.png"
            alt="JavaScript"
          />
        </div>
        <div className="text">
          <p>
            <b>JavaScript</b> (JS) – vebning asosiy texnologiyalaridan biri
            bo'lib, veb-sahifalarga interfaollik va dinamik funksiyalarni
            qo'shish uchun xizmat qiladigan dasturlash tilidir.
          </p>
          <h2>JS haqida Asosiy tushunchalar</h2>
          <ul>
            <li>
              <strong>Yaratilishi:</strong> 1995-yilda Brendan Eich tomonidan
              Netscape uchun ishlab chiqilgan.
            </li>
            <li>
              <strong>ECMAScript:</strong> JavaScript-ning rasmiy standarti
              hisoblanadi (masalan, ES6+). Har yili yangi versiyalari chiqadi.
            </li>
            <li>
              <strong>Interpretatsiya: </strong>JS kodi brauzer tomonidan
              qator-baqator o'qiladi va bajariladi (zamonaviy brauzerlar tezlik
              uchun JIT - Just-In-Time kompilatsiyasidan foydalanadi).
            </li>
            <li>
              <strong>Dinamik tiplash:</strong> O'zgaruvchilarning turi
              (masalan, raqam yoki matn) dastur bajarilish vaqtida aniqlanadi.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default JavaScript;
