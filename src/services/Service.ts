import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:4000'
})


export const buscar = async (url: string, setDados: Function) => {
    console.log("CHAMANDO API:", url);
    const resposta = await api.get(url)
    console.log("RESPOSTA API:", resposta.data);
    setDados(resposta.data)
}

export const criar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.post(url, dados)
    setDados(resposta.data)
}

export const atualizar = async (url: string, dados: Object, setDados: Function) => {
    const resposta = await api.put(url, dados)
    setDados(resposta.data)
}

export const deletar = async (url: string) => {
    await api.delete(url)
}