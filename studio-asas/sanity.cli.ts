import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: '3awllh8o',
    dataset: 'production'
  },
  deployment: {
    appId: 'mpetjngq9q5wzvkfeajjasml',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
