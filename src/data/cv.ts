// CV data for /cv/, the homepage and llms.txt. The data itself is generated:
// edit it in the career-jw repo (data/*.yaml), then `npm run export` there.
// That also writes the PDF CVs (public/jonas-wilinski-cv.pdf, …-lebenslauf.pdf).
export {
    profile,
    skills,
    spokenLanguages,
    experience,
    education,
    internships,
    minorInternships,
    voluntary,
    cvPdfUrl,
    inLang,
    formatPeriod,
    type Period,
    type Role,
    type Degree,
    type Internship,
} from './career.generated';
