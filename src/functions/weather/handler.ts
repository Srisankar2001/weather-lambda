import axios from "axios";
import { failResponse, successResponse } from "@libs/api-gateway";

const weather = async (event) => {
  const city: string = event.queryStringParameters.city;
  if (!city) {
    return failResponse({
      message: "City Not Passed in Query",
    });
  }
  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=581b8ad4622f7a27ca9698affe34d9b8&units=metric`
    );
    return successResponse({
      message: response.data,
    });
  } catch (error) {
    return failResponse({
      message: `${city} - City Not Found`,
    });
  }
};

export const main = weather;
