import axios from "axios";

export const fetchPosts =  async() => {
    const response = await axios.get("https://6891f43f447ff4f11fbe7eb9.mockapi.io/user");
    return response.data; //retorna os dados da requisição
}