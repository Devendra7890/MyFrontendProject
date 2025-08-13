import React from "react";
import dev80 from "../../assets/asset/logo1.png";

const Footerpage = () => {
  return (
    <footer className="bg-gray-900 text-gray-200 pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Heading */}
        <h2 className="text-xl md:text-2xl font-semibold mb-6">
          Top companies choose <span className="text-purple-400">ThinkLoop Business</span> to build in-demand career skills.
        </h2>

        {/* Logos */}
        <div className="flex flex-wrap items-center gap-8 mb-10">
          <img src="https://s.udemycdn.com/partner-logos/v4/nasdaq-light.svg" alt="Nasdaq" className="h-6" />
          <img src="https://s.udemycdn.com/partner-logos/v4/volkswagen-light.svg" alt="Volkswagen" className="h-6" />
          <img src="https://s.udemycdn.com/partner-logos/v4/netapp-light.svg" alt="NetApp" className="h-6" />
          <img src="https://s.udemycdn.com/partner-logos/v4/eventbrite-light.svg" alt="Eventbrite" className="h-6" />
        </div>

        {/* Grid Columns */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm mb-12">
          {/* Column 1 */}
          <div>
            <h3 className="text-white font-bold mb-4">In-demand Careers</h3>
            <ul className="space-y-2">
              <li>Data Scientist</li>
              <li>Full Stack Web Developer</li>
              <li>Cloud Engineer</li>
              <li>Project Manager</li>
              <li>Game Developer</li>
              <li className="text-purple-400">See all Career Accelerators</li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-white font-bold mb-4">Web Development</h3>
            <ul className="space-y-2">
              <li>Web Development</li>
              <li>JavaScript</li>
              <li>React JS</li>
              <li>Angular</li>
              <li>Java</li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-white font-bold mb-4">IT Certifications</h3>
            <ul className="space-y-2">
              <li>Amazon AWS</li>
              <li>AWS Certified Cloud Practitioner</li>
              <li>AZ-900: Microsoft Azure</li>
              <li>AWS Solutions Architect</li>
              <li>Kubernetes</li>
            </ul>
          </div>

          {/* Column 4 */}
          <div>
            <h3 className="text-white font-bold mb-4">Leadership</h3>
            <ul className="space-y-2">
              <li>Leadership</li>
              <li>Management Skills</li>
              <li>Project Management</li>
              <li>Productivity</li>
              <li>Emotional Intelligence</li>
            </ul>
          </div>
        </div>

        {/* Second Row Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-sm mb-12">
          <div>
            <h3 className="text-white font-bold mb-4">Certifications by Skill</h3>
            <ul className="space-y-2">
              <li>Cybersecurity Certification</li>
              <li>Project Management Certification</li>
              <li>Cloud Certification</li>
              <li>Data Analytics Certification</li>
              <li>HR Management Certification</li>
              <li className="text-purple-400">See all Certifications</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Data Science</h3>
            <ul className="space-y-2">
              <li>Data Science</li>
              <li>Python</li>
              <li>Machine Learning</li>
              <li>ChatGPT</li>
              <li>Deep Learning</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Communication</h3>
            <ul className="space-y-2">
              <li>Communication Skills</li>
              <li>Presentation Skills</li>
              <li>Public Speaking</li>
              <li>Writing</li>
              <li>PowerPoint</li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-bold mb-4">Business Analytics</h3>
            <ul className="space-y-2">
              <li>Microsoft Excel</li>
              <li>SQL</li>
              <li>Microsoft Power BI</li>
              <li>Data Analysis</li>
              <li>Business Analysis</li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-6 pb-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
              <h4 className="text-white font-semibold mb-2">About</h4>
              <ul className="space-y-1">
                <li>About us</li>
                <li>Careers</li>
                <li>Contact us</li>
                <li>Blog</li>
                <li>Investors</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">Discover ThinkLoop</h4>
              <ul className="space-y-1">
                <li>Get the app</li>
                <li>Teach on ThinkLoop</li>
                <li>Plans and Pricing</li>
                <li>Affiliate</li>
                <li>Help and Support</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">ThinkLoop for Business</h4>
              <ul>
                <li>ThinkLoop Business</li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-2">Legal & Accessibility</h4>
              <ul className="space-y-1">
                <li>Accessibility statement</li>
                <li>Privacy policy</li>
                <li>Sitemap</li>
                <li>Terms</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center mt-10 text-xs text-gray-400">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <img src={dev80} alt="ThinkLoop Logo" className="h-5" />
              <span>© 2025 ThinkLoop, Inc.</span>
            </div>
            <div className="flex gap-4">
              <span>Cookie settings</span>
              <span>English</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footerpage;