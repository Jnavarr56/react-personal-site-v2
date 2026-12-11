import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import App from './App.jsx'

describe('portfolio navigation', () => {
  beforeEach(() => {
    vi.stubGlobal('scrollTo', vi.fn())
    Element.prototype.scrollIntoView = vi.fn()
  })
  afterEach(() => {
    cleanup()
    vi.unstubAllGlobals()
    delete Element.prototype.scrollIntoView
  })

  it('opens a legacy Spanish project URL and switches languages in place', () => {
    window.history.replaceState(null, '', '/projects?lang=es')
    render(<App />)
    expect(document.documentElement.lang).toBe('es')
    expect(screen.getByRole('heading', { name: 'Proyectos destacados' })).toBeTruthy()
    expect(document.querySelector('#projects').scrollIntoView).toHaveBeenCalled()
    fireEvent.click(screen.getByRole('link', { name: 'English' }))
    expect(window.location.pathname + window.location.search).toBe('/projects?lang=en')
    expect(screen.getByRole('heading', { name: 'Selected work' })).toBeTruthy()
    expect(screen.getByRole('button', { name: /Project details.*Terraform/ })).toBeTruthy()
  })

  it('navigates from the hero and restores a section on browser history navigation', () => {
    window.history.replaceState(null, '', '/')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Explore my work' }))
    expect(window.location.pathname).toBe('/projects')
    expect(document.activeElement.id).toBe('projects')
    act(() => {
      window.history.replaceState(null, '', '/about-me?lang=es')
      window.dispatchEvent(new PopStateEvent('popstate'))
    })
    expect(document.documentElement.lang).toBe('es')
    expect(within(document.getElementById('about-me')).getByRole('heading', { name: 'Sobre mí' })).toBeTruthy()
  })

  it('opens the résumé from experience with the original PDF available before the viewer loads', () => {
    window.history.replaceState(null, '', '/experience?lang=es')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Leer mi currículum' }))
    expect(window.location.pathname + window.location.search).toBe('/resume?lang=es')
    const reader = within(screen.getByRole('region', { name: 'Currículum' }))
    const download = reader.getByRole('link', { name: 'Descargar PDF' })
    expect(download.hasAttribute('download')).toBe(true)
    expect(download.getAttribute('href')).toBe('/resume/jorge-navarro.pdf')
    expect(reader.getByRole('link', { name: 'Abrir el PDF en otra pestaña' }).href).toBe(download.href)
  })

  it.each([
    ['en', 'Conferences I’ve attended', 'Technical skills'],
    ['es', 'Conferencias a las que he asistido', 'Tecnologías'],
  ])('keeps the engineering presentation separate from conference attendance in %s', (lang, conferenceTitle, skillsTitle) => {
    window.history.replaceState(null, '', `/conferences?lang=${lang}`)
    render(<App />)
    const gallery = within(screen.getByRole('region', { name: conferenceTitle }))
    const skills = within(screen.getByRole('region', { name: skillsTitle }))
    const presentation = screen.getByRole('img', { name: /Datadog.*Terraform/ })
    expect(skills.getByRole('img', { name: presentation.alt })).toBe(presentation)
    expect(gallery.getAllByRole('img').map(photo => photo.getAttribute('src'))).toEqual([
      '/photos/microsoft-build-2025.webp',
      '/photos/microsoft-build-2026.webp',
    ])
  })
})
