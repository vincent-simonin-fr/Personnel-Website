import ProjectScene from 'components/projects/ProjectScene'
import ContactSection from 'components/contact/ContactSection'
import { getDictionary } from 'i18n/getDictionary'

type ProjectsProps = { params: Promise<{ locale: string }> }

const Projects = async ({ params }: ProjectsProps) => {
  const { locale } = await params
  const { projects, phases, contactForm, homePage } = await getDictionary(locale)

  return (
    <>
      {/* pb-8: with the last scene's own bottom space, about home's gap before the
          contact section. */}
      <div className='flex w-[84vw] flex-col gap-16 pt-8 pb-8'>
        <header className='flex min-h-[40vh] flex-col justify-end gap-4'>
          <h1 className='text-4xl font-semibold tracking-tight text-primary-50 md:text-6xl md:leading-[1.1]'>
            {projects.title}
          </h1>
          <p className='max-w-measure text-xl text-pretty text-primary-200'>
            {projects.intro}
          </p>
        </header>

        <div>
          {projects.items.map((project, index) => (
            <ProjectScene
              key={project.id}
              project={project}
              index={index}
              total={projects.items.length}
              labels={projects}
              phaseLabels={phases}
            />
          ))}
        </div>
      </div>

      {/* The page doesn't dead-end: the same ending as home (card over the metaballs). */}
      <ContactSection
        title={contactForm.title}
        text={homePage.contactCta.text}
        button={homePage.contactCta.button}
        href={`/${locale}/contact`}
      />
    </>
  )
}

export default Projects
