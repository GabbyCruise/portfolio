<template>
    <div>

        <main role="main">

            <section class="panel-experience1 important-experience1" style="display: flex; justify-content: space-between;">
                <h2>Experience Page</h2>

                <button class="E-buttons" @click="openCreateModal"> add</button>
            </section>

            <section class="panel-experience2 important-experience2">

                <div class="experience-data">
                    <div class="experience-data1" v-for="data in experienceData">
                        <span class="experience-location"><img src="../SideComponent/Image/icon1.svg" alt="">
                            {{ data.position }}</span> <br>
                        <span class="experience-location"><img src="../SideComponent/Image/icon2.svg" alt="">
                            {{ data.company }}</span> <br>
                        <span class="experience-location"><img src="../SideComponent/Image/icon3.svg" alt="">
                            {{ data.location }}</span> <br>
                        <span class="experience-location"><img src="../SideComponent/Image/icon4.svg" alt="">
                            {{ data.start_date }}</span> <br>
                        <ul class="experience-list">
                            <li>
                                {{ data.functions }}
                            </li>
                        </ul>
                        <button class="E-buttons" @click="openEditExperience(data)"> Edit</button>
                    </div>
                </div>

                <!-- ADD EXPERIENCE -->
                <Dialog  header="Add Experience" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="addExperienceModal" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Job Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newExperience.position" placeholder="Backend Engineer" :class="{'invalid': submitted && !newExperience.position}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newExperience.position)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Company</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newExperience.company" placeholder="google.com" :class="{'invalid': submitted && !newExperience.company}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newExperience.company)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>


                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Location</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newExperience.location" placeholder="No 24, heaven street" :class="{'invalid': submitted && !newExperience.location}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newExperience.location)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Functions</label>
                                    <div class="top-input">
                                        <textarea class="form-control" type="text" v-model="newExperience.functions" placeholder="killed the bastard" :class="{'invalid': submitted && !newExperience.functions}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newExperience.functions)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item grid">
                                <div class="container-input col-4">
                                    <label>Start Date</label>
                                    <div class="top-input">
                                        <Calendar class="form-control" v-model="newExperience.start_date" type="text" placeholder="Start date"  /> 
                                    </div>
                                </div>

                                <div class="container-input col-4">
                                    <label>End date</label>
                                    <div class="top-input">
                                        <Calendar class="form-control" v-model="newExperience.end_date" type="text" placeholder="End date (Optional)"  /> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="saveData" class="save" label="Save"/>
                        </div>

                    </div>
                </Dialog>


                <!--UPDATE EXPERIENCE -->
                <Dialog  header="Update Experience" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="editExperience" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Job Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="updateExp.position" placeholder="Backend Engineer" :class="{'invalid': submitted && !updateExp.position}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !updateExp.position)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Company</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="updateExp.company" placeholder="google.com" :class="{'invalid': submitted && !updateExp.company}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !updateExp.company)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>


                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Location</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="updateExp.location" placeholder="No 24, heaven street" :class="{'invalid': submitted && !updateExp.location}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !updateExp.location)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Functions</label>
                                    <div class="top-input">
                                        <textarea class="form-control" type="text" v-model="updateExp.functions" placeholder="killed the bastard" :class="{'invalid': submitted && !updateExp.functions}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !updateExp.functions)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item grid">
                                <div class="container-input col-4">
                                    <label>Start Date</label>
                                    <div class="top-input">
                                        <Calendar class="form-control" v-model="updateExp.start_date" type="text" placeholder="Start date"  /> 
                                    </div>
                                </div>

                                <div class="container-input col-4">
                                    <label>End date</label>
                                    <div class="top-input">
                                        <Calendar class="form-control" v-model="updateExp.end_date" type="text" placeholder="End date (Optional)"  /> 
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
import Auth from '../../service/isLoggedIn'
import ErrandBoy from '../../service/errandBoy';

export default {

    mounted() {
        Auth.isLoggedIn();
        this.listExperience();
    },
    data() {
        return {

            addExperienceModal: false, submitted: false, updateExperienceModal: false, message: "", showMessages: false, updateExp: {},
            loading: false,
            newExperience: {},

            experienceData: [
                // { title: "Fullstack Developer", company: "Amabills Technologies", address: "Wuse Zone 5, Abuja", date: "April 23, 2021 - Present.", description: " Lorem ipsum dolor sit amet, consectetur adipiscing elit. Et lectus sed proin quisque.Tortor, congue et sed facilisi aliquet." },
            ],

            title: "",

            editExperience: false,

        }
    },

    methods: {

        openCreateModal(){
            this.addExperienceModal = true;
        },

        openMessageBox(title, msg){
            this.message = msg;
            this.title = title;
            this.showMessages = true;
        },

        openEditExperience(expData) {
            this.updateExp = { ...expData}
            console.log(this.updateExp)
            this.editExperience = true;
        },

        closeExperienceModal() {
            this.editExperience = false;
        },

        listExperience(){
            ErrandBoy.listRecord('experiences').then(data => {
                console.log(data.data.data)
                this.experienceData = data.data.data;
            }).catch(error => {
                console.log(error);
                return error;
            });
        },


        async saveData(){
            /* ADD NEW DATA */
            this.submitted = true;
            if(!this.newExperience.position || !this.newExperience.company || !this.newExperience.location || !this.newExperience.functions){
                return console.log('fill in the required field');
            }

            this.loading = true;
            const data = { position: this.newExperience.position, company: this.newExperience.company, location: this.newExperience.location, functions: this.newExperience.functions, start_date: this.newExperience.start_date, end_date: this.newExperience.end_date}

            const save = await ErrandBoy.createRecord('add-experience', data);
            console.log(save);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            if(save && save.code == 'ERR_BAD_RESPONSE'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.message)
            }

            this.addExperienceModal = false;
            this.loading = false;
            this.listExperience();
            return this.openMessageBox('Success.', 'Data saved successfully')

        },


        async updateData(){
            /* ADD NEW DATA */
            this.submitted = true;
            if(!this.updateExp.position || !this.updateExp.company || !this.updateExp.location || !this.updateExp.functions){
                return console.log('fill in the required field');
            }

            this.loading = true;
            const data = {id: this.updateExp.uuid, position: this.updateExp.position, company: this.updateExp.company, location: this.updateExp.location, functions: this.updateExp.functions, start_date: this.updateExp.start_date, end_date: this.updateExp.end_date}

            const save = await ErrandBoy.updateRecord('update-experience', data);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            if(save && save.code == 'ERR_BAD_RESPONSE'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.message)
            }

            this.editExperience = false;
            this.loading = false;
            this.listExperience();
            return this.openMessageBox('Update Successful.', 'Data updated successfully')

        },

    }

}
</script>

<style>
@import '@/components/SideComponent/Experience.css';
</style>