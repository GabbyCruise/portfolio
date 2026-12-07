<template>
    <div class="register-page">
      
      
        <div class="form">
          <div style="display: flex; justify-content: space-between;">
            <Message v-if="(successful == true)"/>
            <Message v-if="(successful == false && error != '')">
              <label v-for="item in error">
                {{item}}
              </label>
            </Message>
          </div>
          
              
          <div class="">
            <div class="field">
            <input type="text" placeholder="name" v-model="name" :class="{'invalid': submitted && !name}"/>
            <small class="invalid" v-if="(submitted && !name)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>

          <div class="field">
            <input type="text" placeholder="username" v-model="username" :class="{'invalid': submitted && !username}"/>
            <small class="invalid" v-if="(submitted && !username)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
          
          <div class="field">
            <input type="text" placeholder="email address" v-model="email" :class="{'invalid': submitted && !email}"/>
            <small class="invalid" v-if="(submitted && !email)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
          
          <div class="field">
            <InputText type="password" placeholder="password" v-model="password" :class="{'invalid': submitted && !password}"/>
            <small class="invalid" v-if="(submitted && !password)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
          
          <div class="field">
            <InputText class="inputs" type="password" v-model="passcode" placeholder="pass code" :class="{'invalid': submitted && !passcode}" />
            <small class="invalid" v-if="(submitted && !passcode)" style="margin-left: 1px; color: red;">This field is required.</small>
          </div>
          </div>

          
          <p class="message">Already registered? <RouterLink to="/admin">Sign In</RouterLink>
          </p>
        </div>

        <Dialog v-if="message" header="Message" :breakpoints="{'960px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="showMessages" :style="{width: '300px'}" :modal="true">
          {{message}}
        </Dialog>
        <!-- <i class="pi pi-spin pi-spinner" style="font-size: 2rem"></i> -->
    </div>
</template>



<script>

export default {
  name: "Register",
  components: {
    // Form,
    // Field,
    // ErrorMessage,
  },
  data() {

    return {
      successful: false, submitted: false, error: '',
      loading: false, message: "", passcode: '', name: '', email: '', password: '', username: '', showMessages: false, errors: [],
    };
  },
  
  mounted() {
    
  },
  methods: {

    openMessageBox(msg){
      if(msg.error){ 
        this.message = msg.error;
        return this.showMessages = true;
      }

      this.message = msg.data; 
      this.showMessages = true;
    },

    async createUser(){
      this.submitted = true;
      /**
       * Users are not allowed to register as there can only be ONE admin.
       */
    },
    
  },
};
</script>

<style scoped>
@import url(https://fonts.googleapis.com/css?family=Roboto:300);
@import "./Register&Login.css";
</style>