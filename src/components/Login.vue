<template>
    <div class="login-page">
        <div class="form">

          
           
                
          <div class="field">

            <input type="text" placeholder="email address" v-model="email" :class="{'invalid': submitted && !email}"/>
            <small class="invalid" v-if="(submitted && !email)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
      
          <div class="field">
            <InputText type="password" placeholder="password" v-model="password" :class="{'invalid': submitted && !password}"/>
            <small class="invalid" v-if="(submitted && !password)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
            <Button label="Login" :loading="loading" @click="LoginUser"/> 
        </div>
    </div>

    <Dialog v-if="message" header="Message" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="showMessages" :style="{width: '400px'}" :modal="true">
      {{message}}
    </Dialog>


</template>



<script>
import axios from "axios"
const URL = 'https://www.api.gjonah.com/api/v1/auth/';

export default {
  name: "Login",
  components: {
    
  },
  data() {

    return {
      successful: false, submitted: false, error: '',
      loading: false, message: "", email: '', password: '', showMessages: false, errors: [],
    };
  },
  
  mounted() {
    
  },
  methods: {

    openMessageBox(msg){
      this.message = msg; 
      this.showMessages = true;
    },

    async LoginUser(){

      this.submitted = true;

      if(!this.email || !this.password){
        return console.log('fill in the required fields')
      }
      
      this.loading = true;
      const regData = { email: this.email, password: this.password};

      await axios.post(URL + 'login', regData, {
      headers: {
        'Access-Control-Allow-Origin' : '*',
        'Access-Control-Allow-Methods':'GET,PUT,POST,DELETE,PATCH,OPTIONS',
      }
      }).then(user => {

        if(user && user.status == 200){
          localStorage.setItem('user', JSON.stringify(user.data));
          this.loading = false;
          return this.$router.push('/usr/dashboard')
        } else {
          this.loading = false;
          return this.openMessageBox('Unknown error occured, kindly try again.');
        }
      }).catch(err => {

        if(err.code && err.code == 'ERR_NETWORK'){
          this.loading = false;
          return this.openMessageBox('Check your internet connection.');
        }

        if(err.response.status && err.response.status == 401){
          this.loading = false;
          return this.openMessageBox(err.response.data.message);
        };

        if(err.response.status && err.response.status == 422){
          this.loading = false;
          return this.openMessageBox(err.response.data.error);
        } else {
          this.loading = false;
          return console.log( err.response.data)
        }
      })  
    },
    
  },
};
</script>

<style>
  @import url(https://fonts.googleapis.com/css?family=Roboto:300);
  @import "./Register&Login.css";
</style>