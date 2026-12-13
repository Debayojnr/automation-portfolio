// ─────────────────────────────────────────────────────────────
// THIS IS THE ONLY FILE YOU EDIT TO CHANGE CONTENT.
//
// scenarios[]  Make share links. An array, not a single field,
//              because a project is not always one scenario. Cold
//              storage is two, and Roger runs two entry points.
//              Label each one so a visitor knows what they are
//              opening before they click.
// screenshots[] Filenames only. The file itself goes in
//              /static/screenshots/. Names are already filled in
//              below, so save your images with those exact names
//              and they appear with no code change.
// result       Empty. The section does not render until you fill it.
// ─────────────────────────────────────────────────────────────

export const projects = [
	{
		slug: 'driver-dispatch',
		title: 'Driver Dispatch from the Job Sheet',
		client: 'Marine logistics operations',
		status: 'Working prototype, tested against six cases',
		summary:
			'A job marked ready in the sheet becomes a complete, checked dispatch email to the driver. Nobody retypes anything.',

		problem:
			'An operations coordinator dispatches drivers every day for crew changes, medical appointments and deliveries to vessels. The jobs live in a spreadsheet, but every instruction is copied into an email by hand, one field at a time. Every detail is critical and time sensitive, and vessel schedules change constantly. A missing flight number or a wrong pickup point puts a driver in the wrong place, and a launch boat booked for a set time does not wait.',
		manualBefore: [
			'Find the job row in the spreadsheet',
			'Copy date, time, crew member, phone, flight, pickup and drop-off into a new email',
			'Check nothing is missing for that type of job',
			'Send it, then remember that it was sent',
			'Repeat for every job, every day'
		],

		built:
			'A dispatch workflow that sits on the job sheet the team already uses. Ops marks a job ready, and the system checks it, writes the driver instruction, sends it and logs it.',

		pipeline: [
			{
				label: 'TRIGGER',
				text: 'Ops sets the job status to Ready to Dispatch. That is the only manual step.'
			},
			{
				label: 'VALIDATE',
				text: 'Required fields are checked against the service type. A crew change needs the flight, pickup and drop-off. A medical appointment needs the clinic and the appointment details. A job missing anything moves to Needs Info and nothing is sent.'
			},
			{
				label: 'GUARD',
				text: 'The job is checked against the dispatch log. A job that has already gone out is blocked, so a second Ready never sends the driver a duplicate instruction.'
			},
			{
				label: 'COMPOSE',
				text: 'The job moves to Sending and one dispatch email is built straight from the row, with a fixed subject line: DISPATCH, service, job reference, date.'
			},
			{
				label: 'SEND AND LOG',
				text: 'The email goes to the driver, the job flips to Dispatched and the send is written to the dispatch log against the job. A send that fails is logged as Failed instead of disappearing.'
			}
		],

		tools: ['Make.com', 'Google Sheets', 'Gmail'],

		endToEnd: 'Job marked ready. The driver gets one complete instruction. The log shows it went.',

		notes: [
			{
				kind: 'decision',
				title: 'Built on stand-ins for the real stack',
				text: 'The team runs on Excel and Outlook. The prototype runs on Google Sheets and Gmail so it could be built and tested without access to their Microsoft environment. The logic carries across as it is; only the connectors change.'
			},
			{
				kind: 'constraint',
				title: 'Changes after dispatch are stage two',
				text: 'Edits after a job has gone out, revised instructions and cancellations are out of scope for this stage on purpose. Schedules change all the time, and a change has to go out as an update to the driver, not as a second dispatch.'
			}
		],

		result:
			'Passed all six test cases: complete dispatch, missing info held, duplicate blocked, failed send logged, two jobs at once, unknown service type held.',

		// Walkthrough video, played at the top of the project page.
		video: '/video/dispatch-walkthrough.mp4',

		screenshots: [{ src: 'dispatch-flow.png', caption: 'Job sheet, field checks and the dispatch email' }],
		scenarios: [],
		links: { demo: '', live: '' }
	},

	{
		slug: 'property-video-voiceover',
		title: 'AI Property Video Voiceover',
		client: 'One Height Plus Homes',
		// Shown as a small label. Keep it accurate.
		status: 'Client system, live in production',
		// One line under the title on the index page.
		summary:
			'Property video goes in, narrated property video comes out. No script writing, no recording, no editing.',

		problem:
			'Every property video needed a voiceover, and every voiceover meant paying someone to write it, record it, and edit the audio onto the clip. That is a cost per listing and a wait per listing, and both scale with how many properties they put out. They were not looking for better narration, they were looking to stop paying for it and stop waiting on it.',
		manualBefore: [
			'Watch the clip and write a script by hand',
			'Record the voice or pay someone to',
			'Edit the audio onto the video, export, upload',
			'Repeat per listing, every time'
		],

		built:
			'An end to end narration pipeline wired into the client site. They upload a property video with its details and get back a finished narrated video. Nobody touches it in between.',

		pipeline: [
			{
				label: 'INTAKE',
				text: 'The client uploads a property video straight from their phone or computer on the admin side of their own site, and fills in the property details. A job record opens so the state of every render is tracked from that moment.'
			},
			{
				label: 'PROBE',
				text: 'The worker measures the exact duration of the video and returns it.'
			},
			{
				label: 'FRAMES',
				text: 'The worker pulls frames from across the video at intervals, so the narration is written against what is actually on screen rather than the property details alone.'
			},
			{
				label: 'SCRIPT',
				text: 'The measured duration sets a target word count at normal speaking pace, so the narration fills the clip instead of running short or getting cut off. The model reads the extracted frames against the property details and writes the script, closing on the client tagline.'
			},
			{
				label: 'VOICE',
				text: 'Text to speech renders the narration to an audio track.'
			},
			{
				label: 'RENDER',
				text: 'ffmpeg builds the audio track independently of the source file, then merges it onto the video. Deliberate: property clips are usually silent with no audio stream at all, and referencing a stream that is not there crashes the render.'
			},
			{
				label: 'RETURN',
				text: 'The finished file lands in object storage, the job record is patched to complete, and the site serves it for playback and download.'
			}
		],

		tools: ['Make.com', 'Node + ffmpeg on Railway', 'OpenAI', 'Cloudflare R2', 'Supabase'],

		endToEnd: 'Video uploaded, narrated video back on the site. Hands off.',

		// Engineering decisions worth showing a technical buyer.
		notes: [
			{
				kind: 'decision',
				title: 'Request bodies moved onto a defined data structure',
				text: 'Hand built JSON bodies kept breaking on escaping. Replacing them with a defined structure removed the whole class of failure rather than patching each instance.'
			},
			{
				kind: 'decision',
				title: 'Error topology reworked around terminal directives',
				text: 'Make error handlers do not chain, nothing runs after them. Settled on patch then commit on the worker modules and retry only on the model calls.'
			},
			{
				kind: 'decision',
				title: 'Retry sweeper scoped, then cut',
				text: 'A separate sweeper scenario would have burned client credits every cycle for a volume that did not need it. Cut before it shipped.'
			}
		],

		// Leave "" until you have something real.
		result: 'Eight Make operations per video, roughly three to seven cents of AI cost per render. Verified green end to end in production, with the finished video playing and downloadable on their own site.',

		screenshots: [{ src: 'voiceover-scenario.png', caption: 'The narration pipeline in Make' }],

		scenarios: [
			{
				label: 'Voiceover agent',
				href: 'https://us2.make.com/public/shared-scenario/Ax91wNWxZ1y/ai-real-estate-video-voiceover-agent-m'
			}
		],

		links: {
			demo: '', // screen recording, upload to finished playback
			live: '' // client site if it is public
		}
	},

	{
		slug: 'whatsapp-ordering-bot',
		title: 'WhatsApp Ordering Bot',
		client: 'Restaurant ordering',
		status: 'Built and tested',
		summary:
			'Customers order on WhatsApp like they already do. A clean order record lands in the database with no staff in the loop.',

		problem:
			'Two different customers were being lost for the same reason. The one at home who wants food from that specific restaurant but is not getting up to go and collect it. And the one who turns up during rush hour, sees the queue, and leaves. Both would have ordered if ordering did not mean showing up and waiting, and both are already on WhatsApp.',
		manualBefore: [
			'Walk in and queue, or do not eat there',
			'Orders that do come in by chat get read and answered by hand',
			'Staff copy each one into a book or a sheet',
			'During a rush the person reading messages is also the person serving'
		],

		built:
			'A bot that runs the ordering conversation itself and writes a structured order record to the database.',

		pipeline: [
			{
				label: 'INBOUND',
				text: 'Customer messages the business number. The message arrives through the WhatsApp API layer.'
			},
			{
				label: 'EXTRACT',
				text: 'One model call reads the message and pulls the structured fields out of it: items, quantities, customer details, and what is still missing.'
			},
			{
				label: 'FILL GAPS',
				text: 'If something is missing the bot asks for exactly that and nothing else, then re-checks.'
			},
			{
				label: 'RECORD',
				text: 'Once the order is complete it is written to the database as a structured row.'
			},
			{
				label: 'HANDOFF',
				text: 'Staff work the order table instead of reading chat threads.'
			}
		],

		tools: ['Twilio WhatsApp API', 'Make.com', 'Airtable', 'OpenAI'],

		endToEnd: 'Customer message in, structured order out.',

		notes: [
			{
				kind: 'decision',
				title: 'No behaviour change on the customer side',
				text: 'No app, no link, no menu tree. It runs on the channel they were already using, which is the only reason adoption is not a problem.'
			},
			{
				kind: 'decision',
				title: 'Single extraction call, not a scripted flow',
				text: 'A rigid question tree breaks the moment someone orders everything in one message. One extraction pass handles both the tidy and the messy version.'
			}
		],

		result: '',
		screenshots: [{ src: 'whatsapp-scenario.png', caption: 'The ordering scenario in Make' }],
		scenarios: [
			{
				label: 'Ordering system',
				href: 'https://us2.make.com/public/shared-scenario/LMrsVOLkIGr/whatsapp-ordering-system'
			}
		],
		links: { demo: '', live: '' }
	},

	{
		slug: 'cold-storage-records',
		title: 'Cold Storage Records System',
		client: 'Summit Cold Storage',
		status: 'Working system, deployed as a white label demo',
		summary:
			'Temperature logging, excursion detection, corrective actions and lot traceability, with the audit pack one click away.',

		problem:
			'Cold storage facilities log temperatures on paper. When an auditor asks for the history on a specific lot, someone goes through binders. Excursions get noticed late or not at all, and the corrective action that should follow often leaves no trail. The 2028 electronic traceability deadline makes paper a dead end.',

		manualBefore: [
			'Handwritten temperature logs on clipboards',
			'Binders filed by date, searched by hand',
			'Lot history reconstructed from memory',
			'Audit prep as a multi day scramble'
		],

		built:
			'A digital records system branded to the facility that captures readings, flags excursions on its own, forces a corrective action record, ties everything to lots, and exports the audit pack in one click. Runs alongside the existing warehouse system rather than replacing it.',

		pipeline: [
			{
				label: 'SCAN',
				text: 'Staff scan the QR label at the location and log the reading. No new hardware, no training curve.'
			},
			{
				label: 'WRITE',
				text: 'The reading is stored against that location and every lot held there at the time.'
			},
			{
				label: 'CHECK',
				text: 'Each reading is tested against the threshold for that zone as it comes in.'
			},
			{
				label: 'EXCURSION',
				text: 'An out of range reading opens an excursion automatically and notifies the responsible person. Nobody has to spot it.'
			},
			{
				label: 'CORRECTIVE ACTION',
				text: 'An open excursion cannot close without a corrective action record, so the trail is complete by construction rather than by discipline.'
			},
			{
				label: 'TRACE',
				text: 'Every lot carries its full temperature history across the time it was held.'
			},
			{
				label: 'EXPORT',
				text: 'The audit pack for a date range or a single lot is pulled into one document on request.'
			}
		],

		tools: ['Make.com', 'QR label workflow', 'Netlify'],

		endToEnd:
			'Scan and log. Excursions catch themselves. An audit request is answered in one click instead of a binder search.',

		notes: [
			{
				kind: 'decision',
				title: 'Audit ready records, not compliance software',
				text: 'Compliance software implies replacing a system they already trust and already paid for. This sits next to it and produces the one thing paper cannot.'
			},
			{
				kind: 'decision',
				title: 'Corrective action enforced by the data model',
				text: 'Making the record mandatory to close an excursion means the trail cannot go missing on a busy shift.'
			}
		],

		result: '',
		screenshots: [
			{ src: 'coldstorage-intake.png', caption: 'Reading intake and excursion check' },
			{ src: 'coldstorage-audit.png', caption: 'Audit export' }
		],
		scenarios: [
			{
				label: 'Records intake',
				href: 'https://eu1.make.com/public/shared-scenario/F29kROARYbn/summit-cold-storage-records-intake'
			},
			{
				label: 'Audit export',
				href: 'https://eu1.make.com/public/shared-scenario/QqHH5A95N1A/summit-cold-storage-audit-export'
			}
		],
		links: { demo: '', live: 'https://coldsummitstorage.netlify.app' }
	},

	{
		slug: 'roger-outbound',
		title: 'Outbound Lead Generator',
		client: 'RogerAI',
		status: 'Client system',
		summary:
			'Finds the projects trending right now, researches each one, writes the outreach, and puts it in front of the team.',

		problem:
			'The team picked trending projects off a leaderboard by hand, researched each one to work out what it actually does, then wrote a personalised message per project. Trending data goes stale within hours, so by the time the message was written the moment had passed.',

		manualBefore: [
			'Open the leaderboard and pick projects manually',
			'Open each site and profile and read',
			'Write a custom message for each one',
			'Paste into a sheet and tell the team'
		],

		built:
			'A two source outbound engine that finds the projects, researches them, writes the message, and notifies the team on a schedule.',

		pipeline: [
			{
				label: 'SOURCE A',
				text: 'Watches a sheet on a short interval for leads the team adds by hand.'
			},
			{
				label: 'SOURCE B',
				text: 'Pulls trending projects from the leaderboard on a schedule and checks each against the output sheet so nothing is processed twice.'
			},
			{
				label: 'RESEARCH',
				text: 'Fetches the project website first. If the site is unreachable it falls back to the public profile. If there is still nothing it infers the category from the project name alone.'
			},
			{
				label: 'WRITE',
				text: 'The generator is told which of those three tiers the input came from. Rich input gets specific personalisation. Thin input leans on curiosity instead of pretending to knowledge it does not have.'
			},
			{
				label: 'STORE',
				text: 'The message and every research field are written to the output sheet.'
			},
			{ label: 'NOTIFY', text: 'The team gets pinged the moment new outbound is ready.' }
		],

		tools: ['Make.com', 'Google Sheets', 'OpenAI', 'Telegram'],

		endToEnd:
			'A project starts trending, and a personalised message is already waiting in the sheet with the team notified.',

		notes: [
			{
				kind: 'decision',
				title: 'The research chain degrades on purpose',
				text: 'Most outbound automation produces confidently wrong messages the moment research fails. Tagging the input quality and changing the writing approach to match is what keeps the bad ones from going out sounding certain.'
			}
		],

		result: '',
		screenshots: [{ src: 'roger-scenario.png', caption: 'Lead to outbound generator' }],
		scenarios: [
			{
				label: 'Lead to outbound generator',
				href: 'https://us2.make.com/public/shared-scenario/Xf4jcpsNWFp/roger-ai-lead-to-outbound-generator'
			}
		],
		links: { demo: '', live: '' }
	},

	{
		slug: 'sales-call-logging',
		title: 'Sales Call Logging and Follow Up',
		client: 'Sales teams on a CRM',
		status: 'Built and tested',
		summary:
			'Call ends, the CRM notes are already written and the follow up email is drafted and logged against the contact.',

		problem:
			'After every call a rep is supposed to write CRM notes and send a follow up. Both get skipped or done hours later in a batch, when the detail is gone. The CRM ends up thin and the follow up goes out slow or never.',

		manualBefore: [
			'Rep finishes the call and tries to hold the detail in their head',
			'Types notes into the CRM later, usually at end of day',
			'Writes the follow up email from scratch',
			'Logs it manually, or does not'
		],

		built:
			'A pipeline that turns a finished call into a structured CRM record and a drafted follow up email with no rep action at all.',

		pipeline: [
			{
				label: 'WEBHOOK',
				text: 'Call completion fires a webhook carrying the call metadata and the recording.'
			},
			{
				label: 'ANALYSE',
				text: 'The transcript is read into a structured summary: what was discussed, concerns raised, agreed next steps and who owns them.'
			},
			{ label: 'PARSE', text: 'That output is parsed into fields the CRM can take.' },
			{
				label: 'MATCH',
				text: 'The CRM is searched for the contact and its associations are pulled. A missing contact routes to its own error handler rather than dropping the call.'
			},
			{ label: 'LOG CALL', text: 'A call engagement is created against the contact with the summary.' },
			{ label: 'DRAFT', text: 'A second pass writes the follow up email off the same summary.' },
			{ label: 'LOG EMAIL', text: 'The email is logged as an engagement on the same contact.' }
		],

		tools: ['Make.com', 'OpenAI', 'HubSpot'],

		endToEnd: 'Call ends. Notes appear. The follow up is written and logged.',

		notes: [
			{
				kind: 'constraint',
				title: 'It needs automatic call capture to be worth anything',
				text: 'On a cloud phone system or a video call with webhooks, this is invisible and it works. On a team running everything off a mobile handset, someone has to record and upload manually, which defeats the point. Worth knowing before anyone buys it.'
			}
		],

		result: '',
		screenshots: [{ src: 'salescall-scenario.png', caption: 'Call to CRM record and drafted email' }],
		scenarios: [
			{
				label: 'Auto logger',
				href: 'https://us2.make.com/public/shared-scenario/XYHdz8uiIwK/sales-call-auto-logger'
			}
		],
		links: { demo: '', live: '' }
	}
];

export function getProject(slug) {
	return projects.find((p) => p.slug === slug);
}
