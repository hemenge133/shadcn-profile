import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { motion } from 'motion/react';

// Data structure for experience
interface ExperienceItem {
  role: string;
  company: string;
  period: React.ReactNode;
  blurb?: string; // Added optional blurb field
}

function CurrentRolePeriod({ start }: { start: Date }) {
  const [months, setMonths] = React.useState<number | null>(null);

  React.useEffect(() => {
    let timer: number;

    const update = () => {
      const now = new Date();
      const elapsed =
        (now.getFullYear() - start.getFullYear()) * 12 + now.getMonth() - start.getMonth();
      setMonths(Math.max(0, elapsed - (now.getDate() < start.getDate() ? 1 : 0)));

      // Refresh at local midnight, including across daylight saving changes.
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      timer = window.setTimeout(update, midnight.getTime() - now.getTime());
    };

    update();
    return () => window.clearTimeout(timer);
  }, [start]);

  const period = `${start.getFullYear()}-Present`;
  return months === null ? period : `${period} (${months} ${months === 1 ? 'month' : 'months'})`;
}

const education = 'The University of Florida, B.Sc in Computer Engineering';
const experience: ExperienceItem[] = [
  {
    role: 'Senior Associate Database Engineer',
    company: 'Salesforce',
    period: <CurrentRolePeriod start={new Date(2024, 7, 5)} />, // August 5, 2024
    blurb:
      'Built observability and AI-assisted incident response tools, and automated PostgreSQL deployments using Python, Terraform, and Kubernetes to improve reliability and reduce manual operational work.',
  },
  {
    role: 'L4 Software Development Engineer',
    company: 'AWS',
    period: '2022-2023 (16.0 months)', // Added duration
    blurb:
      'Developed and scaled a high-volume AWS data streaming service using Java; designed a critical migration tool reducing errors by 90%; improved monitoring and CI/CD pipelines to enhance system reliability and efficiency.',
  },
  {
    role: 'Software Engineer',
    company: 'UF ML Lab',
    period: '2021-2022 (15.0 months)', // Added duration
    blurb:
      'Researched AI models for crop yield improvement using ML/DL; developed a Python computer vision tool reducing processing time by 60%; optimized deep learning workflows on HPC infrastructure.',
  },
];
const location = 'Seattle, Washington';
const personalBio =
  'I am a Seattle-based software engineer with over four years of experience across backend engineering, distributed systems, and machine learning. My work spans production data streaming, infrastructure automation, and AI-assisted tooling. My focus is building reliable, scalable software and infrastructure for AI systems.';

const About = () => {
  return (
    <section id="about" className="py-16 bg-background/50">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-3xl font-bold text-center mb-12"
        >
          About Me
        </motion.h2>

        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          {/* Personal Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Bio</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{personalBio}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Experience Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Experience</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {experience.map((item, index) => (
                    <motion.li
                      key={item.company + item.role}
                      className="mb-4 pb-4 border-b last:border-b-0"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    >
                      <h3 className="font-semibold">{item.role}</h3>
                      <p className="text-sm text-primary">{item.company}</p>
                      <p className="text-xs text-muted-foreground mb-2">{item.period}</p>
                      {/* Added blurb rendering */}
                      {item.blurb && (
                        <p className="text-sm text-muted-foreground italic">{item.blurb}</p>
                      )}
                    </motion.li>
                  ))}
                  {/* Moved location info outside the loop */}
                  <motion.li
                    className="mt-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                  >
                    <p className="text-sm text-muted-foreground">Location: {location}</p>
                  </motion.li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <Card className="shadow-md">
              <CardHeader>
                <CardTitle className="text-xl">Education</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{education}</p>
              </CardContent>
            </Card>
          </motion.div>

          {/* Optional Resume Download */}
          {/* 
          <div className="text-center mt-6">
            <Button asChild>
              <a href="/path/to/your/resume.pdf" download>Download Resume</a>
            </Button>
          </div>
          */}
        </div>
      </div>
    </section>
  );
};

export default About;
