import axios from 'axios'

const ApiManager = axios.create({
    baseURL: 'https://reqres.in/api',
    responseType: 'json',
    headers: {
            'x-api-key': 'reqres_cebe386973c6461f9cc4352d5e6a90de'
    }
});

export default ApiManager;