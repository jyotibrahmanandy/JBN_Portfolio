import deloitteForageImg from '../assets/cert-deloitte-forage.jpg';
import simplilearnExcelImg from '../assets/cert-simplilearn-excel.png';
import udemyWebDevImg from '../assets/cert-udemy-webdev.jpg';
import greatLearningPythonImg from '../assets/cert-greatlearning-python.jpg';

/**
 * Certifications entries, ordered newest first.
 * Leave empty while no verified certificates are added — the Certifications
 * section stays hidden on the live site until at least one entry exists.
 *
 * Entry shape:
 * {
 *   title: 'Certificate name',
 *   issuer: 'Issuing organisation',
 *   date: 'Month YYYY',
 *   url: 'https://...',   // Optional; "View certificate" button is hidden if omitted/empty
 *   image: ''             // Optional image URL or imported asset; shows emblem fallback if empty
 * }
 */
export const CERTIFICATIONS = [
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte (via Forage)',
    date: 'August 2026',
    url: 'https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_875vhe2t2wJtE7gC4_1787503713276_completion_certificate.pdf',
    image: deloitteForageImg
  },
  {
    title: 'Introduction to MS Excel',
    issuer: 'Simplilearn SkillUP',
    date: 'July 2026',
    url: 'https://www.simplilearn.com/skillup-certificate-landing?token=eyJjb3Vyc2VfaWQiOiIxNzc3IiwiY2VydGlmaWNhdGVfdXJsIjoiaHR0cHM6XC9cL2NlcnRpZmljYXRlcy5zaW1wbGljZG4ubmV0XC9zaGFyZVwvMTA0MzIzMzlfMTA3NDI0NzBfMTc4MzI2MDA3MjU4MS5wbmciLCJ1c2VybmFtZSI6Ikp5b3RpYnJhaG1hIE5hbmR5In0%3D&utm_source=shared-certificate&utm_medium=lms&utm_campaign=shared-certificate-promotion&referrer=https%3A%2F%2Flms.simplilearn.com%2Fcourses%2F4277%2FIntroduction-to-MS-Excel%2Fcertificate%2Fdownload-skillup&%24web_only=true&_branch_match_id=1605425264644636478&_branch_referrer=H4sIAAAAAAAAA8soKSkottLXL87MLcjJ1EssKNDLyczL1k%2FVN8539Db38%2FMtN0myrytKTUstKsrMS49PKsovL04tsvXJzMtOTfHMAwBtYnUNQQAAAA%3D%3D',
    image: simplilearnExcelImg
  },
  {
    title: 'Complete web development course',
    issuer: 'Udemy',
    date: 'September 2025',
    url: 'https://www.udemy.com/certificate/UC-edee29d8-e892-4308-943a-1273428c53d5/',
    image: udemyWebDevImg
  },
  {
    title: 'Python Fundamentals for Beginners',
    issuer: 'Great Learning Academy',
    date: 'November 2024',
    url: 'https://www.mygreatlearning.com/certificate/YRJSNKFA',
    image: greatLearningPythonImg
  }
];
