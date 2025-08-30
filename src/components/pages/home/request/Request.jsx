import React, { useState } from "react";
import "./Request.scss";
import requestImg from "../../../../assets/images/request.png";
import { useDispatch } from "react-redux";
import axios from "axios";

const my_id = `-1002593380664`;
const token = `7576405776:AAEnKIxpS1hUvidTt5YpO0g3sT0VJJN9NFk`;
const api = `https://api.telegram.org/bot${token}/sendMessage`;

const Request = () => {
  const [modal, setModal] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [massage, setMassage] = useState("");
  const dispatch = useDispatch();

  const sendTelegramMessage = () => {
    if (name.trim().length < 3) {
      alert("Имя должно содержать минимум 3 символа");
      return;
    }
    if (!phone || !massage) {
      alert("Заполните все поля");
      return;
    }
    const text = `<b>Новая заявка:</b>\nИмя: ${name}\nТелефон: ${phone}\nСообщение: ${massage}`;
    axios
      .post(api, {
        chat_id: my_id,
        text,
        parse_mode: "HTML",
      })
      .catch((err) => {
        alert("Ошибка: " + err.message);
      });
    alert("Заявка отправлена!");
    setName("");
    setPhone("");
    setMassage("");
    setModal(false);
  };

  return (
    <>
      <div
        id="request"
        style={{ background: `url(${requestImg}) no-repeat center/cover` }}
      >
        <div className="container">
          <div className="request">
            <h1>Хотите сдать дом?</h1>
            <p>Оставьте заявку и мы свяжемся с вами</p>
            <button onClick={() => setModal(true)}>Оставить заявку</button>
          </div>
        </div>
      </div>

      {modal && (
        <div className="modal">
          <input
            type="text"
            placeholder="Имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="tel"
            placeholder="Телефон"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
          <textarea
            placeholder="Сообщение"
            value={massage}
            onChange={(e) => setMassage(e.target.value)}
          />
          <button onClick={sendTelegramMessage}>Отправить</button>
          <button onClick={() => setModal(false)}>Закрыть</button>
        </div>
      )}
    </>
  );
};

export default Request;
