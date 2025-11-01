import type { Portfolio } from "@/lib/types";

const PORTFOLIO_DATA: Portfolio = {
	name: "Jai P. Sarin",
	headline: "Aspiring Innovator | Full-Stack Developer | AI Enthusiast",
	// A 
	bio: "A results-driven computer science student at UCLA with a passion for building disruptive, scalable, and user-centric applications. Eager to leverage modern technologies to solve real-world problems and drive impactful change. Currently seeking high-growth internship opportunities for Summer 2027.",

	// Your contact email
	email: "jpsarin25@g.ucla.edu",

	// Add your links here
	// Supported icons: 'GitHub', 'LinkedIn', 'Twitter', 'Blog'
	links: [
		{ name: "GitHub", url: "https://github.com/jsarin759" },
		{ name: "LinkedIn", url: "https://www.linkedin.com/in/jai-sarin-830a04290/" },
		{ name: "Twitter", url: "https" },
		// { name: "Blog", url: "https://yourblog.com" },
	],

	// Add your skills here
	skills: [
		"Python", "C++", "Java", "SQL", "HTML/CSS", "Full-Stack Development", 
		"Problem-Solving", "Time Management", "Critical Thinking", "Research", "Presentation", "Collaboration"
	],

	// Add your projects here
	projects: [
		{
			title: "Trackify",
			description: "A full-stack web app to track assignments and manage coursework using Flask, HTML/CSS, JavaScript, SQL, and Jinja. Features include user authentication, visual analytics, and personalized dashboards.",
			stack: ["Flask", "HTML/CSS", "Javascript", "SQL", "Jinja"],
			githubLink: "https://github.com/jsarin759/CS50x/tree/main/Final_Project",
			liveLink: "",
		}/*,
		{
			title: "VibeCheck",
			description: "A mobile-first social app that uses sentiment analysis to curate positive news feeds. Leveraged serverless functions for infinite scalability and low-cost operation.",
			stack: ["React Native", "Firebase", "Google Cloud Functions", "NLP.js"],
			githubLink: "",
			liveLink: "",
		},
		{
			title: "AlgoVisualizer",
			description: "A web-based tool for visualizing complex data structures and algorithms, built to help students (like me) understand core CS concepts in an interactive way.",
			stack: ["TypeScript", "React", "D3.js"],
			githubLink: "",
			liveLink: "",
		},*/
	],

	// Add your experience here
	experience: [
		{
			role: "Engineering Intern",
			company: "Elite Robotics Engineering Inc.",
			date: "Summer 2023",
			location: "Camarillo, CA (Onsite)",
			description: "Constructed enclosures to protect users from a robot arm designed to pick up and organize small objects.\nCollected data from 300+ trials to evaluate the robot's accuracy in performing its assigned task."
		},
		{
			role: "Engineering Intern",
			company: "Kinamed Inc.",
			date: "Summer 2022",
			location: "Camarillo, CA (Onsite)",
			description: "Printed and assembled 20+ 3D models of the tibia for use in educating salespeople and surgeons.\nUsed 3D modeling software (SolidWorks) to create unique designs"
		}/*,
		{
			role: "Teaching Assistant - Intro to CS",
			company: "[Your University]",
			date: "Jan 202X - May 202X",
			location: "[Your University]",
			description: "Mentored 50+ students, held office hours, and graded assignments for foundational computer science concepts. Received a 95% positive feedback rating from students."
		}*/
	],

	// Add any education or awards
	education: [
		{
			degree: "B.S. in Computer Science (In Progress)",
			institution: "UCLA",
			date: "Expected Graduation June 2029",
			note: ""
		}/*,
		{
			degree: "Best 'Vibe' Hack",
			institution: "[Some Hackathon]",
			date: "Fall 202X",
			note: "Awarded for the project with the slickest UI and best pitch."
		}*/
	]
};

export default PORTFOLIO_DATA;