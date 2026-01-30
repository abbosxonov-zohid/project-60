const Html = () => {
  return (
    <div className="container">
      <h1>HTML</h1>
      <div className="big-card">
        <div className="card">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/HTML5_logo_and_wordmark.svg/500px-HTML5_logo_and_wordmark.svg.png"
            alt="Html"
          />
        </div>
        <div className="text">
          <p>
            <b>HTML</b> (HyperText Markup Language) – bu veb-sahifalar tarkibi
            va strukturasini yaratish uchun ishlatiladigan standart belgilash
            tili. U dasturlash tili emas, balki brauzerga matn, rasm va
            havolalarni qanday ko'rsatishni o'rgatuvchi ko'rsatmalar
            to'plamidir.
          </p>
          <h2>HTML haqida asosiy ma'lumotlar:</h2>
          <ul>
            <li>
              <strong>Struktura</strong> HTML hujjatning "suyagi" hisoblanadi.
              Vizual ko'rinish uchun CSS, interaktivlik uchun esa JavaScript
              bilan birga ishlatiladi.
            </li>
            <li>
              <strong>Elementlar va Teglar:</strong> HTML elementlari ochiluvchi
              (p) va yopiluvchi (p) teglardan iborat bo'lib, ular orasida
              kontent joylashadi.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Html;
