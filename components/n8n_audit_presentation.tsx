"use client";
import React, { useState } from "react";
import PrintablePresentation from "./printable-presentation";
import { usePdfExport } from "../hooks/use-pdf-export";
import {
  ChevronLeft,
  ChevronRight,
  Network,
  Brain,
  Users,
  FileSearch,
  GitBranch,
  CheckCircle,
  TrendingUp,
  Zap,
  Printer,
} from "lucide-react";

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { componentRef, handlePrint } = usePdfExport({
    documentTitle: "n8n-workflow-documentation",
  });

  const slides = [
    {
      title: "n8n Workflow Intelligence: Automated Audit & Documentation",
      subtitle:
        "From Complex Workflows to Actionable Insights and Clear Documentation",
      type: "title",
      icon: Zap,
    },
    {
      title: "The 'Black Box' Problem",
      content: [
        "n8n workflows become complex and hard to understand.",
        "Manual documentation is tedious, inconsistent, and quickly outdated.",
        "Auditing for risk, compliance, and efficiency is a manual, error-prone marathon.",
        "Business logic gets lost in technical details.",
        "Without clear visibility, improving workflows is a nightmare.",
      ],
      type: "bullets",
      icon: FileSearch,
    },
    {
      title: "Our Solution: Audit First, Then Document",
      subtitle: "A Multi-Agent System for Deep-Dive Analysis",
      content: [
        "Go beyond simple documentation. Perform a comprehensive, multi-lens audit of your workflow.",
        "Our lead agent first examines your workflow for structural, business, and organizational risks.",
        "It then assembles a custom team of specialist AI agents to investigate further.",
        "The result is a detailed audit report and clear, actionable documentation.",
      ],
      type: "bullets",
      icon: Brain,
    },
    {
      title: "System Architecture",
      type: "architecture",
      icon: GitBranch,
    },
    {
      title: "Phase 1: Workflow Ingestion",
      content: [
        "System reads n8n workflow JSON",
        "Parses nodes, connections, and configurations",
        "Extracts metadata and dependencies",
        "Prepares data for analysis",
      ],
      type: "bullets",
      icon: FileSearch,
      highlight: "Input: n8n workflow definition",
    },
    {
      title: "Phase 2: The Strategic Audit",
      type: "three-lens-audit",
      icon: Brain,
    },
    {
      title: "Phase 3: Assembling the Specialist Team",
      content: [
        "Based on the initial audit, the system creates a tailored team of specialist agents.",
        "Each specialist is given a precise mission and a set of targeted questions to answer.",
        "This ensures a deep, relevant, and efficient investigation.",
      ],
      type: "bullets",
      icon: Users,
      highlight: "Dynamic Agent Team Creation",
    },
    {
      title: "Meet the Agent Team",
      type: "agents",
      icon: Users,
    },
    {
      title: "Phase 4: Individual Audits",
      content: [
        "Each agent conducts focused analysis",
        "Business agents assess strategic alignment",
        "Technical agents evaluate implementation",
        "All agents generate detailed reports",
      ],
      type: "bullets",
      icon: CheckCircle,
      highlight: "Multi-dimensional analysis",
    },
    {
      title: "Phase 5: Synthesis",
      content: [
        "Synthesis agent collects all audit reports",
        "Identifies patterns and correlations",
        "Resolves conflicts and prioritizes findings",
        "Generates a unified intelligence package",
      ],
      type: "bullets",
      icon: TrendingUp,
      highlight: "From Data to Insight",
    },
    {
      title: "Key Benefits",
      type: "benefits",
      icon: Zap,
    },
    {
      title: "Your Intelligence Package",
      content: [
        "Comprehensive Audit Report: Detailed findings from the three-lens audit and specialist agents.",
        "Prioritized Recommendations: Actionable steps to improve security, efficiency, and reliability.",
        "Full Markdown Documentation: A clear, well-structured document explaining your workflow.",
        "Interactive Diagram: A visual map of your workflow's structure.",
        "Executive Summary: High-level insights for stakeholders.",
      ],
      type: "bullets",
      icon: CheckCircle,
    },
    {
      title: "How to Use It",
      type: "usecases",
      icon: Network,
    },
    {
      title: "Thank You",
      subtitle: "Questions?",
      type: "closing",
      icon: CheckCircle,
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  const renderSlide = (slide: any) => {
    const Icon = slide.icon;

    switch (slide.type) {
      case "title":
        return (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Icon className="w-24 h-24 mb-8 text-blue-600" />
            <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {slide.title}
            </h1>
            <p className="text-3xl text-gray-600">{slide.subtitle}</p>
          </div>
        );

      case "bullets":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            {slide.subtitle && (
              <p className="text-2xl text-gray-600 mb-8">{slide.subtitle}</p>
            )}
            {slide.highlight && (
              <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8">
                <p className="text-xl font-semibold text-blue-900">
                  {slide.highlight}
                </p>
              </div>
            )}
            <ul className="space-y-6">
              {slide.content.map((item: any, idx: number) => (
                <li key={idx} className="flex items-start">
                  <span className="text-blue-600 text-3xl mr-4">•</span>
                  <span className="text-2xl text-gray-700 leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        );

      case "architecture":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full max-w-4xl overflow-y-auto">
                <div className="flex flex-col space-y-0">
                  <div className="bg-blue-100 p-4 rounded-lg text-center">
                    <p className="text-xl font-semibold">n8n Workflow Input</p>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-1 h-12 bg-gray-400"></div>
                  </div>
                  <div className="bg-purple-100 p-4 rounded-lg text-center">
                    <p className="text-xl font-semibold">
                      Thinking Model (Planning)
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-1 h-10 bg-gray-400"></div>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-green-100 p-2 rounded-lg text-center">
                      <p className="text-lg font-semibold">Agent 1</p>
                      <p className="text-sm">Business</p>
                    </div>
                    <div className="bg-green-100 p-2 rounded-lg text-center">
                      <p className="text-lg font-semibold">Agent 2</p>
                      <p className="text-sm">Technical</p>
                    </div>
                    <div className="bg-green-100 p-2 rounded-lg text-center">
                      <p className="text-lg font-semibold">Agent N</p>
                      <p className="text-sm">Security</p>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-1 h-12 bg-gray-400"></div>
                  </div>
                  <div className="bg-orange-100 p-4 rounded-lg text-center">
                    <p className="text-xl font-semibold">Synthesis Agent</p>
                  </div>
                  <div className="flex justify-center">
                    <div className="w-1 h-12 bg-gray-400"></div>
                  </div>
                  <div className="bg-blue-100 p-6 rounded-lg text-center">
                    <p className="text-xl font-semibold">
                      Comprehensive Audit Report
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case "agents":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            <div className="grid grid-cols-2 gap-6 flex-1">
              <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                <h3 className="text-2xl font-bold mb-4 text-blue-900">
                  Business Agents
                </h3>
                <ul className="space-y-2 text-lg">
                  <li>• Process efficiency analyzer</li>
                  <li>• ROI assessment specialist</li>
                  <li>• Strategic alignment reviewer</li>
                  <li>• Stakeholder impact analyst</li>
                </ul>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
                <h3 className="text-2xl font-bold mb-4 text-purple-900">
                  Technical Agents
                </h3>
                <ul className="space-y-2 text-lg">
                  <li>• Code quality inspector</li>
                  <li>• Performance optimizer</li>
                  <li>• Security auditor</li>
                  <li>• Architecture reviewer</li>
                </ul>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                <h3 className="text-2xl font-bold mb-4 text-green-900">
                  Integration Agents
                </h3>
                <ul className="space-y-2 text-lg">
                  <li>• API connection validator</li>
                  <li>• Data flow analyzer</li>
                  <li>• Error handling reviewer</li>
                  <li>• Dependency checker</li>
                </ul>
              </div>
              <div className="bg-orange-50 p-6 rounded-lg border-2 border-orange-200">
                <h3 className="text-2xl font-bold mb-4 text-orange-900">
                  Compliance Agents
                </h3>
                <ul className="space-y-2 text-lg">
                  <li>• Data privacy auditor</li>
                  <li>• Regulatory compliance checker</li>
                  <li>• Best practices validator</li>
                  <li>• Documentation reviewer</li>
                </ul>
              </div>
            </div>
          </div>
        );

      case "three-lens-audit":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            <p className="text-2xl text-gray-600 mb-8">
              The Allocator Agent performs a deep-dive audit using three
              critical lenses:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 flex-1">
              <div className="bg-blue-50 p-6 rounded-lg border-2 border-blue-200">
                <h3 className="text-2xl font-bold mb-4 text-blue-900">
                  Structural-Operational
                </h3>
                <p className="text-lg text-gray-700">
                  Analyzes technical fragility, failure points, performance, and
                  resilience gaps.
                </p>
              </div>
              <div className="bg-purple-50 p-6 rounded-lg border-2 border-purple-200">
                <h3 className="text-2xl font-bold mb-4 text-purple-900">
                  Intent-Design
                </h3>
                <p className="text-lg text-gray-700">
                  Checks if the technical implementation truly matches the
                  original business goal and logic.
                </p>
              </div>
              <div className="bg-green-50 p-6 rounded-lg border-2 border-green-200">
                <h3 className="text-2xl font-bold mb-4 text-green-900">
                  Organisational-Risk
                </h3>
                <p className="text-lg text-gray-700">
                  Assesses ownership, security, compliance concerns, and the
                  overall business risk exposure.
                </p>
              </div>
            </div>
          </div>
        );

      case "benefits":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            <div className="grid grid-cols-2 gap-8 flex-1">
              <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center mb-4">
                  <FileSearch className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Uncover Hidden Risks
                </h3>
                <p className="text-lg text-gray-700">
                  Instantly uncover hidden dependencies, failure points, and
                  security vulnerabilities.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                <div className="w-20 h-20 bg-purple-600 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Team Alignment</h3>
                <p className="text-lg text-gray-700">
                  Bridge the gap between technical and business teams with a
                  single source of truth.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg">
                <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  Continuous Improvement
                </h3>
                <p className="text-lg text-gray-700">
                  Move from reactive fixes to proactive optimization with a
                  continuous audit cycle.
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-6 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg">
                <div className="w-20 h-20 bg-orange-600 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Always Accurate</h3>
                <p className="text-lg text-gray-700">
                  Get an accurate audit and fresh documentation every time your
                  workflow changes.
                </p>
              </div>
            </div>
          </div>
        );

      case "usecases":
        return (
          <div className="flex flex-col h-full p-12">
            <div className="flex items-center mb-8">
              <Icon className="w-12 h-12 mr-4 text-blue-600" />
              <h2 className="text-5xl font-bold">{slide.title}</h2>
            </div>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-blue-600">
                <h3 className="text-2xl font-bold mb-2">For Developers</h3>
                <p className="text-lg text-gray-700">
                  Quickly understand and document any workflow, new or old.
                  Simplify handovers.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-purple-600">
                <h3 className="text-2xl font-bold mb-2">
                  For Business Analysts
                </h3>
                <p className="text-lg text-gray-700">
                  Ensure workflows align with business goals and identify
                  process inefficiencies.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-green-600">
                <h3 className="text-2xl font-bold mb-2">For Team Leads</h3>
                <p className="text-lg text-gray-700">
                  Onboard new members faster and maintain high standards for all
                  automations.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-orange-600">
                <h3 className="text-2xl font-bold mb-2">
                  For Security & Compliance
                </h3>
                <p className="text-lg text-gray-700">
                  Perform consistent audits and ensure workflows adhere to
                  company policies.
                </p>
              </div>
            </div>
          </div>
        );

      case "closing":
        return (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Icon className="w-24 h-24 mb-8 text-green-600" />
            <h1 className="text-6xl font-bold mb-6">{slide.title}</h1>
            <p className="text-3xl text-gray-600 mb-12">{slide.subtitle}</p>
            <div className="text-xl text-gray-500">
              <p>n8n Workflow Intelligence</p>
              <p className="mt-4">Intelligent • Comprehensive • Efficient</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        {renderSlide(slides[currentSlide])}
      </div>

      <div className="bg-white border-t border-gray-200 px-8 py-4 flex items-center justify-between">
        <button
          onClick={prevSlide}
          disabled={currentSlide === 0}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        <div className="flex items-center gap-4">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <Printer className="w-5 h-5" />
            Download PDF
          </button>
          <span className="text-lg font-semibold text-gray-700">
            {currentSlide + 1} / {slides.length}
          </span>
          <div className="flex gap-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  idx === currentSlide ? "bg-blue-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        <button
          onClick={nextSlide}
          disabled={currentSlide === slides.length - 1}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-blue-700 transition-colors"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
      <PrintablePresentation
        ref={componentRef}
        slides={slides}
        renderSlide={renderSlide}
      />
    </div>
  );
};

export default Presentation;
