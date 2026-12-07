<template>
    <div class="portfolio">
        <a class="skip-link" href="#main">Skip to content</a>

        <header class="site-header">
            <nav class="site-nav shell" aria-label="Main navigation">
                <a class="brand" href="#home" @click="menuOpen = false">
                    <span class="brand-mark" aria-hidden="true">g<span>.</span></span>
                    <span>{{ bio.name }}<small>Software engineer</small></span>
                </a>
                <button class="menu-toggle" type="button" :aria-expanded="menuOpen" aria-controls="nav-links" @click="menuOpen = !menuOpen">
                    {{ menuOpen ? 'Close' : 'Menu' }} <span aria-hidden="true">{{ menuOpen ? '×' : '☰' }}</span>
                </button>
                <div id="nav-links" class="nav-links" :class="{ 'is-open': menuOpen }">
                    <a href="#about" @click="menuOpen = false">About</a>
                    <a href="#skills" @click="menuOpen = false">Skills</a>
                    <a href="#experience" @click="menuOpen = false">Experience</a>
                    <a href="#projects" @click="menuOpen = false">Projects</a>
                    <a class="nav-contact" href="#contact" @click="menuOpen = false">Let's talk <span aria-hidden="true">↗</span></a>
                </div>
            </nav>
        </header>

        <main id="main">
            <section id="home" class="hero shell">
                <div class="hero-copy">
                    <p class="eyebrow"><span class="status-dot"></span> {{ bio.position }}</p>
                    <h1>Hi, I'm {{ bio.name }}.<br><span>Let's build something</span><br>that matters<span class="accent">.</span></h1>
                    <p class="hero-description">{{ bio.overview }}</p>
                    <div class="hero-actions">
                        <a class="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↗</span></a>
                        <a class="button button-secondary" href="#contact">Get in touch <span aria-hidden="true">→</span></a>
                    </div>
                    <div v-if="socialLinks.length" class="social-links" aria-label="Social profiles">
                        <a v-for="link in socialLinks" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer">
                            {{ link.label }} <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                </div>
                <div class="hero-visual">
                    <div class="visual-orbit orbit-one" aria-hidden="true"></div>
                    <div class="visual-orbit orbit-two" aria-hidden="true"></div>
                    <div class="portrait-frame"><img :src="portrait" :alt="`Portrait of ${bio.name}`"></div>
                    <div class="visual-caption"><span>01 / THE INTRODUCTION</span><span>DESIGN + DEVELOPMENT</span></div>
                </div>
                <div class="hero-bottom"><span>Thoughtful software. Real-world impact.</span><a href="#about">SCROLL TO EXPLORE <span aria-hidden="true">↓</span></a></div>
            </section>

            <p v-if="loadError" class="data-notice shell" role="status">Some portfolio content couldn't be loaded. Showing available information instead.</p>

            <section id="about" class="section shell about-layout" aria-labelledby="about-heading">
                <div><p class="section-kicker"><span>01</span> / A LITTLE ABOUT ME</p><h2 id="about-heading">Beyond <em>the code.</em></h2><p class="about-lead">Curious by nature.<br>Builder by practice.</p></div>
                <div class="about-copy">
                    <p v-for="(about, index) in aboutData" :key="about.uuid || index">{{ about.about }}</p>
                    <a class="text-link" href="#contact">More about working together <span aria-hidden="true">↗</span></a>
                </div>
            </section>

            <section id="skills" class="section section-tinted" aria-labelledby="skills-heading">
                <div class="shell">
                    <div class="section-heading">
                        <div><p class="section-kicker"><span>02</span> / COMPREHENSIVE TECH STACK</p><h2 id="skills-heading">Core <em>skill sets.</em></h2></div>
                        <p v-if="sampleSkills">Sample content: update these categories with your own skills in the dashboard.</p>
                        <p v-else>A practical approach to building thoughtful, functional digital experiences.</p>
                    </div>
                    <div v-if="skillData.length" class="skill-grid">
                        <article v-for="(skill, index) in skillData" :key="skill.uuid || skill.title || index" class="skill-card interactive-card" @pointermove="moveCardHighlight" @pointerleave="clearCardHighlight">
                            <div class="skill-heading"><span class="skill-icon" aria-hidden="true"><i :class="skillIcons[index % skillIcons.length]"></i></span><h3>{{ skill.title }}</h3></div>
                            <p v-if="skill.details">{{ skill.details }}</p>
                            <ul v-if="skillTools(skill.tools).length" class="skill-tags">
                                <li v-for="tool in skillTools(skill.tools)" :key="tool">{{ tool }}</li>
                            </ul>
                        </article>
                    </div>
                    <p v-else class="empty-state">Skill details will be added here.</p>
                </div>
            </section>

            <section id="experience" class="section shell" aria-labelledby="experience-heading">
                <div class="section-heading">
                    <div><p class="section-kicker"><span>03</span> / THE JOURNEY</p><h2 id="experience-heading">Professional <em>experience.</em></h2></div>
                    <p>Learning, collaborating and building useful software along the way.</p>
                </div>
                <div v-if="experienceData.length" class="timeline">
                    <article v-for="(experience, index) in experienceData" :key="experience.uuid || index" class="experience-card">
                        <div class="timeline-marker" aria-hidden="true"></div>
                        <div class="experience-meta"><span>{{ experience.company }}</span><span v-if="experience.location">{{ experience.location }}</span><span v-if="experience.start_date">{{ formatDate(experience.start_date) }}<template v-if="experience.end_date"> – {{ formatDate(experience.end_date) }}</template></span></div>
                        <h3>{{ experience.position }}</h3>
                        <p>{{ experience.functions }}</p>
                    </article>
                </div>
                <p v-else class="empty-state">Experience details will be added here.</p>
            </section>

            <section id="projects" class="section section-tinted" aria-labelledby="projects-heading">
                <div class="shell">
                    <div class="section-heading">
                        <div><p class="section-kicker"><span>04</span> / SELECTED WORK</p><h2 id="projects-heading">Ideas brought <em>to life.</em></h2></div>
                        <p>A selection of projects across different industries, built to solve real problems.</p>
                    </div>
                    <div v-if="projectData.length" class="project-grid">
                        <article v-for="(project, index) in projectData" :key="project.uuid || project.title || index" class="project-card interactive-card" @pointermove="moveCardHighlight" @pointerleave="clearCardHighlight">
                            <div class="project-image">
                                <img v-if="project.image" :src="project.image" :alt="`${project.title} project preview`" loading="lazy">
                                <span v-else class="project-placeholder" aria-hidden="true">&lt; / &gt;</span>
                                <span class="project-number">{{ String(index + 1).padStart(2, '0') }}</span>
                            </div>
                            <div class="project-body">
                                <div class="project-title-row"><h3>{{ project.title }}</h3><span aria-hidden="true">↗</span></div>
                                <p>{{ project.description }}</p>
                                <a v-if="externalUrl(project.link)" class="text-link" :href="externalUrl(project.link)" target="_blank" rel="noopener noreferrer">Explore project <span aria-hidden="true">↗</span><span class="sr-only">: {{ project.title }}</span></a>
                            </div>
                        </article>
                    </div>
                    <p v-else class="empty-state">Project details will be added here.</p>
                </div>
            </section>

            <section id="contact" class="section shell" aria-labelledby="contact-heading">
                <div class="contact-panel">
                    <div class="contact-copy">
                        <p class="section-kicker"><span>05</span> / GET IN TOUCH</p>
                        <h2 id="contact-heading">Have something <em>in mind?</em></h2>
                        <p>Whether it's a project, an opportunity or just a conversation, I'd love to hear from you.</p>
                        <div v-if="socialLinks.length" class="contact-social"><a v-for="link in socialLinks" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer">{{ link.label }} <span aria-hidden="true">↗</span></a></div>
                    </div>
                    <form class="contact-form" @submit.prevent="sendMsg">
                        <div class="form-row">
                            <label for="contact-name">Name<input id="contact-name" v-model.trim="fullname" name="name" autocomplete="name" required placeholder="Your name"></label>
                            <label for="contact-email">Email<input id="contact-email" v-model.trim="email" name="email" type="email" autocomplete="email" required placeholder="you@example.com"></label>
                        </div>
                        <label for="contact-message">Message<textarea id="contact-message" v-model.trim="userMessage" name="message" rows="4" required placeholder="Tell me a little about your idea"></textarea></label>
                        <button class="button button-primary" type="submit" :disabled="loading">{{ loading ? 'Sending…' : 'Send message' }} <span aria-hidden="true">↗</span></button>
                        <p v-if="contactMessage" class="form-feedback" :class="{ 'is-error': contactError }" role="status">{{ contactMessage }}</p>
                    </form>
                </div>
            </section>
        </main>
        <footer class="site-footer shell"><span>© {{ new Date().getFullYear() }} {{ bio.name }}. Built with care.</span><a href="#home">Back to top <span aria-hidden="true">↑</span></a></footer>
    </div>
</template>

<script>
import ErrandBoy from '../service/errandBoy'
import wowlanding from '../assets/image/wowcatholic.png'
import amabillslanding from '../assets/image/amabills-landing.png'
import harvestadmin from '../assets/image/harvestpadadmin.jpg'
import portrait from '../assets/image/gabby.png'

export default {
    data() {
        return {
            menuOpen: false,
            portrait,
            loadError: false,
            sampleSkills: true,
            skillIcons: ['pi pi-desktop', 'pi pi-server', 'pi pi-database', 'pi pi-users'],
            bioData: [{ name: 'Gabriel Jonah', position: 'Software Engineer', overview: 'I build usable, functional software with clean, reusable code and a focus on solving real problems.' }],
            aboutData: [{ about: 'I’m a full-stack software engineer who enjoys learning, improving existing systems and using technology to solve everyday problems.' }],
            skillData: [
                { title: 'Frontend', tools: 'HTML, CSS, JavaScript, Vue.js, Handlebars, Embedded JavaScript' },
                { title: 'Backend & APIs', tools: 'API design, Business logic, Authentication, Integrations' },
                { title: 'Database & Storage', tools: 'Data modeling, Database design, Queries, Data integrity' },
                { title: 'Team Leadership', tools: 'Team collaboration, Mentoring, Code reviews, Planning' },
            ],
            experienceData: [{ company: '6thgenerations Capital', position: 'Full Stack Developer', location: 'Remote', functions: 'Designed database architectures and backend business processes for web applications.' }],
            projectData: [
                { image: wowlanding, title: 'Wowcatholic', description: 'A social platform connecting Catholics, priests, religious communities and parishes.' },
                { image: amabillslanding, title: '360 Corporation', description: 'An enterprise resource planning solution for managing everyday business operations online.' },
                { image: harvestadmin, title: 'HarvestPad Catholic App', description: 'A financial technology solution for Catholic parishes and parishioners to support harvest and bazaar activities.' },
            ],
            loading: false,
            fullname: '',
            email: '',
            userMessage: '',
            contactMessage: '',
            contactError: false,
        }
    },
    computed: {
        bio() {
            return this.bioData[0] || { name: 'Gabby', position: 'Software Engineer', overview: 'I build usable, functional software with clean, reusable code and a focus on solving real problems.' }
        },
        socialLinks() {
            return [
                { label: 'LinkedIn', url: this.externalUrl(this.bio.linkedin) },
                { label: 'GitHub', url: this.externalUrl(this.bio.github) },
                { label: 'Twitter', url: this.externalUrl(this.bio.twitter) },
                { label: 'Stack Overflow', url: this.externalUrl(this.bio.stack_overflow) },
            ].filter(link => link.url)
        },
    },
    mounted() {
        this.loadSection('public-bio', 'bioData')
        this.loadSection('public-about', 'aboutData')
        this.loadSection('public-skills', 'skillData')
        this.loadSection('public-experiences', 'experienceData')
        this.loadSection('public-projects', 'projectData')
    },
    methods: {
        moveCardHighlight(event) {
            if (event.pointerType === 'touch') return
            const card = event.currentTarget
            const bounds = card.getBoundingClientRect()
            card.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
            card.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
        },
        clearCardHighlight(event) {
            event.currentTarget.style.removeProperty('--pointer-x')
            event.currentTarget.style.removeProperty('--pointer-y')
        },
        skillTools(tools) {
            return typeof tools === 'string' ? tools.split(',').map(tool => tool.trim()).filter(Boolean) : []
        },
        async loadSection(endpoint, field) {
            try {
                const response = await ErrandBoy.listPublicRecord(endpoint)
                if (!Array.isArray(response?.data?.data)) {
                    throw new Error(`Could not load ${endpoint}`)
                }
                if (field === 'skillData') {
                    if (!response.data.data.length) return
                    this.sampleSkills = false
                }
                this[field] = response.data.data
            } catch (error) {
                console.error(`Unable to load ${endpoint}:`, error)
                this.loadError = true
            }
        },
        externalUrl(value) {
            if (typeof value !== 'string' || !value.trim()) return null
            try {
                const url = new URL(value.trim())
                return ['http:', 'https:'].includes(url.protocol) ? url.href : null
            } catch {
                return null
            }
        },
        formatDate(value) {
            const date = new Date(value)
            return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date)
        },
        async sendMsg() {
            if (!this.fullname || !this.email || !this.userMessage || this.loading) return
            this.loading = true
            this.contactMessage = ''
            this.contactError = false
            try {
                const response = await ErrandBoy.contactMe('sendme', { fullname: this.fullname, email: this.email, message: this.userMessage })
                if (!response || response.status < 200 || response.status >= 300 || !response.status) {
                    throw new Error(response?.response?.data?.message || 'Unable to send your message.')
                }
                this.fullname = ''
                this.email = ''
                this.userMessage = ''
                this.contactMessage = 'Thanks for reaching out. Your message has been sent.'
            } catch (error) {
                console.error('Unable to send contact message:', error)
                this.contactError = true
                this.contactMessage = 'Your message could not be sent. Please try again.'
            } finally {
                this.loading = false
            }
        },
    },
}
</script>

<style scoped>
@import './Profile.css';
</style>
