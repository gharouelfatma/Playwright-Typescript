import { LoginPageData } from "../../pages/pageData/LoginPageTestData";

export function getCredentials(email: string, password: string): { actualEmail: string, actualPassword: string } {
    let actualEmail: string, actualPassword: string;

    if (email === 'emailSuperAdmin' && password === 'passwordSuperAdmin') {
        actualEmail = LoginPageData.superAdmin.email;
        actualPassword = LoginPageData.superAdmin.password;
    } else if (email === 'emailCompanyAdmin' && password === 'passwordCompanyAdmin') {
        actualEmail = LoginPageData.company.email;
        actualPassword = LoginPageData.company.password;
    } else if (email === 'emailSoloRecruiter' && password === 'passwordSoloRecruiter') {
        actualEmail = LoginPageData.soloRecruiter.email;
        actualPassword = LoginPageData.soloRecruiter.password;
    } else if (email === 'emailCandidate' && password === 'passwordCandidate') {
        actualEmail = LoginPageData.candidate.email;
        actualPassword = LoginPageData.candidate.password;
    }

    return { actualEmail, actualPassword };
}