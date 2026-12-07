# profile
A personal profile portfolio

## Configuration

Set `VITE_RESOURCES_API_URL` and `VITE_AUTH_API_URL` in `.env`, using the
resources and authentication API base URLs respectively. Both URLs must end
with `/`. Copy `.env.example` when setting up a new environment, and configure
the same variables in your deployment environment. Restart Vite after changing
them. Vite embeds `VITE_` variables in the browser bundle, so these URLs remain
public and must not contain credentials.

The public portfolio reads its bio, about, skills, experience and projects from
the existing API. These sections can be managed through the existing admin
dashboard. If the API is unavailable, the page displays the bundled content and
an availability notice. Add full `https://` URLs to project and social profile
links in the API to show them on the portfolio.

The hero portrait is `src/assets/image/profile-portrait.jpeg`; replace this file
to update the image. In the skills dashboard, use each skill's "Tools used"
field for a comma-separated list (for example, `HTML, CSS, Vue.js`). Each tool
appears as a tag in its skill category; the skill summary is still displayed.
When no skill records are available, the four skill cards show labelled sample
content. Replace it with accurate skill categories using the dashboard.

The contact form sends messages to the existing `sendme` endpoint. A running
API is required to send messages.

## API Documentation
https://documenter.getpostman.com/view/11931995/2s8YmPt1vS
