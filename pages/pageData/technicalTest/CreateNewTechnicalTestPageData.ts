import { CreateNewTechnicalMcqTestPageData } from "./CreateNewTechnicalMcqTestPageData";
import { CreateNewTopicPageData } from "./CreateNewTopicPageData";
import { GetCurrentDateTime } from "../../../utilities/wrapper/GetCurrentDateTime";

export const CreateNewTechnicalTestPageData = {
    technicalTestNameData: `Dev Test Tech_${GetCurrentDateTime()}`,
    technicalTestDescriptionData: "This is for testing purpose",
    technicalTestTypeDropDownData: "MCQ and Coding",
    technicalTestLevelDropDownData: "Beginner",
    technicalTestCodingDropDownData: CreateNewTopicPageData.topicNameData,
    technicalTestCodingCoeficientData: 2,
    technicalTestMcqDropDownData: CreateNewTechnicalMcqTestPageData.technicalMcqTestNameData,
    technicalTestMcqCoeficientData: 2,

}

