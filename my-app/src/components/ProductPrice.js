import { useEffect, useState } from "react";

function ProductPrice() {
  const [exchangeRate, setExchangeRate] = useState(null);

  useEffect(() => {
    const fetchExchangeRate = async () => {
      try {
        const response = await fetch(
          "https://api.nbp.pl/api/exchangerates/rates/a/usd/?format=json"
        );

        const data = await response.json();
        const rate = data.rates[0].mid;

        setExchangeRate(rate);
      } catch (error) {
        console.error("Błąd podczas pobierania kursu:", error);
      }
    };

    fetchExchangeRate();
  }, []);

  return (
    <div>
      <h1>
        {exchangeRate
          ? `Aktualny kurs USD: ${exchangeRate} PLN`
          : "Ładowanie kursu..."}
      </h1>
    </div>
  );
}

export default ProductPrice;
