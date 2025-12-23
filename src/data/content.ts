import { Code2, Layers, ShoppingBag, Cpu, Layout, Database } from "lucide-react";

export const personalInfo = {
    name: "Muhammad Taha",
    title: "Senior WordPress Engineer & Automation Specialist",
    tagline: "Designing scalable WordPress systems with enterprise-level reliability.",
    description:
        "I design and engineer high-performance WordPress platforms with a strong emphasis on clean architecture, structured data models, and long-term maintainability. My approach prioritizes efficiency, clarity, and performance over unnecessary complexity.",
    email: "iuseitformyself@gmail.com",
};

export const navigation = [
    { name: "Expertise", href: "#expertise" },
    { name: "Projects", href: "#projects" },
    { name: "Technology Stack", href: "#tools" },
    { name: "Contact", href: "#contact" },
];

export const hero = {
    headline: "Scalable WordPress Architecture for Modern Organizations",
    subheadline:
        "I build robust, enterprise-grade WordPress solutions using ACF, Elementor, and custom PHP. My work focuses on precise UI implementation, structured data logic, and consistently high performance.",
    ctaPrimary: "View Selected Work",
    ctaSecondary: "Explore Technology Stack",
};

export const services = [
    {
        title: "Custom Theme Engineering",
        description:
            "Developing lightweight, maintainable WordPress themes from the ground up using classic PHP or modern Full Site Editing (FSE) standards.",
        icon: Layout,
    },
    {
        title: "Advanced WooCommerce Solutions",
        description:
            "Architecting custom e-commerce workflows including complex product structures, optimized checkout flows, subscriptions, and integrations.",
        icon: ShoppingBag,
    },
    {
        title: "API & System Integrations",
        description:
            "Building secure and reliable integrations between WordPress and external systems such as CRMs, ERPs, and third-party platforms using REST APIs and webhooks.",
        icon: Layers,
    },
    {
        title: "Custom Plugin Development",
        description:
            "Designing modular, object-oriented plugins that extend WordPress functionality while maintaining stability, performance, and clear separation of concerns.",
        icon: Code2,
    },
];

export const tools = [
    {
        name: "Advanced Custom Fields (ACF)",
        description:
            "Designing structured, scalable content architectures while maintaining database efficiency.",
        icon: Database,
    },
    {
        name: "Elementor Pro",
        description:
            "Implementing dynamic, data-driven layouts with reusable components and custom widgets.",
        icon: Layout,
    },
    {
        name: "WooCommerce",
        description:
            "Customizing and extending WooCommerce to support enterprise-scale catalogs and workflows.",
        icon: ShoppingBag,
    },
    {
        name: "PHP & Performance Optimization",
        description:
            "Query optimization, caching strategies (Redis, Varnish), and automation using WP-CLI to ensure consistent performance.",
        icon: Cpu,
    },
];

export const projects = [
    {
        title: "Splendid Alkaline Water Platform",
        category: "E-Commerce & Brand Experience",
        description:
            "Developed a custom WordPress solution for Splendid Alkaline, a premium wellness brand offering mineral-rich alkaline water. The project included a dynamic product showcase, streamlined shopping experience, and integration of brand storytelling with efficient content management. I implemented custom ACF data structures, WooCommerce enhancements, and performance-focused optimizations to support scalable growth.",
        stack: ["WordPress", "ACF Pro", "WooCommerce", "Custom PHP", "Elementor Pro"],
        image: "/splendid-alkaline.png",
        link: "https://splendidalkaline.com/"
    },
{
    title: "Centex Asphalt Paving Platform",
    category: "WooCommerce & Business Website",
    description:
        "Centex Asphalt, a high-volume asphalt paving company specializing in road construction, parking lots, and residential/commercial paving services, now has a dynamic, client-friendly WordPress platform. The website features interactive project galleries, streamlined service request forms, and intuitive content sections that clearly communicate services. Leveraging Elementor Pro and custom layouts, the solution provides reusable, maintainable sections, ensuring long-term scalability while presenting the company’s brand professionally and effectively.",
    stack: ["WordPress", "Elementor Pro", "Theme Development", "Contact-Form", "Responsive Design"],
    image: "/asphalt-paving.png",
    link: "https://centexasphalt.com/"
},
   {
    title: "CC Pressure Washing Website",
    category: "Business & Service Website",
    description: "CC Pressure Washing, a trusted residential and commercial exterior cleaning service, now has a clean and professional WordPress website. The site highlights key services such as pressure washing, gutter cleaning, and window washing, while providing easy-to-use contact forms for client inquiries and quote requests. Built with Elementor Pro and custom layouts, the platform ensures a scalable, maintainable, and visually engaging online presence that drives client engagement.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Contact Forms", "Custom Layouts"],
    image: "/ccpressurewashing.png",
    link: "https://www.ccpressurewashing.com/"
},
{
    title: "Jade International Corporate Website",
    category: "Business & Corporate Website",
    description: "Jade International, a global solutions provider, now features a polished WordPress website that effectively communicates its services, values, and international presence. The site includes clear service overviews, engaging visuals, and easy‑to‑use contact pathways that enhance brand credibility and support client engagement. Built with Elementor Pro and custom layouts, the platform offers a scalable, maintainable structure that aligns with the company’s global brand identity.",
    stack: ["WordPress", "Elementor Pro", "All In One SEO", "ACF PRO", "WP-Form"],
    image: "/jadeintle.png",
    link: "https://jadeintl.com/"
},
{
    title: "Momentum Virtual Tours Website",
    category: "Business & Service Website",
    description: "Momentum Virtual Tours, a company specializing in immersive 3D property tours, features a partially completed WordPress platform where I contributed to the design and layout of key pages, including service showcases and interactive elements. The work focused on creating a scalable, maintainable structure and enhancing visual presentation using Elementor Pro, though the full project development was not finalized.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Interactive Elements"],
    image: "/momentumvirtualtours.png",
    link: "http://momentumvirtualtours.com/"
},
{
    title: "Fitness Landing & Services Website",
    category: "Health & Fitness Website",
    description: "Fitness by Fecto Digital, a health and fitness platform, features a clean and engaging WordPress site designed to showcase workout programs, training services, and client support resources. The work focused on structuring key content sections, creating visually appealing layouts with Elementor Pro, and ensuring a responsive, user‑friendly experience across all devices. This implementation highlights service offerings and encourages visitor engagement through clear call‑to‑action elements.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "User Engagement"],
    image: "/fitness.png",
    link: "https://fitness.fectodigital.com/"
},
{
    title: "HealthWave Tech Website",
    category: "Technology & Services Website",
    description: "HealthWave Tech, a technology solutions provider for healthcare and wellness sectors, features a modern and informative WordPress site designed to communicate services, expertise, and value clearly to potential clients. The implementation emphasizes intuitive navigation, service showcases, and responsive design to enhance user trust and engagement. Built with Elementor Pro and custom layouts, the site maintains a scalable structure that aligns with the company’s brand identity and business goals.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Service Showcases"],
    image: "/healthwavetech.png",
    link: "https://healthwavetech.com/"
},
{
    title: "Réseau Limo Chauffeured Services",
    category: "Luxury Transportation Website",
    description: "Réseau Limo, a premier luxury chauffeur and black car service based in Philadelphia, now has an engaging WordPress website that clearly communicates its range of transportation services, including airport transfers, corporate travel, special events, and group transportation. The site uses intuitive layouts and service showcases to enhance user trust and streamline bookings, presenting the company’s commitment to professionalism, comfort, and reliability in ground travel.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Service Presentation"],
    image: "/reseaulimo.png",
    link: "https://reseaulimo.com/"
},
{
    title: "SweetLife NYC Website",
    category: "Food & Lifestyle Brand Website",
    description: "SweetLife NYC, a contemporary food and lifestyle brand focused on artisanal treats and experiences, now features a tailored WordPress platform that clearly showcases products, brand story, and engagement pathways. The site emphasizes visual appeal, responsive design, and intuitive structure to enhance user experience and support ongoing content updates. Built using Elementor Pro and custom layouts, it delivers a scalable, maintainable online presence that aligns with the brand’s identity and business goals.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Brand Presentation"],
    image: "/sweetlife.png",
    link: "http://sweetlife.nyc/"
},
{
    title: "East Philly HVAC Services Website",
    category: "Home Services Website",
    description: "East Philly HVAC, a trusted provider of heating, ventilation, and air conditioning services in the Philadelphia area, now features a clean and professional WordPress website that effectively showcases service offerings, service areas, and customer contact options. The site emphasizes intuitive navigation, clear service descriptions, and responsive design to enhance user trust and make it easy for potential clients to request estimates or book services. Built using Elementor Pro and custom layouts, the platform delivers a scalable and maintainable online presence that reinforces the company’s brand and supports business growth.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Service Presentation"],
    image: "/eastphillyhvac.png",
    link: "https://eastphillyhvac.com/"
},
{
    title: "East Philly Plumbing Website",
    category: "Home Services Website",
    description: "East Philly Plumbing, a premier provider of residential and commercial plumbing services in the Philadelphia area, features a professional WordPress website that clearly presents service offerings, service areas, and contact pathways. The website design emphasizes intuitive navigation, concise service descriptions, and responsive layouts to enhance user experience and make it easy for visitors to request estimates or schedule service. Built using Elementor Pro and custom layouts, the platform ensures a scalable and maintainable online presence that reinforces the company’s brand and supports business growth.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Custom Layouts", "Service Presentation"],
    image: "/eastphillyplumbing.png",
    link: "https://www.eastphillyplumbing.com/"
},
{
    title: "Viohl Contracting Website",
    category: "Construction & Contracting Website",
    description: "Viohl Contracting, a full‑service construction and contracting firm, now features a modern, responsive WordPress website that clearly communicates its range of services, project capabilities, and commitment to quality. The design emphasizes intuitive navigation, comprehensive service sections, and clear contact pathways to make it easy for potential clients to explore offerings and request estimates. Built using Elementor Pro and custom layouts, the site delivers a scalable, maintainable, and professional online presence that strengthens brand credibility and supports business growth.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "SEO", "Service Presentation"],
    image: "/viohlcontracting.png",
    link: "https://www.viohlcontracting.com/"
},
{
    title: "House Appliance Repairs Website",
    category: "Home Services Website",
    description: "House Appliance Repairs, a trusted provider of residential appliance maintenance and repair services, now has a clear and professional WordPress presence designed to highlight service offerings, service areas, and customer support resources. The site includes intuitive navigation, service detail pages, and easy contact/request forms to improve user conversion and trust. Developed with a focus on responsive behavior, modular sections, and visual hierarchy, the platform ensures a scalable, maintainable web presence that aligns with the company’s brand and service goals.",
    stack: ["WordPress", "Elementor Pro", "Contact Form Integration", "Responsive Layouts", "Service Detail Structuring"],
    image: "/houseappliancerepairs.png",
    link: "https://houseappliancerepairs.com/"
},
{
    title: "Central CT Window Cleaning Website",
    category: "Home Services Website",
    description: "Central CT Window Cleaning, a local provider of residential and commercial window cleaning and exterior maintenance services, now has a clean and user‑friendly WordPress site that highlights key offerings, service areas, and easy contact pathways. The website emphasizes clear service descriptions, responsive layout, and prominent call‑to‑action elements to increase user engagement and lead generation. Built using Elementor Pro and custom layout design, the platform delivers a scalable and maintainable online presence that effectively supports the company’s branding and business goals.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Service Highlight Sections", "Lead Capture Forms"],
    image: "/centralctwindowcleaning.png",
    link: "https://www.centralctwindowcleaning.com/"
},
{
    title: "Central CT Gutter Cleaning Website",
    category: "Home Services Website",
    description: "Central CT Gutter Cleaning, a trusted provider of residential and commercial gutter and exterior maintenance services, now features a clean, responsive WordPress site designed to highlight service offerings, coverage areas, and easy ways for customers to request estimates. The website emphasizes clear service breakdowns, prominent contact pathways, and a user‑friendly layout to improve engagement and lead generation. Built using Elementor Pro and custom service sections, the platform delivers a scalable, maintainable online presence that aligns with the company’s brand and growth goals.",
    stack: ["WordPress", "Elementor Pro", "Service Presentation", "Responsive Layout", "Lead Capture"],
    image: "/centralctguttercleaning.png",
    link: "https://www.centralctguttercleaning.com/"
},
{
    title: "Triad Wildlife Experts Website",
    category: "Wildlife Control & Home Services",
    description: "Triad Wildlife Experts, a dedicated provider of humane wildlife removal and pest prevention services, now features a structured and engaging WordPress website designed to clearly present service offerings, coverage areas, and easy contact options. The site emphasizes intuitive navigation, detailed service explanations, and prominently placed contact forms to improve user experience and lead generation. Built using Elementor Pro and custom layout sections, the platform delivers a scalable, maintainable, and professional online presence that reinforces trust and supports business growth.",
    stack: ["SquareSpace", "SEO", "Responsive Design"],
    image: "/triadwildlifeexperts.png",
    link: "https://www.triadwildlifeexperts.com/"
},
{
    title: "Go With Flow Drain Services Website",
    category: "Home Services & Drain Cleaning",
    description: "Go With Flow Drain, a trusted provider of residential and commercial drain cleaning and plumbing support services, now features a responsive and user‑friendly WordPress website. The platform clearly highlights core services such as drain cleaning, clog removal, and preventive maintenance while providing easy contact options for fast service requests. Designed with intuitive navigation and service‑focused layouts, the site enhances user engagement and supports lead generation. Built using Elementor Pro and custom layout sections, this online presence reinforces the company’s brand, improves user trust, and supports business growth.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "SEO", "All in One SEO"],
    image: "/gowithflowdrain.png",
    link: "https://gowithflowdrain.com/"
},
{
    title: "Fix My Google Listing Landing Page",
    category: "Marketing & Lead Generation",
    description: "Fix My Google Listing, a service‑oriented landing page designed to help businesses improve and optimize their Google Business Profile visibility, features a clean and conversion‑focused WordPress layout. The page highlights key benefits, service features, and strong call‑to‑action elements for booking consultations. Designed with responsive structure and persuasive content sections, this landing page enhances lead generation and directs visitors to take action. Built using Elementor Pro with custom layout sections, the page balances visual appeal with performance and user clarity.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Conversion‑Focused Layout", "CTA Optimization"],
    image: "/fixmygooglelisting.png",
    link: "https://fixmygooglelisting.com/"
},
{
    title: "LSA Marketing Landing Page",
    category: "Landing Page & Lead Generation",
    description: "LSA Marketing, a targeted landing page under the Fix My Google Listing brand, is designed to convert visitors seeking Local Services Ads (LSA) optimization. The page employs persuasive sections that explain service benefits, address customer pain points, and drive action with clear calls to action. Built with responsive layouts and Elementor Pro, this landing page balances visual appeal, performance, and conversion‑focused design to efficiently generate leads.",
    stack: ["WordPress", "Elementor Pro", "Landing Page Develop", "Responsive Layout", "Conversion Optimization"],
    image: "/fixmygooglelisting-lsa.png",
    link: "https://fixmygooglelisting.com/lsa-marketing/"
},
{
    title: "Florida Wildlife Management Website",
    category: "Wildlife Control & Home Services",
    description: "Florida Wildlife Management, a full‑service wildlife removal and pest prevention company serving residential and commercial clients, features a clear and responsive WordPress website designed to communicate service offerings, coverage areas, and contact options. The site emphasizes intuitive navigation, detailed service descriptions, and conversion‑focused elements that guide visitors toward requesting support. Built with Elementor Pro and custom layout sections, this platform delivers a scalable and maintainable online presence that reinforces trust and supports business growth.",
    stack: ["WordPress", "Website Ranking", "All in one seo", "SEO"],
    image: "/floridawildlifemanagement.png",
    link: "https://www.floridawildlifemanagement.com/"
},
{
    title: "Tri‑State Window & Siding Website",
    category: "Home Improvement & Services Website",
    description: "Tri‑State Window & Siding, a full‑service provider of window replacement, siding installation, and exterior renovation solutions, now has a clean and responsive WordPress website designed to showcase service offerings, product details, and customer testimonials. The site emphasizes intuitive navigation, clear service breakdowns, and strong call‑to‑action elements to guide visitors toward service inquiries. Built with Elementor Pro and custom layouts, this platform supports enhanced user engagement, lead generation, and a professional online presence aligned with the company’s brand goals.",
    stack: ["WordPress", "Elementor Pro", "Landing Page", "SEO", "Page Optimize"],
    image: "/tristatewindowandsiding.png",
    link: "https://tristatewindowandsiding.com/"
},
{
    title: "Adoption Arc Website",
    category: "Nonprofit & Community Services Website",
    description: "Adoption Arc, a nonprofit organization focused on supporting families through the adoption process, features a compassionate and informative WordPress site designed to clearly communicate services, resources, and ways to engage with the community. The site emphasizes intuitive navigation, engaging content layouts, and seamless access to information to support families and stakeholders. Built with Elementor Pro and custom layout sections, this platform delivers a scalable, maintainable online presence that strengthens the organization’s mission and enhances user engagement.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Content Organization", "User‑Focused Navigation"],
    image: "/adoptionarc.png",
    link: "https://www.adoptionarc.com/"
},
{
    title: "Penn Village Website",
    category: "Real Estate & Community Website",
    description: "Penn Village, a residential community offering apartments and modern living spaces, features a clear and engaging WordPress website designed to showcase property details, amenities, and lifestyle benefits. The site emphasizes intuitive navigation, visual presentation of living spaces, and easy access to contact and leasing information to enhance user engagement and support lead generation. Built with Elementor Pro and custom layout sections, this platform delivers a scalable, maintainable, and professional online presence that aligns with the community’s brand and goals.",
    stack: ["WordPress", "SEO", "Responsive Design", "Visual Showcase", "Lead Generation"],
    image: "/pennvillage.png",
    link: "https://www.pennvillage.com/"
},
{
    title: "Mosser Appeals Website",
    category: "Legal Services & Business Website",
    description: "Mosser Appeals, a legal firm specializing in appellate advocacy and litigation support, features a clean and professional WordPress website designed to clearly present services, case focus areas, and contact pathways. The site emphasizes intuitive navigation, detailed practice area descriptions, and accessible communication options to help prospective clients understand offerings and get in touch. Built with Elementor Pro and custom layout sections, this platform delivers a scalable, maintainable online presence that reinforces the firm’s credibility and supports client engagement.",
    stack: ["WordPress", "Elementor Pro", "Responsive Design", "Service Focus Sections", "Contact Accessibility"],
    image: "/mosserappeals.png",
    link: "https://www.mosserappeals.com/"
},
{
    title: "Seydel Group SEO & Landing Page",
    category: "SEO‑Optimized Landing Page",
    description: "Seydel Group, a design‑build construction and home renovation firm serving Montgomery and Bucks Counties, features an SEO‑focused landing page designed to attract local search traffic and convert visitors into service inquiries. The page highlights core offerings such as custom home additions, kitchen and bathroom renovations, and whole‑home remodels with clear calls to action and persuasive content tailored for search visibility and conversion goals. Built with responsive layouts and conversion‑centric design principles, this landing page supports both organic traffic growth and lead generation.",
    stack: ["WordPress", "Elementor Pro", "SEO Content Optimization", "Responsive Landing Page", "Conversion Focused Design"],
    image: "/seydelgroup.png",
    link: "https://seydelgroup.com/"
},
{
    title: "Plumb & Order SEO & Service Website",
    category: "SEO & Business Services Website",
    description: "Plumb & Order, a licensed plumbing service provider in the Austin, TX area offering residential and commercial plumbing solutions, features a well‑structured WordPress site optimized for visibility and lead generation. The website highlights core services such as drain cleaning, leak detection, water heater installation, and sewer repair, while emphasizing clear service explanations and easy contact pathways to convert visitors into inquiries. Designed with responsive layouts and SEO‑friendly content strategies, this site enhances search visibility and supports long‑term business growth.",
    stack: ["WordPress", "Optimize Pages", "SEO Content Optimization", "All in one seo", "Website Rank"],
    image: "/plumbandorder.png",
    link: "https://plumbandorder.com/"
},
{
    title: "Team Campus Living SEO & Website Optimization",
    category: "SEO & Website Enhancement",
    description: "Team Campus Living, a student housing and community website, received targeted SEO and optimization improvements to enhance search visibility and organic rankings. The work focused on on‑page SEO, meta optimization, structured content, and performance adjustments to improve discoverability for relevant search terms and drive qualified traffic. Designed with responsive layouts and user‑friendly navigation, this project prioritizes long‑term organic growth and a stronger online presence.",
    stack: ["WordPress", "SEO Strategy", "On‑Page Optimization", "Performance Enhancements", "Responsive UX"],
    image: "/teamcampusliving.png",
    link: "https://teamcampusliving.com/"
},
];
