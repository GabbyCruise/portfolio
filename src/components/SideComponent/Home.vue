<template>
    <div>

        <main role="main">

            <section class="panel1 important1">
                <h2>Home Page</h2>
            </section>

            <section class="panel2 important2">

                <div class="H-data" v-for="data in homeData">
                    <h2 class="H-subtitle">{{ data.name }}</h2>
                    <h3 class="H-title">{{ data.position }}</h3>
                    <p class="H-description"> {{ data.overview }} </p>
                    <button class="H-buttons" @click="openEditModal(data)"> Edit</button>
                </div>

                <button v-if="homeData.length === 0" class="H-buttons" @click="openEditModal"> add</button>

                
                    <Dialog  header="Message" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="addAbout" :style="{width: '400px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                        <template #header>
                            <label v-if="homeData.length === 0">Add About details</label>
                            <label v-else>Update About details</label>
                        </template>
                    <div class="inner-modal">
                        <div class="form-input">
                            <div>Name</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input v-model="homeItems.name" type="text" :class="{'invalid': submitted && !homeItems.name}" style="width:100%; border:none; outline:none; background:#F0F0F0" /> 
                                    </div>
                                    <small class="invalid" v-if="(submitted && !homeItems.name)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div style="margin-top:20px" class="form-input">
                            <div>Position</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input type="text" v-model="homeItems.position" :class="{'invalid': submitted && !homeItems.position}" style="width:100%; border:none; outline:none; background:#F0F0F0" />
                                    </div>

                                    <small class="invalid" v-if="(submitted && !homeItems.position)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div style="margin-top:20px" class="form-input">
                            <div>Overview</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input2">
                                        <textarea type="text" v-model="homeItems.overview" :class="{'invalid': submitted && !homeItems.overview}" style="width:100%; height:100%; border:none; outline:none; background:#F0F0F0" />
                                    </div>

                                    <small class="invalid" v-if="(submitted && !homeItems.overview)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>


                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="saveData" class="save" label="Save"/>
                        </div>

                    </div>
                    </Dialog>
            </section>
        </main>

        <Dialog v-if="message" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="showMessages" :style="{width: '400px'}" :modal="true">

            <template #header>
                <label>{{title }}</label>
            </template>
      {{message}}
    </Dialog>

    </div>
</template>


<script>
import Auth from '../../service/isLoggedIn';
import ErrandBoy from '../../service/errandBoy';

    export default {
        
        data() {
            return {

                homeData: [
                    // { name: "I’m Gabby", position: "A fullstack Engineer", overview: "I love building usable, scalable, user friendly and functional solution. I enjoy writing reusable clean code. I can help build the solution that is best for your business." }
                ],

                homeItems: {}, message: "", showMessages: false, title: "",
                submitted: false, addAbout: false, loading : false,
                editHome: false, name: '', position: '', overview: '',

            }
        },

        mounted() {
            Auth.isLoggedIn();
            this.listBio();
        },

        methods: {

            openEditModal(item) {
                this.homeItems = { ...item}
                this.addAbout = true;
            },

            openMessageBox(title, msg){
                this.message = msg;
                this.title = title;
                this.showMessages = true;
            },

            closeHomeModal() {
                this.editHome = false;
            },

            listBio(){
                ErrandBoy.listRecord('get-bio').then(data => {
                    console.log(data.data.data)
                    this.homeData = data.data.data;
                }).catch(error => {
                    console.log(error);
                    return error;
                });
            },

            async saveData(){
                if(this.homeData.length === 0){

                    /* ADD NEW DATA */
                    this.submitted = true;
                    if(!this.homeItems.name || !this.homeItems.position || !this.homeItems.overview){
                        return console.log('fill in the required field');
                    }

                    this.loading = true;
                    const data = { name : this.homeItems.name, position: this.homeItems.position, overview: this.homeItems.overview}

                    const save = await ErrandBoy.createRecord('add-bio', data);

                    if(!save){
                        this.loading = false;
                        return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
                    }

                    if(save && save.code == 'ERR_NETWORK'){
                        this.loading = false;
                        return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
                    }

                    this.addAbout = false;
                    this.loading = false;
                    return this.listBio();

                } else {

                    /* UPDATE BIO */
                    this.submitted = true;
                    if(!this.homeItems.name || !this.homeItems.position || !this.homeItems.overview){
                        return console.log('fill in the required field');
                    }

                    const data = {id: this.homeItems.uuid, name : this.homeItems.name, position: this.homeItems.position, overview: this.homeItems.overview}

                    this.loading = true;
                    const save = await ErrandBoy.updateRecord('update-bio', data);

                    if(!save){
                        this.loading = false;
                        return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
                    }

                    if(save && save.code == 'ERR_NETWORK'){
                        this.loading = false;
                        return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
                    }

                    this.addAbout = false;
                    this.loading = false;
                    return this.listBio();
                }
            },

        }

    }
</script>

<style>
@import '@/components/SideComponent/Home.css';
</style>