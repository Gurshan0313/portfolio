// New content for the conversion upgrade. Your lib/data.ts is NOT modified.
export const NAV_LINKS=[["Home","/#home"],["About","/#about"],["Services","/#services"],["Projects","/#projects"],["Pricing","/#pricing"],["Contact","/#contact"]] as const;

export const PROCESS=[
 {n:"01",t:"Discovery",d:"Understanding your business, your customers and what you need the website or app to achieve."},
 {n:"02",t:"Design",d:"Planning the user experience and visual direction so the result looks right and is easy to use."},
 {n:"03",t:"Development",d:"Building and testing the solution so it works well on every screen size."},
 {n:"04",t:"Launch",d:"Deploying the site and handing it over, with the files and information you need."},
] as const;

export const PROJECT_TYPES=["Business website","Custom web application","Website redesign","API & backend","Other"] as const;
export const BUDGETS=["Under $500","$500 - $1,000","$1,000 - $2,500","$2,500 - $5,000","$5,000+","Not sure yet"] as const;
export const TIMELINES=["As soon as possible","Within 1 month","1 - 3 months","Flexible"] as const;

// Demo instructions and short walkthroughs, keyed by project slug (matches lib/data.ts).
export const DEMO_INFO:Record<string,{steps:string[];walkthrough:string[]}>={
 "cleaning-company-website":{
  steps:["Open the live demo.","Scroll through the services, sample pricing and demo testimonials (all clearly labelled fictional).","Fill in the quote form to see the validation and confirmation messages. Nothing is actually sent."],
  walkthrough:["A landing page built around one goal: getting a quote request.","Mobile-first layout with a click-to-call number.","An accessible form with clear error messages."]},
 "business-management-dashboard":{
  steps:["Open the live demo and log in with the demo account shown above.","Open Customers, then search, filter by status and open a record to edit it.","Add a task on the Tasks page and mark it complete.","Check Analytics. Customer and task charts use database records; revenue is clearly labelled sample data."],
  walkthrough:["Authentication with role-aware access (only admins can delete customers).","Server-side validation and database-backed CRUD with search, filters and pagination.","Dashboard stats and charts built from live data."]},
 "appointment-booking-system":{
  steps:["Open the live demo and choose Book an Appointment. Please use fake details.","Pick a service, a date and a time, then confirm to get a booking reference.","Open /admin and log in with the demo account shown above to confirm or cancel the booking.","Try Availability to change working hours or block a date."],
  walkthrough:["Slots are calculated on the server from service duration, working hours and existing bookings.","Availability is checked again at submit time, with a database lock and constraint to prevent double bookings.","Time-zone-aware (America/Winnipeg by default)."]},
};
