import axios from "axios";

const baseUrl = "http://localhost:3000/api";

async function request(method, url, data) {
  const options = {
    url: `${baseUrl}${url}`,
    method,
    headers: {
      "Content-Type": "application/json",
    },
    data,
  };

  const response = await axios.request(options);
  return response.data;
}

export async function login(usuario, password) {
  return request("POST", "/login", { usuario, password });
}

export async function getPokemons() {
  return request("GET", "/pokemon");
}

export async function createPokemon(data) {
  return request("POST", "/pokemon", data);
}

export async function updatePokemon(id, data) {
  return request("PUT", `/pokemon/${id}`, data);
}

export async function deletePokemon(id) {
  return request("DELETE", `/pokemon/${id}`);
}

export async function getDigimons() {
  return request("GET", "/digimon");
}

export async function createDigimon(data) {
  return request("POST", "/digimon", data);
}

export async function updateDigimon(id, data) {
  return request("PUT", `/digimon/${id}`, data);
}

export async function deleteDigimon(id) {
  return request("DELETE", `/digimon/${id}`);
}