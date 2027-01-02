export interface CaseStudy {
 slug:string; name:string; sector:string; location:string; headline:string; intro:string; brief:string; approach:string; services:string[];
 proof:string; website:string; image:string; imageAlt:string; imageHeight:number; mobile?:string; mobileHeight?:number; before?:string; beforeHeight?:number; oldNote:string; accent:string;
 previous:number; current:number; increase:number; next:string; reported?:string; metadataTitle:string; metadataDescription:string;
}
export const caseStudies:CaseStudy[]=[
 {
  slug:'residential-roofing-and-fascias',name:'Residential Roofing & Fascias',sector:'Roofing and home improvement',location:'Cirencester, Swindon and the surrounding counties',
  headline:'A familiar roofing brand, rebuilt with a stronger local search foundation.',
  intro:'A complete website rebuild that keeps the character of the original design, with clearer services, simpler navigation and useful pages for the places customers live.',
  brief:'The business had recently launched a website, but its owner found editing and managing it time-consuming. The design felt right; the structure was not doing enough to help local customers find the right service.',
  approach:'We retained the recognisable colours and rebuilt the site as a maintainable Astro website. Dedicated service and location pages, clearer navigation and more straightforward enquiry routes help customers find roof repairs, new roofs, fascias and guttering.',
  services:['17-page website rebuild','15 additional service and area pages','Mobile-friendly navigation','Metadata, structured data and internal links','Ongoing local SEO'],
  proof:'The new site grew to 17 pages at launch, including 15 additional pages covering the business’s actual roofing services and local areas. The original and redesigned screenshots were supplied by the owner and show the change in structure.',
  reported:'The business reported four new customers in one month, compared with none in the earlier period. This is a reported business outcome, not attributed solely to website or SEO activity.',
  website:'https://residential-roofing.co.uk/',image:'/case-studies/roofing-cover.webp',imageAlt:'Homepage of the redesigned Residential Roofing and Fascias website',imageHeight:950,
  before:'/case-studies/roofing/before.jpg',oldNote:'Owner-supplied original and redesigned full-page captures.',
  accent:'#d8892d',previous:3397,current:9252,increase:172,next:'Continue reviewing the pages attracting search impressions and improve the route from a relevant local search to a quote enquiry.',
  metadataTitle:'Roofing Website Redesign Before and After | Case Study',metadataDescription:'See Residential Roofing & Fascias’ 17-page website rebuild, before-and-after screenshots, clearer navigation and measured growth in Google search visibility.'
 },
 {
  slug:'pp-power-detailing',name:'PP Power Detailing',sector:'Mobile valeting and car detailing',location:'Swindon and Wiltshire',
  headline:'An established detailing service, with a website that does its work justice.',
  intro:'A photo-led rebuild for a mobile detailing business in Swindon, making the services, prices, local coverage and enquiry journey easier to discover.',
  brief:'The previous website was not appearing well in search and was not generating the customers the business needed. PP Power needed an online home that conveyed the quality of its own work and explained what a customer could book.',
  approach:'We rebuilt the website in October 2026 with dedicated detailing services, clearer pricing and pages focused on genuine service areas. The visual direction puts the business’s own car photography front and centre, with straightforward contact and booking options. Ongoing local SEO builds on that foundation.',
  services:['Website redesign','Service and pricing pages','Local landing pages','Genuine detailing photography','Ongoing SEO'],
  proof:'Visitors now have dedicated routes to different valet and detailing services, service areas, reviews, useful car-care articles and booking. The current live website is available to explore.',
  reported:'The business has reported new recurring monthly customers since the rebuild. No exact count or attribution to a particular search channel has been verified.',
  website:'https://pppowerdetailing.com/',image:'/case-studies/pp-power/desktop.webp',imageAlt:'Rebuilt PP Power Detailing homepage showing a red car being detailed and booking links',imageHeight:592,
  mobile:'/case-studies/pp-power/mobile.webp',mobileHeight:566,oldNote:'A verified picture of the original website is not available. The screenshots show the rebuilt website, not an invented comparison.',
  accent:'#22b5bc',previous:510,current:1587,increase:211,next:'Keep strengthening the pages attracting relevant local searches and make it simple for visitors to choose and book the appropriate service.',
  metadataTitle:'Car Detailing Website Redesign in Swindon | PP Power Case Study',metadataDescription:'Explore PP Power Detailing’s rebuilt mobile valeting website, customer enquiry routes and measured growth in Google search visibility.'
 },
 {
  slug:'response-training',name:'Response Training',sector:'First aid and workplace training',location:'Outer London, Home Counties and UK online training',
  headline:'A training website that makes choosing the right course more straightforward.',
  intro:'A rebuilt training-provider website with clearer course information, service and location pages, and a direct route to a branded booking experience.',
  brief:'A training provider needs to help employers and individuals identify the right course, understand the format and find a practical way to book. Course details and local information need to be useful without forcing people through unnecessary steps.',
  approach:'We rebuilt the public website around the courses and services Response Training actually provides, with clearer individual pages, helpful resources and local information. It also links to its separate branded booking platform, so visitors can find a course and follow the appropriate booking route.',
  services:['Public marketing website rebuild','Training course and area pages','Search-friendly navigation','Public branded booking journey','Ongoing SEO'],
  proof:'The public site and booking platform are connected, giving users a clear route from learning about a course to exploring available training. This study examines the public website and does not make claims about course completion or booking volume.',
  website:'https://www.response-training.com/',image:'/case-studies/response-training/desktop.webp',imageAlt:'Rebuilt public Response Training website homepage',imageHeight:668,
  mobile:'/case-studies/response-training/mobile.webp',mobileHeight:610,before:'/case-studies/response-training/before.webp',beforeHeight:580,oldNote:'Original website reconstructed from saved November 2026 public-page files; original font files were unavailable. The rebuilt capture is from the live public website.',
  accent:'#83a68a',previous:3620,current:5264,increase:45,next:'Review the training topics with growing visibility, refine course page content and make suitable booking and enquiry actions easy to find.',
  metadataTitle:'Training Provider Website Redesign | Response Training Case Study',metadataDescription:'Explore the Response Training public website rebuild, clearer course and location pages, branded booking journey and measured Google search visibility.'
 }
];
export const casePath=(slug:string)=>'/our-work/'+slug+'/';
