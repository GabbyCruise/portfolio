<template>
    <div>

        <main role="main">

            <section class="panel-project1 important-project1" style="display: flex; justify-content: space-between;">
                <h2>Project Page</h2>
                <button class="P-buttons" @click="openCreateModal"> add</button>
            </section>

            <section class="panel-project2 important-project2">

                <div class="row project-data">
                    <div class="col-lg-4 col-md-6 col-sm-12" v-for="data in projectData">
                        <div class="project-data1">
                            <div class="project-img">
                                <img :src=data.image alt="" />
                            </div>
                            <h3 class="project-title">{{ data.title }}</h3>
                            <p class="project-description">{{ data.description }} </p>
                            <i class="pi pi-link">{{ data.link }}</i>
                            <button class="P-buttons" @click="openEditProject(data)"> Edit</button>
                        </div>
                    </div>
                </div>
            </section>

            <section>
                <!-- ADD PROJECT -->
                <Dialog  header="Add Project" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="addProjectModal" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Project Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="newProject.title" placeholder="Backend Engineer" :class="{'invalid': submitted && !newProject.title}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newProject.title)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>


                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Project Details</label>
                                    <div class="top-input">
                                        <textarea class="form-control" type="text" v-model="newProject.details" placeholder="killed the bastard" :class="{'invalid': submitted && !newProject.details}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !newProject.details)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item grid">
                                <div class="container-input col-4">
                                    <label>Link</label>
                                    <div class="top-input">
                                        <input class="form-control" v-model="newProject.link" type="text" placeholder="Link"  /> 
                                    </div>
                                </div>

                                <div class="container-input col-4">
                                    <label>Cover image</label>
                                    <div class="top-input">
                                        <input class="form-control" @change="uploadImage($event)" type="file" placeholder="Cover image"  name="image" id="image"  accept="image/*"/> 
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="but-container">
                            <Button :loading="loading" icon="pi pi-check" @click="saveData" class="save" label="Save"/>
                        </div>

                    </div>
                </Dialog>


                <!-- UPDATE PROJECT -->
                <Dialog  header="Add Project" :breakpoints="{'760px': '75vw', '640px': '90vw'}" class="p-fluid" v-model:visible="updateProjectModal" :style="{width: '500px', marginTop: '15rem', overflow: 'scroll'}" :modal="true">
                    <div class="inner-modal">
                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Project Title</label>
                                    <div class="top-input">
                                        <input class="form-control" type="text" v-model="projData.title" placeholder="Backend Engineer" :class="{'invalid': submitted && !projData.title}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !projData.title)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>


                        <div class="form-input">
                            <div class="item">
                                <div class="container-input">
                                    <label>Project Details</label>
                                    <div class="top-input">
                                        <textarea class="form-control" type="text" v-model="projData.description" placeholder="killed the bastard" :class="{'invalid': submitted && !projData.description}"/>
                                    </div>
                                    <small class="invalid" v-if="(submitted && !projData.description)" style="margin-left: 1px; color: red;">This field is required.</small>
                                </div>
                            </div>
                        </div>

                        <div class="form-input">
                            <div class="item grid">
                                <div class="container-input col-4">
                                    <label>Link</label>
                                    <div class="top-input">
                                        <input class="form-control" v-model="projData.link" type="text" placeholder="Link"  /> 
                                    </div>
                                </div>

                                <div class="container-input col-4">
                                    <label>Cover image</label>
                                    <div class="top-input">
                                        <input class="form-control" @change="uploadImage($event)" type="file" placeholder="Cover image"  name="image" id="image"  accept="image/*"/> 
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

import Project from '../SideComponent/Image/project.svg'
import Auth from '../../service/isLoggedIn';
import ErrandBoy from '../../service/errandBoy';

export default {

    mounted() {
        Auth.isLoggedIn();
        this.listProjects();
    },
    data() {
        return {

            projectData: [
                { image: Project, title: "Perfume e-commerce", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapien tristique leo arcu dignissim est pellentesque mattis scelerisque nunc. Quis at turpis semper sem tellus, " },
                { image: Project, title: "360 Stations", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapien tristique leo arcu dignissim est pellentesque mattis scelerisque nunc. Quis at turpis semper sem tellus, " },
                { image: Project, title: "Fuelling Station", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapien tristique leo arcu dignissim est pellentesque mattis scelerisque nunc. Quis at turpis semper sem tellus, " },
            ],

            addProjectModal: false, submitted: false, updateExperienceModal: false, message: "", showMessages: false, updateExp: {}, projData: {}, updateProjectModal: false, title: "",
            loading: false,
            newProject: {}, projectimg: null,

            editProject: false,

        }
    },

    methods: {

        openCreateModal(){
            this.addProjectModal = true;
        },

        openEditProject(project) {
            this.projData = { ...project };
            this.updateProjectModal = true;
        },

        uploadImage(e){
            let img = e.target.files[0]
            return this.projectimg = img;
        },

        openMessageBox(title, msg){
            this.message = msg;
            this.title = title;
            this.showMessages = true;
        },

        openEditExperience(expData) {
            this.updateExp = { ...expData}
            this.editExperience = true;
        },

        closeProjectModal() {
            this.editProject = false;
        },

        listProjects(){
            ErrandBoy.listRecord('list-projects').then(data => {
                console.log(data.data.data)
                this.projectData = data.data.data;
            }).catch(error => {
                console.log(error);
                return error;
            });
        },


        /**** CREATE DATA *****/
        async saveData(){
            this.submitted = true;
            if(!this.newProject.title || !this.newProject.details){
                return console.log('fill in the required field');
            }

            this.loading = true;
            const data = { title: this.newProject.title, details: this.newProject.details, link: this.newProject.link, image: this.projectimg}

            const save = await ErrandBoy.createRecord('add-project', data);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            if(save && save.code == 'ERR_BAD_REQUEST'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.error)
            }

            if(save && save.code == 'ERR_BAD_RESPONSE'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.message)
            }

            this.addProjectModal = false;
            this.loading = false;
            this.listProjects();
            return this.openMessageBox('Success.', 'Data updated successfully')

        },


        /****** UPDATE RECORD ******/
        async updateData(){
            this.submitted = true;
            if(!this.projData.title || !this.projData.description){
                return console.log('fill in the required field');
            }

            this.loading = true;
            const data = {id: this.projData.uuid, title: this.projData.title, details: this.projData.description, link: this.projData.link, image: null}

            const save = await ErrandBoy.updateRecord('update-project', data);

            if(!save){
                this.loading = false;
                return this.openMessageBox('Error Occured',' An error occured, kindly try again.')
            }
            console.log(save);

            if(save && save.code == 'ERR_NETWORK'){
                this.loading = false;
                return this.openMessageBox('No Internet Access','Check your internet connection and try again.')
            }

            if(save && save.code == 'ERR_BAD_REQUEST'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.error)
            }

            if(save && save.code == 'ERR_BAD_RESPONSE'){
                this.loading = false;
                return this.openMessageBox('An error occured.', save.response.data.message)
            }

            this.updateProjectModal = false;
            this.loading = false;
            this.listProjects();
            return this.openMessageBox('Success.', 'Data updated successfully')

        },

    }

}
</script>

<style>
@import '@/components/SideComponent/Project.css';
</style>