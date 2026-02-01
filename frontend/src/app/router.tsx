import { createBrowserRouter } from "react-router-dom";

import StartEvaluation from "../pages/StartEvaluation";
import QuestionScreen from "../pages/QuestionScreen";
import EvaluatingScreen from "../components/EvaluatingScreen";
import ResultSummary from "../pages/ResultSummary";
import DetailedReport from "../pages/DetailedReport";

export const router = createBrowserRouter([
  { path: "/", element: <StartEvaluation /> },
  { path: "/question", element: <QuestionScreen /> },
  { path: "/evaluating", element: <EvaluatingScreen /> },
  { path: "/result", element: <ResultSummary /> },
  { path: "/report", element: <DetailedReport /> }
]);
