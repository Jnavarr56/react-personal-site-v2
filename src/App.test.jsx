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
    ['en', 'About me', 'Get in touch', 'Technical skills'],
    ['es', 'Sobre mí', 'Contacto', 'Tecnologías'],
  ])('opens legacy conference links at About and places each photo in context in %s', (lang, aboutTitle, contactTitle, skillsTitle) => {
    window.history.replaceState(null, '', `/conferences?lang=${lang}`)
    render(<App />)

    const about = screen.getByRole('region', { name: aboutTitle })
    expect(document.documentElement.lang).toBe(lang)
    expect(document.activeElement.id).toBe('about-me')
    expect(Element.prototype.scrollIntoView.mock.contexts.map(element => element.id)).toContain('about-me')
    expect(document.getElementById('conferences')).toBeNull()
    expect(within(screen.getByRole('navigation')).queryByRole('link', { name: /conferences|conferencias/i })).toBeNull()

    const contact = screen.getByRole('region', { name: contactTitle })
    for (const [section, year] of [[about, '2025'], [contact, '2026']]) {
      const photo = within(section).getByRole('img')
      const src = `/photos/microsoft-build-${year}.webp`
      expect(photo.getAttribute('src')).toBe(src)
      expect(document.querySelectorAll(`img[src="${src}"]`)).toHaveLength(1)
      expect(photo.closest('figure').querySelector('figcaption').textContent).toMatch(new RegExp(`Microsoft Build.*${year}`, 'i'))
    }

    const skills = within(screen.getByRole('region', { name: skillsTitle }))
    const presentation = skills.getByRole('img', { name: /Datadog.*Terraform/ })
    expect(presentation.getAttribute('src')).toBe('/photos/terraform-presentation.webp')
    expect(document.querySelectorAll('img[src="/photos/terraform-presentation.webp"]')).toHaveLength(1)
  })
})
