import axios from "axios"
import isLoggedIn from "./isLoggedIn";

const URL = import.meta.env.VITE_RESOURCES_API_URL;
if (!URL) throw new Error('VITE_RESOURCES_API_URL must be set.');
const user = localStorage.getItem('user');
const token = JSON.parse(user);
class ErrandService {


  createRecord(path, data) {
    return axios.post(URL + path, data, {
      headers: {
        'Authorization': 'Bearer '+token.data.token,
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(result => {
      return result;
    }).catch(err => {

      if(err.response && err.response.data.message == 'Sorry, you must provide a valid token.'){
        localStorage.removeItem('user');
        isLoggedIn.isLoggedIn();
      }
      return err;
    })
  };



  contactMe(path, data) {
    return axios.post(URL + path, data, {
      headers: {
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(result => {
      return result;
    }).catch(err => {

      if(err.response && err.response.data.message == 'Sorry, you must provide a valid token.'){
        localStorage.removeItem('user');
        isLoggedIn.isLoggedIn();
      }

      console.log('internal catched error')
      return err;
    })
  };

  updateRecord(path, data) {
    return axios.patch(URL + path, data, {
      headers: {
        'Authorization': 'Bearer '+token.data.token,
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(result => {
      return result;
    }).catch(err => {

      if(err.response && err.response.data.message == 'Sorry, you must provide a valid token.'){
        localStorage.removeItem('user');
        isLoggedIn.isLoggedIn();
      }
      return err;
    })
  };


  listRecord(path){
    return axios.get(URL + path, {
      headers: {
        'Authorization': 'Bearer '+token.data.token,
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
    }).then(result => {
      return result;
    }).catch(err => {

      if(err.response && err.response.data.message == 'Sorry, you must provide a valid token.'){
        localStorage.removeItem('user');
        isLoggedIn.isLoggedIn();
      }
      return err;
    })
  }


  listPublicRecord(path){
    return axios.get(URL + path, {
    }).then(result => {
      
      return result;
    }).catch(err => {
      return err;
    })
  }
}

export default new ErrandService();