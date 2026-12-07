import axios from "axios"
const URL = import.meta.env.VITE_AUTH_API_URL;
if (!URL) throw new Error('VITE_AUTH_API_URL must be set.');
class AuthService {
  
  signup(path, data){
    return axios.post(URL + path, data, {
      headers: {
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(result => {
      return result
    }).catch(err => {
      return err.response.data;
    });
  };


  async login(path, data){
    const loggedIn = true;
    await axios.post(URL + path, data, {
      headers: {
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(user => {
      if(user){
        localStorage.setItem('user', JSON.stringify(user.data));
        localStorage.setItem('loggedIn', loggedIn);
      }
      return console.log(user)

    }).catch(err => {
      console.log('inside cache login ')
      err.response;
    })
  };


  logout(){
    localStorage.removeItem('user');
  }
}

export default new AuthService();