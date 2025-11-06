const DEFAULT_BASE_URL = "https://api.eu-west-2.emed.com"
const BASE_URL = `${__ENV.BASE_URL ?? DEFAULT_BASE_URL}`

const config = {
  baseUrl: BASE_URL,
  serviceUrls: {
    platform: `${BASE_URL}/platform-services`,
    pi: `${BASE_URL}/platform-integrations`,
    graphius: `${BASE_URL}/graphius`
  },

  auth: {
    service: {
      PI: __ENV.AUTH_TOKEN
    },
    patientTokens: {
      patient_1: __ENV.PATIENT_1_AUTH_TOKEN
    }
  }

}

export { config }
