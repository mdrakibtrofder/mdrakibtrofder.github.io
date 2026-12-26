# Test cases

Every automated test in this project, with a simple description. There are **166 tests**: 152 unit and 14 integration.

- A **unit test** checks one part alone, such as the Education section.
- An **integration test** opens the whole site and checks that the parts work together.

The "Test" column is the exact name shown when the tests run. See [README.md](README.md#tests) for how to run them.
Update this file whenever a test is added, changed or removed.

Some tests run once for each item in a list, such as each semester in `teaching.json` or each section in the menu.
Adding a semester or a section therefore adds a test, and the counts here need updating.

## Unit tests (152)

### Page sections (22)

`src/features/sections.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| Hero | introduces the person | The top of the page shows the name, headline, summary, university link and email link. |
| Hero | lets visitors view and download the CV | "View CV" opens in a new tab, and "Download CV" downloads the same file. |
| Hero | shows the calculated numbers | Courses, students, years in industry and projects show the calculated numbers. |
| About | shows both tracks with their points | The teaching and engineering cards each show their role and all their points. |
| ExperienceSection | lists full-time jobs first, then internships | Full-time jobs come first, then internships under their own heading. |
| ExperienceSection | shows the details of every job | Each job shows its company, dates, Academia or Industry label, and responsibilities. |
| MentorshipSection | shows every mentorship with its projects | Each mentorship shows its role, student count and projects. |
| MentorshipSection | keeps the internal notes private | Notes marked as internal in the data never appear on the site. |
| WorkshopsSection | shows every workshop with its tags | Each workshop shows its title, date and tags. |
| SkillsSection | shows every skill and links every certification | Every skill is shown, and every certification links to its page. |
| SkillsSection | groups the certifications under each tag once | Certifications appear under the right tag, and each tag appears once. |
| EducationSection | hides earlier education until asked | Earlier education is hidden, appears with "Show primary education", and hides again with "Show less". |
| EducationSection | shows results and achievements | Results (such as CGPA) and achievements appear on the right education card. |
| ProgramsSection | shows every program | Each program shows its title, organisation and dates. |
| AwardsSection | shows every award, with the issuer only when there is one | Every award shows its date, and "Issued by" appears only when there is an issuer. |
| SupervisionSection | shows every entry with its people | Each entry shows its institute, type and people, with links for people who have one. |
| VolunteerSection | shows one card per organisation, six at first | Roles are grouped by organisation; six show at first, and "Show more" shows the rest. |
| VolunteerSection | lists every role, newest first within an organisation | Every role is listed, with the newest first inside each organisation. |
| ContentSection | links every channel in technical-content | Every technical content card shows its title and has the right link. |
| ContentSection | links every channel in writings | Every writings card shows its title and has the right link. |
| ContentSection | links every channel in vlogs | Every vlog and local guide card shows its title and has the right link. |
| ContactSection | links to every way of getting in touch | Email, phone, LinkedIn and GitHub have the right links; location is plain text. |

### Certificates (7)

`src/features/certificates/certificates.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| CertificateDetail | shows the details and the image | The pop-up shows the course, organisation, type, date, credential ID and image. |
| CertificateDetail | copes with a missing signer, credential and image | With no signer it shows "N/A"; with no credential or image it leaves them out. |
| CertificatesSection | starts on All with the first 30, newest first | The All tab is selected first and shows up to 30 certificates, starting with the newest. |
| CertificatesSection | shows more until every certificate is visible | "Show more" adds 30 at a time until all are visible, then disappears. |
| CertificatesSection | has year tabs, newest first, that filter the list | Year tabs run from newest to oldest, and each shows only that year's certificates (12 at first). |
| CertificatesSection | goes back to the first 30 when All is chosen again | Returning to the All tab resets the list to the first 30. |
| CertificatesSection | opens and closes a certificate | Clicking a card opens its details, and Close shuts them. |

### Certificate dates (16)

`src/features/certificates/certificateUtils.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| parseCertificateDate | reads Mar 5, 2021 | Reads a date written as month, day and year. |
| parseCertificateDate | reads March 5, 2021 | Reads a date written as full month name, day and year. |
| parseCertificateDate | reads 5 March, 2021 | Reads a date written as day, full month name and year. |
| parseCertificateDate | reads 05/03/21 | Reads a date written as day/month/short year. |
| parseCertificateDate | reads 5 Mar 2021 | Reads a date written as day, month and year. |
| parseCertificateDate | reads Mar 2021 | Reads a date written as month and year only. |
| parseCertificateDate | reads 05.03.2021 | Reads a date written as day.month.year with dots. |
| parseCertificateDate | reads 2021 | Reads a date written as year only. |
| parseCertificateDate | gives 0 for "" | An empty date counts as no date. |
| parseCertificateDate | gives 0 for "N/A" | "N/A" counts as no date. |
| parseCertificateDate | gives 0 for "someday" | Text that is not a date counts as no date. |
| certificateYear | uses the parsed date | The year tab comes from the certificate's date. |
| certificateYear | finds a year inside text it cannot parse | Finds the year inside longer text, such as "Session 2019 (Autumn)". |
| certificateYear | is Undated for "" | An empty date goes under "Undated". |
| certificateYear | is Undated for "N/A" | "N/A" goes under "Undated". |
| certificateYear | is Undated for "someday" | Text with no year goes under "Undated". |

### Projects (7)

`src/features/projects/projects.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| ProjectCard | shows the project, with a shortened category and no link | A card shows the name, short category, description and technologies, with no link if there is none. |
| ProjectCard | labels https://github.com/me/demo as Source code | A GitHub link is labelled "Source code". |
| ProjectCard | labels https://me.github.io/demo as Open project | Any other link is labelled "Open project". |
| ProjectsSection | starts with six projects, then shows all and collapses again | Six projects show at first; the button shows all, then collapses them again. |
| ProjectsSection | mixes the categories in All | The All tab starts with one project from each category. |
| ProjectsSection | filters by category | Each category tab shows its count and only its own projects. |
| ProjectsSection | collapses the list when the category changes | Changing category returns to the short list of six. |

### Teaching (7)

`src/features/teaching/teaching.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| CourseCard | shows the course, without a link when it has no site | A card shows the course title, code and type, with no link if there is no course site. |
| CourseCard | links to the course material | The "Course material" link goes to the course site. |
| TeachingSection | shows the counseling hours and room | Counseling hours, room and institution are shown. |
| TeachingSection | starts on the first semester in the data | The first semester in the data is selected when the page opens. |
| TeachingSection | filters by Summer 2026 and counts the courses | Shows only Summer 2026 courses, with the right theory and sessional counts. |
| TeachingSection | filters by Winter 2026 and counts the courses | Shows only Winter 2026 courses, with the right counts. |
| TeachingSection | filters by All semesters and counts the courses | Shows courses from every semester, with the right counts. |

### Shared components (15)

`src/components/common/common.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| ExternalLink | opens in a new tab safely | The link opens in a new tab with the safe settings. |
| LogoBox | shows the logo | The organisation's logo is shown. |
| LogoBox | shows an icon when there is no logo | An icon is shown when there is no logo. |
| LogoBox | shows an icon when the logo fails to load | An icon replaces a logo that fails to load. |
| LogoBox | links to the organisation when it has a website | The logo links to the organisation's website when there is one. |
| Section | shows only the parts it is given | With only a title and content, no empty label or description appears. |
| Section | shows the eyebrow in the accent colour, the description and the action | The label, its colour, the description and the extra button all appear when given. |
| ShowMoreButton | shows the label and hidden count when collapsed | When closed, the button shows its text and how many items are hidden. |
| ShowMoreButton | leaves the count out when nothing is hidden | No number is shown when nothing is hidden. |
| ShowMoreButton | offers to collapse when expanded and reports clicks | When open, it says "Show less" and reacts to a click. |
| Tag | styles the neutral tone | The neutral tag has the right style. |
| Tag | styles the academic tone | The teaching tag has the teaching colour. |
| Tag | styles the engineering tone | The engineering tag has the engineering colour. |
| Tag | styles the outline tone | The outline tag has a border. |
| Timeline | is an ordered list with a coloured dot for each entry | Entries appear in order, each with a dot in the right colour. |

### Menu, footer and buttons (12)

`src/components/layout/layout.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| BackToTop | appears after one screen of scrolling and hides again at the top | The button appears after scrolling down one screen and hides at the top. |
| BackToTop | scrolls to the top when clicked | Clicking it scrolls to the top. |
| Footer | shows the current year, the name and the social links | The footer shows this year, the name, and GitHub, LinkedIn and YouTube links. |
| ThemeToggle | switches between light and dark | The button turns dark mode on and off. |
| Navigation | opens the About menu with its links | The About menu opens and lists the right links. |
| Navigation | opens the Teaching menu with its links | The Teaching menu opens and lists the right links. |
| Navigation | opens the Engineering menu with its links | The Engineering menu opens and lists the right links. |
| Navigation | opens the Background menu with its links | The Background menu opens and lists the right links. |
| Navigation | opens the Content menu with its links | The Content menu opens and lists the right links. |
| Navigation | highlights the group that holds the active section | The menu group you are reading is highlighted, and others are not. |
| Navigation | scrolls to a section and updates the address when a link is chosen | Choosing a menu link scrolls to the section and updates the address. |
| Navigation | opens the mobile menu, and closes it after a choice | The mobile menu opens, and closes after a link is chosen. |

### Basic building blocks (5)

`src/components/ui/ui.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| Dialog | opens with an accessible name and description, and closes with the button | The pop-up has a title and description for screen readers, and closes with its button. |
| Dialog | closes with Escape | The pop-up closes with the Escape key. |
| DropdownMenu | shows every kind of item and reports the one chosen | All kinds of menu item appear, and choosing one is reported. |
| Input | accepts typing and passes on its props | The text box accepts typing and keeps its settings. |
| Select | shows the options and reports the one chosen | The drop-down list shows its options and the chosen value. |

### Pages (20)

`src/pages/pages.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| NotFoundPage | explains the problem and links home | The 404 page explains the problem and links to the home page. |
| SectionRoute | /home opens the home page | The address `/home` works. |
| SectionRoute | /about opens the home page | The address `/about` works. |
| SectionRoute | /experience opens the home page | The address `/experience` works. |
| SectionRoute | /teaching opens the home page | The address `/teaching` works. |
| SectionRoute | /mentorship opens the home page | The address `/mentorship` works. |
| SectionRoute | /workshops opens the home page | The address `/workshops` works. |
| SectionRoute | /projects opens the home page | The address `/projects` works. |
| SectionRoute | /skills opens the home page | The address `/skills` works. |
| SectionRoute | /education opens the home page | The address `/education` works. |
| SectionRoute | /non-academic-program opens the home page | The address `/non-academic-program` works. |
| SectionRoute | /awards opens the home page | The address `/awards` works. |
| SectionRoute | /certificates opens the home page | The address `/certificates` works. |
| SectionRoute | /supervision opens the home page | The address `/supervision` works. |
| SectionRoute | /volunteer opens the home page | The address `/volunteer` works. |
| SectionRoute | /technical-content opens the home page | The address `/technical-content` works. |
| SectionRoute | /writings opens the home page | The address `/writings` works. |
| SectionRoute | /vlogs opens the home page | The address `/vlogs` works. |
| SectionRoute | /contact opens the home page | The address `/contact` works. |
| SectionRoute | shows the 404 page for an unknown section | An unknown address shows the 404 page. |

### App setup (2)

`src/app/providers.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| Providers | provides the light theme by default and the query client | The site starts in light mode, with data loading ready to use. |
| Providers | remembers the saved theme | A saved dark mode choice is used again. |

### Site content (10)

`src/data/data.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| site data | loads every JSON file with content in it | Every data file is loaded and is not empty. |
| site data | only points to images that exist in public/ | Every logo and certificate image exists, with the exact same file name. |
| site data | only has valid http(s) links | Every link that is filled in is a valid web address. |
| site data | never exposes certificates marked as sensitive | Certificates marked as sensitive are never shown. |
| site data | has no duplicate certificates | No certificate ID appears twice. |
| site data | has no duplicate projects | No project name appears twice. |
| site data | has no duplicate awards | No award title appears twice. |
| site data | has no duplicate programs | No program title appears twice. |
| site data | has no duplicate workshops | No workshop title appears twice. |
| site data | has no duplicate courses | No course code appears twice in the same semester. |

### Menu settings (2)

`src/config/site.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| site config | has no duplicate section ids | Each section ID is used once. |
| site config | starts with home, ends with contact and includes every menu item | The section list starts with home, ends with contact and includes every menu item. |

### Tracking the current section (3)

`src/hooks/useActiveSection.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| useActiveSection | starts on the first section | Home is the current section when the page opens. |
| useActiveSection | follows the scroll position in both directions | The current section changes when scrolling down and back up. |
| useActiveSection | switches slightly early, by the offset | The change happens slightly before the section reaches the top. |

### Opening a section from the address (6)

`src/hooks/useScrollToHash.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| useScrollToHash | /#teaching scrolls to teaching | `/#teaching` scrolls to Teaching. |
| useScrollToHash | /#/teaching scrolls to teaching | The older style `/#/teaching` also works. |
| useScrollToHash | /projects scrolls to projects | `/projects` scrolls to Projects. |
| useScrollToHash | /projects#skills scrolls to skills | When the address has both, the part after `#` is used. |
| useScrollToHash | does not scroll on the plain home page | The plain home page does not scroll. |
| useScrollToHash | cancels the scroll when the page is left first | Leaving the page first cancels the scroll. |

### Icons (3)

`src/lib/icons.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| getIcon | returns the icon registered under a name | An icon name in the data gives the right icon. |
| getIcon | falls back to Award when the name is unknown or missing | An unknown or missing name gives the award icon. |
| getIcon | uses the given fallback | A different backup icon can be chosen. |

### Scrolling (3)

`src/lib/scroll.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| scrollToSection | scrolls to the section, leaving room for the fixed header | Scrolling leaves room for the fixed menu bar. |
| scrollToSection | passes on the scroll behavior | The scroll style (smooth or instant) can be chosen. |
| scrollToSection | does nothing when the section does not exist | Nothing happens if the section does not exist. |

### Numbers in "At a glance" (10)

`src/lib/stats.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| monthsInRange | "January 2024 - January 2026" is 24 months | Counts two full years as 24 months. |
| monthsInRange | "Jan 2024 - Mar 2024" is 2 months | Reads short month names. |
| monthsInRange | "Jan 2024 – Mar 2024" is 2 months | Accepts a long dash between dates. |
| monthsInRange | "January 2026 - Present" is 5 months | "Present" counts up to today (the test sets today to June 2026). |
| monthsInRange | "March 2024 - January 2024" is 0 months | An end before the start counts as 0. |
| monthsInRange | "not a date" is 0 months | Text that is not a date counts as 0. |
| monthsInRange | "" is 0 months | An empty value counts as 0. |
| stats | counts each course code once | A course taught twice is counted once. |
| stats | matches the number of projects and public certificates | Project and certificate totals match the data. |
| stats | gives whole, positive numbers for years and students | Years and students are above zero, and years is a whole number. |

### Style helper (2)

`src/lib/utils.test.ts`

| Part | Test | What it checks |
| --- | --- | --- |
| cn | joins class names and skips falsy values | Combines style names and ignores empty ones. |
| cn | lets a later Tailwind class win over an earlier one | When two styles conflict, the later one is used. |

## Integration tests (14)

These run the full site with its real content in a simulated browser.

### Integration (14)

`src/test/integration/app.test.tsx`

| Part | Test | What it checks |
| --- | --- | --- |
| home page | shows every section once, in menu order | Every section appears once, in the menu's order, with the name and footer. |
| home page | renders without React warnings or errors | The full page loads without any error in the console. |
| home page | gives every link a destination, and opens new tabs safely | Every link goes somewhere, and links that open a new tab are safe. |
| routes | /teaching opens the home page and scrolls to the section | Opening `/teaching` shows the home page and scrolls to Teaching. |
| routes | /#teaching opens the home page and scrolls to the section | Opening `/#teaching` does the same. |
| routes | /unknown shows the 404 page, which leads back home | An unknown address shows the 404 page, and its link returns home. |
| routes | /a/b/c shows the 404 page, which leads back home | A longer unknown address does the same. |
| navigation | goes to a section from the desktop menu | Background > Awards & Prizes scrolls to Awards and updates the address. |
| navigation | reaches every section from the mobile menu | The mobile menu has a link to every section, and each section exists. |
| navigation | highlights the menu group of the section on screen | Scrolling to Skills highlights Engineering; moving on to Education removes it. |
| navigation | scrolls from the hero buttons | The Projects and Teaching buttons at the top scroll to their sections. |
| theme | is remembered on the next visit | Dark mode is still on after closing and reopening the site. |
| sections working together | keeps the project filter and the certificate tabs independent | Choosing a project category and a certificate year do not affect each other. |
| sections working together | opens a certificate over the page and returns to it | A certificate opens over the page, closes with Escape, and returns you to the same card. |
