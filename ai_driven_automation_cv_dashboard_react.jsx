export default function AIAutomationCV() {
  const sections = [
    {
      title: 'Initialize AI Automation Profile',
      icon: '🤖',
      content: `
AI-Driven QA & Automation Lead
12+ Years Experience in Enterprise Ecommerce Platforms
Specialized in AI-assisted Automation Execution using:
• Playwright + MCP
• GitHub Copilot
• VS Code AI Workflow
• Automation Reporting Systems
• Hybrid Manual + AI Automation Strategy
      `,
    },
    {
      title: 'Run Automation Framework',
      icon: '⚡',
      content: `
Automation Stack:
• Playwright
• Selenium
• AI-assisted scripting
• MCP execution flows
• Custom HTML reporting
• CI/CD aligned testing
• Cross-browser automation
• Regression automation

Framework Experience:
Magento | Shopify | BigCommerce | WooCommerce | Commercetools
      `,
    },
    {
      title: 'Execute AI Reporting Engine',
      icon: '📊',
      content: `
Reporting Capabilities:
• Interactive HTML reports
• Screenshot capture
• Defect analytics
• Execution summaries
• AI-generated validation support
• Live execution visibility
• Stakeholder-friendly dashboards
      `,
    },
    {
      title: 'Load Leadership Experience',
      icon: '🚀',
      content: `
Quality Assurance Lead — Kemana
2019 - Present

Key Achievements:
• Established QA Department
• Built QA Strategies
• Managed Automation, Manual & Performance Teams
• Introduced Testing Frameworks
• Led Enterprise Ecommerce QA Operations
• Created QA Playbooks & Standard Artifacts
      `,
    },
    {
      title: 'Display Enterprise Experience',
      icon: '🏢',
      content: `
Enterprise Clients:
UK | USA | Australia | Singapore | Indonesia | Malaysia | Vietnam | Thailand

Domains:
• Ecommerce
• Enterprise Retail
• Multi-country Storefronts
• Large-scale Retainer Operations
      `,
    },
    {
      title: 'Start Skill Scanner',
      icon: '🧠',
      content: `
Core Skills:
• AI-driven QA
• Automation Architecture
• Playwright
• Selenium
• JMeter
• Agile / Scrum
• Defect Management
• Test Strategy
• QA Leadership
• Ecommerce Testing
      `,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-green-400 p-6 font-mono overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="border border-green-500 rounded-3xl p-8 bg-gradient-to-b from-black to-gray-900 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-5xl font-bold tracking-wide text-green-300">
                RAVINDU JAYASINGHE
              </h1>
              <p className="text-xl mt-3 text-green-500">
                AI-Driven Automation Expert | QA Lead | Ecommerce Testing Specialist
              </p>
            </div>

            <div className="border border-green-500 rounded-2xl p-4 bg-black/60 min-w-[280px]">
              <div className="text-green-300 text-lg mb-2">SYSTEM STATUS</div>
              <div className="space-y-2 text-sm">
                <div>✔ AI Automation Engine : ACTIVE</div>
                <div>✔ Playwright Execution : READY</div>
                <div>✔ Reporting System : ONLINE</div>
                <div>✔ QA Leadership Mode : ENABLED</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-10">
            {sections.map((section, index) => (
              <details
                key={index}
                className="group border border-green-700 rounded-2xl bg-black/70 hover:border-green-400 transition-all duration-300 overflow-hidden"
              >
                <summary className="cursor-pointer list-none p-5 flex items-center justify-between hover:bg-green-900/20">
                  <div className="flex items-center gap-3">
                    <div className="text-3xl">{section.icon}</div>
                    <div className="text-lg font-semibold text-green-300">
                      {section.title}
                    </div>
                  </div>

                  <div className="text-green-500 group-open:rotate-90 transition-transform duration-300">
                    ▶
                  </div>
                </summary>

                <div className="border-t border-green-800 p-5 whitespace-pre-line text-sm leading-7 text-green-200 bg-gradient-to-b from-black to-green-950/20 animate-pulse">
                  <div className="mb-4 text-green-500">
                    &gt; Executing module...
                  </div>
                  {section.content}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="border border-green-700 rounded-2xl p-6 bg-black/70">
              <div className="text-2xl text-green-300 mb-5">
                LIVE EXECUTION TERMINAL
              </div>

              <div className="space-y-3 text-sm">
                <div>&gt; Initializing AI-assisted automation workflow...</div>
                <div>&gt; Connecting Playwright execution engine...</div>
                <div>&gt; Loading MCP intelligent scripting module...</div>
                <div>&gt; Generating enterprise QA reports...</div>
                <div>&gt; Cross-browser validation successful...</div>
                <div>&gt; Stakeholder dashboard generated...</div>
                <div className="text-green-300 font-bold">
                  &gt; SYSTEM READY
                </div>
              </div>
            </div>

            <div className="border border-green-700 rounded-2xl p-6 bg-black/70">
              <div className="text-2xl text-green-300 mb-5">
                CONTACT & LINKS
              </div>

              <div className="space-y-4 text-sm">
                <div>
                  📍 Galle, Sri Lanka
                </div>

                <div>
                  📧 ravindu.maduwan@gmail.com
                </div>

                <div>
                  📞 +94 716497023
                </div>

                <div>
                  🔗 LinkedIn:
                  <br />
                  <a
                    href="https://www.linkedin.com/in/ravindu-jayasinghe-5754b9a9/"
                    target="_blank"
                    className="text-green-300 underline break-all"
                  >
                    linkedin.com/in/ravindu-jayasinghe-5754b9a9
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 border border-green-700 rounded-2xl p-6 bg-gradient-to-r from-green-950/20 to-black">
            <div className="text-2xl text-green-300 mb-4">
              AI AUTOMATION POSITIONING
            </div>

            <div className="text-green-200 leading-8 text-sm md:text-base">
              Specialized in transforming traditional QA operations into AI-assisted automation ecosystems using Playwright, GitHub Copilot, MCP execution models, and enterprise reporting systems. Experienced in leading large-scale ecommerce QA operations while building intelligent automation workflows that improve execution speed, reporting visibility, and release confidence.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
