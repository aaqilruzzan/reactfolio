import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

import NavBar from "../components/common/navBar";
import Footer from "../components/common/footer";
import Logo from "../components/common/logo";
import Socials from "../components/about/socials";

import INFO from "../data/user";
import SEO from "../data/seo";

import "./styles/about.css";
//deploy trigger
const About = () => {
	useEffect(() => {
		window.scrollTo(0, 0);
	}, []);

	const currentSEO = SEO.find((item) => item.page === "about");

	return (
		<React.Fragment>
			<Helmet>
				<title>{`About | ${INFO.main.title}`}</title>
				<meta name="description" content={currentSEO.description} />
				<meta
					name="keywords"
					content={currentSEO.keywords.join(", ")}
				/>
			</Helmet>

			<div className="page-content">
				<NavBar active="about" />
				<div className="content-wrapper">
					<div className="about-container">
						<div className="about-main">
							<div className="about-right-side">
								<div className="title about-title">
									{INFO.about.title}
								</div>

								<div className="subtitle about-subtitle space-y-6">
									<div>
										<div className="font-semibold text-gray-800">
											Associate Software Engineer @ OnCoor Inc.
										</div>
										<div className="text-sm text-gray-500 mb-2">
											April 2026 – Present
										</div>
										<ul className="list-disc list-inside space-y-1.5">
											<li>
												Partnered with stakeholders to scope and build enterprise analytics and reporting modules for a large-scale MDM platform.
											</li>
											<li>
												Built React, TypeScript, MUI, Redux Toolkit, and AG Grid Enterprise UIs featuring SSRM, pivot tables, calculated columns, and dynamic KPIs.
											</li>
											<li>
												Engineered multi-tenant, schema-scoped NestJS (Objection.js, Knex) services and cross-dialect SQL query engines across PostgreSQL, SQL Server, and SAP HANA.
											</li>
											<li>
												Delivered multi-source ETL, deduplication, and DQM workflows end-to-end from schema modeling and API design to production.
											</li>
											<li>
												Accelerated velocity via AI-assisted workflows, authoring custom agent skills, guardrails, and MCP integrations (PostgreSQL, Chrome DevTools) for NestJS scaffolding and automated browser verification.
											</li>
										</ul>
									</div>

									<div>
										<div className="font-semibold text-gray-800">
											Trainee Software Engineer (Full-Time) @ Echonlabs Pvt. Ltd.
										</div>
										<div className="text-sm text-gray-500 mb-2">
											April 2024 – April 2025
										</div>
										<ul className="list-disc list-inside space-y-1.5">
											<li>
												Collaborated with clients to clarify requirements and ship scalable ERP and multi-tenant SaaS InsureTech features (Angular, NestJS, MongoDB).
											</li>
											<li>
												Resolved client-reported production issues, led modular architecture upgrades, and automated releases via GitLab CI/CD pipelines.
											</li>
										</ul>
									</div>

									<div>
										<div className="font-semibold text-gray-800">
											Software Engineer Intern (Part-Time) @ Win Authority LLC
										</div>
										<div className="text-sm text-gray-500 mb-2">
											November 2023 – April 2024
										</div>
										<ul className="list-disc list-inside space-y-1.5">
											<li>
												Worked with legal stakeholders to scope and build a custom web app and CMS (React.js, Next.js, MongoDB) from discovery to production.
											</li>
											<li>
												Iterated on client feedback to deliver responsive, modular full-stack UIs through collaborative GitHub workflows.
											</li>
										</ul>
									</div>
								</div>

								<h2 className="mb-2 mt-4 text-lg font-semibold dark:text-gray-500">
									Skills:
								</h2>
								<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 text-gray-500 dark:text-gray-500">
									<ul className="space-y-1 list-disc list-inside">
										<li>TypeScript, JavaScript, Python</li>
										<li>React, Next.js, Angular, AG Grid</li>
										<li>Node.js, NestJS, FastAPI, Flask</li>
										<li>PostgreSQL, SQL Server, SAP HANA</li>
										<li>MongoDB, Prisma, Objection.js, Knex</li>
										<li>RESTful APIs &amp; System Integration</li>
										<li>Data Modeling, ETL &amp; DQM Pipelines</li>
									</ul>
									<ul className="space-y-1 list-disc list-inside">
										<li>LLM &amp; RAG (OpenAI, LangChain, FAISS)</li>
										<li>AI-First Dev (Agent Skills, MCP)</li>
										<li>Multi-Tenant SaaS Architecture</li>
										<li>AWS (EC2, RDS, S3, Cognito, API GW)</li>
										<li>Git, GitHub &amp; GitLab CI/CD</li>
										<li>Client Discovery &amp; Scoping</li>
										<li>End-to-End Production Ownership</li>
									</ul>
								</div>
							</div>

							<div className="about-left-side">
								<div className="about-image-container">
									<div className="about-image-wrapper">
										<img
											src="../challenges.jpg"
											alt="challenges"
											className="about-image"
										/>
									</div>
								</div>

								<div className="about-socials">
									<Socials />
								</div>
							</div>
						</div>
						<div className="about-socials-mobile">
							<Socials />
						</div>
					</div>
					<div className="page-footer">
						<Footer />
					</div>
				</div>
			</div>
		</React.Fragment>
	);
};

export default About;
