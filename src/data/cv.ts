export const profile = {
	name: "Aleksa Milojković",
	headline: "Full-stack and mobile software engineer in Niš, Serbia.",
	location: "Niš, Serbia",
	summary:
		"Experienced and hardworking Full-Stack and Mobile Software Engineer with a strong background in delivering production-ready applications and leveraging edge services. Proficient across the stack with React, React Native, Angular, Kotlin, and Express. Experienced in managing complex data environments using MySQL, MSSQL, CockroachDB, and MongoDB. Passionate about DevOps and developer productivity.",
	availability: "Open to full-time roles",
};

export const contact = {
	email: "aleksa.milojkovic.bs99@gmail.com",
	phone: "+381 65 516 9135",
	linkedin: "https://www.linkedin.com/in/aleksa-milojkovic-629bb1439",
	github: "https://github.com/AleksaMilojkovic17252",
};

export interface ExperienceProject {
	title: string;
	role: string;
	summary: string;
	stack: string[];
	highlights: string[];
}

export const experience = {
	company: "Accordia Group LLC",
	role: "Software Engineer",
	dates: "04.2023 – 06.2026",
	projects: [
		{
			title: "Hedge Fund Portfolio Management System",
			role: "Full-stack developer",
			summary:
				"Portfolio management web application for hedge fund managers to oversee their securities and orders, including ETL data extraction and FIX message processing.",
			stack: [
				"Angular v20",
				"TypeScript",
				".NET 9",
				"Grafana",
				"Selenium",
				"MS SQL",
				"MongoDB",
			],
			highlights: [
				"Upgraded and maintained the production application across both the Angular front end and the .NET back end.",
				"Built UI modules for displaying complex financial data using modern Angular capabilities (signals, RxJS).",
				"Developed a system for processing FIX messages.",
				"Created new .NET services and synchronisation scripts for updating the database.",
				"Collaborated directly with the client to identify their needs and requirements.",
				"Used Claude Code extensively and created custom skills; worked with the team to upgrade the project so it can be used easily with Claude Code, and to make Multica useful for the project.",
			],
		},
		{
			title: "ETF Basket Management System",
			role: "Full-stack developer",
			summary:
				"Platform built by a four-person team for a hedge fund to track and manage ETF baskets of fixed income instruments (bonds and mortgages), replacing a manual, spreadsheet-driven process.",
			stack: ["Angular", "TypeScript", "RxJS", "REST/OpenAPI", "Python"],
			highlights: [
				"Built the Angular front end, including the data views for baskets and instrument-level pricing.",
				"Integrated the ICE (Intercontinental Exchange) market data API and implemented the subscription layer that streams live prices to a web app and an Excel plugin in real time.",
				"Introduced automated OpenAPI document generation to keep the API contract in sync for consumers.",
				"Expanded automated test coverage for the new system and contributed to the CI/CD pipeline.",
				"Worked directly with the client to refine requirements around their existing trading workflow.",
				"Created the CLAUDE.md file and added Angular skills, and worked with the team to make the front-end code easily maintainable and upgradable by AI.",
			],
		},
		{
			title: "Universal Authentication System",
			role: "Full-stack developer",
			summary:
				"Authentication system replacing usernames and passwords with a distributed, zero-trust network that hides the user's identity, enhancing security and privacy.",
			stack: [
				"React",
				"Express",
				"Cloudflare Workers",
				"Node.js",
				"React Native",
				"Docker",
				"KV Namespaces",
				"MongoDB",
			],
			highlights: [
				"Upgraded and maintained the platform, building edge services on Cloudflare Workers for worldwide coverage.",
				"Developed the companion mobile authenticator app in React Native.",
				"Built CI/CD pipelines with GitHub Actions for automated testing, deployment and package publishing.",
				"Created and maintained public NPM packages and defined the Git branching strategy (GitLab Flow).",
				"Set up and maintained AWS servers.",
			],
		},
		{
			title: "Greek Island Tour Booking Platform",
			role: "Full-stack developer, team lead",
			summary:
				"Web application used by passengers on Greek island cruises to browse and request guided tours at their destinations, with the available offering driven by the ship's itinerary.",
			stack: ["PHP", "MySQL", "JavaScript", "Hostinger", "Linux"],
			highlights: [
				"Maintained and extended the legacy PHP/MySQL application in production, working in a team of three.",
				"Refactored legacy code and brought the codebase in line with the PHP version in use.",
				"Implemented a scheduled process driven by the ship timetable that updates the attractions database on arrival, so passengers see the tours available at the island they have docked at.",
				"Handled the DevOps side, including migrating the application and its services from the client's existing provider to team-managed infrastructure on Hostinger.",
			],
		},
		{
			title: "Employee Time Tracking and Reporting System",
			role: "Full-stack developer, team lead",
			summary:
				"Internal resource management platform for tracking employee time and project budgets, with performance analytics and a central hub for personnel data and employee responsibilities.",
			stack: [
				"React",
				"Express",
				"TypeScript",
				"Tailwind",
				"MySQL",
				"Sequelize",
				"Azure Pipelines",
			],
			highlights: [
				"Created and maintained the project, leading a small team and producing technical specifications and code documentation for onboarding developers.",
				"Built the React front end with TanStack Query and Tailwind, and an Express API with OpenAPI specifications, modelling the database with Sequelize.",
				"Implemented reporting on users and project budgets, including integrating Azure tasks into the reports.",
				"Created MCP servers that let AI summarise users' daily and weekly reports and help the team generate weekly reports.",
				"Handled tickets, delivered product updates and built the release pipelines.",
			],
		},
	] satisfies ExperienceProject[],
	internship: {
		company: "Accordia Group LLC",
		role: "Software Engineering Intern",
		dates: "05.2022 – 07.2022",
		summary:
			"Built “Mini Security Master”, a web application for stock securities and options: designed the database, built the .NET (C#) back end and the Angular front end.",
	},
};

export const projects = [
	{
		title: "ELK Stack with Packetbeat for network traffic analysis",
		dates: "11.2021 – 12.2021",
		description:
			"Set up the ELK stack (Elasticsearch, Logstash, Kibana) with Packetbeat to monitor the university’s network traffic, with dashboards for HTTP and TLS traffic. Course project for “Computer Network Design”.",
		stack: ["Elasticsearch", "Logstash", "Kibana", "Packetbeat"],
	},
	{
		title: "Android camping application",
		dates: "06.2022 – 09.2022",
		description:
			"Camping trip planner with live user locations and activities on OSM maps (“Android Development” course).",
		stack: ["Android", "OpenStreetMap"],
	},
	{
		title: "Mapping out Austria’s Public transportation system",
		dates: "03.2026 – 05.2026",
		description:
			"End-to-end geospatial pipeline over Austrian OpenStreetMap data: PostGIS spatial analysis, OGC API–Features endpoints behind a React/Leaflet client, and SUMO traffic simulation analysed with GeoPandas and MovingPandas to surface congestion and emission hot spots.",
		stack: [
			"PostGIS",
			"React",
			"Leaflet",
			"SUMO",
			"GeoPandas",
			"MovingPandas",
			"Python",
		],
	},
	{
		title: "Multimodal media player",
		dates: "07.2026 – 08.2026",
		description:
			"Built a fully offline Linux media controller in Python and PyQt, driven by hand gestures and voice. A custom 1D-CNN gesture model reached macro-F1 0.930 under leave-one-group-out validation, a grammar-constrained Vosk recogniser raised voice recognition from 78.6% to 100%, and the pipeline is covered by 197 tests.",
		stack: ["Python", "PyQt", "Vosk"],
	},
];

export const skills = [
	{
		category: "Languages",
		items: ["TypeScript", "JavaScript", "C#", "Python", "PHP", "Bash"],
	},
	{
		category: "Frontend",
		items: ["Angular", "React", "Tailwind", "Material UI", "SASS"],
	},
	{
		category: "Backend",
		items: ["Express", "Node.js", ".NET", "Cloudflare Workers", "Hono"],
	},
	{ category: "Mobile", items: ["React Native", "Kotlin", "Flutter"] },
	{
		category: "APIs",
		items: [
			"REST API design",
			"OpenAPI specification authoring and consumption",
		],
	},
	{
		category: "SQL databases",
		items: [
			"MySQL",
			"PostgreSQL",
			"MS SQL",
			"CockroachDB",
			"D1 Database",
			"Sequelize",
		],
	},
	{
		category: "NoSQL databases",
		items: ["Redis", "Cloudflare KV Namespaces", "MongoDB", "Elasticsearch"],
	},
	{ category: "Testing", items: ["Vitest", "Playwright", "Selenium"] },
	{
		category: "DevOps & tools",
		items: [
			"Git",
			"Docker",
			"CI/CD pipelines (GitHub Actions, Azure Pipelines, GitLab CI/CD)",
			"Linux server administration",
			"AWS",
		],
	},
	{
		category: "Ways of working",
		items: [
			"Agile / SCRUM",
			"Working independently, in small and medium-sized teams, and leading small teams",
		],
	},
];

export const education = [
	{
		school: "Faculty of Electronic Engineering, Niš",
		dates: "10.2025 – present",
		degree: "Master of Computer Science and Informatics",
		gpa: "GPA 10 / 10",
		description:
			"Focus on geospatial systems and mobile development. Master thesis: designing and implementing a GIS mobile application for biologists tracking butterfly populations in field research.",
	},
	{
		school: "Faculty of Electronic Engineering, Niš",
		dates: "10.2018 – 12.2023",
		degree: "Bachelor of Computer Science and Informatics",
		gpa: "GPA 9.3 / 10",
		description:
			"Focus on computer networks and back-end systems for web applications. Bachelor thesis: designing and implementing an artificial intelligence system for finding anomalies in computer network traffic.",
	},
];

export const certifications = [
	{
		title: "CCNA: Computer Networking, Cisco Academy, Niš",
		dates: "12.2022 – 05.2024",
	},
	{ title: "NDG Linux Essentials, Niš", dates: "12.2022 – 05.2023" },
];

export const languages = [
	{ language: "Serbian", level: "Native" },
	{ language: "English", level: "C1" },
	{ language: "German", level: "B1" },
];

export const additional = ["Driving licence, category B", "Member of Mensa"];

export const interests = [
	"Board games and card games",
	"Hiking",
	"Reading books",
];
