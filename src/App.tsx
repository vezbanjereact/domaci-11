import "./App.css";
import { useEffect, useReducer, useState } from "react";
import { initialState, userReducer } from "./Reducers/User";

interface CurrencyValues {
  USD: number;
  EUR: number;
  GBP: number;
  RUB: number;
}

function App() {
  const [userState, dispatch] = useReducer(userReducer, initialState);

  const currencyValues: CurrencyValues = {
    USD: import.meta.env.VITE_CURRENCY_USD,
    EUR: import.meta.env.VITE_CURRENCY_EUR,
    GBP: import.meta.env.VITE_CURRENCY_GBP,
    RUB: import.meta.env.VITE_CURRENCY_RUB,
  };

  const [amount, setAmount] = useState<number>(
    import.meta.env.VITE_CURRENCY_USD,
  );
  const [currency, setCurrency] = useState<string>("USD");
  const [result, setResult] = useState<number>(1);

  const handleChangeInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    setAmount(Number(event.target.value));
  };

  const handleChangeInputUsername = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch({
      type: "SET_USERNAME",
      payload: { username: event.target.value },
    });
  };
  const handleChangeInputMoney = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    dispatch({
      type: "SET_MONEY",
      payload: { money: parseInt(event.target.value) },
    });
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCurrency(e.target.value);
  };

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    switch (currency) {
      case "USD":
        setResult(amount / import.meta.env.VITE_CURRENCY_USD);
        break;
      case "EUR":
        setResult(amount / import.meta.env.VITE_CURRENCY_EUR);
        break;
      case "GBP":
        setResult(amount / import.meta.env.VITE_CURRENCY_GBP);
        break;
      case "RUB":
        setResult(amount / import.meta.env.VITE_CURRENCY_RUB);
        break;

      default:
        break;
    }
  };

  const saveUser = () => {
    if (
      userState.username === null ||
      userState.username.trim() === "" ||
      userState.money === null ||
      isNaN(userState.money)
    ) {
      return;
    }

    dispatch({ type: "SET_USER_CREATED", payload: { isUserCreated: true } });
    localStorage.setItem("isUserCreated", "true");
  };

  useEffect(() => {
    dispatch({
      type: "SET_USER_CREATED",
      payload: {
        isUserCreated:
          localStorage.getItem("isUserCreated") === "true" ? true : false,
      },
    });
  }, []);

  return (
    <>
      <title>Domaci-11</title>
      {!userState.isUserCreated && (
        <form className="flex flex-col gap-3 justify-center items-center m-10">
          <h1 className="text-2xl font-bold">Create your user:</h1>
          <input
            type="text"
            className="border-2 rounded-md"
            onChange={handleChangeInputUsername}
          />

          <input
            type="text"
            className="border-2 rounded-md"
            onChange={handleChangeInputMoney}
          />
          <button
            type="button"
            onClick={saveUser}
            className="border-2 bg-blue-600 text-white rounded-md px-4 py-2"
          >
            Kreiraj korisnika
          </button>
        </form>
      )}

      <form
        className="flex flex-col gap-3 justify-center items-center h-75"
        onSubmit={handleSubmit}
      >
        <label htmlFor="iznos">Iznos u dinarima: </label>
        <input
          id="iznos"
          type="text"
          className="border-2 rounded-md"
          onChange={handleChangeInput}
        />

        <select onChange={handleSelectChange}>
          {currencyValues &&
            Object.keys(currencyValues).map((currency, index) => {
              return (
                <option key={index} value={currency}>
                  {currency}
                </option>
              );
            })}
        </select>
        <button
          type="submit"
          className="border-2 bg-blue-600 text-white rounded-md px-4 py-2"
        >
          Calculate
        </button>
        <p className="font-bold text-2xl">Result: {result}</p>
      </form>
    </>
  );
}

export default App;
