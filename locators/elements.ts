
export const elements = {
    // LoginPageHirecue.ts
    loginEmailInput: "//input[@placeholder='Type Your Email Address']",
    loginPasswordInput: "//input[@placeholder='Password']",
    loginButton: "button[type='submit']",

    //Logout section css selector for profile => div[class^='empty-avatar']
    profileDropdownLocator: "//div[starts-with(@class,'empty-avatar')]",
    logoutLinkLocator: "//a[normalize-space()='Logout']",

    //HomePageHirecue.ts
    jobMenuLocator: "//span[normalize-space()='Jobs']",
    jobProfileSubmenuLocator: "//a[normalize-space()='Job Profile']",
    jobRoleSubmenuLocator: "//a[normalize-space()='Job Role']",
    dashboardRoleTextLocator: "(//span[@class='text-primary d-block mb-4'])[1]",
    homePageLocator: "//img[@class=\"brand-title\"]",
    personalityMenuLocator: "//span[normalize-space()='Personality']",
    personalitySubmenuLocator: "//a[@href='/personality-test']",


    //JobProfileList.ts
    addProfileButtonLocator: "//a[normalize-space()='Add Profile']",

    //JobRoleList.ts
    addNewJobRoleButtonLocator: "//a[normalize-space()='Add New Job']",
    searchjobRoleByTitleLocator: "",

    //PersonalityTestList.ts
    AddNewPersonalityTestButtonLocator: "//a[normalize-space()='Add New Test']",
    searchPersonalityTestTitleLocator: "//input[@id='formBasicSearch']",

    //UploadTemplatePersonalityTestPage.ts 
    uploadTemplatePersonalityTestLocator: "//input[@type='file']",
    uploadFilePersonalityTestLocator: "//button[normalize-space()='Upload']",


    //CreateNewJobProfile.ts 
    jobProfileTitleLocator: "//input[@placeholder=' Title']",
    jobProfileDescriptionLocator: "//textarea[@placeholder=' Job Description']",
    requiredQualificationsLocator: "(//div[contains(@class,'css-19bb58m')])[1]",
    inputQualificationsLocator: "#react-select-2-input",
    addQualificationsTextBoxLocator: "(//input[@class='form-control'])[1]",
    addQualificationsButtonLocator: "//i[@class='fas fa-plus']",
    profileLanguageLocator: "(//div[contains(@class,'css-19bb58m')])[2]",
    inputProfileLanguagesLocator: "#react-select-3-input",
    profileTechnicalTestLocator: "(//div[contains(@class,'css-19bb58m')])[4]",
    profilePsychotechnicalTestLocator: "(//div[contains(@class,'css-19bb58m')])[5]",
    profilePersonalityTestLocator: "(//div[contains(@class,'css-19bb58m')])[6]",
    profileApplyNowLocator: "//button[normalize-space()='Post Now!']",
    saveChangesLocator: "//button[normalize-space()='Save Changes']",
    searchjobProfileByTitleLocator: "//input[@id='formBasicSearch']",

    jobProfileCreatedLocator: "//div[@class='card-title h5']",
    alertJobProfileCreatedOrUpdatedLocator: "//div[@class='swal-text']",
    alertJobRoleCreated: "//div[@class='swal-text']",
    okButtonValidationLocator: "body > div.swal-overlay.swal-overlay--show-modal > div > div.swal-footer > div > button",

    //CreateNewJobRole .ts
    jobRoleTitleLocator: "//input[@placeholder=' Title']",
    jobRoleDescriptionLocator: "//textarea[@placeholder=' Job Description']",
    jobRoleTypeLocator: "(//div[@class=' css-19bb58m'])[2]",
    scoreJobRoleLocator: "//input[@placeholder='Score in %']",
    salaryJobRoleLocator: "//textarea[@placeholder='Offred Salary']",
    experienceJobRoleLocator: "(//div[@class=' css-19bb58m'])[3]",
    deadlineJobRoleLocator: "//input[@type='date']",
    countryJobRoleLocator: "(//div[@class=' css-19bb58m'])[4]",
    addProfileLocator: "(//div[@class=' css-19bb58m'])[5]",
    typeOfQualificationsLocator: "(//div[@class=' css-19bb58m'])[6]",
    publishJobRoleLocator: "//button[@type='submit']",

    //CreateNewPersonalityTest.ts 
    personalityTestTitleLocator: "//input[@placeholder='Test Title']",
    personalityTestDescriptionLocator: "//textarea[@placeholder=' Test Description']",
    submitPersonalityTestLocator: "//button[normalize-space()='Post Now!']",
    alertPersonalityTestLocator: "//div[@class='swal-text']",
    submitPersonalityTestAlertButtonLocator: "//button[normalize-space()='OK']",
    viewDetailspersonalityTest: "(//a[@class='test-details-link'])[1]",

    //super admin space
    dashboardAdminSubmenu: "//a[normalize-space()='Admin dashboard']",
    pendingUsersSubmenu: "//a[normalize-space()='Pending users']",
    searchBarPendingUsersLocator: 'input.input-search:nth-of-type(1)',
    iconValidationRecruiter: 'tr:has-text("gharouelfatima@a89dmdo2.mailosaur.net") .btn.btn-primary.shadow.btn-xs.sharp.me-2 >> nth=0',
    canidateIconValidation: "tr:has-text('hirecueCandidat@a89dmdo2.mailosaur.net') .btn.btn-primary.shadow.btn-xs.sharp.me-2 >> nth=0",
    subscribeNowSoloStarterButtonLocator: "body > div.fade.modal.show > div > div > div.modal-body > div > div:nth-child(3) > div > div > button",
    subscriptionPriceInputLocator: "//*[@id='subscriptionPrice']",
    alertUserValidation: "body > div.swal-overlay.swal-overlay--show-modal > div > div.swal-text",
    submitSubscriptionButtonLocator: "body > div:nth-child(7) > div > div > div.modal-footer > button.btn.btn-primary",


    /******************** send candidature candidat */
    candidatesLink: "//span[normalize-space()='Candidates']",
    sendCandidatureLink: "//a[normalize-space()='Send us your CV']",
    uploadFileButton: "//input[@type='file']",
    fullName_Candidat: "input[name='fullname']",
    email_Candidat: "//input[@name='email']",
    dropDownJobRoleSelection: "#jobRoleName",
    checkSelectionButton: "//div[@class='card-body']//div[@class='input-group']/button",
    submitUploadButton: "//button[contains(text(), 'Upload')]",

    /**********************Souscription SoloRecruiter  */
    signUpButtonLocator: "//a[normalize-space()='Sign up']",
    firstnameLocator: "//*[@id='root']/div/div/div[2]/div/div/div/div/div/div/form/div[1]/div[1]/div/input",
    lastnameLocator: "//*[@id='root']/div/div/div[2]/div/div/div/div/div/div/form/div[1]/div[2]/div/input",
    emailSignUpLocator: "//*[@id='root']/div/div/div[2]/div/div/div/div/div/div/form/div[2]/input",
    emailSignInLocator: "//*[@id='sign-in']/form/div[1]/div/input",
    passwordUpLocator: "//*[@id='root']/div/div/div[2]/div/div/div/div/div/div/form/div[3]/div/input",
    passwordInLocator: "//*[@id='sign-in']/form/div[2]/div/input",
    submitSuscriptionLocator: "//button[normalize-space()='Sign me up']",
    signInButtonLocator: "button[type='submit']",
    soloRoleButton: "//button[text()='Solo']",
    recruiterRole: "//button[text()='Recruiter']",
    candidateRole: "//button[text()='Candidate']",
    alertSuccessRegistration: "//*[@id='root']/div/div/div/div/div/div/div/div/div/div[3]/h2",
    emailAccountVerifiedLocator: "//*[@id='example']/tbody/tr/td[4]/strong",

    jobsTestsSubMenu: "//a[contains(text(),'Jobs test')]",
    jobTestsDetails: "a[href='/JobRoleTests/7']:first-of-type",


    //*[@id="example"]/tbody/tr[2]/td[8]/div/a[1]
    //*[@id="example"]/tbody/tr[1]/td[8]/div/a[1]


    /*****************Souscription Entreprise***************************/
    companyRoleButtonLocator: "//*[@id='root']/div/div/div/div/div/div/div/div/div/button[2]",
    companyNameInputLocator: "//*[@id='companyName']",
    companyNumberOfUsersLocator: "//*[@id='numberOfUsers']",
    submitCompanyButtonLocator: "//*[@id='root']/div/div/div/div/div/div/div/div/div/form/div[4]/button",
    iconValidationEntreprise: 'tr:has-text("techSolutions@a89dmdo2.mailosaur.net") .btn.btn-primary.shadow.btn-xs.sharp.me-2 >> nth=0',


};