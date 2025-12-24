import {GetCurrentDateTime} from "../../../utilities/wrapper/GetCurrentDateTime"
export const CreateNewTechnicalMcqTestPageData = {
    technicalMcqTestNameData:`TechnicalMcq_${GetCurrentDateTime()}`,
    technicalMcqTestDescriptionData:"This is for testing purpose",
    technicalMcqTestNumberOfQuestionsData:10,
    technicalMcqTestTimePerQuestionData:60,
    technicalMcqTestSkillData:`playwright_${GetCurrentDateTime()}`,
}

