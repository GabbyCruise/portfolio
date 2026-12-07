<template>
    <div>

        <main role="main">

            <section class="panel-about1 important-about1" style="display: flex; justify-content: space-between;">
                <h2>Skills Page</h2>

                <button class="A-buttons" @click="openCreateModal"> add</button>
            </section>

            <section class="panel-about2 important-about2">

                <div class="skill-container" v-for="data in skillData" style="padding: 1.5rem;">
                    <h3 class="about-data2" ><b>{{ data.title }}</b></h3>
                    <div class="" style="color: white;">
                        {{ data.details }}
                    </div>
                    <div class="">
                        <i class="pi pi-pencil edit-icon" @click="openEditModal(data)"></i>
                    </div>
                </div>



                <!-- ADD NEW SKILL -->
                <Dialog  header="Add Skill" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="addSkillModal" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Job Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newSkill.title" placeholder="Frontend Skills, Backend Skills" :class="{'invalid': submitted && !newSkill.title}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newSkill.title)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Skill Summary</label>
                                    <div class="top-input2">
                                        <textarea class="form-control" type="textarea" placeholder="highlight skill summary" v-model="newSkill.details" :class="{'invalid': submitted && !newSkill.details}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newSkill.details)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <!-- title	details	tools	others	 -->

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Tools used</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newSkill.tools" placeholder="example: HTML, CSS, NodeJs" :class="{'invalid': submitted && !newSkill.tools}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newSkill.tools)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Others</label>
                                    <div class="top-input">
                                        <input class="form-control" v-model="newSkill.others" type="text" placeholder="Other information OPTIONAL"  /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="saveData" class="save" label="Save"/>
                        </div>

                    </div>
                </Dialog>

                <!-- UPDATE SKILLS -->
                <Dialog  header="Message" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="editSkillModal" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <template #header>
                        
                        <label>Update skill data</label>
                    </template>

                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Job Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="skills.title" placeholder="Frontend Skills, Backend Skills" :class="{'invalid': submitted && !skills.title}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !skills.title)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Job Summary</label>
                                    <div class="top-input2">
                                        <textarea class="form-control" type="textarea" placeholder="highlight job details" v-model="skills.details" :class="{'invalid': submitted && !skills.details}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !skills.details)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <!-- title	details	tools	others	 -->

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Tools used</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="skills.tools" placeholder="example: HTML, CSS, NodeJs" :class="{'invalid': submitted && !skills.tools}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !skills.tools)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Others</label>
                                    <div class="top-input">
                                        <input class="form-control" v-model="skills.others" type="text" placeholder="Other information OPTIONAL"  /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="updateData" class="save" label="Save"/>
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
import Circle from '../SideComponent/Image/circle.svg';
import Auth from '../../service/isLoggedIn'
import ErrandBoy from '../../service/errandBoy';

export default {

    mounted() {
        Auth.isLoggedIn();
        this.listSkills();
    },
    data() {
        return {
            defaultImage: Circle,

            skillData: [], skills: {},
            addSkillModal: false, editSkillModal: false,
            newSkill: {},  message: "", showMessages: false, title: "",
            submitted: false, addAbout: false, loading : false, about: '',
            editHome: false,

        }
    },

    methods: {

        openCreateModal(){
            this.addSkillModal = true;
        },

        openEditModal(item) {
            this.skills = {...item}
            console.log(this.skills);
            this.editSkillModal = true;
        },

        openMessageBox(title, msg){
            this.message = msg;
            this.title = title;
            this.showMessages = true;
        },

        closeAboutModal() {
            this.addSkillModal = false;
        },

        listSkills(){
            ErrandBoy.listRecord('list-skills').then(data => {
                console.log(data.data.data)
                this.skillData = data.data.data;
            }).catch(error => {
                console.log(error);
                return error;
            });
        },

        async saveData(){
            /* ADD NEW DATA */
            this.submitted = true;
            if(!this.newSkill.title || !this.newSkill.details){
                return console.log('fill in the required field');
            }

            this.loading = true;
            // <!-- title	details	tools	others	 -->
            const data = { title: this.newSkill.title, details: this.newSkill.details, tools: this.newSkill.tools, others: this.newSkill.others}

            const save = await ErrandBoy.createRecord('add-skill', data);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            this.addSkillModal = false;
            this.loading = false;
            return this.listSkills();

        },

        async updateData(){

            /* UPDATE BIO */
            this.submitted = true;
            // if(!this.skills.title || !this.skills.details){
            //     return console.log('fill in the required field');
            // }
            

            const data = {id: this.skills.uuid, title: this.skills.title, details: this.skills.details, tools: this.skills.tools, others: this.skills.others}

            this.loading = true;
            const save = await ErrandBoy.updateRecord('update-skill', data);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            this.editSkillModal = false;
            this.loading = false;
            return this.listSkills();

        }

    }

}
</script>

<style>
@import '@/components/SideComponent/About.css';
</style>