import axios from "axios";

const api = axios.create({
    baseURL: 'https://v6.exchangerate-api.com/v6/e114a5647583c4e9a1b61bd0'
});

export const currencyConverter = async(fromCurrency:string, toCurrency:string, amount:number) => {
    const res = await api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
    return res.data.conversion_result;
}