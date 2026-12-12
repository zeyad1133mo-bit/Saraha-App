import {MailjetProvider} from '../../pkg/email/mailjet.js'
import {env}  from '../config/env.js'


export const mailjetProvider = new MailjetProvider({
    apiKey : env.mailjet.apiKey,
    apiSecret : env.mailjet.apiSecret,
    fromEmail: env.mailjet.fromEmail,
    formName: env.mailjet.fromName
})


