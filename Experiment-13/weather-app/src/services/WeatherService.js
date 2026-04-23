import axios from "axios";
const API_KEY = "f10ec24135270dbf227423c545cdd023";
export const getWeather = async (city) => {
  const res = await axios.get(
    `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
  );
  return res.data;
};