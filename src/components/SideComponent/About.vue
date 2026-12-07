<template>
    <div>

        <main role="main">

            <section class="panel-about1 important-about1">
                <h2>About Page</h2>
            </section>

            <section class="panel-about2 important-about2">

                <div class="about-data" v-for="data in aboutData">
                    <div class="about-data1">
                        <img v-if="data.about_image" :src=data.about_image alt="about image">
                        <img v-else :src=defaultImage alt="about image">
                    </div>

                    <h3 class="about-data2">{{ data.about }}</h3>
                    <button class="A-buttons" @click="openEditModal(data)"> Edit</button>
                </div>

                <button v-if="aboutData.length === 0" class="A-buttons" @click="openEditModal"> add</button>


                <Dialog  header="Message" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="editAbout" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <template #header>
                        <label v-if="aboutData.length === 0">Add About details</label>
                        <label v-else>Update About details</label>
                    </template>

                    <div class="inner-modal">
                        <div style="margin-top:20px" class="form-input">
                            <div>Image (OPTIONAL)</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input type="file"
                                            style="width:100%;  background:#F0F0F0" />
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div style="margin-top:20px" class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Description</label>
                                    <div class="top-input2">
                                        <textarea class="form-control" type="textarea" placeholder="Summerize yourself" v-model="aboutItems.about" :class="{'invalid': submitted && !aboutItems.about}"/>
                                    </div>

                                    <small class="invalid" v-if="(submitted && !aboutItems.about)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="" style="margin-top: 1rem;">SOCIAL HANDLES</div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>LinkedIn</label>
                                    <div class="top-input">
                                        <input class="form-control" v-model="aboutItems.linkedin" placeholder="linkedin handle OPTIONAL" type="text" /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div>Github</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input class="form-control" v-model="aboutItems.github" type="text" placeholder="github handle OPTIONAL"  /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div>Twitter</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input class="form-control" v-model="aboutItems.twitter" type="text" placeholder="twitter handle OPTIONAL"  /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div>Stack Overflow</div>
                            <div class="item">
                                <div class="container-input">
                                    <div class="top-input">
                                        <input class="form-control" v-model="aboutItems.stack" type="text" placeholder="stack overflow handle OPTIONAL"/> 
                                    </div>
                                </div>
                            </div>
                        </div>


                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="saveData" class="save" label="Save"/>
                        </div>

                    </div>
                </Dialog>
                <!-- </div> -->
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
import Circle from '../SideComponent/Image/circle.svg';
import Auth from '../../service/isLoggedIn'
import ErrandBoy from '../../service/errandBoy';

export default {

    mounted() {
        Auth.isLoggedIn();
        this.listAbout();
    },
    data() {
        return {
            defaultImage: Circle,

            aboutData: [
                // { image: Circle, about: " I’m a motivated and solution-driven full stack software engineer with 4+ years of professional work experience participating in all phases of software development lifecycle including project requirements, planning, design, development, testing, deployment, project documentation and maintenance. I'm very Passionate about learning new things while making the previous ones better, with a strong interest in providing efficient solutions to daily problems using technology." }
            ],

            editAbout: false,
            aboutItems: {}, message: "", showMessages: false, title: "",
            submitted: false, addAbout: false, loading : false, about: '',
            editHome: false,

        }
    },

    methods: {

        openEditModal(item) {
            this.aboutItems = {...item}
            console.log(this.aboutItems);
            this.editAbout = true;
        },

        closeAboutModal() {
            this.editAbout = false;
        },

        listAbout(){
            ErrandBoy.listRecord('get-about').then(data => {
                console.log(data.data.data)
                this.aboutData = data.data.data;
            }).catch(error => {
                console.log(error);
                return error;
            });
        },

        async saveData(){
            if(this.aboutData.length === 0){

                /* ADD NEW DATA */
                this.submitted = true;
                if(!this.aboutItems.about){
                    return console.log('fill in the required field');
                }

                this.loading = true;
                const data = { about : this.aboutItems.about, linkedin: this.aboutItems.linkedin, github: this.aboutItems.github, twitter: this.aboutItems.twitter, stack_overflow: this.aboutItems.stack}

                const save = await ErrandBoy.createRecord('add-about', data);

                if(!save){
                    this.loading = false;
                    return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
                }

                if(save && save.code == 'ERR_NETWORK'){
                    this.loading = false;
                    return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
                }

                this.editAbout = false;
                this.loading = false;
                return this.listAbout();

            } else {

                /* UPDATE BIO */
                this.submitted = true;
                if(!this.aboutItems.about){
                    return console.log('fill in the required field');
                }

                const data = {id: this.aboutItems.uuid, about : this.aboutItems.about, linkedin: this.aboutItems.linkedin, github: this.aboutItems.github, twitter: this.aboutItems.twitter, stack_overflow: this.aboutItems.stack}

                this.loading = true;
                const save = await ErrandBoy.updateRecord('update-about', data);

                if(!save){
                    this.loading = false;
                    return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
                }

                if(save && save.code == 'ERR_NETWORK'){
                    this.loading = false;
                    return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
                }

                this.editAbout = false;
                this.loading = false;
                return this.listAbout();
            }
        },

    }

}
</script>

<style>
@import '@/components/SideComponent/About.css';
</style>