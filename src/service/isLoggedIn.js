
class AuthService {
  
  async isLoggedIn(){
    const user = localStorage.getItem('user');
    
    if(!user){ 
      return window.location.href = '/admin'; 
    } 

    const token = JSON.parse(user);
    return token.data.token;
  };


  logout(){
    localStorage.removeItem('user');
  }
}

export default new AuthService();