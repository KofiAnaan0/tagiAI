import { ApproachType } from "@/types/approachType";
import JobMatching from "@/public/approach/jobMatching.png";
import Resume from "@/public/approach/Resume.png";
import Response from "@/public/approach/Response.png";

export const approachData: ApproachType[] = [
	{
		id: 1,
		title: "AI-Powered Job Matching & Application Automation",
		description:
			"Save hours every week by letting Tagi AI find high-fit jobs, tailor your resume, and submit applications automatically—so you focus on preparing for interviews, not searching.",
		imageUrl: JobMatching,
	},
	{
		id: 2,
		title: "ATS-Optimized Resumes & Personalized Cover Letters",
		description:
			"Get past the resume black hole with AI-crafted applications designed to beat automated filters and grab recruiters’ attention—dramatically increasing your chances of landing interviews.",
		imageUrl: Resume,
	},
	{
		id: 3,
		title: "Automated Follow-Ups That Keep You Top of Mind",
		description:
			"Get past the resume black hole with AI-crafted applications designed to beat automated filters and grab recruiters’ attention—dramatically increasing your chances of landing interviews.",
		imageUrl: Response,
	},
];
