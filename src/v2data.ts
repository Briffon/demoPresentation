export type Scene={id:string;chapter:string;number:string;title:string;subtitle?:string;source?:string[]};
export const scenes:Scene[]=[
{id:'cover',chapter:'Introduction',number:'00',title:'Technology, Operations & Growth Strategy'},
{id:'background',chapter:'01 / Perspective',number:'01',title:'Experience across the whole operation.',subtitle:'The perspective of a builder, a manager and a behavioral healthcare professional.',source:['resume']},
{id:'intersection',chapter:'01 / Perspective',number:'02',title:'Skills I can put to work at Limitless.',source:['resume']},
{id:'workflow',chapter:'02 / Clinic operations',number:'03',title:'Make the schedule easier to find—and trust.'},
{id:'product',chapter:'03 / The prototype',number:'04',title:'A working foundation, built from the workflow.',subtitle:'Explore the current fictional-data prototype.',source:['demo']},
{id:'coverage',chapter:'04 / Scheduling intelligence',number:'05',title:'A callout becomes a reviewable decision.',subtitle:'An illustrative coverage simulation using fictional staff.',source:['demo']},
{id:'architecture',chapter:'04 / Scheduling intelligence',number:'06',title:'A more predictable kind of intelligence.',subtitle:'Rules and optimization do the scheduling. People retain the final decision.',source:['optimizer']},
{id:'pricing',chapter:'05 / Scheduling costs',number:'10',title:'What would each scheduling option cost?',subtitle:'An illustrative comparison for 40 clients and 35 employees.',source:['aba','motivity','deputy','when']},
{id:'economics',chapter:'05 / Scheduling costs',number:'11',title:'What could Motivity and a custom scheduler cost over time?',subtitle:'Start with a published Motivity rate and adjust the assumptions.',source:['aba','motivity']},
{id:'strategies',chapter:'06 / Options',number:'12',title:'The contribution is bigger than one application.'},
{id:'systems',chapter:'07 / Connecting systems',number:'13',title:'How I could help connect your existing systems.',subtitle:'I can help evaluate and build approved connections around Motivity or another selected platform.'},
{id:'teams',chapter:'07 / Connecting systems',number:'14',title:'A Teams bot for everyday employee requests.',subtitle:'A proposed assistant that can work alongside Motivity or another scheduling platform.'},
{id:'website',chapter:'08 / Website & SEO',number:'15',title:'The website has room to improve its SEO.',subtitle:'A supplied third-party audit provides a starting point for reviewing the current site.',source:['company','google','local']},
{id:'roadmap',chapter:'09 / First 90 days',number:'21',title:'A focused first 90 days.'},
{id:'roles',chapter:'10 / Compensation',number:'19',title:'Shape the role around the work.',subtitle:'Three different scopes, with startup-friendly starting proposals.',source:['wages','admin']},
{id:'compensation',chapter:'10 / Compensation',number:'20',title:'What would a 90-day pilot cost?',subtitle:'Model a paid 13-week pilot within the current weekly schedule.',source:['dol']},
{id:'discussion',chapter:'11 / Discussion',number:'22',title:'Let’s decide where I can help most.'},
{id:'references',chapter:'Appendix',number:'23',title:'Research, sources & assumptions.'}
];
