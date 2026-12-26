import React from "react";
import ReactDOM from "react-dom";
import Heading from "./components/Heading";
import List from "./components/List";
import App from "./components/App";
import pi, { doublePi, triplePi } from "./math.js";
import Greeting from "./components/Greeting";
import Contact from "./components/Contact";
import Counter from "./components/Counter";
import Clock from "./components/Clock";
import NameForm from "./components/NameForm";

const firstName = "Илья";
const lastName = "Бахтин";
const luckyNumber = 10;

ReactDOM.render(
  <>
    <h1>Лабораторная №11. ES6 и React.js</h1>
    <div className="tasks">
      <section>
        <h3 className="task">1. React и JSX</h3>
        <Heading />
        <List />
      </section>

      <section>
        <h3 className="task">2. Переменные в JSX</h3>
        <h2>Привет {firstName} {lastName}!</h2>
        <p>Твоё счастливое число — {luckyNumber}</p>
      </section>

      <section>
        <h3 className="task">3. Стили</h3>
        <h2 style={{ color: "teal", fontStyle: "italic" }}>Моя любимая еда</h2>
      </section>

      <section>
        <h3 className="task">4. Компоненты</h3>
        <App />
      </section>

      <section>
        <h3 className="task">5. Модули</h3>
        <ul>
          <li>{pi}</li>
          <li>{doublePi()}</li>
          <li>{triplePi()}</li>
        </ul>
      </section>

      <section>
        <h3 className="task">6. Динамическое приветствие</h3>
        <Greeting />
      </section>

      <section>
        <h3 className="task">7. Пропсы</h3>
        <Contact name="Анна Иванова" photo="images/anna.jpg"
          phone="+7 (000) 123-45-67" email="anna@example.com" />
        <Contact name="Иван Петров" photo="images/ivan.jpg"
          phone="+7 (000) 765-43-21" email="ivan@example.com" />
      </section>

      <section>
        <h3 className="task">8. Счётчик</h3>
        <Counter />
      </section>

      <section>
        <h3 className="task">9. Время в Кемерове</h3>
        <Clock />
      </section>

      <section>
        <h3 className="task">10. Форма</h3>
        <NameForm />
      </section>
    </div>
  </>,
  document.getElementById("root")
);
