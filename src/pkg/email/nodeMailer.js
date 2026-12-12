import nodemailer from "nodemailer";

export class NodeMailerProvider {
    constructor(config) {
        this.client = nodemailer.createTransport({
            host : config.host,
            port : config.port,
            secure : false,
            auth : {
                user : config.user,
                pass : config.pass
            }
        });
        this.fromName = config.fromName;
        this.fromEmail = config.fromEmail;
    }

    async sendMail(email, subject, html) {
        await this.client.sendMail({
            from: {
                name: this.fromName,
                address: this.fromEmail,
            },
            to: email,
            subject: subject,
            html: html,
        });
    }
}
